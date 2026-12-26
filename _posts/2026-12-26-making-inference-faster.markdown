---
layout: post
title: "Making Inference Faster"
date: 2026-12-26
permalink: /2026/12/26/making-inference-faster.html
redirect_from:
  - /drafts/making-inference-faster/
inference_diagrams: true
comments: true
tags:
- Machine Learning
- Inference
- Performance
---

In 2024, I was building carbon footprinting systems at Amazon. One of our biggest challenges was extracting consumption data from utility invoices—kilowatt-hours of electricity and BTUs of natural gas—to calculate Amazon’s Scope 1 and Scope 2 emissions.

The invoices arrived by mail or as PDFs, often with complex tables. The OCR tools we had, including AWS Textract, struggled with those documents, and much of the transcription was still manual. We later moved to a more AI-based solution as frontier models became more capable.

After working on training optimizations, I started looking at inference, and those invoices came to mind. How much better had the models gotten at reading them? And how fast could I make the whole thing run? I built a document pipeline to find out, using public PDFs with forms, tables, and technical text.

<nav class="inference-contents" aria-labelledby="inference-contents-title" markdown="1">
<p id="inference-contents-title" class="inference-contents-title">Contents</p>

* Contents
{:toc}

</nav>

The pipeline had four stages: render the pages as images, read them with OCR, split the text into chunks, and embed each chunk as a vector—a list of numbers representing its meaning.

{% include inference-pipeline.html %}

I ran it on four NVIDIA L4 GPUs. The experiments started with how work reached those GPUs and eventually got down to individual matrix operations.

Think of it as a catering kitchen. Each PDF is an order, each page a dish, and each region a component of that dish. Page workers coordinate preparation and assembly; four GPU stations prepare the components. Embedding is the final packing and labeling stage.

<figure class="inference-kitchen inference-kitchen-overview">
  <img src="{{ '/img/inference/catering-analogy.webp' | relative_url }}" width="3840" height="2160" loading="lazy" alt="Six illustrated mappings: a PDF is a catering order; pages are dishes in that order; regions are the components of each dish; page workers are coordinators who identify components and assemble dishes; GPUs are four cooking stations; embeddings are packing and labeling.">
</figure>

{% comment %}Overview image prompt saved in _prompts/inference-kitchen.md.{% endcomment %}

The experiments and profiles are in the [full project notes][summary].

## Establishing a baseline

I looked at Qwen3-VL, olmOCR, GLM-OCR, and LightOnOCR. After trying Qwen3-VL, I settled on [PaddleOCR-VL-1.6][paddleocr], which had strong reported benchmark results for text, tables, and formulas.

I ran the text-reading model through [vLLM][vllm], starting with one region at a time on each page’s assigned GPU. I measured document processing time and throughput in pages per minute, including all four pipeline stages.

The benchmark had five PDFs, 20 pages altogether. Each PDF got a warm-up and five timed runs. The five-PDF total adds up each document’s average time, as if processing them one after another; it excludes warm-ups and model setup.

Every change had to preserve the extracted text and chunk order, and keep the embeddings within a fixed similarity threshold.

## Profiling: find the bottlenecks

If you’ve played *Overcooked*, you know how a kitchen can be full of frantic chefs and still have nothing ready to serve. Someone is chopping their twentieth onion, the stove is on fire, and the orders keep coming. Optimizing this pipeline felt a bit like getting that kitchen under control: spread the work across the stations, get the handoffs right, and keep food moving from prep to cooking to packing.

<figure class="inference-kitchen inference-kitchen-bottleneck">
  <img src="{{ '/img/inference/kitchen-bottleneck.webp' | relative_url }}" width="1920" height="1080" loading="lazy" alt="An Overcooked-inspired kitchen in chaos: order tickets pile up, pots overflow, a stove is on fire, and frantic chefs scramble among stacks of dirty plates.">
</figure>

{% comment %}Bottleneck image prompt saved in _prompts/inference-kitchen.md.{% endcomment %}

OCR took about **90%** of the time. That made it the obvious place to start.

{% include inference-timing.html variant="baseline" %}

That time included waiting, too. Some GPUs had finished their pages while others were still grinding through theirs: one station swamped, another with nothing to cook.

## OCR batching and data parallelism

All four GPUs were working, but each read only its assigned pages, one region at a time. I changed that in two steps: let each station cook several components together, then let the stations share a dish.

{% include inference-experiment.html id="vllm_batch_4" %}

<figure class="inference-kitchen">
  <div class="kitchen-panel-labels" aria-hidden="true">
    <span>One component at a time</span>
    <span>Four components at once</span>
  </div>
  <img src="{{ '/img/inference/concurrent-kitchen.webp' | relative_url }}" width="1920" height="1080" loading="lazy" alt="The same four-burner stove in two panels. On the left, sauce cooks while rice and vegetables wait beside three unused burners. On the right, all four components cook at once.">
