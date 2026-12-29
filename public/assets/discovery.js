(() => {
  const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!=null)e.textContent=text;return e};
  const action=(title,run)=>{const b=make('button','',title);b.type='button';b.onclick=run;return b};
  const normalize=s=>String(s||'').toLowerCase().replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16).replace(/[\s\u200c\u064b-\u065f]/g,'');
  const portfolio={query:'',scope:'all'};
  function projectControls(root,board){
    const controls=make('div','nx-controls'),search=make('input',''),scope=make('select',''),status=make('span','');
    search.type='search';search.placeholder='جستجوی پروژه، هدف یا عضو تیم';search.setAttribute('aria-label',search.placeholder);
    scope.setAttribute('aria-label','وضعیت پیگیری پروژه');
    for(const [k,v] of Object.entries({all:'همهٔ پروژه‌ها',late:'موعد گذشته',idle:'بدون کار باز',soon:'موعد تا ۷ روز آینده'}))scope.add(new Option(v,k));
    search.value=portfolio.query;scope.value=portfolio.scope;status.setAttribute('role','status');
    function update(){
      portfolio.query=search.value;portfolio.scope=scope.value;
      let total=0;
      for(const col of board.children){
        let count=0;
        for(const card of col.querySelectorAll('.pt-project-card')){
          card.hidden=!card.dataset.search.includes(normalize(search.value))||!(scope.value==='all'||card.dataset[scope.value]==='1');
          if(!card.hidden)count++;
        }
        total+=count;col.querySelector('.v11-chip').textContent=toFaNum(count);
        col.hidden=!!(search.value||scope.value!=='all')&&!count;
      }
      status.textContent=toFaNum(total)+' پروژه';
    }
    search.oninput=scope.onchange=update;
    controls.append(search,scope,action('بازنشانی',()=>{search.value='';scope.value='all';update()}),status);
    root.prepend(controls);update();
  }
  function projectCard(card,p,tasks,members,today){
    const active=(p.lifecycle_status||'active')==='active'&&!['paused','done'].includes(p.status);
    card.dataset.search=normalize([p.name,p.outcome,p.description,...members.map(m=>m.name||m.person_name||m.person?.name)].join(' '));
    card.dataset.late=active&&p.due_date&&p.due_date<today?'1':'0';
    card.dataset.soon=active&&p.due_date>=today&&p.due_date<=DateContext.shift(today,7)?'1':'0';
    const pending=tasks.filter(t=>!['done','paused','cancelled'].includes(t.status));
    card.dataset.idle=active&&!pending.length?'1':'0';
    if(!active)return;
    const next=pending.reduce((first,t)=>!first||(t.due_date||'9999')<(first.due_date||'9999')?t:first,null);
    const b=action(next?'نزدیک‌ترین کار · '+next.title:'＋ تعیین کار بعدی',()=>next?openV11Inspector('task',next.id):UnifiedCalendar.openComposer(DateContext.date,{project_id:p.id}));
    b.className='nx-step';card.append(b);
  }
  function dues(root,rows,anchor,end,settled){
    document.getElementById('nxDues')?.remove();
    const box=make('div','nx-controls');box.id='nxDues';
    const groups=rows.map(({row})=>{
      const due=row.due_date||row.next_due;
      if(settled(row)||row.status==='cancelled')return 'closed';
      return !due?'undated':due<anchor?'late':due<=end?'soon':'later';
    });
    const list=[...root.querySelectorAll('[data-obligation-kind]')];
    for(const [key,title] of Object.entries({all:'همه',late:'گذشته',soon:'تا ۱۴ روز',later:'دیرتر',undated:'بی‌موعد',closed:'بسته'})){
      const count=groups.filter(g=>key==='all'||g===key).length;
      if(!count&&key!=='all')continue;
      const b=action(title+' '+toFaNum(count),()=>{
        list.forEach((row,i)=>row.hidden=key!=='all'&&groups[i]!==key);
        for(const item of box.children)item.setAttribute('aria-pressed',String(item===b));
      });
      b.setAttribute('aria-pressed',String(key==='all'));box.append(b);
    }
    if(list.length)root.before(box);
  }
  function heat(panel,rows,anchor,today,choose){
    if(!rows.length)return;
    const box=make('details','nx-heat'),grid=make('div','nx-days');
    const end=anchor>today?today:anchor;
    box.append(make('summary','','نقشهٔ فعالیت · ۲۸ روز منتهی به '+PersianUI.toPersian(end)),make('p','','عدد هر روز تعداد ثبت‌هاست. یک روز را برای مشاهدهٔ جزئیات انتخاب کنید.'),grid);
    for(let i=27;i>=0;i--){
      const d=DateContext.shift(end,-i),count=rows.filter(r=>r.logs?.[d]).length;
      const b=action('',()=>choose('day',d));
      b.title=PersianUI.toPersian(d)+' · '+toFaNum(count)+' ثبت';b.setAttribute('aria-label',b.title);
      b.append(make('small','',PersianUI.toPersian(d).slice(5)),make('b','',toFaNum(count)));
      b.style.setProperty('--level',count?Math.round(20+70*count/rows.length)+'%':'0%');grid.append(b);
    }
    panel.append(box);
  }
  window.Discovery={normalize,projectControls,projectCard,dues,heat};
  const input=document.getElementById('commandInput');
  input.setAttribute('aria-label','جستجوی صفحه و اقدام');
  input.addEventListener('keydown',e=>{
    if(e.isComposing||!['ArrowDown','ArrowUp','Enter'].includes(e.key))return;
    const items=[...document.querySelectorAll('#commandList .command-item')];
    if(!items.length)return;
    e.preventDefault();e.stopPropagation();
    const current=items.findIndex(b=>b.classList.contains('selected'));
    if(e.key==='Enter'){items[current]?.click();return}
    const next=items[(current+(e.key==='ArrowDown'?1:-1)+items.length)%items.length];
    items.forEach(item=>item.classList.toggle('selected',item===next));next.scrollIntoView({block:'nearest'});
  });
})();