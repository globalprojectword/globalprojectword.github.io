(() => {
  'use strict';
  const en = document.documentElement.lang === 'en';
  const now = Date.now();
  const checkedAt = Date.parse('2027-01-01T00:00:00+03:00');
  const labels = en ? {expired:'Listed deadline passed',review:'Recheck official status'} : {expired:'İlan edilen süre doldu',review:'Resmî durumu yeniden kontrol edin'};
  // A passed published deadline is NOT proof of a definitive closure or lack of an extension.
  // Older "open" observations are not presented as live status.
  document.querySelectorAll('.grant-status').forEach(el => {
    const date = Date.parse(el.dataset.deadline);
    let status = el.dataset.status;
    const verified = Date.parse(el.dataset.checkedAt || '') || checkedAt;
    if (Number.isFinite(date) && now >= date) status = 'expired';
    else if (status === 'open' && now - verified > 7*86400000) status = 'review';
    if (labels[status]) el.textContent = labels[status];
    el.dataset.status = status;
    const card = el.closest('[data-call]');
    if (card) card.dataset.status = status;
  });
  const form = document.querySelector('#grant-filter');
  if (!form) return;
  const controls = form.closest('.grant-controls');
  const cards = [...document.querySelectorAll('[data-call]')];
  const $ = id => document.getElementById(id);
  const norm = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
  const update = () => {
    const q=norm($('grant-search').value.trim());
    const prog=$('grant-program').value, sector=$('grant-sector').value, state=$('grant-state').value;
    let n=0;
    cards.forEach(c=>{
      const ok=(!q||norm(c.textContent).includes(q))&&(prog==='all'||c.dataset.program===prog)&&(sector==='all'||c.dataset.sector===sector)&&(state==='all'||c.dataset.status===state||(state==='announced'&&c.dataset.status==='review'));
      c.hidden=!ok;
      if(ok)n++;
    });
    $('grant-count').textContent=en ? n+(n===1?' call':' calls') : n+' çağrı';
    $('grant-empty').hidden=n!==0;
  };
  form.addEventListener('submit', e => {e.preventDefault();update();});
  form.addEventListener('input',update);
  form.addEventListener('change',update);
  controls.hidden=false;
  update();
})();
