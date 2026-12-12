// AIVYRA office communication backed by Supabase (free tier)
(function(){
  const SUPABASE_URL='https://rtevxoywkcvbprafkhxr.supabase.co';
  const SUPABASE_KEY='sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a';
  const $=id=>document.getElementById(id);
  async function api(path,opts){
    const r=await fetch(SUPABASE_URL+'/rest/v1/'+path,Object.assign({headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY,'Content-Type':'application/json',Prefer:'return=representation'}},opts||{}));
    if(!r.ok) throw new Error(await r.text());
    return r.status===204?null:r.json();
  }
  let tasks=[],notes=[],decisions=[];
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
  const NAMES={'Ms. NOVA (ED)':'Ms Sara (ED)','Ms. NOVA':'Ms Sara','Ms. AURA (CEO)':'Ms Nora (CEO)','Ms. AURA':'Ms Nora','Mr. ATLAS':'Mr Araf','Ms. PIXEL':'Ms Zara','Ms Jara':'Ms Zara','Mr. NEXUS':'Mr Anveer','MD আল-আমীন':'Mr Hasan Alamin (MD)'};
  function renderTasks(){
    const el=$('taskList'); if(!el) return;
    el.innerHTML=tasks.map(t=>'<div class="task-row"><span class="task-check" style="color:#1db954;font-weight:900;text-align:center">'+(t.status==='Done'?'✓':'')+'</span><div><b>'+esc(t.title)+'</b><small>'+esc(NAMES[t.owner]||t.owner)+'</small></div><span class="task-status">'+esc(t.status)+'</span></div>').join('')||'<p class="muted">No tasks yet.</p>';
  }

  const DESKS=[
    {name:'Mr Hasan Alamin',role:'Managing Director (MD)',color:'#e8c766',match:['Mr Hasan Alamin (MD)','Mr Hasan Alamin']},
    {name:'Ms Sara',role:'Executive Director (ED)',color:'#1db954',match:['Ms Sara (ED)','Ms Sara']},
    {name:'Ms Nora',role:'Chief Executive Officer (CEO)',color:'#a52a3a',match:['Ms Nora (CEO)','Ms Nora']},
    {name:'Mr Araf',role:'Project Manager',color:'#8b5cf6',match:['Mr Araf']},
    {name:'Ms Zara',role:'UI/UX Designer',color:'#ec4899',match:['Ms Zara']},
    {name:'Mr Anveer',role:'Full-Stack Developer',color:'#3b82f6',match:['Mr Anveer']}
  ];
  function renderDesks(){
    const el=$('deskList'); if(!el) return;
    el.innerHTML=DESKS.map((desk,i)=>{
      const pending=tasks.filter(t=>t.status!=='Done'&&desk.match.includes(NAMES[t.owner]||t.owner));
      const items=pending.length?pending.map(t=>'<div style="padding:8px 0;border-top:1px solid rgba(255,255,255,.12)"><b>'+esc(t.title)+'</b><br><small>'+esc(t.status)+'</small></div>').join(''):'<p class="muted">No pending work</p>';
      return '<div class="desk-card" data-desk="'+i+'" style="border:2px solid '+desk.color+';border-top:8px solid '+desk.color+';border-radius:14px;padding:14px;cursor:pointer">'
        +'<h3 style="margin:0 0 4px;color:'+desk.color+'">'+desk.name+'</h3>'
        +'<small>'+desk.role+'</small>'
        +'<div style="margin-top:10px;font-weight:800">'+pending.length+' pending</div>'
        +'<div class="desk-items" style="display:none;margin-top:8px">'+items+'</div></div>';
    }).join('');
    el.querySelectorAll('.desk-card').forEach(card=>{
      card.onclick=()=>{
        const items=card.querySelector('.desk-items');
        items.style.display=items.style.display==='none'?'block':'none';
      };
    });
  }
  const DECISIONS={'সব কাজ ফ্রি টুলসে হবে, কোনো টাকা বিনিয়োগ নয়':'All work on free tools, no money invested','Human-led Agentic AI: MD সিদ্ধান্ত, ED বাস্তবায়ন':'Human-led Agentic AI: MD decides, ED executes'};
  function renderList(el,rows,empty){
    if(!el) return;
    el.innerHTML=rows.length?rows.map(n=>'<div class="task-row"><div><b>'+esc(n.text)+'</b><small>'+String(n.created_at).slice(0,10)+'</small></div></div>').join(''):'<p class="muted">'+empty+'</p>';
  }
  async function loadAll(){
    try{
      tasks=await api('aivyra_tasks?select=*&order=id.asc');
      notes=await api('aivyra_notes?select=*&order=id.desc');
      decisions=await api('aivyra_decisions?select=*&order=id.desc');
    }catch(e){ console.error(e); }
    renderTasks(); renderDesks(); renderList($('noteList'),notes,'No meeting notes yet.'); renderList($('decisionList'),decisions,'No decisions yet.');
  }
  function inlineForm(btn,label,placeholder,extra,onSave){
    if(!btn) return;
    btn.onclick=()=>{
      if(btn.dataset.open) return; btn.dataset.open='1';
      const box=document.createElement('div');
      box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;width:100%;flex-basis:100%';
      box.innerHTML='<input placeholder="'+placeholder+'" style="flex:1;min-width:180px;padding:10px 12px;border-radius:10px;border:1px solid rgba(232,199,102,.5);background:transparent;color:inherit">'
        +(extra?'<select style="padding:10px;border-radius:10px;background:transparent;color:inherit;border:1px solid rgba(232,199,102,.5)">'+extra.map(o=>'<option>'+o+'</option>').join('')+'</select>':'')
        +'<button style="padding:10px 16px;border-radius:10px;border:0;background:#0b6b4f;color:#fff;font-weight:700;cursor:pointer">Save</button>'
        +'<button style="padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:transparent;color:inherit;cursor:pointer">Cancel</button>';
      (btn.closest('.section-head')||btn.parentNode).after(box);
      const input=box.querySelector('input'); input.focus();
      const [save,cancel]=box.querySelectorAll('button');
      cancel.onclick=()=>{box.remove();delete btn.dataset.open;};
      save.onclick=async()=>{const v=input.value.trim(); if(!v){input.focus();return;}
        save.textContent='Saving...';
        try{await onSave(v,extra?box.querySelector('select').value:null); box.remove(); delete btn.dataset.open; loadAll();}
        catch(e){save.textContent='Save'; alert('Could not save. Please try again.');}};
      input.onkeydown=e=>{if(e.key==='Enter')save.onclick();};
    };
  }
  inlineForm($('newTaskBtn'),'Task','New task name',['Ms Sara (ED)','Ms Nora (CEO)','Mr Araf','Ms Zara','Mr Anveer','Mr Hasan Alamin (MD)'],
    (title,owner)=>api('aivyra_tasks',{method:'POST',body:JSON.stringify({title,owner,status:'Planned'})}));
  inlineForm($('newNoteBtn'),'Note','Write meeting note',null,
    text=>api('aivyra_notes',{method:'POST',body:JSON.stringify({text})}));
  inlineForm($('newDecisionBtn'),'Decision','Write MD decision',null,
    text=>api('aivyra_decisions',{method:'POST',body:JSON.stringify({text})}));
  loadAll();
})();
