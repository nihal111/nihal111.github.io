// Adapted from https://nihal111.github.io/pdf-ocr-inference/#/doc/results/summary
// The original matching/correction interaction, scoped to this post.
(() => {
'use strict';
function sectionNavigation() {
  const nav = document.querySelector('.inference-contents');
  if (!nav) return;
  const list = nav.querySelector('ul');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  if (!list || !links.length || sections.some(section => !section)) return;

  const compact = matchMedia('(max-width: 1199px)');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'contents-toggle';
  toggle.textContent = 'Sections';
  list.id = list.id || 'inference-section-links';
  toggle.setAttribute('aria-controls', list.id);
  toggle.setAttribute('aria-expanded', 'false');
  nav.prepend(toggle);
  nav.querySelector('.inference-contents-title').textContent = 'On this page';
  nav.classList.add('is-floating');

  let active = -1;
  let pending = false;
  function revealActiveLink() {
    if (active < 0 || (compact.matches && !nav.classList.contains('is-open'))) return;
    const item = links[active].getBoundingClientRect();
    const bounds = list.getBoundingClientRect();
    if (item.top < bounds.top) list.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
  }
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) revealActiveLink();
  }
  function update() {
    pending = false;
    let next = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= 96) next = index;
    });
    if (next === active) return;
    active = next;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    revealActiveLink();
  }
  function scheduleUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    sections[index].setAttribute('tabindex', '-1');
    sections[index].focus({preventScroll: true});
  }));
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus({preventScroll: true});
    }
  });
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) setOpen(false);
  });
  compact.addEventListener('change', () => {
    if (compact.matches && nav.contains(document.activeElement)) toggle.focus({preventScroll: true});
    setOpen(false);
    revealActiveLink();
  });
  window.addEventListener('scroll', scheduleUpdate, {passive: true});
  window.addEventListener('resize', scheduleUpdate);
  // Recheck after images load or an interactive diagram changes its height.
  new ResizeObserver(scheduleUpdate).observe(nav.closest('.post-content'));
  update();
}
sectionNavigation();

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function speculativeDecodingDiagram(table) {
  const examples=[...table.querySelectorAll(':scope > tbody > tr')].map(row=>[...row.cells].map(cell=>cell.textContent.trim()));
  const prefix=examples[0][1],draft=examples[0][2].split(' · ');
  const figure=document.createElement('figure');
  figure.className='decoding-comparison';
  figure.setAttribute('aria-label','Normal versus speculative decoding, with matching and incorrect guesses');
  const arrow=(horizontal=false)=>`<svg class="decoding-arrow ${horizontal?'horizontal':''}" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 2v21m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const join=tokens=>tokens.join(' ').replace(/ , /g,',');
  const tokens=(pieces,statuses=[])=>`<div class="decoding-tokens">${pieces.map((piece,i)=>`<span class="decoding-token ${statuses[i]||''}">${esc(piece)}${statuses[i]==='accepted'?'<small aria-label="accepted">✓</small>':statuses[i]==='rejected'?'<small aria-label="rejected">✕</small>':''}</span>`).join('')}</div>`;
  function render(different=false) {
    const actual=examples[different?2:1][2].split(' · ');
    const mismatch=draft.findIndex((piece,i)=>piece!==actual[i]);
    const output=mismatch<0?draft:[...draft.slice(0,mismatch),actual[mismatch]];
    const statuses=draft.map((_,i)=>mismatch<0||i<mismatch?'accepted':i===mismatch?'rejected':'discarded');
    figure.innerHTML=`
      <header class="decoding-heading"><strong>One token at a time, or several guesses checked together</strong><span>Illustrative example</span></header>
      <div class="decoding-switch" role="group" aria-label="Choose the value in the current image">
        <button type="button" data-decoding-case="match" aria-pressed="${!different}">Image says 80,000</button>
        <button type="button" data-decoding-case="different" aria-pressed="${different}">Image says 90,000</button>
      </div>
      <div class="decoding-context">
        <div class="decoding-input"><small>Current image crop</small><div class="decoding-image">${esc(prefix)}<br><strong>${esc(join(actual))}</strong></div></div>
        <div class="decoding-input"><small>Text already generated</small><p>“${esc(prefix)}”</p><span>The image context and this text are available to both paths.</span></div>
      </div>
      <div class="decoding-lanes" aria-live="polite">
        <section class="decoding-lane">
          <header><h3>Normal decoding</h3><span class="decoding-pass-count">${actual.length} sequential model passes</span></header>
          <div class="decoding-input-label">Image context + text so far</div>${arrow()}
          <div class="decoding-normal-steps">${actual.map((piece,i)=>`
            <div class="decoding-pass"><div class="decoding-model"><strong>OCR model</strong><small>Pass ${i+1}</small></div>${arrow(true)}${tokens([piece])}</div>
            ${i<actual.length-1?`<div class="decoding-feedback">${arrow()}<span>Append token to text; call again</span></div>`:''}`).join('')}</div>
          ${arrow()}<div class="decoding-output"><small>Generated text</small><p>${esc(prefix)} <strong>${esc(join(actual))}</strong></p></div>
        </section>
        <section class="decoding-lane speculative">
          <header><h3>Speculative decoding</h3><span class="decoding-pass-count">1 model pass to check the guesses</span></header>
          <div class="decoding-history"><small>Earlier text in this region</small><p><mark>${esc(prefix)}</mark> ${esc(join(draft))}</p></div>
          ${arrow()}
          <div class="decoding-proposer"><strong>Find the repeated phrase</strong><small>Copy what followed it as guesses</small>${tokens(draft)}</div>
          ${arrow()}<div class="decoding-input-label">Guesses + image context + text so far</div>
          <div class="decoding-model verifier"><strong>OCR model</strong><small>Predict all four token positions in one pass</small><p>Each prediction uses the image context, text so far, and only the guesses before that position. Those guesses supply the inputs needed to evaluate all four positions in parallel.</p></div>
          ${arrow()}<div class="decoding-input-label">Compare predictions with guesses</div>
          <div class="decoding-verdict">${tokens(draft,statuses)}<span>${mismatch<0?'All four guesses match the model.':`Keep “${esc(draft.slice(0,mismatch).join(' '))}”; replace “${esc(draft[mismatch])}” with “${esc(actual[mismatch])}”. Discard the rest: later predictions depended on the rejected guess.`}</span></div>
          <div class="decoding-output"><small>${mismatch<0?'Verified text':'Verified text so far'}</small><p>${esc(prefix)} <strong>${esc(join(output))}</strong>${mismatch<0?'':'…'}</p>${mismatch<0?'':'<span>Continue generating from the corrected text.</span>'}</div>
        </section>
      </div>
      <figcaption>Token boundaries are illustrative. The diagram shows the four draft tokens; an all-matching pass can also generate the next token. Fewer model passes do not imply a fixed speedup.</figcaption>`;
    figure.querySelectorAll('[data-decoding-case]').forEach(button=>button.addEventListener('click',()=>{
      render(button.dataset.decodingCase==='different');
      figure.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    }));
  }
  render();
  table.replaceWith(figure);
  const introduction=figure.previousElementSibling,conclusion=figure.nextElementSibling;
  const title=introduction?.querySelector('strong');
  if(title?.textContent==='How speculative decoding works:'&&conclusion?.tagName==='P'){
    const disclosure=document.createElement('details');
    disclosure.className='decoding-disclosure';
    const summary=document.createElement('summary');
    summary.textContent='How speculative decoding works';
    const body=document.createElement('div');
    introduction.before(disclosure);
    title.remove();
    body.append(introduction,figure,conclusion);
    disclosure.append(summary,body);
  }
}

document.querySelectorAll('.inference-experiment [data-inference-speculation]').forEach(speculativeDecodingDiagram);
})();
