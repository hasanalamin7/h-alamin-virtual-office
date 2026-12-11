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
  function renderTasks(){
    const el=$('taskList'); if(!el) return;
    el.innerHTML=tasks.map(t=>'<div class="task-row"><span class="task-check"></span><div><b>'+esc(t.title)+'</b><small>'+esc(t.owner)+'</small></div><button class="task-status" data-id="'+t.id+'" style="cursor:pointer;border:0">'+esc(t.status)+'</button></div>').join('')||'<p class="muted">কোনো টাস্ক নেই।</p>';
    el.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
      const order=['Planned','In progress','Done'];
      const t=tasks.find(x=>x.id==b.dataset.id);
      const next=order[(order.indexOf(t.status)+1)%3];
      await api('aivyra_tasks?id=eq.'+t.id,{method:'PATCH',body:JSON.stringify({status:next})});
      t.status=next; renderTasks();
    });
  }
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
    renderTasks(); renderList($('noteList'),notes,'এখনো কোনো মিটিং নোট নেই।'); renderList($('decisionList'),decisions,'কোনো সিদ্ধান্ত নেই।');
  }
  const nt=$('newTaskBtn');
  if(nt) nt.onclick=async()=>{
    const title=prompt('নতুন টাস্কের নাম:'); if(!title) return;
    const owner=prompt('কার দায়িত্ব?','Ms. NOVA (ED)')||'Ms. NOVA (ED)';
    await api('aivyra_tasks',{method:'POST',body:JSON.stringify({title,owner,status:'Planned'})});
    loadAll();
  };
  const nn=$('newNoteBtn');
  if(nn) nn.onclick=async()=>{
    const text=prompt('মিটিং নোট লিখুন:'); if(!text) return;
    await api('aivyra_notes',{method:'POST',body:JSON.stringify({text})});
    loadAll();
  };
  const nd=$('newDecisionBtn');
  if(nd) nd.onclick=async()=>{
    const text=prompt('MD-র সিদ্ধান্ত লিখুন:'); if(!text) return;
    await api('aivyra_decisions',{method:'POST',body:JSON.stringify({text})});
    loadAll();
  };
  loadAll();
})();
