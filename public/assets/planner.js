(() => {
  const paths = {
    calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 15h1m6 0h1',
    today:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0',
    workspace:'M3 6l2 2 4-5M3 16l2 2 4-5M13 6h8m-8 10h8',
    projects:'M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM3 10h18',
    meetings:'M3 7q0-2 2-2h9q2 0 2 2v10q0 2-2 2H5q-2 0-2-2ZM16 10l5-3v10l-5-3',
    waiting:'M12 7v5l3 2M4 13a8 8 0 1 0 2-6L3 10m0-5v5h5',
    schedule:'M5 4v16m5-15h10m-10 7h6m-6 7h9M3 5h4m-4 7h4m-4 7h4',
    dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    routines:'M5 10a7 7 0 0 1 12-4l2 2m0-5v5h-5m5 6a7 7 0 0 1-12 4l-2-2m0 5v-5h5',
    areas:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
    review:'M4 20V10m8 10V4m8 16v-7',
    search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M15 15l6 6',
    assist:'M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9ZM19 2v6m-3-3h6',
    items:'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h5',
    academic:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
    relationships:'M5 8a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M2 20a6.5 6.5 0 0 1 13 0M16 5q6 3 0 6m1 3q5 1 5 6',
    finance:'M20 7H5a2 2 0 1 1 0-4h13v4M3 5v13q0 2 2 2h15V7M21 11h-5a2 2 0 0 0 0 4h5z',
    habits:'M12 3a9 9 0 1 0 .1 0M8 12l3 3 5-6',spiritual:'M18 16A9 9 0 0 1 8 3a9 9 0 1 0 10 13M18 3v6m-3-3h6',
    reading:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',sports:'M2 12h5l3-8 4 16 3-8h5',
    reports:'M4 3h12l4 4v14H4zM8 9h4m-4 4h8m-8 4h6',
    statistics:'M3 3v18h18M7 15l4-5 4 2 6-7',
    settings:'M12 8a4 4 0 1 0 .1 0M6 4l3 1 3-3 3 3 3-1 2 5 2 3-2 3-2 5-3-1-3 3-3-3-3 1-2-5-2-3 2-3z',
    add:'M12 5v14M5 12h14', filters:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z'
  };
  function icon(key) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
    svg.classList.add('nv-icon');
    const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[key]);svg.append(path);return svg;
  }
  for(const item of document.querySelectorAll('#mainSidebar .nav-icon')){
    const key=item.closest('[data-page]')?.dataset.page||item.closest('details')?.dataset.navGroup;
    if(paths[key])item.replaceChildren(icon(key));
  }
  const search=document.querySelector('#pageHeader .search');
  search.prepend(icon('search'));
  search.querySelector('input').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCommandPalette()}});
  const assistant=document.getElementById('nvAssistant');
  assistant.prepend(icon('assist'));
  const filter=document.getElementById('nvFilters'),row=document.getElementById('nvFilterRow');
  function filterCount(){
    const count=[...row.querySelectorAll('select')].filter(s=>s.value).length;
    filter.replaceChildren(icon('filters'),'فیلترها'+(count?' ('+toFaNum(count)+')':''));
  }
  filter.onclick=()=>filter.setAttribute('aria-expanded',String(filter.getAttribute('aria-expanded')!=='true'));
  row.addEventListener('change',filterCount);
  row.addEventListener('click',()=>queueMicrotask(filterCount));
  filterCount();
  const nav=document.createElement('nav');nav.className='nv-dock';nav.setAttribute('aria-label','دسترسی سریع');
  for(const [key,label] of [['calendar','تقویم'],['today','امروز'],['add','ثبت'],['workspace','کارها'],['projects','پروژه‌ها']]){
    const button=document.createElement('button');button.type='button';button.dataset.target=key;button.append(icon(key),label);
    button.onclick=()=>{
      if(key==='add'){UnifiedCalendar.openComposer();return;}
      if(key==='today')DateContext.set(DateContext.today(),'calendar');
      goPage(key);
    };
    nav.append(button);
  }
  document.querySelector('.main').append(nav);
  function mark(page){
    for(const button of nav.children){
      if(button.dataset.target===page)button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    }
    filterCount();
  }
  mark(document.querySelector('.page:not(.hidden)')?.id);
  window.addEventListener('nova:page-open',e=>mark(e.detail.page));
  document.addEventListener('pointerdown',e=>{
    const tools=document.querySelector('.nv-tools[open]');
    if(tools&&!tools.contains(e.target)&&!e.target.closest('dialog,.persian-calendar'))tools.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!document.querySelector('dialog[open]')){
      const tools=document.querySelector('.nv-tools[open]');
      if(tools){tools.open=false;tools.querySelector('summary').focus()}
    }
  });
})();