</figure>

{% include inference-experiment.html id="vllm_batch_4_all_gpus" %}

<figure class="inference-kitchen inference-kitchen-distribution">
  <img src="{{ '/img/inference/shared-kitchen-stations.webp' | relative_url }}" width="3840" height="2880" loading="lazy" alt="One PDF is a catering order with four dishes, representing pages A through D. All four GPU cooking stations work in both panels. Before, each station handles one dish, leaving page A’s many components queued at GPU 0. After, components from each dish are spread across the four stations, with four cooking at once on each.">
</figure>

Sharing regions added another **26%** throughput over batching alone. Together, the two changes got **63% more pages per minute** out of the same models and hardware.

<table class="inference-results" aria-label="Results of batching and distributing OCR regions">
  <thead>
    <tr>
      <th scope="col">Setup</th>
      <th scope="col">Throughput<small>pages/min</small></th>
      <th scope="col">Gain<small>vs. original</small></th>
      <th scope="col">OCR time<small>mean s/PDF</small></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Original<small>1 region per GPU</small></th>
      <td class="result-throughput">12.2</td>
      <td class="result-gain"><span class="result-baseline" aria-label="Baseline">—</span></td>
      <td>17.7</td>
    </tr>
    <tr>
      <th scope="row">Batching<small>4 regions per GPU</small></th>
      <td class="result-throughput">15.7</td>
      <td class="result-gain"><span class="inference-gain">↑ 29%</span></td>
      <td>13.2</td>
    </tr>
    <tr>
      <th scope="row">+ Distribution<small>Across all 4 GPUs</small></th>
      <td class="result-throughput">19.9</td>
      <td class="result-gain"><span class="inference-gain">↑ 63%</span></td>
      <td>10.1</td>
    </tr>
  </tbody>
</table>

{% include inference-timing.html variant="batching_shared" %}

I’ve grouped the remaining experiments by technique, so they’re slightly out of order. The tables compare each change with its own baseline.

## Scheduling and concurrency control

**PDF → Pages → Regions (headings, paragraphs, tables)**

Each region is a separate OCR request. A heading might take a few words; a dense table could keep a GPU busy long after everything around it is done.

Four **page workers** coordinated this: Python processes on the CPU, each using its assigned GPU to find regions on a page. They sent the cropped regions to **recognition servers**, the vLLM processes running the text-reading model on each GPU, then assembled the results in reading order.

There were three things to tune: how much work to queue, how much to run at once, and where to send it. A bigger queue could keep a station fed; putting more pans on it could also slow everything down.

{% include inference-experiment.html id="region_window_64" %}

<figure class="inference-kitchen inference-kitchen-submission-window">
  <img src="{{ '/img/inference/queue-up-to-64.webp' | relative_url }}" width="3840" height="3000" loading="lazy" alt="The same page has 52 components and four cooking stations with four burners each. With a submission window of 16, one slow table keeps cooking while 15 burners sit empty and 36 components remain held back. With a window of 64, all 52 components have been released: 15 are finished, 16 are cooking, and 21 are queued.">
</figure>

{% include inference-experiment.html id="combined_scheduling" %}

<figure class="inference-kitchen inference-kitchen-page-queue">
  <img src="{{ '/img/inference/shared-page-queue.webp' | relative_url }}" width="3840" height="2740" loading="lazy" alt="A catering order contains five dishes. With separate to-do lists, dish 5 waits behind Worker 0’s unfinished dish 1 while Worker 1 is free. With a shared list, Worker 1 takes dish 5 after finishing dish 2. Workers 0, 2, and 3 continue their dishes, and the same four cooking stations serve components from multiple dishes in both panels.">
</figure>

{% include inference-experiment.html id="server_8_dynamic" %}

<figure class="inference-kitchen inference-kitchen-concurrency">
  <img src="{{ '/img/inference/eight-concurrent-regions.webp' | relative_url }}" width="3840" height="2080" loading="lazy" alt="The same cooking station with four heating zones. With an active limit of four, components 1–4 cook while components 5–8 wait. With a limit of eight, all eight components cook, two pans sharing each heating zone, with none waiting. The GPU hardware stays the same; eight concurrent regions was fastest, while sixteen was slower.">
</figure>

{% include inference-experiment.html id="available_gpu_8" %}

<figure class="inference-kitchen inference-kitchen-free-slot">
  <img src="{{ '/img/inference/available-gpu-slot.webp' | relative_url }}" width="3840" height="1980" loading="lazy" alt="Two of four GPU cooking stations, each limited to eight active regions. With assignment in turn, component A waits beside GPU 0, whose eight slots are occupied, while GPU 1 has only six pans cooking. With assignment to a free slot, A starts on GPU 1, bringing it to seven active regions. Existing pans stay in place and GPU 0 remains full.">
</figure>

