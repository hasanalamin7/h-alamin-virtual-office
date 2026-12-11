// AIVYRA Messenger (free version): chat UI ready, AI brain connects with a free API key later
(function(){
  const btn=document.createElement('button');
  btn.textContent='💬 Messenger';
  btn.style.cssText='position:fixed;right:16px;bottom:16px;z-index:999;background:#0b6b4f;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer';
  const box=document.createElement('div');
  box.style.cssText='position:fixed;right:16px;bottom:70px;z-index:999;width:min(340px,92vw);height:430px;background:#0f1c2e;color:#e8f2ff;border:1px solid rgba(255,255,255,.15);border-radius:16px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45)';
  box.innerHTML='<div style="padding:12px 14px;background:#0b6b4f;font-weight:800">AIVYRA Messenger</div><div id="msgList" style="flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px"></div><div style="display:flex;gap:8px;padding:10px"><input id="msgInput" placeholder="মেসেজ লিখুন..." style="flex:1;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:#13263d;color:#fff;padding:10px"><button id="msgSend" style="background:#d4af37;border:0;border-radius:10px;padding:10px 14px;font-weight:800;cursor:pointer">Send</button></div>';
  document.body.appendChild(btn); document.body.appendChild(box);
  const list=box.querySelector('#msgList'), input=box.querySelector('#msgInput');
  function add(text,me){
    const d=document.createElement('div');
    d.textContent=text;
    d.style.cssText='max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.5;'+(me?'align-self:flex-end;background:#0b6b4f;color:#fff':'align-self:flex-start;background:#1b3350');
    list.appendChild(d); list.scrollTop=list.scrollHeight;
  }
  add('আসসালামু আলাইকুম। আমি AIVYRA VIRTUAL OFFICE এর AI প্রতিনিধি। আপনাকে কি সহযোগিতা করতে পারি, স্যার।',false);
  function reply(q){
    q=q.toLowerCase();
    if(q.includes('aivyra')||q.includes('অফিস')) return 'AIVYRA হলো Human-led Agentic AI Virtual Office। MD আল-আমীন, ED Ms. NOVA।';
    if(q.includes('টিম')||q.includes('team')) return 'আমাদের টিম: Ms. NOVA (ED), Ms. AURA (CEO), Mr. ATLAS, Ms. PIXEL, Mr. NEXUS।';
    if(q.includes('কাজ')||q.includes('task')) return 'Project Board-এ আমাদের চলমান কাজ দেখতে পারবেন।';
    return 'ধন্যবাদ! আপনার মেসেজ পেয়েছি। পুরো AI উত্তর শীঘ্রই চালু হচ্ছে।';
  }
  function send(){
    const v=input.value.trim(); if(!v) return;
    add(v,true); input.value='';
    setTimeout(()=>add(reply(v),false),500);
  }
  box.querySelector('#msgSend').onclick=send;
  input.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
  btn.onclick=()=>{box.style.display=box.style.display==='none'?'flex':'none';};
})();
