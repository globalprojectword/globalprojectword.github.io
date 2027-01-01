
(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const lessons = $$('.lesson');
  const filters = $$('.filter');
  const search = $('#lessonSearch');
  const counter = $('#resultCount');
  const noResults = $('#noResults');
  const dialog = $('#imageDialog');
  const dialogBody = $('#dialogBody');
  let lang = location.pathname.startsWith('/en/') ? 'en' : 'tr';
  let selected = 'all';
  const normalize = (s) => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').toLowerCase();
  const haystack = new Map(lessons.map(el => [
    el, normalize(el.dataset.number + ' ' + $$('[data-tr][data-en]',el).map(n=>n.dataset.tr+' '+n.dataset.en).join(' '))
  ]));
  function renderFilter() {
    const q=normalize(search.value.trim().replace(/^#/,''));
    let count=0;
    lessons.forEach(el=>{
      const ok=(selected==='all'||el.dataset.cat===selected) && (!q||haystack.get(el).includes(q));
      el.hidden=!ok;if(ok)count++;
    });
    counter.textContent=lang==='tr'?count+' bölüm':count+(count===1?' lesson':' lessons');
    noResults.hidden=count!==0;
    filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===selected)));
  }
  function setLanguage(next, updateUrl=true) {
    lang=next==='en'?'en':'tr';
    document.documentElement.lang=lang;
    document.title=lang==='tr'?'Aslı Sibel Çuhadar | Uluslararası Proje Geliştirme, Yönetim ve Eğitim':'Aslı Sibel Çuhadar | International Project Development, Management & Education';
    const desc=$('meta[name="description"]');
    desc.content=lang==='tr'?'Aslı Sibel Çuhadar: 2004\'ten bu yana proje geliştirme, Erasmus+, uluslararası hibeler, proje yönetimi, Projenin Şifresi ve ücretsiz eğitim kaynakları.':'Aslı Sibel Çuhadar: project development since 2004, Erasmus+, international funding, project management, The Project Key and free learning resources.';
    $$('[data-tr][data-en]').forEach(el=>el.textContent=el.dataset[lang]);
    $$('[data-ui-lang]').forEach(el=>el.hidden=el.dataset.uiLang!==lang);
    $$('[data-art-lang]').forEach(el=>el.hidden=el.dataset.artLang!==lang);
    $$('[data-placeholder-tr]').forEach(el=>el.placeholder=el.getAttribute('data-placeholder-'+lang));
    $$('[data-aria-tr]').forEach(el=>el.setAttribute('aria-label',el.getAttribute('data-aria-'+lang)));
    $('#btnTR').setAttribute('aria-pressed',String(lang==='tr'));
    $('#btnEN').setAttribute('aria-pressed',String(lang==='en'));
    $$('.temp-status').forEach(x=>x.textContent='');
    if(updateUrl){try{const url=new URL(location.href);if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);}catch(_){}}
    renderFilter();
  }
  $('#btnTR').addEventListener('click',()=>{ location.href='/' + location.hash; });
  $('#btnEN').addEventListener('click',()=>{ location.href='/en/' + location.hash; });
  filters.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;renderFilter();}));
  search.addEventListener('input',renderFilter);
  const menu=$('#menuToggle'), nav=$('#mainNav');
  function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  $$('.site-nav a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  function openHash(){
    const match=location.hash.match(/^#seri-(\d{3})$/);
    if(!match)return;
    const el=document.getElementById('seri-'+match[1]);if(!el)return;
    if(el.hidden){selected='all';search.value='';renderFilter();}
    $('details',el).open=true;
    requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange',openHash);
  (async function init(){setLanguage(lang,false);openHash();})();
  $$('.lesson-top').forEach(btn=>btn.addEventListener('click',()=>{
    const chosen=$('[data-art-lang="'+lang+'"]',btn);
    if(!chosen)return;
    const title=$('h3',btn.closest('.lesson')).textContent;
    $('#dialogTitle').textContent=title;
    const clone=chosen.cloneNode(true);clone.hidden=false;clone.removeAttribute('loading');
    dialogBody.replaceChildren(clone);
    if(typeof dialog.showModal==='function')dialog.showModal();else {dialog.open=true;}
  }));
  $('#dialogClose').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>dialogBody.replaceChildren());
  async function copy(text){
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true;}}catch(_){}
    const field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
    let ok=false;try{ok=document.execCommand('copy');}catch(_){}field.remove();return ok;
  }
  function notify(el,ok){el.textContent=ok?(lang==='tr'?'Kopyalandı.':'Copied.'):(lang==='tr'?'Kopyalanamadı; bağlantıyı elle seçin.':'Could not copy; select the link manually.');}
  $$('.copy-email').forEach(btn=>btn.addEventListener('click',async()=>notify(btn.nextElementSibling,await copy(btn.dataset.email))));
  $$('[data-share]').forEach(a=>a.addEventListener('click',async e=>{
    e.preventDefault();
    const url=new URL(location.protocol==='file:'?'https://globalprojectword.github.io/':location.href);
    url.href=a.href;
    const ok=await copy(url.href);
    if(ok)notify(a.nextElementSibling,true);
    else{a.nextElementSibling.textContent=url.href;}
  }));
})();

