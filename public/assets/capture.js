(() => {
  const digits=s=>s.replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)%16));
  const two=n=>String(n).padStart(2,'0');
  function parseText(input){
    let title=digits(input),date='',start_time='',end_time='';
    const explicit=title.match(/\d{4}[/-]\d{1,2}[/-]\d{1,2}/);
    const relative=title.match(/پس[‌ ]?فردا|فردا|امروز/);
    if(explicit){
      date=PersianUI.fromPersian(explicit[0])||explicit[0];
      if(!DateContext.valid(date))throw Error('تاریخ معتبر نیست. نمونهٔ شمسی ۱۴۰۵/۱۰/۰۸');
      title=title.replace(explicit[0],' ');
    } else if(relative){
      date=DateContext.shift(DateContext.today(),relative[0]==='امروز'?0:relative[0]==='فردا'?1:2);
      title=title.replace(relative[0],' ');
    }
    const match=title.match(/(?:ساعت\s*|(?=\d{1,2}:\d\d))(\d{1,2})(?::(\d\d))?(?:\s*(?:تا|-)\s*(\d{1,2})(?::(\d\d))?)?\s*(عصر|شب|بعدازظهر|صبح)?/);
    if(match){
      const clock=(h,m='00')=>{
        let hour=Number(h);
        if(['عصر','شب','بعدازظهر'].includes(match[5])&&hour<12)hour+=12;
        if(hour>23||Number(m)>59)throw Error('ساعت را در قالب ۲۴ ساعته وارد کنید.');
        return two(hour)+':'+m;
      };
      start_time=clock(match[1],match[2]);
      if(match[3])end_time=clock(match[3],match[4]);
      if(end_time&&end_time<=start_time)throw Error('زمان پایان باید بعد از شروع باشد.');
      title=title.replace(match[0],' ');
    }
    const kind=[['جلسه','meeting'],['امتحان','exam'],['کلاس','class'],['قرار','appointment'],['مطالعه','study']].find(([word])=>title.includes(word))?.[1]||'task';
    title=title.replace(/\s+/g,' ').trim();
    if(!title)throw Error('عنوان کوتاهی به برنامه اضافه کنید.');
    return {title:title.slice(0,200),kind,date,start_time,end_time,description:input};
  }
  function parseLink(input){
    let url;
    try{url=new URL(input)}catch{return null}
    if(!['https:','http:'].includes(url.protocol))throw Error('نشانی وب معتبر وارد کنید.');
    const params=url.searchParams;
    if(!['calendar.google.com','www.google.com'].includes(url.hostname)||!params.get('text')||!params.get('dates'))return null;
    const [from,to]=params.get('dates').split('/');
    function stamp(value){
      const m=value?.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)\d\d(Z)?)?$/);
      if(!m)return null;
      const day=m[1]+'-'+m[2]+'-'+m[3];
      if(!DateContext.valid(day))return null;
      if(!m[4])return {day,time:''};
      if(+m[4]>23||+m[5]>59)return null;
      const time=m[4]+':'+m[5];
      if(!m[6])return {day,time};
      const d=new Date(day+'T'+time+':00Z');
      return {day:d.toLocaleDateString('en-CA',{timeZone:'Asia/Tehran'}),time:d.toLocaleTimeString('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'})};
    }
    const start=stamp(from),end=stamp(to);
    if(!start||!end||start.day!==(start.time?end.day:DateContext.shift(end.day,-1))||
       (start.time&&end.time<=start.time)||(!from.endsWith('Z')&&params.has('ctz')&&params.get('ctz')!=='Asia/Tehran')){
      throw Error('زمان این پیوند را دستی بررسی کنید. فعلاً پیوند تک‌روزه با ساعت تهران یا UTC پشتیبانی می‌شود.');
    }
    return {title:params.get('text').slice(0,200),date:start.day,start_time:start.time,end_time:end.time,description:input,kind:'personal'};
  }
  function readImage(file){
    if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>2200000)throw Error('تصویر JPG، PNG یا WebP تا ۲ مگابایت انتخاب کنید.');
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(Error('تصویر باز نشد.'));
      reader.readAsDataURL(file);
    });
  }
  document.getElementById('nvAssistant').onclick=async()=>{
    AppOverlays.closeAll();
    const modal=document.createElement('dialog');
    modal.id='nvCapture';modal.setAttribute('aria-labelledby','nvCaptureTitle');
    modal.innerHTML='<h2 id="nvCaptureTitle">دستیار برنامه‌ریزی</h2>'+
      '<p>یک رویداد را وارد کنید. پیش از ثبت، جزئیات را در تقویم بازبینی می‌کنید.</p>'+
      '<label for="nvText">متن یا پیوند رویداد</label>'+
      '<textarea id="nvText" maxlength="5000" rows="4" placeholder="جلسهٔ طراحی فردا ساعت ۱۰ تا ۱۱"></textarea>'+
      '<button class="nv-example" type="button">امتحان با متن نمونه</button>'+
      '<p class="nv-note">روی این دستگاه می‌توانید متن ساده با تاریخ شمسی، امروز یا فردا و پیوند تک‌روزهٔ ساخت رویداد Google Calendar را بخوانید.</p>'+
      '<details><summary>تشخیص عکس و بررسی پیوند با اوستا</summary><p class="nv-state">در حال بررسی اتصال…</p>'+
      '<label>تصویر برنامه <input type="file" accept="image/png,image/jpeg,image/webp" disabled></label>'+
      '<button type="button" class="nv-remote" disabled>ارسال به اوستا و ساخت پیش‌نویس</button></details>'+
      '<p role="alert"></p><button type="button" class="uc-primary nv-local">ساخت پیش‌نویس محلی</button>';
    document.body.append(modal);
    const find=key=>modal.querySelector(key),field=find('textarea'),error=find('[role=alert]'),local=find('.nv-local'),remote=find('.nv-remote'),photo=find('input');
    const controller=new AbortController();
    modal.addEventListener('close',()=>{controller.abort();modal.remove()},{once:true});
    modal.showModal();field.focus();
    find('.nv-example').onclick=()=>{field.value=field.placeholder;field.focus();error.textContent=''};
    function preview(draft){
      if(!modal.open)return;
      const day=draft.date||DateContext.date;
      const hints=[];
      if(!draft.date)hints.push('تاریخ مشخص نبود. روز انتخاب‌شده پیشنهاد شد.');
      if(draft.start_time&&!draft.end_time){
        const [h,m]=draft.start_time.split(':').map(Number);
        if(h===23&&m===59)throw Error('برای این رویداد زمان پایان را دستی تنظیم کنید.');
        draft.end_time=h===23?'23:59':two(h+1)+':'+two(m);
        hints.push('ساعت پایان پیشنهادی است.');
      }
      modal.close();
      UnifiedCalendar.openComposer(day,{...draft,date:day,all_day:!draft.start_time,capture:true,
        notice:['پیش‌نویس دستیار',...hints,'عنوان و زمان را پیش از ثبت بررسی کنید.'].join(' · ')});
    }
    local.onclick=()=>{
      try{
        const input=field.value.trim();
        if(!input)throw Error('متن یا پیوند برنامه را وارد کنید.');
        if(/^https?:\/\//i.test(input)){
          const draft=parseLink(input);
          if(!draft)throw Error('برای این نشانی، متن رویداد را کپی کنید یا از بررسی پیوند عمومی با اوستا استفاده کنید.');
          preview(draft);
        }else preview(parseText(input));
      }catch(e){error.textContent=e.message}
    };
    remote.onclick=async()=>{
      error.textContent='';
      local.disabled=remote.disabled=true;
      try{
        const text=field.value.trim(),image=photo.files.length?await readImage(photo.files[0]):'',web=!image&&/^https:\/\//i.test(text);
        if(!text&&!image)throw Error('متن، عکس یا پیوند عمومی را وارد کنید.');
        const response=await fetch('/api/event-capture',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,image,web}),signal:controller.signal});
        const data=await response.json();
        if(!response.ok)throw Error(data.error||'پاسخ دریافت نشد.');
        preview(data);
      }catch(e){error.textContent=e.message}
      finally{local.disabled=remote.disabled=false}
    };
    try{
      const response=await fetch('/api/event-capture',{cache:'no-store',signal:controller.signal});
      const {enabled}=await response.json();
      photo.disabled=remote.disabled=!enabled;
      find('.nv-state').textContent=enabled?'دکمهٔ ارسال، متن و تصویر را با هزینهٔ حساب به اوستا می‌فرستد. برای پیوند HTTPS جست‌وجوی وب انجام می‌شود. از لینک خصوصی استفاده نکنید. فقط نخستین رویداد پیشنهاد می‌شود.':'اتصال خاموش است. برای پردازش عکس و جست‌وجوی پیوند عمومی، کلید اوستا و مدل سازگار باید روی سرور محلی تنظیم شوند.';
    }catch{find('.nv-state').textContent='اتصال در دسترس نیست. ساخت پیش‌نویس متنی محلی فعال است.'}
  };
})();