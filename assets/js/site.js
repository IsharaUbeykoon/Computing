
(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const menu=$('.menu-toggle'), nav=$('.navlinks');
 if(menu&&nav){menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});$$('a',nav).forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}
 $$('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{let group=btn.closest('[data-tab-group]')||document;$$('[data-tab]',group).forEach(b=>b.setAttribute('aria-selected',String(b===btn)));$$('[data-tab-panel]',group).forEach(p=>p.hidden=p.dataset.tabPanel!==btn.dataset.tab);}));
 $$('[data-expand]').forEach(btn=>btn.addEventListener('click',()=>{let el=document.getElementById(btn.dataset.expand);if(!el)return;let open=el.hidden;el.hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.querySelector('[data-symbol]')?.replaceChildren(document.createTextNode(open?'−':'+'));}));
 $$('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{let key=btn.dataset.filter;let group=btn.closest('[data-filter-group]')||document;$$('[data-filter]',group).forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});$$('[data-filter-item]',group).forEach(item=>item.hidden=key!=='all'&&item.dataset.filterItem!==key);let count=$$('[data-filter-item]',group).filter(x=>!x.hidden).length;let out=$('[data-filter-count]',group);if(out)out.textContent=String(count).padStart(2,'0');}));

 $$('[data-gallery-image]').forEach(btn=>btn.addEventListener('click',()=>{
  const file=btn.dataset.galleryImage;
  let modal=$('#photo-viewer');
  if(!modal){modal=document.createElement('div');modal.id='photo-viewer';modal.className='modal';modal.innerHTML='<div class="modal-box" role="dialog" aria-modal="true" aria-label="TBS gallery photograph"><button class="modal-close" type="button" aria-label="Close">×</button><img alt="TBS Faculty of Computing gallery photograph" style="width:100%;max-height:72vh;object-fit:contain;border-radius:12px"></div>';document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.modal-close'))modal.classList.remove('open')});}
  const thumb=btn.querySelector('img');modal.querySelector('img').src=thumb?thumb.currentSrc||thumb.src:new URL(file,location.href).href;modal.classList.add('open');
 }));

 const params=new URLSearchParams(location.search);const chosen=params.get('programme');if(chosen){let sel=$('[name="programme"]');if(sel){let opt=[...sel.options].find(o=>o.value===chosen||o.text===chosen);if(opt)sel.value=opt.value||opt.text;}}
 const form=$('[data-registration-form]');
 if(form){
  const endpoint=form.dataset.endpoint||'';
  form.addEventListener('submit',e=>{
   e.preventDefault();let msg=$('[data-form-message]',form),btn=$('button[type="submit"]',form);
   if(!form.reportValidity())return;
   if(!endpoint){msg.textContent='The registration form is ready. The admissions team must connect the approved Google Apps Script endpoint before live submissions can be received.';msg.style.color='#98631b';return;}
   btn.disabled=true;btn.textContent='Submitting…';
   const data=new FormData(form);data.append('pageUrl',location.href);data.append('submittedAt',new Date().toISOString());
   fetch(endpoint,{method:'POST',body:data,mode:'no-cors'}).then(()=>{msg.textContent='Thank you. Your registration enquiry has been sent. The TBS team will contact you to confirm the next steps.';msg.style.color='#087e65';form.reset();}).catch(()=>{msg.textContent='We could not submit this form. Please contact TBS by phone or WhatsApp.';msg.style.color='#b33';}).finally(()=>{btn.disabled=false;btn.textContent='Submit registration enquiry →';});
  });
 }
 const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();
})();
