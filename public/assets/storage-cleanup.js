(() => {
  'use strict';
  const n=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node;},num=n=>Number(n).toLocaleString('fa-IR');
  let panel;
  function mount(){
    if(panel)return;panel=n('section');panel.className='noava-panel storage-cleanup-panel';panel.append(n('h2','پاک‌سازی داده‌های فنی بی‌مرجع'),n('p','فقط ضمیمه‌ها و تنظیمات تقویمِ مواردی که خودشان حذف شده‌اند پاک می‌شوند. کارهای انجام‌شده، پروژه‌ها، کتاب‌ها و سابقهٔ روتین‌ها حفظ می‌شوند.'));
    const status=n('p');status.setAttribute('role','status');const scan=n('button','بررسی موارد قابل پاک‌سازی'),apply=n('button','پاک‌سازی موارد فنی پیدا‌شده');scan.type=apply.type='button';apply.hidden=true;const actions=n('div');actions.className='noava-actions';actions.append(scan,apply);panel.append(actions,status);document.getElementById('settings').append(panel);
    function resultText(result){return `${num(result.calendar_entries)} تنظیم تقویم و ${num(result.attachments)} فایل بی‌مرجع · ${num(Math.ceil(result.attachment_bytes/1024))} کیلوبایت`}
    scan.onclick=async()=>{scan.disabled=true;apply.hidden=true;status.textContent='در حال بررسی…';try{const result=await apiFetch('/api/storage/cleanup');status.textContent=result.calendar_entries||result.attachments?resultText(result):'مورد فنی بی‌مرجعی پیدا نشد.';apply.hidden=!(result.calendar_entries||result.attachments);}catch(error){status.textContent='بررسی انجام نشد: '+error.message;}finally{scan.disabled=false;}};
    apply.onclick=async()=>{scan.disabled=apply.disabled=true;status.textContent='در حال پاک‌سازی موارد فنی…';try{const result=await apiFetch('/api/storage/cleanup',{method:'POST',body:JSON.stringify({confirm:true})});status.textContent='پاک‌سازی شد: '+resultText(result);apply.hidden=true;}catch(error){status.textContent='پاک‌سازی تأیید نشد: '+error.message;}finally{scan.disabled=apply.disabled=false;}};
  }
  const open=window.handleFunctionalPageOpen;window.handleFunctionalPageOpen=async function(page){await open?.(page);if(page==='settings')mount();};
  if(!document.getElementById('settings').classList.contains('hidden'))mount();
})();
