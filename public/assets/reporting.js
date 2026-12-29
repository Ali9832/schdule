(() => {
  'use strict';
  const node=(tag,text,cls)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!=null)a.textContent=text;return a};
  const btn=(label,action)=>{const b=node('button',label);b.type='button';b.onclick=action;return b};
  const fa=v=>Number(v).toLocaleString('fa-IR',{maximumFractionDigits:1});
  const date=d=>PersianUI.toPersian(d);
  const fields={
    created:['ایجادشده','رکورد','#4276ca'],completed:['تکمیل کار و پروژه','مورد','#10877c'],
    routine_checks:['انجام روتین','بار','#8764c1'],reading_minutes:['مطالعه','دقیقه','#ce812c'],
    meeting_count:['جلسات برنامه‌ریزی‌شده','جلسه','#397ca4'],not_done:['انجام نشد','نوبت','#c15168']
  };
  const periods={daily:1,weekly:7,monthly:30,seasonal:90};
  function exportRows(data,keys){
    const rows=[['تاریخ شمسی','تاریخ میلادی',...keys.map(k=>fields[k][0]+' ('+fields[k][1]+')')]];
    for(const d of data.daily)rows.push([date(d.date),d.date,...keys.map(k=>Number(d[k]||0))]);
    const file=new Blob(['\ufeff'+rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a=node('a');a.href=URL.createObjectURL(file);a.download='NOAVA-'+data.from+'-'+data.to+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function summary(data){
    const s=data.summary;
    return ['گزارش '+date(data.from)+' تا '+date(data.to),
      'تکمیل کار و پروژه با تاریخ پایان مشخص‌ '+fa(s.completed)+' مورد، در بازهٔ قبل '+fa(s.previous_completed)+' مورد',
      'انجام روتین '+fa(s.routine_checks)+' بار، مطالعه '+fa(s.reading_minutes)+' دقیقه',
      'کارها و پروژه‌های عقب‌افتاده در زمان گزارش '+fa(s.overdue)+' مورد',
      ...(s.unknown_completed?['فاقد تاریخ پایان دقیق در کل انتخاب '+fa(s.unknown_completed)+' مورد']:[])].join('\n');
  }
  function panel(data,review=false){
    const wrap=node('section',null,'rp-panel'),head=node('div',null,'rp-head'),tabs=node('div',null,'rp-tabs');
    const plot=node('div',null,'rp-plot'),readout=node('output',null,'rp-reading'),foot=node('div',null,'rp-foot');
    const period=date(data.from)+' تا '+date(data.to);
    const title=node('div');title.append(node('h2','روند فعالیت'),node('small',period));
    head.append(title,btn('خروجی CSV',()=>exportRows(data,Object.keys(fields))));
    wrap.append(head,tabs,plot,readout,foot);
    const buttons=new Map();
    function draw(key){

      for(const [k,b] of buttons)b.setAttribute('aria-pressed',String(k===key));
      const [name,unit,color]=fields[key];
      plot.replaceChildren();plot.style.setProperty('--tone',color);
      const step=Math.ceil(data.daily.length/(innerWidth<650?10:21));
      const rows=[];
      for(let i=0;i<data.daily.length;i+=step){
        const group=data.daily.slice(i,i+step);
        rows.push({from:group[0].date,to:group.at(-1).date,value:group.reduce((v,r)=>v+r[key],0)});
      }
      const max=Math.max(...rows.map(r=>r.value));
      if(!max){plot.append(node('p','برای این شاخص در بازهٔ انتخابی چیزی ثبت نشده است.','rp-zero'));readout.textContent=name+' · '+fa(0)+' '+unit;return}
      const bars=node('div',null,'rp-bars');
      const inspect=i=>{
        Array.from(bars.children).forEach((el,index)=>el.classList.toggle('picked',i===index));
        readout.textContent=bars.children[i].getAttribute('aria-label');
      };
      rows.forEach((r,i)=>{
        const b=btn('',()=>inspect(i)),bar=node('i');
        const label=date(r.from)+(r.from!==r.to?' تا '+date(r.to):'')+' · '+name+' '+fa(r.value)+' '+unit;
        b.setAttribute('aria-label',label);b.onfocus=b.onpointerenter=()=>inspect(i);
        bar.style.height=r.value?Math.max(3,r.value/max*100)+'%':'2px';
        if(!r.value)bar.className='empty';
        b.append(bar,node('small',i===0||i===rows.length-1||rows.length<=7?date(r.from).slice(5):''));bars.append(b);
      });
      plot.append(bars);inspect(rows.findLastIndex(r=>r.value===max));
    }
    for(const key of ['created','completed','routine_checks','reading_minutes','meeting_count']){
      const [name,unit,color]=fields[key],b=btn('',()=>draw(key));
      const total=data.daily.reduce((sum,r)=>sum+r[key],0);
      b.style.setProperty('--tone',color);b.append(node('span',name),node('strong',fa(total)+' '+unit));
      tabs.append(b);buttons.set(key,b);
    }
    const s=data.summary;
    foot.append(node('span','تکمیل کار و پروژه در '+fa(data.days)+' روز قبل از این بازه '+fa(s.previous_completed)+' مورد'));
    if(review){
      const insert=btn('افزودن خلاصه به یادداشت',()=>{
        const field=document.getElementById('v113ReviewNote');
        if(!field||field.disabled)return;
        const text=summary(data);
        if(!field.value.includes(text)){field.value=[field.value.trimEnd(),text].filter(Boolean).join('\n\n');field.dispatchEvent(new Event('input',{bubbles:true}))}
        field.focus();field.scrollIntoView({block:'center'});
      });
      foot.append(insert,btn('تحلیل دقیق‌تر',()=>window.openStatisticsRange(data.from,data.to)));
    }else foot.append(btn('مرور و تصمیم‌گیری',()=>goPage('reports')));
    const best=[...buttons.keys()].find(k=>data.daily.some(r=>r[k]>0));
    draw(s.completed?'completed':best||'created');
    return wrap;
  }
  let revision=0,saving=false;
  const root=document.getElementById('v113ReviewRoot'),box=document.getElementById('reviewTrend');
  async function refresh(){
    const id=++revision,to=DateContext.today(),from=DateContext.shift(to,1-periods[V113_REVIEW_TYPE]);
    box.replaceChildren(node('p','در حال دریافت روند فعالیت…'));
    try{
      const data=await apiFetch('/api/statistics?'+new URLSearchParams({from,to,types:'tasks,projects,routines,reading,meetings,calendar'}));
      if(id===revision)box.replaceChildren(panel(data,true));
    }catch{if(id===revision)box.replaceChildren(btn('دریافت دوبارهٔ آمار',refresh))}
  }
  const key=()=> 'review:'+V113_REVIEW_TYPE;
  function mount(){
    const form=root.querySelector('.v113-review-grid');
    root.querySelectorAll('.v113-review-check input').forEach((b,i)=>b.name='reviewCheck'+i);
    for(const label of form.querySelectorAll('label'))label.htmlFor=label.nextElementSibling.id;
    NoavaDrafts.bind(root,key());
    form.after(root.querySelector('.noava-draft-note'));
    const controls=root.querySelector('.v113-review-type');
    document.getElementById('reviewPeriod').replaceChildren(controls);
    for(const [i,b] of [...controls.children].entries()){
      const type=Object.keys(periods)[i];b.textContent=type==='daily'?'امروز':fa(periods[type])+' روز اخیر';
      b.setAttribute('aria-pressed',String(type===V113_REVIEW_TYPE));
    }
    const history=root.querySelector('.v113-history');
    const reviews=V113_DATA.loadFailed?[]:V113_DATA.reviews||[];
    if(reviews.length){
      const input=node('input');input.type='search';input.placeholder='جستجو در ۲۰ مرور آخر';input.setAttribute('aria-label',input.placeholder);
      const empty=node('p','مروری با این عبارت پیدا نشد.');empty.hidden=true;
      history.before(input,empty);history.replaceChildren();
      for(const r of reviews){
        const row=node('details',null,'rp-record');
        row.append(node('summary',[date(r.date),v113FaType(r.type),r.next_theme||r.wins].filter(Boolean).join(' · ')));
        for(const [field,title] of Object.entries({wins:'پیشرفت‌ها',lessons:'درس‌ها',stop:'توقف',start:'شروع',continue:'ادامه',next_theme:'تمرکز بعدی',note:'یادداشت'})){
          if(r[field])row.append(node('b',title),node('p',r[field]));
        }
        history.append(row);
      }
      input.oninput=()=>{for(const r of history.children)r.hidden=!r.textContent.includes(input.value.trim());empty.hidden=!!history.querySelector('details:not([hidden])')};
    }
    if(V113_DATA.loadFailed)root.firstElementChild.replaceChildren(btn('دریافت اطلاعات مرور ناموفق بود، تلاش دوباره',()=>goPage('reports')));
    refresh();
  }
  async function save(payload){
    if(saving)return;
    const draftKey=key(),form=root.querySelector('.v113-review-grid');
    if(!['wins','lessons','stop','start','continue','next_theme','note'].some(k=>payload[k]?.trim())){showToast('مرور خالی است','یک یادداشت وارد کنید یا خلاصه را اضافه کنید.');return}
    const controls=[...document.querySelectorAll('#reports :is(textarea,button,input)')].filter(el=>!el.disabled);
    saving=true;controls.forEach(b=>b.disabled=true);
    try{
      const saved=await apiFetch('/api/v11.3/reviews',{method:'POST',body:JSON.stringify(payload)});
      if(!saved?.id)throw Error('پاسخ ثبت دریافت نشد.');
      if(form.isConnected)NoavaDrafts.clear(draftKey);
      if(V113_DATA)V113_DATA.reviews=[saved,...(V113_DATA.reviews||[]).filter(r=>r.id!==saved.id)].slice(0,20);
      if(form.isConnected)renderV113Review();
      showToast('مرور ثبت شد',v113FaType(payload.type));
    }catch(e){if(form.isConnected)root._noavaDraft.save();showToast('ثبت مرور تأیید نشد',e.message||'دوباره تلاش کنید.')}
    finally{saving=false;controls.forEach(b=>b.disabled=false)}
  }
  window.NoavaReports={panel,exportRows,mount,save};
  window.addEventListener('nova:clock-day',()=>{if(!document.getElementById('reports').classList.contains('hidden'))refresh()});
})();