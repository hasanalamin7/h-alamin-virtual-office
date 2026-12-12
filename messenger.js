// AIVYRA Messenger (free version): chat UI ready, AI brain connects with a free API key later
(function(){
  const btn=document.createElement('button');
  btn.innerHTML='<img src="data:image/webp;base64,UklGRnIEAABXRUJQVlA4IGYEAAAQFwCdASqAAIAAPpFInUqlpKKhpxko0LASCWUA1lE9/y4NWFCsbkZ6xLDrVa/GoSWX9d4xt+/1T7BI6pJgENWoqQJ4gJeL9e+phqK11uyv+/eXKF1ULFYUDP4ZBNNft9CMqMJHNMKUte49iEIYjzN7l+E47H2KCl5sv6jzRdhRFXhlqh0Xjhdy5DU8df1cqDZfPMDkkqaSmEOcLtbCesdyeVclqTP13AqeelRYG+rqOc2ckCune8qWqdzip0aKPDSgAP75vf8/J6IL/x7/hOByLZL+4hzWc1Ed1J4ZaPjn9OXjaMR9bqIsvqHrtpmXZ+LqPOOO8vfgGvlmY6KrgoxvdpqoLMPBEPVThNu2L+A1vDOTanxWAhzLV+8gOaV0ppP0PA8nklodHgr6fkPSqzPSAMCujfT4J7XtuzeL2FORf5GXC+60g1FOskmYAfrx8IMAwOx2Xw85krKuZ6AE7VCO+9q9GBCX1WmpXy0kIjXRq0wXQ9tvkqrxcAFuN/tJgRDhSyI/VWGHdoFd6ScdhProB2LPoRlKbe6TCxHJ2aMEPpfFMhNpQsh/0O+mJN4XHHob8+nOPhqB9Jem5tR1M9bqc/eqfbiFImnhBD6sBMz7Eek3ZdeEQWaKOd8dpHTCiIGB60ZmVRcjohmbLDERMQA6WOzKbI3tfMgzVQDKZhoBvO6KuREv2o01vuw8u3HslEN4FwI0F2CTaVCVeJKpFMXD3hNAkR9XxwABt3D9pkaImtNv5vGrFszrQ/S2zCvz9oweRWkL9YgBE4Rt6IxrBiIDNYXwmx3R9gDBzw+7Ne5PYvYIKz9OZa68oVuQA39fRYXpe7a44YT5pY5SlHYNHUMqI//LTbfJnHmHtgqiHjBWiPGLMo6Q3vW+2B7TPErzmcH9gFfFlXfs8DbYIdRmRzXqgKvMRDAw9c7LWhNb7G4IWaL5MpfIz6GM0JP5o19nUNx3Rm/WNDGVFnFJ+LkMgVTRA/A5VUgiNdsRqgIyYQ8qQeO2KY79EzXkO5LgOlgdQlo1Y+xTgl9qA/dLVR4XTN5GoDr6dsGiKCFf7N5V38S6evJLCd07GMFzxLQa5dmQ8+/MXuO5DsSGpO7fagKvNVpdmylA+HPEFIIiF4zJtWV48SlJQWs2W3EsiyNGEXA0z72xNbx6rai1IAEhn2B3fjmqeZuzutK3ptOn0JK5EuAp/1+DmqyrTwA6HTFnQxw4MslLCdQQihNgYXag5gTElRmQAcv22gdHyB+/c52bciZkxoqlsk/7yYMkBf4a1XrPEzMvAOO1EzMr93hpKtDWMsSyYfDSFhQYjdNeypoWGFKdVIBs/VUTrLranh2r7ZAZkXl4m2xXQHEfPZKHi7YdF2rRPm+Y6vFe3DrzatCAWb7ADymYb+MJ5GYXQMe3yjc7Uf5PrdAY/W4iFcN5Mwl/eqhf9XBpdUwJkzQT6FvriQZBSyRCw2QkttbR5uIenVeAiuclYo5fzUybuDuCSC+ALB3HY44QSAAA" alt="AIVYRA" style="width:44px;height:44px;border-radius:50%;display:block">';
  btn.style.cssText='position:fixed;right:16px;bottom:16px;z-index:999;background:transparent;border:0;border-radius:50%;padding:0;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer';
  const box=document.createElement('div');box.className='aivyra-chat-box';const st=document.createElement('style');st.textContent='body.light .aivyra-chat-box{background:#ffffff!important;color:#12211b!important;border-color:rgba(11,107,79,.35)!important}body.light .aivyra-chat-box .msg-ai{background:#eef3f0!important;color:#12211b!important}body.light .aivyra-chat-box #msgInput{background:#ffffff!important;color:#12211b!important;border-color:rgba(11,107,79,.4)!important}body.light .aivyra-chat-box .msg-chip{color:#8a6d1f!important}';document.head.appendChild(st);
  box.style.cssText='position:fixed;right:16px;bottom:70px;z-index:999;width:min(340px,92vw);height:430px;background:#0f1c2e;color:#e8f2ff;border:1px solid rgba(255,255,255,.15);border-radius:16px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45)';
  box.innerHTML='<div style="padding:12px 14px;background:#0b6b4f;font-weight:800">AIVYRA AI<button id="msgClose" style="float:right;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1">✕</button></div><div id="msgList" style="flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px"></div><div style="display:flex;gap:8px;padding:10px"><input id="msgInput" placeholder="Write a message..." style="flex:1;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:#13263d;color:#fff;padding:10px"><button id="msgSend" style="background:#d4af37;border:0;border-radius:10px;padding:10px 14px;font-weight:800;cursor:pointer">Send</button></div>';
  document.body.appendChild(btn); document.body.appendChild(box);
  const list=box.querySelector('#msgList'), input=box.querySelector('#msgInput');
  function fmt(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');}
  function add(text,me){
    const d=document.createElement('div');
    d.className=me?'msg-me':'msg-ai';
    d.innerHTML=fmt(text);
    d.style.cssText='max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.5;'+(me?'align-self:flex-end;background:#0b6b4f;color:#fff':'align-self:flex-start;background:#1b3350');
    list.appendChild(d); list.scrollTop=list.scrollHeight;
  }
  add('আসসালামু আলাইকুম। আমি AIVYRA VIRTUAL OFFICE এর AI প্রতিনিধি। আপনাকে কি সহযোগিতা করতে পারি, স্যার।',false);
  const chips=document.createElement('div');
  chips.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:95%';
  ['ওয়েবসাইট বানাতে চাই','অ্যাপ্লিকেশন বানাতে চাই','AI অ্যাসিস্ট্যান্ট চাই','আপনারা কী কী কাজ করেন?'].forEach(t=>{
    const c=document.createElement('button');c.className='msg-chip';
    c.textContent=t;
    c.style.cssText='background:transparent;border:1px solid #d4af37;color:#e8c766;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer';
    c.onclick=()=>{chips.style.display='none';input.value=t;send();};
    chips.appendChild(c);
  });
  const em=document.createElement('a');em.className='msg-chip';em.href='mailto:hello.hasanalamin@gmail.com';em.textContent='✉ Email us';em.style.cssText='background:transparent;border:1px solid #d4af37;color:#e8c766;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;text-decoration:none';chips.appendChild(em);
  list.appendChild(chips);
  async function send(){
    const v=input.value.trim(); if(!v) return;
    chips.style.display='none';
    add(v,true); input.value='';
    add('...',false);
    try{
      const r=await fetch('https://rtevxoywkcvbprafkhxr.supabase.co/functions/v1/aivyra-chat',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a','Authorization':'Bearer sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a'},body:JSON.stringify({message:v})});
      const data=await r.json();
      list.lastChild.innerHTML=fmt(data.reply||'দুঃখিত, এখন উত্তর দিতে পারছি না।');fetch('https://rtevxoywkcvbprafkhxr.supabase.co/rest/v1/aivyra_messages',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a','Authorization':'Bearer sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a'},body:JSON.stringify({message:v,reply:data.reply||''})}).catch(()=>{});
    }catch(e){ list.lastChild.textContent='দুঃখিত, সংযোগে সমস্যা হচ্ছে।'; }
    list.scrollTop=list.scrollHeight;
  }
  box.querySelector('#msgSend').onclick=send;
  input.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
  box.querySelector('#msgClose').onclick=()=>{box.style.display='none';};
  btn.onclick=()=>{box.style.display=box.style.display==='none'?'flex':'none';};
  if(!sessionStorage.getItem('aivyra-welcomed')){sessionStorage.setItem('aivyra-welcomed','1');setTimeout(()=>{box.style.display='flex';const w=document.querySelector('.welcome');if(w)w.scrollIntoView({behavior:'smooth',block:'start'});},1200);}
})();