{% include inference-results.html group="scheduling" %}

The shared page queue improved throughput but made the median document slightly slower. Raising concurrency to eight improved both. Choosing a GPU with a free slot came later, after the embedding and speculative-decoding changes; by then, it added only about **1%**, with a small slowdown on the slowest documents.

{% include inference-timing.html variant="scheduling" %}

## Embedding optimization: speed up the packing

Once OCR got faster, embeddings took up a much bigger share of one document’s time. The kitchen was cooking faster, and packing was starting to hold up the order.

I tried lower precision, smaller batches, compilation, and spreading the embedding work across all four GPUs. Batching had helped OCR, but larger embedding batches were slower. The best size depended on the work.

{% include inference-experiment.html id="embed_bf16_b16" %}

{% include inference-experiment.html id="server_8_compiled_embeddings" %}

{% include inference-experiment.html id="embedding_four_gpus" %}

Compilation added startup time. That was easier to justify for a worker processing PDFs all day than for a process handling one document and exiting.

Across these experiments, embedding time fell from about **1.88 seconds to 0.12 seconds per PDF**.

{% include inference-results.html group="embeddings" %}

The four-GPU experiment came after the decoder changes below.

{% include inference-timing.html variant="embeddings" %}

## Speculative decoding: guess ahead, then check

One Census table ran to thousands of tokens. Its GPU was still transcribing long after the others had finished. I could spread regions across GPUs, but this was one region, generating text a token at a time.

I tried **speculative decoding**. An *n-gram proposer* looked for short sequences that had already appeared in the same transcription and used what followed them to guess the next few tokens. Repetitive tables gave it something to work with. The OCR model checked the guesses together, advancing several tokens when they matched.

This needed no separate draft model or saved transcription from a previous run. The completed text still had to match the reference.

{% include inference-experiment.html id="server_8_ngram_gpu_4" %}

The biggest benefit was on the slow documents: 95th-percentile processing time fell from **25.3 to 15.9 seconds**. The median barely moved, and sometimes got worse across repeats. Speeding up that one stubborn table didn’t do much for the typical document.

{% include inference-results.html group="speculation" %}

{% include inference-timing.html variant="speculation" %}

## Kernel tiling: make the blocks fit the work

A **matrix** is a table of numbers arranged in rows and columns. The decoder represents a token with a list of numbers. Stack several of those lists as rows and you have a matrix. Matrix multiplication combines these values with the model’s learned weights to produce new values.

A **tile** is a rectangular block of the output matrix that the GPU calculates together. For a decoder example, imagine a layer producing 1,024 numbers for each of 24 token positions. Its output is a **24-row × 1,024-column matrix**. These dimensions are illustrative.

Suppose each tile has room for **32 rows × 128 columns**. All 24 rows fit within one tile vertically, but covering the 1,024 columns takes **eight tiles across**: 1,024 ÷ 128 = 8. Each tile calculates a different set of 128 columns for those same 24 rows.

A **GPU kernel** is a program that runs on the GPU. Working in tiles lets it keep numbers in fast on-chip memory and reuse them for several multiplications, instead of repeatedly fetching the same values from slower memory. Different tiles can also be processed in parallel.

In this example, each 32-row tile has 24 useful rows and eight unused row positions. Keeping the width at 128 columns but increasing the tile height to 128 rows would still give us eight tiles across—each now with 104 unused row positions. The full result still has 24 rows and 1,024 columns.

{% include inference-diagrams/matrix-tiles.html %}

I reduced the decoder’s tile height from 128 to 32 rows.

{% include inference-results.html group="tiles" %}

{% include inference-timing.html variant="tiles" %}

## Diminishing returns: know when to stop

I kept trying narrower tiles, fewer speculative tokens, and lower concurrency. Some changes worked exactly as intended inside the kernel and still made the pipeline slower. Lower concurrency brought queues back; fewer speculative tokens slowed down the long document. Other apparent wins disappeared when I repeated the runs.

Moving rendering into the page workers gave me one last small improvement.

{% include inference-experiment.html id="render_in_page_workers" %}

{% include inference-results.html group="rendering" %}

Rendering and OCR now overlapped, so I timed them together.

{% include inference-timing.html variant="rendering" %}

I stopped when the next ideas kept coming back flat or worse. That didn’t mean I’d hit the hardware’s limits; I’d run out of changes I could show were helping.

In a final rerun of the original and optimized setups, median processing time fell to about **one-sixth** on the same four GPUs. That’s for these five PDFs with the workers already warmed up.

The useful question kept changing: which station is waiting, what is it waiting for, and can the rest of the kitchen keep moving? Each good fix bought some speed and gave me a different problem to look at next.

[summary]: https://nihal111.github.io/pdf-ocr-inference/#/doc/results/summary
[paddleocr]: https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.6
[vllm]: https://docs.vllm.ai/en/latest/
