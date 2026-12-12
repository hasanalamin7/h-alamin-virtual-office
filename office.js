// AIVYRA office communication backed by Supabase (free tier)
(function(){
  const SUPABASE_URL='https://rtevxoywkcvbprafkhxr.supabase.co';
  const SUPABASE_KEY='sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a';
  const $=id=>document.getElementById(id);
  let session=null;
  try{ session=JSON.parse(sessionStorage.getItem('aivyra-session')||'null'); }catch(e){}
  function authHeaders(){
    return {apikey:SUPABASE_KEY,Authorization:'Bearer '+((session&&session.access_token)||SUPABASE_KEY),'Content-Type':'application/json'};
  }
  async function api(path,opts){
    const r=await fetch(SUPABASE_URL+'/rest/v1/'+path,Object.assign({headers:Object.assign(authHeaders(),{Prefer:'return=representation'})},opts||{}));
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
  const PEOPLE=['Mr Hasan Alamin','Ms Sara','Ms Nora','Mr Araf','Ms Zara','Mr Anveer','MD','ED','CEO'];
  function attendees(text){
    const found=PEOPLE.filter(p=>text.indexOf(p)>-1);
    return found.length?found.join(', '):'Team meeting';
  }
  function fmtDate(s){
    const d=new Date(s);
    return isNaN(d)?String(s).slice(0,10):d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Qatar'});
  }
  function renderList(el,rows,empty,isNote){
    if(!el) return;
    const q=(($('meetingSearch')||{}).value||'').trim().toLowerCase();
    const shown=q?rows.filter(n=>String(n.text).toLowerCase().indexOf(q)>-1||fmtDate(n.created_at).toLowerCase().indexOf(q)>-1):rows;
    el.innerHTML=shown.length?shown.map(n=>{
      const text=DECISIONS[n.text]||n.text;
      const meta=fmtDate(n.created_at)+(isNote?' · Attendees: '+attendees(String(n.text)):'');
      return '<div class="task-row"><div><b>'+esc(text)+'</b><small>'+esc(meta)+'</small></div></div>';
    }).join(''):'<p class="muted">'+(q?'No matches found.':empty)+'</p>';
  }
  function renderMeetings(){
    renderList($('noteList'),notes,'No meeting notes yet.',true);
    renderList($('decisionList'),decisions,'No decisions yet.',false);
  }
  const LOCKED='<p class="muted">🔒 Internal — please log in to view.</p>';
  function renderLocked(){
    tasks=[]; notes=[]; decisions=[];
    if($('openTasksStat')) $('openTasksStat').textContent='—';
    if($('completedStat')) $('completedStat').textContent='—';
    if($('taskList')) $('taskList').innerHTML=LOCKED;
    if($('noteList')) $('noteList').innerHTML=LOCKED;
    if($('decisionList')) $('decisionList').innerHTML=LOCKED;
    const dl=$('deskList');
    if(dl) dl.innerHTML=DESKS.map(d=>'<div class="desk-card" style="border:2px solid '+d.color+';border-top:8px solid '+d.color+';border-radius:14px;padding:14px"><h3 style="margin:0 0 4px;color:'+d.color+'">'+d.name+'</h3><small>'+d.role+'</small><div style="margin-top:10px" class="muted">🔒 Log in to view pending work</div></div>').join('');
    if($('meetingSearch')) $('meetingSearch').style.display='none';
  }
  async function loadAll(){
    if(!session||!session.access_token){ renderLocked(); return; }
    try{
      tasks=await api('aivyra_tasks?select=*&order=id.asc');
      notes=await api('aivyra_notes?select=*&order=id.desc');
      decisions=await api('aivyra_decisions?select=*&order=id.desc');
    }catch(e){ console.error(e); }
    if($('meetingSearch')) $('meetingSearch').style.display='block';
    renderStats(); renderTasks(); renderDesks(); renderMeetings();
  }

  // ===== LOGIN (Supabase Auth, email + password) =====
  function updateAuthBtn(){
    const b=$('authBtn'); if(!b) return;
    b.innerHTML='<span>⚿</span> '+((session&&session.access_token)?'Logout':'Login');
    b.title=(session&&session.user&&session.user.email)?session.user.email:'';
  }
  async function signIn(email,password){
    const r=await fetch(SUPABASE_URL+'/auth/v1/token?grant_type=password',{
      method:'POST',headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({email:email,password:password})
    });
    const data=await r.json().catch(()=>({}));
    if(!r.ok||!data.access_token) throw new Error(data.error_description||data.msg||'Login failed. Check email and password.');
    session=data;
    sessionStorage.setItem('aivyra-session',JSON.stringify(session));
  }
  async function signOut(){
    try{
      await fetch(SUPABASE_URL+'/auth/v1/logout',{method:'POST',headers:authHeaders()});
    }catch(e){}
    session=null;
    sessionStorage.removeItem('aivyra-session');
  }
  function wireAuth(){
    const panel=$('loginPanel'),btn=$('authBtn');
    if(!panel||!btn) return;
    btn.onclick=async(e)=>{ e.preventDefault();
      if(session&&session.access_token){ await signOut(); updateAuthBtn(); loadAll(); }
      else{ panel.style.display='flex'; const em=$('loginEmail'); if(em) em.focus(); }
    };
    $('loginClose').onclick=()=>{ panel.style.display='none'; };
    panel.addEventListener('click',e=>{ if(e.target===panel) panel.style.display='none'; });
    async function submit(){
      const err=$('loginError'); err.style.display='none';
      const submitBtn=$('loginSubmit'); submitBtn.disabled=true; submitBtn.textContent='Signing in...';
      try{
        await signIn($('loginEmail').value.trim(),$('loginPassword').value);
        $('loginPassword').value='';
        panel.style.display='none';
        updateAuthBtn(); loadAll();
      }catch(e){
        err.textContent=e.message; err.style.display='block';
      }finally{
        submitBtn.disabled=false; submitBtn.textContent='Sign In';
      }
    }
    $('loginSubmit').onclick=submit;
    $('loginPassword').addEventListener('keydown',e=>{ if(e.key==='Enter') submit(); });
    const search=$('meetingSearch');
    if(search) search.addEventListener('input',renderMeetings);
  }
  wireAuth(); updateAuthBtn();
  loadAll();
})();
