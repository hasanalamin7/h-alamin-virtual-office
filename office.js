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

  // ===== STATUS CONFIG (ED edits here only; visitors cannot change) =====
  // Employee status: 'Active' | 'Inactive' | 'Vacation'
  // Department status: 'Active' | 'Inactive'
  // Outside office hours everyone shows Inactive automatically,
  // except anyone on Vacation stays Vacation.
  const STATUS={
    officeHours:{start:10,end:20,timezone:'Asia/Qatar'},
    employees:{
      'Ms Sara':'Active',
      'Ms Nora':'Active',
      'Mr Araf':'Active',
      'Ms Zara':'Active',
      'Mr Anveer':'Active'
    },
    departments:{
      'Executive Office':'Active',
      'Development':'Active',
      'Design Studio':'Active',
      'Project Management':'Active'
    }
  };
  function officeOpenNow(){
    try{
      const parts=new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:STATUS.officeHours.timezone}).formatToParts(new Date());
      const h=parseInt((parts.find(p=>p.type==='hour')||{}).value,10)%24;
      return h>=STATUS.officeHours.start && h<STATUS.officeHours.end;
    }catch(e){ return true; }
  }
  function applyStatus(){
    if(!document.getElementById('statusPillCss')){
      const s=document.createElement('style'); s.id='statusPillCss';
      s.textContent='.pill.inactive{background:rgba(120,130,125,.25)!important;color:#9aa7a0!important;border:1px solid rgba(154,167,160,.5)}.pill.vacation{background:rgba(245,158,11,.18)!important;color:#f59e0b!important;border:1px solid rgba(245,158,11,.55)}';
      document.head.appendChild(s);
    }
    const open=officeOpenNow();
    function setBadge(badge,st){
      if(!open && st==='Active') st='Inactive';
      badge.textContent=st;
      badge.classList.remove('live','inactive','vacation');
      badge.classList.add(st==='Active'?'live':st==='Vacation'?'vacation':'inactive');
    }
    document.querySelectorAll('#departments .dept-card').forEach(card=>{
      const name=(card.querySelector('h3')||{}).textContent;
      const badge=card.querySelector('.pill');
      if(badge&&name) setBadge(badge,STATUS.departments[name.trim()]||'Active');
    });
    document.querySelectorAll('#team .profile-card').forEach(card=>{
      const name=(card.querySelector('h3')||{}).textContent;
      const badge=card.querySelector('.pill');
      if(badge&&name) setBadge(badge,STATUS.employees[name.trim()]||'Active');
    });
  }
  applyStatus();
  setInterval(applyStatus,60000);

  let tasks=[],notes=[],decisions=[];
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
  const NAMES={'Ms. NOVA (ED)':'Ms Sara (ED)','Ms. NOVA':'Ms Sara','Ms. AURA (CEO)':'Ms Nora (CEO)','Ms. AURA':'Ms Nora','Mr. ATLAS':'Mr Araf','Ms. PIXEL':'Ms Zara','Ms Jara':'Ms Zara','Mr. NEXUS':'Mr Anveer','MD আল-আমীন':'Mr Hasan Alamin (MD)'};
  function renderStats(){
    const open=tasks.filter(t=>t.status!=='Done').length;
    const done=tasks.filter(t=>t.status==='Done').length;
    const fmt=n=>String(n).padStart(2,'0');
    if($('openTasksStat')) $('openTasksStat').textContent=fmt(open);
    if($('completedStat')) $('completedStat').textContent=fmt(done);
  }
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
    renderStats(); renderTasks(); renderDesks(); renderList($('noteList'),notes,'No meeting notes yet.'); renderList($('decisionList'),decisions,'No decisions yet.');
  }
  loadAll();
})();
