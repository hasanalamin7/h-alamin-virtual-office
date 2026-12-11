// AIVYRA office communication: Project Board + Meeting Room + Decision Log
// Free version: data saved in this browser (localStorage). Supabase sync comes later.
(function(){
  const $=id=>document.getElementById(id);
  const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
  const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

  let tasks=load('aivyra_tasks',[
    {title:'Build AIVYRA Virtual Office',owner:'Ms. NOVA (ED)',status:'In progress'},
    {title:'Project Board আসল করা',owner:'Mr. NEXUS',status:'In progress'},
    {title:'Meeting Room + Decision Log',owner:'Ms. AURA (CEO)',status:'Planned'},
    {title:'Messenger AI (free tier)',owner:'Mr. NEXUS',status:'Planned'},
    {title:'Portfolio: restaurant sample project',owner:'MD আল-আমীন',status:'Planned'}
  ]);
  let notes=load('aivyra_notes',[]);
  let decisions=load('aivyra_decisions',[
    {text:'সব কাজ ফ্রি টুলসে হবে, কোনো টাকা বিনিয়োগ নয়',date:'2026-12-11'},
    {text:'Human-led Agentic AI: MD সিদ্ধান্ত, ED বাস্তবায়ন',date:'2026-12-11'}
  ]);

  function renderTasks(){
    const el=$('taskList'); if(!el) return;
    el.innerHTML=tasks.map((t,i)=>'<div class="task-row"><span class="task-check"></span><div><b>'+t.title+'</b><small>'+t.owner+'</small></div><button class="task-status" data-i="'+i+'" style="cursor:pointer;border:0">'+t.status+'</button></div>').join('');
    el.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const order=['Planned','In progress','Done'];
      const t=tasks[+b.dataset.i];
      t.status=order[(order.indexOf(t.status)+1)%3];
      save('aivyra_tasks',tasks); renderTasks();
    });
  }
  function renderNotes(){
    const el=$('noteList'); if(!el) return;
    el.innerHTML=notes.length?notes.map(n=>'<div class="task-row"><div><b>'+n.text+'</b><small>'+n.date+'</small></div></div>').join(''):'<p class="muted">এখনো কোনো মিটিং নোট নেই।</p>';
  }
  function renderDecisions(){
    const el=$('decisionList'); if(!el) return;
    el.innerHTML=decisions.map(d=>'<div class="task-row"><div><b>'+d.text+'</b><small>'+d.date+'</small></div></div>').join('');
  }
  const nt=$('newTaskBtn');
  if(nt) nt.onclick=()=>{
    const title=prompt('নতুন টাস্কের নাম:'); if(!title) return;
    const owner=prompt('কার দায়িত্ব? (Ms. NOVA / Ms. AURA / Mr. ATLAS / Ms. PIXEL / Mr. NEXUS / MD)','Ms. NOVA (ED)')||'Ms. NOVA (ED)';
    tasks.push({title,owner,status:'Planned'}); save('aivyra_tasks',tasks); renderTasks();
  };
  const nn=$('newNoteBtn');
  if(nn) nn.onclick=()=>{
    const text=prompt('মিটিং নোট লিখুন:'); if(!text) return;
    notes.unshift({text,date:new Date().toISOString().slice(0,10)}); save('aivyra_notes',notes); renderNotes();
  };
  const nd=$('newDecisionBtn');
  if(nd) nd.onclick=()=>{
    const text=prompt('MD-র সিদ্ধান্ত লিখুন:'); if(!text) return;
    decisions.unshift({text,date:new Date().toISOString().slice(0,10)}); save('aivyra_decisions',decisions); renderDecisions();
  };
  renderTasks(); renderNotes(); renderDecisions();
})();
