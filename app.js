// Wortvogel app logic
const STORAGE_KEY = "duolingo_german_state_v1";

let state = loadState() || {
  user: "Learner",
  userAvatar: null,
  xp: 0,
  gems: 500,
  hearts: 9999,
  maxHearts: 9999,
  streak: 0,
  bestStreak: 0,
  lastPlayDate: null,
  dailyXp: 0,
  dailyDate: null,
  dailyGoalDone: false,
  completedLessons: {},
  lessonProgress: {}, // lessonId -> index
  wordsLearned: 0,
  achievements: {},
  sound: true,
  mic: true,
  dark: false,
  quests: QUESTS.map(q=>({...q})),
};

function loadState(){
  try { const r = localStorage.getItem(STORAGE_KEY); return r?JSON.parse(r):null; } catch(e){return null;}
}
function saveState(){ try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(e){} }

// Helpers
function $(sel,root=document){return root.querySelector(sel);}
function $$(sel,root=document){return [...root.querySelectorAll(sel)];}
function showView(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  $('#view-'+name).classList.add('active');
  $$('.side-item').forEach(i=>i.classList.toggle('active', i.dataset.view===name));
  $$('.bottom-nav a').forEach(a=>a.classList.toggle('active', a.dataset.view===name));
}
function updateTopbar(){
  const lvl = Object.keys(state.completedLessons).length + 1;
  const lv = document.getElementById('levelVal');
  if(lv) lv.textContent = lvl;
  const pv = document.getElementById('progressVal');
  if(pv){ const total = UNITS.reduce((a,u)=>a+u.lessons.length,0); const done = Object.keys(state.completedLessons).length; pv.textContent = Math.round((done/total)*100)+'%'; }
  $('#streakVal').textContent = state.streak;
  $('#gemsVal').textContent = state.gems;
  $('#heartsVal').textContent = state.hearts>=999 ? '∞' : state.hearts;
  $('#avatarBtn').textContent = state.userAvatar || state.user[0].toUpperCase();
}
function speak(text, lang='de-DE'){
  if(!state.sound) return;
  try{
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    // prefer german voice
    const voices = speechSynthesis.getVoices();
    const v = voices.find(v=>v.lang && v.lang.toLowerCase().startsWith('de'));
    if(v) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }catch(e){}
}

// ---------- Navigation ----------
function navigateTo(view){
  showView(view);
  if(view==='leaderboard') renderLeaderboard();
  if(view==='quests') renderQuests();
  if(view==='shop') renderShop();
  if(view==='profile') renderProfile();
  if(view==='grammar') renderGrammar();
  if(view==='chat') renderChat();
  if(view==='dict') renderDict();
  saveResumeState({view});
}
$$('.side-item').forEach(item=>{
  item.addEventListener('click', e=>{
    e.preventDefault();
    navigateTo(item.dataset.view);
  });
});
document.querySelectorAll('.bottom-nav a').forEach(a=>{
  a.addEventListener('click', e=>{ e.preventDefault(); navigateTo(a.dataset.view); });
const bnt = document.getElementById('bottomNavToggle');
if(bnt){ bnt.addEventListener('click', ()=>{
  const nav = document.getElementById('bottomNav');
  nav.classList.toggle('minimized');
  bnt.textContent = nav.classList.contains('minimized') ? '▴' : '▾';
}); }
});
$('#btnMenu').addEventListener('click', ()=>{ document.querySelector('.sidebar').classList.toggle('open'); });

// Practice buttons
document.addEventListener('click', e=>{
  if(e.target.classList && e.target.classList.contains('course-btn') && e.target.textContent.includes('Add course')){
    alert('More courses coming soon! Currently: German.');
  }
  if(e.target.dataset && e.target.dataset.action==='story'){
    openStory();
  }
  if(e.target.dataset && e.target.dataset.action==='flashcards'){
    openFlashcards();
  }
  if(e.target.dataset && e.target.dataset.action==='mixedreview'){
    const all=[]; UNITS.forEach(u=>u.lessons.forEach(l=>all.push(l)));
    startLesson(all[Math.floor(Math.random()*all.length)]);
  }
  if(e.target.dataset && e.target.dataset.action==='placement'){
    startPlacementTest();
  }
  if(e.target.dataset && e.target.dataset.action==='practice'){
    // start a random lesson
    const all = [];
    UNITS.forEach(u=>u.lessons.forEach(l=>all.push(l)));
    const l = all[Math.floor(Math.random()*all.length)];
    startLesson(l);
  }
  if(e.target.dataset && e.target.dataset.action==='reset'){
    if(confirm('Reset all progress?')){ localStorage.removeItem(STORAGE_KEY); location.reload(); }
  }
  if(e.target.dataset && e.target.dataset.action==='toggleSound'){ state.sound=!state.sound; saveState(); alert('Sound: '+(state.sound?'on':'off')); }
  if(e.target.dataset && e.target.dataset.action==='toggleTheme'){
    document.body.classList.toggle('dark');
    state.dark = document.body.classList.contains('dark');
    saveState();
  }
  if(e.target.dataset && e.target.dataset.action==='notify'){
    if('Notification' in window){
      Notification.requestPermission().then(p=>{ if(p==='granted') new Notification('Wortvogel',{body:'Time to practice!'}); });
    } else { alert('Notifications not supported'); }
  }
  if(e.target.dataset && e.target.dataset.action==='toggleMic'){ state.mic=!state.mic; saveState(); alert('Mic: '+(state.mic?'on':'off')); }
  if(e.target.classList && e.target.classList.contains('av-btn')){
    state.avatar = e.target.dataset.av;
    state.user = state.user; // keep name
    // store avatar separately
    state.userAvatar = e.target.dataset.av;
    saveState();
    document.getElementById('profileAvatar').textContent = state.userAvatar;
    document.getElementById('avatarBtn').textContent = state.userAvatar;
    return;
  }
  if(e.target.dataset && e.target.dataset.action==='export'){
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='progress.json'; a.click();
  }
  if(e.target.dataset && e.target.dataset.action==='import'){
    const inp=document.createElement('input'); inp.type='file'; inp.accept='application/json';
    inp.onchange=()=>{ const f=inp.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ try{ const s=JSON.parse(r.result); Object.assign(state,s); saveState(); location.reload(); }catch(e){ alert('Invalid file'); } }; r.readAsText(f); };
    inp.click();
  }
});

// ---------- Learning path ----------
function isLessonUnlocked(lesson){
  const all = [];
  UNITS.forEach(u=>u.lessons.forEach(l=>all.push({unit:u,lesson:l})));
  const idx = all.findIndex(x=>x.lesson.id===lesson.id);
  if(idx===0) return true;
  const prev = all[idx-1].lesson;
  const c = state.completedLessons[prev.id];
  return !!(c && (c===true || (c.crowns>=1)));
}
function renderPath(){
  const container = $('#pathContainer');
  container.innerHTML='';
  // continue CTA
  const all=[];
  UNITS.forEach(u=>u.lessons.forEach(l=>all.push(l)));
  const next = all.find(l=>{
    const comp = state.completedLessons[l.id];
    const done = !!(comp && (comp===true || comp.crowns>=1));
    return !done && isLessonUnlocked(l);
  });
  const cta = document.getElementById('continueCta');
  const btn = document.getElementById('continueLessonBtn');
  if(cta && btn){
    if(next){ cta.hidden=false; btn.onclick=()=>startLesson(next); }
    else { cta.hidden=true; }
  }
  let pathIdx = 0;
  const offsets = [0, 55, 85, 55, 0, -55, -85, -55];
  UNITS.forEach((unit,uIdx)=>{
    const unitOff = offsets[pathIdx % offsets.length];
    const unitNode = document.createElement('div');
    unitNode.className='path-node';
    unitNode.style.setProperty('--xoff', unitOff+'px');
    unitNode.style.transform = `translateX(${unitOff}px)`;
    const uc = document.createElement('div');
    uc.className='path-circle unit';
    uc.textContent = 'Unit '+(uIdx+1);
    uc.style.background = unit.color;
    unitNode.appendChild(uc);
    const ul = document.createElement('div');
    ul.className='path-label';
    ul.textContent = unit.desc;
    unitNode.appendChild(ul);
    const allDone = unit.lessons.every(l=>{ const c=state.completedLessons[l.id]; return !!(c && (c===true || c.crowns>=1)); });
    if(allDone){ uc.innerHTML = '✓'; uc.style.fontSize='32px'; ul.textContent = unit.desc + ' ✓'; }
    const ub = document.createElement('div');
    const ubSide = unitOff >= 0 ? 'left' : 'right';
    ub.className = 'path-bubble ' + ubSide + ' unit-bubble';
    ub.textContent = allDone ? 'Unit complete! Amazing work!' : MOTIVATION_QUOTES[uIdx % MOTIVATION_QUOTES.length];
    unitNode.appendChild(ub);
    container.appendChild(unitNode);
    const line = document.createElement('div'); line.className='path-line';
    const nextOff = offsets[(pathIdx+1) % offsets.length];
    line.style.setProperty('--from', unitOff+'px'); line.style.setProperty('--to', nextOff+'px');
    line.style.transform = `translateX(${(unitOff+nextOff)/2}px) rotate(${(nextOff-unitOff)*0.15}deg)`;
    container.appendChild(line);
    pathIdx++;

    unit.lessons.forEach((lesson,lIdx)=>{
      const off = offsets[pathIdx % offsets.length];
      const node = document.createElement('div');
      node.className='path-node';
      node.style.setProperty('--xoff', off+'px');
      node.style.transform = `translateX(${off}px)`;
      const circle = document.createElement('div');
      circle.className='path-circle';
      const unlocked = isLessonUnlocked(lesson);
      const comp = state.completedLessons[lesson.id];
      const completed = !!(comp && (comp===true || comp.crowns>=1));
      if(completed){ 
        circle.classList.add('done'); 
        const crowns = (comp && comp.crowns) ? comp.crowns : 1;
        circle.innerHTML = '★'.repeat(crowns);
      }
      else if(!unlocked){ circle.classList.add('locked'); circle.innerHTML='&#128274;'; }
      else { circle.classList.add('current'); circle.textContent = (lIdx+1); }
      if(unlocked){
        circle.addEventListener('click', ()=>startLesson(lesson));
      }
      node.appendChild(circle);
      const label = document.createElement('div');
      label.className='path-label';
      label.textContent = lesson.title;
      node.appendChild(label);
      const bubble = document.createElement('div');
      const side = off >= 0 ? 'left' : 'right';
      bubble.className = 'path-bubble ' + side;
      const msg = MOTIVATION_QUOTES[(uIdx*7 + lIdx) % MOTIVATION_QUOTES.length];
      bubble.textContent = msg;
      node.appendChild(bubble);
      container.appendChild(node);
      if(lIdx < unit.lessons.length-1){
        const ln = document.createElement('div'); ln.className='path-line';
        const nOff = offsets[(pathIdx+1) % offsets.length];
        ln.style.transform = `translateX(${(off+nOff)/2}px) rotate(${(nOff-off)*0.15}deg)`;
        container.appendChild(ln);
      }
      pathIdx++;
    });
    if((uIdx+1) % 10 === 0){
      const tOff = offsets[pathIdx % offsets.length];
      const tNode = document.createElement('div');
      tNode.className='path-node';
      tNode.style.transform = `translateX(${tOff}px)`;
      const tc = document.createElement('div');
      tc.className='path-circle test-circle';
      const testId = 'writing_test_u'+(uIdx+1);
      const tDone = !!(state.completedLessons[testId] && (state.completedLessons[testId]===true || state.completedLessons[testId].crowns>=1));
      tc.innerHTML = tDone ? '✓' : '✍';
      if(tDone) tc.classList.add('done'); else tc.classList.add('current');
      tc.addEventListener('click', ()=>startWritingTest(uIdx));
      tNode.appendChild(tc);
      const tl = document.createElement('div'); tl.className='path-label'; tl.textContent = 'Writing Test ' + ((uIdx+1)/10);
      tNode.appendChild(tl);
      const tb = document.createElement('div'); tb.className='path-bubble ' + (tOff>=0?'left':'right') + ' unit-bubble';
      tb.textContent = tDone ? 'Test passed! Great writing!' : 'Time for a writing test!';
      tNode.appendChild(tb);
      container.appendChild(tNode);
      const tln = document.createElement('div'); tln.className='path-line';
      const nOff2 = offsets[(pathIdx+1)%offsets.length];
      tln.style.transform = `translateX(${(tOff+nOff2)/2}px) rotate(${(nOff2-tOff)*0.15}deg)`;
      container.appendChild(tln);
      pathIdx++;
    }
    if(uIdx < UNITS.length-1){
      const ln = document.createElement('div'); ln.className='path-line';
      const cur = offsets[(pathIdx-1+offsets.length)%offsets.length];
      const nxt = offsets[pathIdx % offsets.length];
      ln.style.transform = `translateX(${(cur+nxt)/2}px) rotate(${(nxt-cur)*0.15}deg)`;
      container.appendChild(ln);
    }
  });
}

// ---------- Lesson flow ----------
let currentLesson = null;
let exIndex = 0;
let lessonXp = 0;
let lessonCorrect = 0;
let lessonTotal = 0;
let heartsAtStart = 0;
let currentExercise = null;
let answered = false;
let matchState = null;
let arrangeState = null;
let skipTimer = null;


function buildWritingTest(uIdx){
  const start = Math.max(0, uIdx-9);
  const pool = [];
  for(let i=start;i<=uIdx && i<UNITS.length;i++){
    UNITS[i].lessons.forEach(l=>{
      l.exercises.forEach(ex=>{
        if(ex.type==='translate' && ex.source){
          pool.push({type:'translate', prompt:'Writing test: translate to German', source: ex.source, answer: ex.answer, hint: ex.hint||''});
        } else if(ex.type==='fill' && ex.sentence && ex.answer){
          pool.push({type:'fill', prompt:'Writing test: complete the sentence', sentence: ex.sentence, answer: ex.answer});
        } else if(ex.type==='speak' && ex.target){
          pool.push({type:'translate', prompt:'Writing test: write this in German', source: 'Write: ' + ex.target, answer:[ex.target, ex.target.toLowerCase()]});
        }
      });
    });
  }
  // unique by source/sentence
  const seen=new Set();
  const uniq=pool.filter(x=>{ const k=(x.source||x.sentence||'')+'|'+(x.answer||''); if(seen.has(k)) return false; seen.add(k); return true; });
  const pick = uniq.sort(()=>Math.random()-0.5).slice(0,8);
  return pick.length ? pick : [{type:'translate',prompt:'Writing test',source:'Hello',answer:['Hallo']}];
}
function startWritingTest(uIdx){
  const id = 'writing_test_u'+(uIdx+1);
  const lesson = { id, title:`Writing Test (Units ${Math.max(1,uIdx-8)}-${uIdx+1})`, exercises: buildWritingTest(uIdx), isWritingTest:true, unitIndex:uIdx };
  startLesson(lesson);
}
function startLesson(lesson){
  let exercises = [...lesson.exercises];
  const unitIdx = UNITS.findIndex(u=>u.lessons.some(l=>l.id===lesson.id));
  if(!lesson.isWritingTest && unitIdx > 0){
    const prevUnit = UNITS[unitIdx-1];
    const prevLesson = prevUnit.lessons[prevUnit.lessons.length-1];
    const review = prevLesson.exercises.slice(0,2).map(e=>({...e, prompt: (e.prompt||'')+' (review)'}));
    exercises = [...review, ...exercises];
  }
  currentLesson = {...lesson, exercises};
  exIndex = 0;
  lessonXp = 0;
  lessonCorrect = 0;
  lessonTotal = currentLesson.exercises.length;
  heartsAtStart = state.hearts;
  answered = false;
  $('#lessonOverlay').hidden = false;
  document.body.classList.add('lesson-open');
  updateLessonProgress();
  $('#lessonHearts').textContent = state.hearts>=999 ? '∞' : state.hearts;
  renderExercise();
  saveResumeState({view:'learn', lessonId: lesson.id, exIndex: 0});
}

function endLesson(){
  clearSkipTimer();
  $('#lessonOverlay').hidden = true;
  document.body.classList.remove('lesson-open');
  // mark completed if finished all
  if(exIndex >= currentLesson.exercises.length){
    const prev = state.completedLessons[currentLesson.id];
    const crowns = (prev && prev.crowns) ? prev.crowns : 0;
    state.completedLessons[currentLesson.id] = { crowns: Math.min(5, crowns+1) };
    state.xp += lessonXp;
    state.dailyXp = (state.dailyXp||0) + lessonXp;
    state.gems += 5;
    state.wordsLearned += Math.min(lessonTotal, 8);
    updateQuests('lesson');
    // streak
    updateStreak();
    state.lastResume = { ...(state.lastResume||{}), lessonId: null, exIndex: 0, view:'learn' };
    saveState();
    showResult();
  } else {
    saveResumeState({view:'learn', lessonId: currentLesson?.id, exIndex});
  }
  renderPath();
  updateTopbar();
  updateDailyGoal();
}

function updateStreak(){
  const today = new Date().toDateString();
  if(state.lastPlayDate !== today){
    const yesterday = new Date(Date.now()-86400000).toDateString();
    if(state.lastPlayDate === yesterday){ state.streak += 1; }
    else { if(state.lastPlayDate!==null) state.streak = 0; state.streak = Math.max(1, state.streak); }
    state.lastPlayDate = today;
    if(state.streak > (state.bestStreak||0)) state.bestStreak = state.streak;
    if([7,30,100,365].includes(state.streak)){ showConfetti(); alert('Streak milestone: '+state.streak+' days! 🔥'); }
  }
  if(state.dailyDate !== today){ state.dailyXp = 0; state.dailyDate = today; }
}
function updateDailyGoal(){
  const goal = 50;
  const pct = Math.min(100, (state.dailyXp/goal)*100);
  const fill = document.getElementById('dailyFill');
  if(fill) fill.style.width = pct+'%';
  const txt = document.getElementById('dailyText');
  if(txt) txt.textContent = state.dailyXp+' / '+goal+' XP';
  if(state.dailyXp>=goal && !state.dailyGoalDone){
    state.dailyGoalDone = true; saveState(); showConfetti();
  }
  if(state.dailyDate !== new Date().toDateString()){ state.dailyGoalDone = false; }
}

function updateLessonProgress(){
  const pct = (exIndex / currentLesson.exercises.length)*100;
  $('#lessonProgress').style.width = pct+'%';
}


function clearSkipTimer(){ if(skipTimer){ clearTimeout(skipTimer); skipTimer=null; } const b=document.getElementById('skipBtn'); if(b) b.hidden=true; }
function startSkipTimer(){
  clearSkipTimer();
  skipTimer = setTimeout(()=>{ const b=document.getElementById('skipBtn'); if(b && !answered) b.hidden=false; }, 60000);
}
function renderExercise(){
  clearSkipTimer();
  answered = false;
  $('#lessonFeedback').textContent='';
  $('#lessonFeedback').className='feedback';
  $('#checkBtn').hidden = false;
  $('#checkBtn').disabled = true;
  $('#continueBtn').hidden = true;
  const ex = currentLesson.exercises[exIndex];
  currentExercise = ex;
  const body = $('#lessonBody');
  body.innerHTML = '';
  updateLessonProgress();

  switch(ex.type){
    case 'mc': renderMC(ex,body); break;
    case 'translate': renderTranslate(ex,body); break;
    case 'listen': renderListen(ex,body); break;
    case 'speak': renderSpeak(ex,body); break;
    case 'match': renderMatch(ex,body); break;
    case 'arrange': renderArrange(ex,body); break;
    case 'fill': renderFill(ex,body); break;
  }
  startSkipTimer();
}


function getWordGloss(word){
  if(!word) return null;
  const clean = word.toLowerCase().replace(/[?.,!]/g,'').trim();
  if(!clean) return null;
  const map = {
    ich:'I', du:'you', er:'he', sie:'she/they', es:'it', wir:'we', ihr:'you(pl)', bin:'am', bist:'are', ist:'is', sind:'are', seid:'are',
    ein:'a', eine:'a', einen:'a', einem:'a', einer:'a', der:'the', die:'the', das:'the', den:'the', dem:'the',
    nicht:'not', und:'and', oder:'or', aber:'but', ja:'yes', nein:'no', wie:'how', was:'what', wo:'where', wer:'who',
    geht:'goes', gut:'good', mir:'me/to me', es:'it', heisse:'am called', heisst:'is called', komme:'come', aus:'from', wohne:'live', in:'in'
  };
  if(map[clean]) return map[clean];
  if(typeof DICTIONARY !== 'undefined'){
    const f = DICTIONARY.find(([de])=>de.toLowerCase()===clean);
    if(f) return f[1];
  }
  return null;
}
function getExerciseHint(ex){
  if(!ex) return '';
  if(ex.meaning) return ex.meaning;
  if(ex.hint) return ex.hint;
  if(ex.source) return 'Meaning: ' + ex.source;
  if(ex.type==='arrange' && Array.isArray(ex.answer)){
    const gloss = ex.answer.map(w=>{ const g=getWordGloss(w); return g ? `${w}=${g}` : null; }).filter(Boolean);
    if(gloss.length) return 'Word hint: ' + gloss.join(', ');
    return 'Arrange to form the correct German sentence.';
  }
  if(ex.type==='speak' && ex.target){
    const gloss = ex.target.split(/\s+/).map(w=>{ const g=getWordGloss(w); return g ? `${w}=${g}` : null; }).filter(Boolean);
    if(gloss.length) return 'Meaning hint: ' + gloss.join(', ');
  }
  if(ex.type==='fill' && ex.sentence){
    const gloss = ex.sentence.split(/\s+/).map(w=>{ const g=getWordGloss(w); return g ? `${w}=${g}` : null; }).filter(Boolean);
    if(gloss.length) return 'Hint: ' + gloss.slice(0,8).join(', ');
  }
  if(ex.type==='listen' && ex.audioText){
    const gloss = ex.audioText.split(/\s+/).map(w=>{ const g=getWordGloss(w); return g ? `${w}=${g}` : null; }).filter(Boolean);
    if(gloss.length) return 'Meaning hint: ' + gloss.join(', ');
  }
  return '';
}
function renderMC(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Select the correct answer';
  body.appendChild(title);
  if(ex.question){
    const q = document.createElement('div'); q.className='word-card'; q.textContent = ex.question;
    // add speaker if it's a word
    const sp = document.createElement('button'); sp.className='speaker-btn'; sp.innerHTML='&#128266;';
    sp.onclick = ()=>speak(ex.question); q.appendChild(sp);
    body.appendChild(q);
  }
  const choices = document.createElement('div'); choices.className='choices';
  // shuffle
  const shuffled = [...ex.choices].sort(()=>Math.random()-0.5);
  shuffled.forEach(c=>{
    const btn = document.createElement('button');
    btn.className='choice';
    btn.textContent = c;
    btn.dataset.val = c;
    btn.addEventListener('click', ()=>{
      if(answered) return;
      $$('.choice',choices).forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      $('#checkBtn').disabled = false;
    });
    choices.appendChild(btn);
  });
  body.appendChild(choices);
}

function renderTranslate(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Translate this sentence';
  body.appendChild(title);
  const src = document.createElement('div'); src.className='word-card'; src.textContent = ex.source;
  const sp = document.createElement('button'); sp.className='speaker-btn'; sp.innerHTML='&#128266;';
  sp.onclick = ()=>speak(ex.source,'en-US'); src.appendChild(sp);
  body.appendChild(src);
  if(ex.hint){ const h=document.createElement('div'); h.className='ex-sub'; h.textContent='Hint: '+ex.hint; body.appendChild(h);}
  const input = document.createElement('input'); input.className='text-input'; input.id='answerInput'; input.placeholder='Type in German...';
  input.addEventListener('input', ()=>{ $('#checkBtn').disabled = input.value.trim()===''; });
  input.addEventListener('keydown', e=>{ if(e.key==='Enter' && !$('#checkBtn').disabled) $('#checkBtn').click(); });
  body.appendChild(input);
  addAccents(input);
  setTimeout(()=>input.focus(),100);
}

function renderListen(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Type what you hear';
  body.appendChild(title);
  const hint = getExerciseHint(ex); if(hint){ const h=document.createElement('div'); h.className='ex-sub'; h.style.marginBottom='8px'; h.textContent = hint; body.appendChild(h); }
  const play = document.createElement('button'); play.className='mic-btn'; play.style.background='var(--blue)'; play.innerHTML='&#128266;';
  play.onclick = ()=>speak(ex.audioText);
  const slow = document.createElement('button'); slow.className='speaker-btn'; slow.textContent='🐢'; slow.title='Slow';
  slow.onclick = ()=>{ const u=new SpeechSynthesisUtterance(ex.audioText); u.lang='de-DE'; u.rate=0.5; speechSynthesis.speak(u); };
  const wrap = document.createElement('div'); wrap.style.textAlign='center'; wrap.appendChild(play); wrap.appendChild(slow);
  body.appendChild(wrap);
  const input = document.createElement('input'); input.className='text-input'; input.id='answerInput'; input.placeholder='Type what you hear...';
  input.addEventListener('input', ()=>{ $('#checkBtn').disabled = input.value.trim()===''; });
  input.addEventListener('keydown', e=>{ if(e.key==='Enter' && !$('#checkBtn').disabled) $('#checkBtn').click(); });
  body.appendChild(input);
  addAccents(input);
  setTimeout(()=>{ speak(ex.audioText); input.focus(); },400);
}

function renderSpeak(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Say this out loud';
  body.appendChild(title);
  const hint = getExerciseHint(ex); if(hint){ const h=document.createElement('div'); h.className='ex-sub'; h.style.marginBottom='8px'; h.textContent = hint; body.appendChild(h); }
  const target = document.createElement('div'); target.className='speak-target'; target.textContent = ex.target;
  body.appendChild(target);
  const sp = document.createElement('button'); sp.className='speaker-btn'; sp.style.margin='0 auto 12px'; sp.innerHTML='&#128266;';
  sp.onclick = ()=>speak(ex.target);
  const wrap = document.createElement('div'); wrap.style.textAlign='center'; wrap.appendChild(sp);
  body.appendChild(wrap);
  const mic = document.createElement('button'); mic.className='mic-btn'; mic.innerHTML='&#127908;'; mic.id='micBtn';
  const spoken = document.createElement('div'); spoken.className='spoken-text'; spoken.id='spokenText'; spoken.textContent='Tap the microphone and speak';
  body.appendChild(mic);
  body.appendChild(spoken);

  // Always provide type fallback (important on mobile)
  const fallbackWrap = document.createElement('div'); fallbackWrap.style.marginTop='10px';
  const typeBtn = document.createElement('button'); typeBtn.className='btn ghost'; typeBtn.type='button'; typeBtn.textContent='Type instead';
  const inp = document.createElement('input'); inp.className='text-input'; inp.id='answerInput'; inp.placeholder='Type the sentence...'; inp.style.display='none'; inp.style.marginTop='8px';
  inp.addEventListener('input', ()=>{ $('#spokenText').textContent = inp.value; $('#checkBtn').disabled = inp.value.trim()===''; });
  typeBtn.onclick = ()=>{ inp.style.display = inp.style.display==='none' ? 'block' : 'none'; if(inp.style.display==='block') inp.focus(); };
  fallbackWrap.appendChild(typeBtn); fallbackWrap.appendChild(inp);
  body.appendChild(fallbackWrap);

  let rec = null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(SR){
    rec = new SR();
    rec.lang = 'de-DE';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e)=>{
      let txt = '';
      for(let i=0;i<e.results.length;i++){ txt += (e.results[i][0]?.transcript||''); }
      txt = txt.trim();
      if(txt){ $('#spokenText').textContent = txt; $('#checkBtn').disabled = false; }
    };
    rec.onerror = ()=>{ mic.classList.remove('listening'); $('#spokenText').textContent = 'Mic not detected. You can type instead.'; inp.style.display='block'; };
    rec.onend = ()=>{ mic.classList.remove('listening'); };
  }

  mic.addEventListener('click', async ()=>{
    if(!state.mic){ alert('Microphone disabled in settings.'); return; }
    // ensure permission prompt on mobile
    try{ if(navigator.mediaDevices?.getUserMedia){ await navigator.mediaDevices.getUserMedia({audio:true}); } }catch(e){ /* ignore, SR may still prompt */ }
    if(!rec){
      $('#spokenText').textContent = 'Speech recognition not supported here. Type instead.';
      inp.style.display='block'; inp.focus(); return;
    }
    mic.classList.add('listening');
    $('#spokenText').textContent = 'Listening...';
    try{ rec.start(); }catch(e){ try{ rec.stop(); setTimeout(()=>{ try{ rec.start(); }catch(_){} },200); }catch(_){} }
  });
  mic._rec = rec;
  $('#checkBtn').disabled = true;
}

function renderMatch(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Match the pairs';
  body.appendChild(title);
  const grid = document.createElement('div'); grid.className='match-grid';
  const leftCol = document.createElement('div'); leftCol.className='match-col';
  const rightCol = document.createElement('div'); rightCol.className='match-col';
  // prepare
  const pairs = ex.pairs;
  const leftItems = pairs.map(p=>p[0]).sort(()=>Math.random()-0.5);
  const rightItems = pairs.map(p=>p[1]).sort(()=>Math.random()-0.5);
  matchState = {pairs, selectedLeft:null, selectedRight:null, matched:0, leftMap:{}, rightMap:{}};
  pairs.forEach(p=>{ matchState.leftMap[p[0]]=p[1]; matchState.rightMap[p[1]]=p[0]; });

  leftItems.forEach(val=>{
    const item = document.createElement('button'); item.className='match-item'; item.textContent=val; item.dataset.side='left'; item.dataset.val=val;
    item.addEventListener('click', ()=>handleMatchClick(item,'left'));
    leftCol.appendChild(item);
  });
  rightItems.forEach(val=>{
    const item = document.createElement('button'); item.className='match-item'; item.textContent=val; item.dataset.side='right'; item.dataset.val=val;
    item.addEventListener('click', ()=>handleMatchClick(item,'right'));
    rightCol.appendChild(item);
  });
  grid.appendChild(leftCol); grid.appendChild(rightCol);
  body.appendChild(grid);
  $('#checkBtn').disabled = true;
  $('#checkBtn').hidden = false;
}

function handleMatchClick(item, side){
  if(item.classList.contains('matched')) return;
  if(side==='left'){
    // clear previous selection in left
    $$('.match-item.selected', item.parentElement.parentElement).forEach(x=>{ if(x.dataset.side==='left') x.classList.remove('selected');});
    item.classList.add('selected');
    matchState.selectedLeft = item;
  } else {
    $$('.match-item.selected', item.parentElement.parentElement).forEach(x=>{ if(x.dataset.side==='right') x.classList.remove('selected');});
    item.classList.add('selected');
    matchState.selectedRight = item;
  }
  // if both selected, evaluate
  if(matchState.selectedLeft && matchState.selectedRight){
    const l = matchState.selectedLeft.dataset.val;
    const r = matchState.selectedRight.dataset.val;
    if(matchState.leftMap[l] === r){
      // match
      matchState.selectedLeft.classList.remove('selected'); matchState.selectedLeft.classList.add('matched');
      matchState.selectedRight.classList.remove('selected'); matchState.selectedRight.classList.add('matched');
      matchState.matched++;
      if(matchState.matched === matchState.pairs.length){
        $('#checkBtn').disabled = false;
      }
    } else {
      // wrong flash
      matchState.selectedLeft.classList.add('wrong-flash');
      matchState.selectedRight.classList.add('wrong-flash');
      setTimeout(()=>{
        matchState.selectedLeft.classList.remove('wrong-flash','selected');
        matchState.selectedRight.classList.remove('wrong-flash','selected');
      },600);
      // lose a heart? no, just feedback
    }
    matchState.selectedLeft = null;
    matchState.selectedRight = null;
  }
}

function renderArrange(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Arrange the words';
  body.appendChild(title);
  const hint = getExerciseHint(ex); if(hint){ const h=document.createElement('div'); h.className='ex-sub'; h.style.marginBottom='8px'; h.textContent = hint; body.appendChild(h); }
  const bank = document.createElement('div'); bank.className='arrange-bank'; bank.id='arrangeBank';
  const answer = document.createElement('div'); answer.className='arrange-answer'; answer.id='arrangeAnswer';
  body.appendChild(answer);
  body.appendChild(bank);
  arrangeState = {words:[...ex.words], chosen:[]};
  // shuffle bank
  const shuffled = [...ex.words].sort(()=>Math.random()-0.5);
  shuffled.forEach(w=>{
    const tile = document.createElement('button'); tile.className='tile'; tile.textContent=w;
    tile.addEventListener('click', ()=>moveTile(tile,w,'bank'));
    bank.appendChild(tile);
  });
  $('#checkBtn').disabled = true;
}

function moveTile(tile, word, from){
  if(from==='bank'){
    // move to answer
    const answer = $('#arrangeAnswer');
    const t = document.createElement('button'); t.className='tile'; t.textContent=word;
    t.addEventListener('click', ()=>moveTile(t,word,'answer'));
    answer.appendChild(t);
    tile.remove();
    arrangeState.chosen.push(word);
  } else {
    // move back to bank
    const bank = $('#arrangeBank');
    const t = document.createElement('button'); t.className='tile'; t.textContent=word;
    t.addEventListener('click', ()=>moveTile(t,word,'bank'));
    bank.appendChild(t);
    tile.remove();
    const idx = arrangeState.chosen.lastIndexOf(word);
    if(idx>-1) arrangeState.chosen.splice(idx,1);
  }
  $('#checkBtn').disabled = arrangeState.chosen.length===0;
}

function renderFill(ex,body){
  const title = document.createElement('div'); title.className='ex-title'; title.textContent = ex.prompt || 'Complete the sentence';
  body.appendChild(title);
  const hint = getExerciseHint(ex); if(hint){ const h=document.createElement('div'); h.className='ex-sub'; h.style.marginBottom='8px'; h.textContent = hint; body.appendChild(h); }
  const sent = document.createElement('div'); sent.className='word-card'; sent.textContent = ex.sentence;
  body.appendChild(sent);
  const input = document.createElement('input'); input.className='text-input'; input.id='answerInput'; input.placeholder='Missing word...';
  input.addEventListener('input', ()=>{ $('#checkBtn').disabled = input.value.trim()===''; });
  input.addEventListener('keydown', e=>{ if(e.key==='Enter' && !$('#checkBtn').disabled) $('#checkBtn').click(); });
  body.appendChild(input);
  addAccents(input);
  setTimeout(()=>input.focus(),100);
}

// ---------- Check logic ----------
$('#checkBtn').addEventListener('click', ()=>{
  if(answered) return;
  const ex = currentExercise;
  let correct = false;
  if(ex.type==='mc'){
    const sel = $('.choice.selected', $('#lessonBody'));
    if(!sel) return;
    const val = sel.dataset.val;
    correct = (val === ex.answer);
    // color
    $$('.choice', $('#lessonBody')).forEach(c=>{
      c.classList.add('disabled');
      if(c.dataset.val===ex.answer) c.classList.add('correct');
      if(c===sel && !correct) c.classList.add('wrong');
    });
  } else if(ex.type==='translate'){
    const val = $('#answerInput').value.trim().toLowerCase();
    const answers = (Array.isArray(ex.answer)?ex.answer:[ex.answer]).map(a=>a.toLowerCase().trim());
    correct = answers.includes(val) || answers.some(a=>normalize(a)===normalize(val));
  } else if(ex.type==='listen'){
    const val = $('#answerInput').value.trim().toLowerCase();
    const answers = (Array.isArray(ex.answer)?ex.answer:[ex.answer]).map(a=>a.toLowerCase().trim());
    correct = answers.includes(val) || answers.some(a=>normalize(a)===normalize(val));
  } else if(ex.type==='fill'){
    const val = $('#answerInput').value.trim().toLowerCase();
    correct = val === ex.answer.toLowerCase().trim();
  } else if(ex.type==='arrange'){
    correct = JSON.stringify(arrangeState.chosen) === JSON.stringify(ex.answer);
    // color tiles? just feedback
  } else if(ex.type==='speak'){
    const spoken = $('#spokenText').textContent.trim();
    if(spoken.trim().length>2) correct = true;
  } else if(ex.type==='match'){
    correct = (matchState && matchState.matched === matchState.pairs.length);
  }
  answered = true;
  clearSkipTimer();
  if(correct){
    lessonCorrect++;
    lessonXp += 10;
    if(currentExercise.type==='speak'){
      const sq = state.quests.find(q=>q.title.startsWith('Speak'));
      if(sq){ sq.progress=Math.min(sq.total,sq.progress+1); if(sq.progress>=sq.total){ state.gems+=sq.reward; } }
    }
    state.consecCorrect = (state.consecCorrect||0)+1;
    if(state.consecCorrect===3 || state.consecCorrect===5 || state.consecCorrect===10){
      showEncouragement(state.consecCorrect);
    }
    showFeedback(true, getCorrectAnswer(ex));
    $('#checkBtn').disabled = true;
    $('#checkBtn').hidden = true;
    $('#retryBtn').hidden = true;
    $('#continueBtn').hidden = false;
  } else {
    state.consecCorrect = 0;
    const ans = getCorrectAnswer(ex);
    state.mistakes = state.mistakes || [];
    state.mistakes.push({prompt: ex.prompt||ex.sentence||ex.word||ex.target||'', answer: ans, ts: Date.now()});
    if(state.mistakes.length>50) state.mistakes = state.mistakes.slice(-50);
    saveState();
    if(!ex._requeued && currentLesson){
      const copy = JSON.parse(JSON.stringify(ex));
      copy._requeued = true;
      copy.prompt = (copy.prompt||'') + ' (practice again)';
      const insertAt = Math.min(currentLesson.exercises.length, exIndex + 2 + Math.floor(Math.random()*2));
      currentLesson.exercises.splice(insertAt, 0, copy);
      lessonTotal = currentLesson.exercises.length;
      updateLessonProgress();
    }
    showFeedback(false, ans);
    $('#checkBtn').disabled = true;
    $('#checkBtn').hidden = true;
    $('#continueBtn').hidden = true;
    $('#retryBtn').hidden = false;
  }
  // disable inputs
  const inp = $('#answerInput'); if(inp) inp.disabled=true;
  $$('.choice', $('#lessonBody')).forEach(c=>c.classList.add('disabled'));
});

function addAccents(input){
  if(!input) return;
  const wrap = document.createElement('div'); wrap.style.display='flex'; wrap.style.gap='6px'; wrap.style.marginTop='8px';
  ['ä','ö','ü','ß','Ä','Ö','Ü'].forEach(ch=>{
    const b = document.createElement('button'); b.className='btn ghost'; b.style.padding='4px 10px'; b.textContent=ch;
    b.addEventListener('click', ()=>{ const pos=input.selectionStart||input.value.length; input.value = input.value.slice(0,pos)+ch+input.value.slice(pos); input.focus(); input.selectionStart=input.selectionEnd=pos+1; input.dispatchEvent(new Event('input')); });
    wrap.appendChild(b);
  });
  input.parentElement.appendChild(wrap);
}
function normalize(s){ return s.toLowerCase().replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim(); }

function getCorrectAnswer(ex){
  if(ex.type==='mc') return ex.answer;
  if(ex.type==='translate' || ex.type==='listen') return Array.isArray(ex.answer)?ex.answer[0]:ex.answer;
  if(ex.type==='fill') return ex.answer;
  if(ex.type==='arrange') return ex.answer.join(' ');
  if(ex.type==='speak') return ex.target;
  return '';
}

function playSound(type){
  if(!state.sound) return;
  try{
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if(type==='correct'){ o.frequency.value=880; g.gain.value=0.15; }
    else if(type==='wrong'){ o.frequency.value=220; g.gain.value=0.15; }
    else { o.frequency.value=660; g.gain.value=0.1; }
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+0.25);
    o.stop(ctx.currentTime+0.25);
  }catch(e){}
}
function showFeedback(correct, answer){
  const fb = $('#lessonFeedback');
  if(correct){
    fb.textContent = 'Correct! 🎉';
    fb.className = 'feedback correct';
    playSound('correct');
    if(navigator.vibrate) navigator.vibrate(50);
  } else {
    fb.textContent = 'Incorrect. Answer: ' + (answer||'');
    fb.className = 'feedback wrong';
    playSound('wrong');
    if(navigator.vibrate) navigator.vibrate([100,50,100]);
  }
}

$('#continueBtn').addEventListener('click', ()=>{
  exIndex++;
  if(exIndex >= currentLesson.exercises.length){
    endLesson();
  } else {
    renderExercise();
    saveResumeState({view:'learn', lessonId: currentLesson?.id, exIndex});
  }
});
$('#skipBtn').addEventListener('click', ()=>{
  clearSkipTimer();
  answered = true;
  state.consecCorrect = 0;
  showFeedback(false, getCorrectAnswer(currentExercise));
  $('#skipBtn').hidden = true;
  $('#checkBtn').hidden = true;
  $('#retryBtn').hidden = true;
  $('#continueBtn').hidden = false;
  const inp = $('#answerInput'); if(inp) inp.disabled=true;
  $$('.choice', $('#lessonBody')).forEach(c=>c.classList.add('disabled'));
});
$('#retryBtn').addEventListener('click', ()=>{
  // re-render same exercise
  renderExercise();
});

$('#lessonClose').addEventListener('click', ()=>{
  if(confirm('Quit lesson? Progress will be lost.')) { $('#lessonOverlay').hidden=true; document.body.classList.remove('lesson-open'); }
});

// ---------- Result modal ----------
function showEncouragement(n){
  const msgs = {
    3: "Nice! 3 in a row. Many learners struggle here — you're doing great!",
    5: "5 in a row! You're ahead of most learners.",
    10: "10 in a row! Incredible. You're on fire! 🔥",
  };
  const bubble = document.getElementById('duoBubble');
  if(bubble){ bubble.textContent = msgs[n]; bubble.hidden = false; setTimeout(()=>{ bubble.hidden=true; }, 4000); }
}
function showConfetti(){
  const colors = ['#58CC02','#FFC800','#1CB0F6','#FF4B4B','#CE82FF'];
  for(let i=0;i<40;i++){
    const p = document.createElement('div');
    p.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-10px;width:8px;height:8px;background:${colors[i%colors.length]};border-radius:50%;z-index:300;pointer-events:none;`;
    document.body.appendChild(p);
    const dur = 1500+Math.random()*1000;
    p.animate([{transform:'translateY(0) rotate(0deg)',opacity:1},{transform:`translateY(100vh) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:dur,easing:'cubic-bezier(.2,.8,.2,1)'});
    setTimeout(()=>p.remove(), dur);
  }
}
function showResult(){
  showConfetti();
  const acc = lessonTotal>0 ? Math.round((lessonCorrect/lessonTotal)*100) : 100;
  $('#resultXp').textContent = '+'+lessonXp+' XP';
  $('#resultAccuracy').textContent = acc+'%';
  $('#resultOwl').innerHTML = '<svg viewBox="0 0 64 64" width="80" height="80"><use href="#duo"/></svg>';
  $('#resultModal').hidden = false;
}
$('#resultContinue').addEventListener('click', ()=>{ $('#resultModal').hidden=true; });

// ---------- Leaderboard ----------
function renderLeaderboard(){
  const table = $('#lbTable');
  table.innerHTML='';
  const tr = document.createElement('tr'); tr.classList.add('me');
  tr.innerHTML = `<td class="rank">1</td><td class="name"><span style="font-size:24px">${state.userAvatar||state.user[0].toUpperCase()}</span> ${state.user} (you)</td><td class="xp">${state.xp} XP</td>`;
  table.appendChild(tr);
  const note = document.createElement('tr');
  note.innerHTML = `<td colspan="3" style="text-align:center;color:var(--text-light);font-weight:700;">You're #1 — keep going! 💪</td>`;
  table.appendChild(note);
}

// ---------- Quests ----------
function renderQuests(){
  const list = $('#questsList');
  list.innerHTML='';
  state.quests.forEach(q=>{
    const pct = Math.min(100, (q.progress/q.total)*100);
    const card = document.createElement('div'); card.className='quest-card';
    card.innerHTML = `<div class="quest-icon">${q.icon}</div><div class="quest-info"><div class="quest-title">${q.title}</div><div class="quest-desc">${q.desc}</div><div class="quest-bar"><div class="quest-fill" style="width:${pct}%"></div></div></div><div class="quest-reward">+${q.reward} &#128142;</div>`;
    list.appendChild(card);
  });
}
function updateQuests(type){
  // increment xp quest
  const xpq = state.quests.find(q=>q.title.startsWith('Earn'));
  if(xpq){ xpq.progress = Math.min(xpq.total, xpq.progress + lessonXp); if(xpq.progress>=xpq.total){ state.gems+=xpq.reward; xpq.progress=xpq.total;} }
  const lq = state.quests.find(q=>q.title.startsWith('Complete'));
  if(lq){ lq.progress = Math.min(lq.total, lq.progress+1); if(lq.progress>=lq.total){ state.gems+=lq.reward; } }
  saveState();
}

// ---------- Shop ----------
function renderShop(){
  const grid = $('#shopGrid');
  grid.innerHTML='';
  SHOP.forEach(item=>{
    const card = document.createElement('div'); card.className='shop-card';
    card.innerHTML = `<div class="sc-icon">${item.icon}</div><h3>${item.name}</h3><p>${item.desc}</p><div class="price">${item.price} &#128142;</div>`;
    const btn = document.createElement('button'); btn.className='btn primary'; btn.textContent='Buy';
    btn.addEventListener('click', ()=>{
      if(state.gems < item.price){ alert('Not enough gems'); return; }
      state.gems -= item.price;
      if(item.type==='hearts'){ state.hearts = state.maxHearts; }
      if(item.type==='freeze'){ alert('Streak freeze activated!'); }
      if(item.type==='gems'){ state.gems += 500; }
      if(item.type==='xpboost'){ alert('XP Boost activated for 1 hour!'); state.xpBoost = true; }
      if(item.type==='skip'){ alert('Level skip token added!'); state.skips = (state.skips||0)+1; }
      if(item.type==='voice'){ alert('New voice pack unlocked!'); }
      saveState(); updateTopbar(); renderShop();
    });
    card.appendChild(btn);
    grid.appendChild(card);
  });
}

// ---------- Profile ----------
function renderProfile(){
  $('#profileName').textContent = state.user;
  $('#profileAvatar').textContent = state.userAvatar || state.user[0].toUpperCase();
  const ni = $('#nameInput');
  if(ni){ ni.value = state.user; ni.onchange = ()=>{ if(ni.value.trim()){ state.user=ni.value.trim(); saveState(); updateTopbar(); renderProfile(); } }; }
  $('#pXp').textContent = state.xp;
  $('#pStreak').textContent = state.streak;
  $('#pLessons').textContent = Object.keys(state.completedLessons).length;
  $('#pWords').textContent = state.wordsLearned;
  const pb = document.getElementById('pBest');
  if(pb) pb.textContent = state.bestStreak || 0;
  // week grid
  const wg = $('#weekGrid');
  if(wg){
    wg.innerHTML='';
    const days = ['S','M','T','W','T','F','S'];
    const today = new Date().getDay();
    for(let i=0;i<7;i++){
      const d = document.createElement('div'); d.className='week-day'+(i===today?' active':''); d.textContent = days[i];
      wg.appendChild(d);
    }
  }
  const ach = $('#achGrid');
  ach.innerHTML='';
  ACHIEVEMENTS.forEach(a=>{
    let unlocked = a.unlocked;
    if(a.name==='First Lesson') unlocked = Object.keys(state.completedLessons).length>0;
    if(a.name==='100 XP') unlocked = state.xp>=100;
    if(a.name==='3 Day Streak') unlocked = state.streak>=3;
    if(a.name==='5 Lessons') unlocked = Object.keys(state.completedLessons).length>=5;
    if(a.name==='Perfect Score') unlocked = state.consecCorrect>=10;
    if(a.name==='Gem Collector') unlocked = state.gems>=1000;
    if(a.name==='Speaker') unlocked = (state.quests.find(q=>q.title.startsWith('Speak'))?.progress||0)>=5;
    if(a.name==='Top 10') unlocked = state.xp>=500;
    const card = document.createElement('div'); card.className='ach-card '+(unlocked?'unlocked':'');
    card.innerHTML = `<div class="ach-icon">${a.icon}</div><div class="ach-name">${a.name}</div>`;
    ach.appendChild(card);
  });
}

// ---------- Stories ----------
function openStory(){
  const story = STORIES[Math.floor(Math.random()*STORIES.length)];
  $('#storyTitle').textContent = story.title;
  const linesDiv = $('#storyLines');
  linesDiv.innerHTML = '';
  story.lines.forEach(l=>{
    const row = document.createElement('div'); row.style.margin='8px 0';
    row.innerHTML = `<div style="font-weight:800;">${l.de}</div><div style="color:var(--text-light);font-size:14px;">${l.en}</div>`;
    const sp = document.createElement('button'); sp.className='speaker-btn'; sp.innerHTML='&#128266;'; sp.style.marginLeft='8px';
    sp.onclick = ()=>speak(l.de); row.appendChild(sp);
    linesDiv.appendChild(row);
  });
  $('#storyQuestion').textContent = story.question;
  const choices = $('#storyChoices'); choices.innerHTML='';
  story.choices.forEach(c=>{
    const btn = document.createElement('button'); btn.className='choice'; btn.textContent=c;
    btn.addEventListener('click', ()=>{
      $$('.choice',choices).forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      const correct = c===story.answer;
      $$('.choice',choices).forEach(b=>{
        b.classList.add('disabled');
        if(b.textContent===story.answer) b.classList.add('correct');
        if(b===btn && !correct) b.classList.add('wrong');
      });
      const fb = $('#storyFeedback');
      fb.textContent = correct ? 'Correct! 🎉' : 'Incorrect. Answer: '+story.answer;
      fb.className = 'feedback '+(correct?'correct':'wrong');
      if(correct){ state.xp+=5; state.dailyXp=(state.dailyXp||0)+5; saveState(); updateTopbar(); updateDailyGoal(); }
    });
    choices.appendChild(btn);
  });
  $('#storyFeedback').textContent=''; $('#storyFeedback').className='feedback';
  $('#storyModal').hidden = false;
}
$('#storyClose').addEventListener('click', ()=>{ $('#storyModal').hidden=true; });

// ---------- Placement test ----------
let placeIndex = 0;
let placeScore = 0;
let placeMaxLevel = 1;
let placeTimerInt = null;
let placeTimeLeft = 900;
let placeQuestions = [];
function startPlacementTest(){
  placeQuestions = [...PLACEMENT_QUESTIONS].sort(()=>Math.random()-0.5);
  placeIndex = 0; placeScore = 0; placeMaxLevel = 1; placeTimeLeft = 900;
  $('#placementModal').hidden = false;
  renderPlaceQuestion();
  if(placeTimerInt) clearInterval(placeTimerInt);
  placeTimerInt = setInterval(()=>{
    placeTimeLeft--;
    const m = Math.floor(placeTimeLeft/60); const s = placeTimeLeft%60;
    $('#placeTimer').textContent = m+':'+(s<10?'0':'')+s;
    if(placeTimeLeft<=0){ finishPlacement(); }
  }, 1000);
}
function renderPlaceQuestion(){
  if(placeIndex >= placeQuestions.length){ finishPlacement(); return; }
  const q = placeQuestions[placeIndex];
  $('#placeQuestion').innerHTML = `<div class="word-card" style="font-size:18px;">${q.q}</div>`;
  const choices = $('#placeChoices'); choices.innerHTML='';
  const shuffledChoices = [...q.choices].sort(()=>Math.random()-0.5);
  shuffledChoices.forEach(c=>{
    const btn = document.createElement('button'); btn.className='choice'; btn.textContent=c;
    btn.addEventListener('click', ()=>{
      $$('.choice',choices).forEach(b=>b.classList.add('disabled'));
      if(c===q.answer){ btn.classList.add('correct'); placeScore++; placeMaxLevel = Math.max(placeMaxLevel, q.level); }
      else { btn.classList.add('wrong'); // show correct
        $$('.choice',choices).forEach(b=>{ if(b.textContent===q.answer) b.classList.add('correct'); });
      }
      $('#placeNext').hidden = false;
    });
    choices.appendChild(btn);
  });
  $('#placeFeedback').textContent = `Question ${placeIndex+1} of ${placeQuestions.length}`;
  $('#placeNext').hidden = true;
  $('#placeFinish').hidden = true;
}
function finishPlacement(){
  if(placeTimerInt){ clearInterval(placeTimerInt); placeTimerInt=null; }
  const level = Math.min(UNITS.length, Math.max(1, Math.ceil(placeScore/3)));
  state.startUnit = level;
  state.placementLevel = level;
  state.placementDone = true;
  state.lastPlacementDate = new Date().toDateString();
  // unlock units up to level by marking previous lessons complete? Instead store startUnit; isLessonUnlocked uses completedLessons.
  // Mark all lessons before startUnit as completed (crowns 1) so path unlocks.
  const all = [];
  UNITS.forEach(u=>u.lessons.forEach(l=>all.push(l)));
  // find first lesson of target unit
  const targetUnit = UNITS[level-1];
  const firstLessonId = targetUnit.lessons[0].id;
  const idx = all.findIndex(l=>l.id===firstLessonId);
  for(let i=0;i<idx;i++){ state.completedLessons[all[i].id] = {crowns:1}; }
  saveState();
  $('#placementModal').hidden = true;
  renderPath();
  showConfetti();
  alert(`Placement complete! You placed into Unit ${level}. Starting there.`);
}
document.getElementById('placeNext').addEventListener('click', ()=>{ placeIndex++; renderPlaceQuestion(); });
document.getElementById('placeFinish').addEventListener('click', finishPlacement);
document.getElementById('placeSkip').addEventListener('click', ()=>{
  if(placeTimerInt){ clearInterval(placeTimerInt); placeTimerInt=null; }
  state.placementDone = true;
  state.lastPlacementDate = new Date().toDateString();
  saveState();
  $('#placementModal').hidden = true;
});

function renderGrammar(){
  const list = $('#grammarList');
  if(!list) return;
  list.innerHTML='';
  GRAMMAR.forEach(g=>{
    const card = document.createElement('div'); card.className='quest-card';
    card.innerHTML = `<div class="quest-info"><div class="quest-title">${g.title}</div><div class="quest-desc">${g.body}</div></div>`;
    list.appendChild(card);
  });
}
const FLASHCARDS = [
  {de:"Hallo",en:"Hello"},{de:"Danke",en:"Thanks"},{de:"Bitte",en:"Please"},{de:"Guten Morgen",en:"Good morning"},
  {de:"Apfel",en:"Apple"},{de:"Brot",en:"Bread"},{de:"Wasser",en:"Water"},{de:"Käse",en:"Cheese"},
  {de:"Mutter",en:"Mother"},{de:"Vater",en:"Father"},{de:"Bruder",en:"Brother"},{de:"Schwester",en:"Sister"},
  {de:"Hund",en:"Dog"},{de:"Katze",en:"Cat"},{de:"Haus",en:"House"},{de:"Auto",en:"Car"},
  {de:"Buch",en:"Book"},{de:"Schule",en:"School"},{de:"glücklich",en:"happy"},{de:"traurig",en:"sad"},
];
let flashIndex = 0;
function openFlashcards(){
  flashIndex = Math.floor(Math.random()*FLASHCARDS.length);
  showFlashcard();
  $('#flashModal').hidden = false;
}
function showFlashcard(){
  const c = FLASHCARDS[flashIndex];
  $('#flashWord').textContent = c.de;
  const m = $('#flashMeaning'); m.textContent = c.en; m.hidden = true;
  speak(c.de);
}
$('#flashReveal').addEventListener('click', ()=>{ $('#flashMeaning').hidden = false; });
$('#flashNext').addEventListener('click', ()=>{ flashIndex = (flashIndex+1)%FLASHCARDS.length; showFlashcard(); });
$('#flashClose').addEventListener('click', ()=>{ $('#flashModal').hidden = true; });

function renderChat(){
  const box = $('#chatBox');
  if(!box) return;
  if(box.dataset.inited) return;
  box.dataset.inited = '1';
  addChat('duo','Hallo! Ich bin Wortvogel. Frag mich alles über Deutsch! 🦉');
}
function addChat(who, text){
  const box = $('#chatBox');
  const div = document.createElement('div');
  div.className = 'chat-msg '+who;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}
function duoReply(input){
  const q = input.toLowerCase();
  if(q.includes('hello')||q.includes('hallo')) return 'Hallo! Wie geht es dir?';
  if(q.includes('thank')) return 'Bitte! Gern geschehen.';
  if(q.includes('gender')||q.includes('article')) return 'German nouns have three genders: der, die, das. Learn them with each word!';
  if(q.includes('plural')) return 'Plurals vary: -e, -en, -er, -s, or unchanged. Always learn the plural with the noun.';
  if(q.includes('verb')) return 'Verbs conjugate by person: ich gehe, du gehst, er geht...';
  if(q.includes('case')) return 'Four cases: nominative, accusative, dative, genitive. Articles change by case.';
  if(q.includes('word order')) return 'Verb is second in statements, first in questions, last in subordinate clauses.';
  if(q.includes('umla')||q.includes('ä')||q.includes('ö')||q.includes('ü')) return 'Umlauts ä, ö, ü change the sound. Can be written ae, oe, ue.';
  if(q.includes('how') && q.includes('say')) return 'Try: "Wie sagt man ... auf Deutsch?"';
  return 'Gute Frage! Practice more lessons and you will master it. Viel Erfolg! 🎉';
}
$('#chatSend').addEventListener('click', ()=>{
  const inp = $('#chatInput'); const v = inp.value.trim(); if(!v) return;
  addChat('user', v); inp.value='';
  setTimeout(()=>addChat('duo', duoReply(v)), 600);
});
$('#chatInput').addEventListener('keydown', e=>{ if(e.key==='Enter') $('#chatSend').click(); });

function renderDict(){
  const inp = document.getElementById('dictSearch');
  const res = document.getElementById('dictResults');
  if(!inp||!res) return;
  function search(){
    const q = inp.value.toLowerCase().trim();
    res.innerHTML='';
    const filtered = q ? DICTIONARY.filter(([de,en])=>de.toLowerCase().includes(q)||en.toLowerCase().includes(q)) : DICTIONARY;
    filtered.slice(0,50).forEach(([de,en])=>{
      const row = document.createElement('div'); row.className='quest-card';
      row.innerHTML = `<div class="quest-info"><div class="quest-title">${de}</div><div class="quest-desc">${en}</div></div>`;
      const sp = document.createElement('button'); sp.className='speaker-btn'; sp.innerHTML='🔊'; sp.onclick=()=>speak(de); row.appendChild(sp);
      res.appendChild(row);
    });
  }
  inp.oninput = search;
  search();
}
// ---------- Init ----------
function showPasswordGate(onOk){
  const modal = document.getElementById('passwordModal');
  const input = document.getElementById('passwordInput');
  const btn = document.getElementById('passwordBtn');
  const fb = document.getElementById('passwordFeedback');
  modal.hidden = false;
  fb.textContent=''; fb.className='feedback';
  input.value='';
  setTimeout(()=>input.focus(),100);
  function tryPw(){
    const v = input.value.trim();
    if(v === '8914'){ sessionStorage.setItem('dg_auth','1'); modal.hidden=true; onOk(); }
    else { fb.textContent='Wrong password'; fb.className='feedback wrong'; }
  }
  btn.onclick = tryPw;
  input.onkeydown = (e)=>{ if(e.key==='Enter') tryPw(); };
}

function saveResumeState(extra={}){
  state.lastResume = {
    view: (document.querySelector('.view.active')?.id||'view-learn').replace('view-',''),
    lessonId: currentLesson?.id || state.lastResume?.lessonId || null,
    exIndex: (typeof exIndex==='number' ? exIndex : (state.lastResume?.exIndex||0)),
    ts: Date.now(),
    ...extra
  };
  saveState();
}

function showResumePrompt(){
  const r = state.lastResume;
  if(!r || !r.lessonId) return false;
  // only prompt if recent-ish or any saved lesson
  const modal = document.getElementById('resumeModal');
  const txt = document.getElementById('resumeText');
  const lesson = (function(){ let found=null; UNITS.forEach(u=>u.lessons.forEach(l=>{ if(l.id===r.lessonId) found=l; })); return found; })();
  if(!lesson) return false;
  txt.textContent = `Continue "${lesson.title}" where you left off?`;
  modal.hidden = false;
  document.getElementById('resumeContinue').onclick = ()=>{
    modal.hidden=false; modal.hidden=true;
    navigateTo(r.view || 'learn');
    startLesson(lesson);
    exIndex = Math.min(r.exIndex||0, Math.max(0, lesson.exercises.length-1));
    renderExercise();
  };
  document.getElementById('resumeFresh').onclick = ()=>{
    modal.hidden = true;
    state.lastResume = null;
    saveState();
  };
  return true;
}

function startApp(){
  if(state.dark){ document.body.classList.add('dark'); }
  initBg();
  if(!state.user){ state.user = 'Learner'; saveState(); }
  // placement test
  const today = new Date().toDateString();
  const last = state.lastPlacementDate;
  let needTest = !state.placementDone;
  if(last){
    const diff = (new Date(today) - new Date(last))/(1000*60*60*24);
    if(diff >= 7) needTest = true;
  }
  updateTopbar();
  renderPath();
  // voices load
  if('speechSynthesis' in window){ speechSynthesis.onvoiceschanged = ()=>{}; }
  // streak check on load
  if(state.lastPlayDate && state.lastPlayDate !== today){
    const yesterday = new Date(Date.now()-86400000).toDateString();
    if(state.lastPlayDate !== yesterday){ /* streak broken */ state.streak = 0; saveState(); }
  }
  if(state.dailyDate !== today){ state.dailyXp = 0; state.dailyDate = today; saveState(); }
  updateStreak();
  updateTopbar();
  updateDailyGoal();
  setTimeout(()=>{ const c=document.querySelector('.path-circle.current'); if(c) c.scrollIntoView({block:'center',behavior:'smooth'}); },100);
  const wotdList = [
    {de:"Hallo",en:"Hello"},{de:"Danke",en:"Thanks"},{de:"Bitte",en:"Please"},{de:"Guten Morgen",en:"Good morning"},
    {de:"Liebe",en:"Love"},{de:"Freund",en:"Friend"},{de:"Familie",en:"Family"},{de:"Haus",en:"House"},
  ];
  const w = wotdList[Math.floor(Math.random()*wotdList.length)];
  document.getElementById('wotdWord').textContent = w.de;
  document.getElementById('wotdMeaning').textContent = w.en;
  document.getElementById('wotdSpeak').onclick = ()=>speak(w.de);

  // resume prompt or placement
  const resumed = showResumePrompt();
  if(!resumed && needTest){
    setTimeout(startPlacementTest, 500);
  }
}


const MOTIVATION_QUOTES = [
  "The more you learn, the easier it gets with Leyla!",
  "Every word you learn makes talking with Leyla smoother.",
  "Keep going \u2014 little steps make a big difference.",
  "You\u2019re getting better with every lesson!",
  "Learning German will make moments with Leyla even easier.",
  "Nice! Another step forward.",
  "Practice now, feel confident later with Leyla.",
  "You\u2019ve got this \u2014 keep the streak alive!",
  "Each lesson brings you closer to easy chats with Leyla.",
  "Great work! Your German is growing.",
  "A little practice today goes a long way with Leyla.",
  "You\u2019re building real progress \u2014 keep it up!",
  "The more you practice, the more natural it feels with Leyla.",
  "Awesome effort! One more word at a time.",
  "Every lesson makes German feel easier with Leyla.",
  "Keep going \u2014 you\u2019re doing amazing!",
  "Small wins add up. You\u2019re learning fast!",
  "Soon German will feel easy when you talk with Leyla.",
  "You\u2019re on a roll \u2014 don\u2019t stop now!",
  "Learning a bit each day makes everything easier with Leyla."
];
function init(){
  if(sessionStorage.getItem('dg_auth') === '1'){ startApp(); }
  else { showPasswordGate(startApp); }
}

document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){
    const lo = document.getElementById('lessonOverlay');
    if(lo && !lo.hidden){ if(confirm('Quit lesson?')) lo.hidden=true; }
    const rm = document.getElementById('resultModal');
    if(rm && !rm.hidden) rm.hidden=true;
    const sm = document.getElementById('storyModal');
    if(sm && !sm.hidden) sm.hidden=true;
  }
  if(e.key==='Enter'){
    const cb = document.getElementById('checkBtn');
    const cn = document.getElementById('continueBtn');
    if(cb && !cb.hidden && !cb.disabled) cb.click();
    else if(cn && !cn.hidden) cn.click();
  }
  // number keys for choices
  if(/^[1-4]$/.test(e.key)){
    const choices = document.querySelectorAll('.choice:not(.disabled)');
    const idx = parseInt(e.key)-1;
    if(choices[idx]) choices[idx].click();
  }
});
// ---------- VFX background (aurora) ----------
function initBg(){
  const canvas = document.getElementById('bgCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.innerWidth < 768;
  let w=0,h=0,t=0,raf=0,last=performance.now();
  let mouse = {x:-9999,y:-9999,active:false};

  let ch=null;
  if(!mobile){
    ch = document.createElement('div');
    ch.style.cssText='position:fixed;left:0;top:0;width:16px;height:16px;border:1px solid #fff;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);mix-blend-mode:difference;will-change:transform;';
    document.body.appendChild(ch);
  }
  window.addEventListener('mousemove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; mouse.active=true; if(ch) ch.style.transform=`translate(${e.clientX-8}px,${e.clientY-8}px)`; }, {passive:true});
  window.addEventListener('mouseleave', ()=>{ mouse.active=false; mouse.x=-9999; mouse.y=-9999; });

  const cell = mobile ? 24 : 20;
  const chars = ['.',':','x'];
  let cols=0, rows=0;
  let asciiCanvas=document.createElement('canvas'), asciiCtx=asciiCanvas.getContext('2d');

  const waves = Array.from({length: mobile?4:5}, (_,i)=>({
    base: 0.18 + i*0.15,
    amp: (mobile?16:24) + i*(mobile?4:6),
    freq: 0.0022 + i*0.00055,
    speed: 0.35 + i*0.12,
    phase: Math.random()*Math.PI*2
  }));

  const packets = [];
  const packetCount = mobile ? 4 : 8;
  for(let i=0;i<packetCount;i++) packets.push({line:i%waves.length,x:Math.random(),speed:0.00035+Math.random()*0.00045,hop:null,size:1.5+Math.random()*1.1,renderX:0,renderY:0});

  const stars = Array.from({length: mobile?24:45}, ()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.5+0.3,a:0.15+Math.random()*0.35,tw:Math.random()*Math.PI*2,sp:0.003+Math.random()*0.008}));
  const comets = Array.from({length: mobile?2:5}, ()=>spawnComet(true));
  function spawnComet(randomY){ return {x:Math.random()*1.2,y:randomY?Math.random()*1.2:-0.15-Math.random()*0.2,len:mobile?60+Math.random()*40:90+Math.random()*80,speed:mobile?0.001+Math.random()*0.001:0.0016+Math.random()*0.002,drift:-0.00045-Math.random()*0.0007,a:0.12+Math.random()*0.16,thick:1+Math.random()*1.1}; }

  function buildAscii(){
    cols = Math.ceil(w/cell)+3;
    rows = Math.ceil(h/cell)+3;
    asciiCanvas.width = cols*cell;
    asciiCanvas.height = rows*cell;
    asciiCtx.clearRect(0,0,asciiCanvas.width,asciiCanvas.height);
    asciiCtx.font = `${mobile?11:12}px "Roboto Mono", monospace`;
    asciiCtx.textBaseline='middle'; asciiCtx.textAlign='center';
    for(let y=0;y<rows;y++){
      for(let x=0;x<cols;x++){
        const px=x*cell, py=y*cell;
        const nx=(px/Math.max(w,1))*Math.PI*2;
        const ny=(py/Math.max(h,1))*Math.PI*2;
        const band = Math.sin(nx*1.2) + Math.sin(ny*1.6)*0.7 + Math.sin((nx+ny)*0.8)*0.5;
        const level = band > 0.9 ? 2 : band > 0.1 ? 1 : 0;
        const alpha = level===2 ? 0.34 : level===1 ? 0.22 : 0.12;
        asciiCtx.fillStyle = `rgba(220,220,220,${alpha})`;
        asciiCtx.fillText(chars[level], px+cell/2, py+cell/2);
      }
    }
  }

  function resize(){ w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; buildAscii(); }
  resize(); window.addEventListener('resize', resize);

  function waveY(line,x,time){ const wl=waves[line]; return h*wl.base + Math.sin(x*wl.freq + time*wl.speed + wl.phase)*wl.amp + Math.sin(x*wl.freq*0.55 - time*wl.speed*0.7)*wl.amp*0.35; }

  function drawBackground(){
    ctx.fillStyle='#0a0a0c'; ctx.fillRect(0,0,w,h);
    const g1=ctx.createRadialGradient(w*0.25,h*0.2,0,w*0.25,h*0.2,w*0.7);
    g1.addColorStop(0,'rgba(255,255,255,0.02)'); g1.addColorStop(1,'transparent'); ctx.fillStyle=g1; ctx.fillRect(0,0,w,h);
    const g2=ctx.createRadialGradient(w*0.75,h*0.75,0,w*0.75,h*0.75,w*0.8);
    g2.addColorStop(0,'rgba(140,160,190,0.015)'); g2.addColorStop(1,'transparent'); ctx.fillStyle=g2; ctx.fillRect(0,0,w,h);
  }

  function drawAscii(time){
    const drift = reduce ? 0 : (time*14) % cell;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.drawImage(asciiCanvas, -drift, 0);
    ctx.drawImage(asciiCanvas, -drift + asciiCanvas.width - cell, 0);
    // lightweight mouse fade/repel cue
    if(mouse.active && !mobile){
      const rg = ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,120);
      rg.addColorStop(0,'rgba(5,5,6,0.22)');
      rg.addColorStop(1,'rgba(5,5,6,0)');
      ctx.fillStyle=rg; ctx.fillRect(mouse.x-130,mouse.y-130,260,260);
    }
    ctx.restore();
  }

  function drawWaves(time){
    waves.forEach((wl,i)=>{
      ctx.beginPath();
      for(let x=0;x<=w;x+=10){ const y=waveY(i,x,time); if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); }
      ctx.strokeStyle=`rgba(220,220,220,${0.085 - i*0.01})`;
      ctx.lineWidth=1; ctx.stroke();
    });
  }

  function updatePackets(dt,time){
    packets.forEach(p=>{
      if(p.hop){
        p.hop.t += dt*0.0015;
        const tt=Math.min(1,p.hop.t), ease=tt*tt*(3-2*tt);
        const x=p.hop.fromX+(p.hop.toX-p.hop.fromX)*ease;
        const y=p.hop.fromY+(p.hop.toY-p.hop.fromY)*ease + Math.sin(Math.PI*ease)*(-35-Math.abs(p.hop.toY-p.hop.fromY)*0.12);
        p.renderX=x; p.renderY=y;
        if(tt>=1){ p.line=p.hop.toLine; p.x=p.hop.toX/w; p.hop=null; }
      } else {
        p.x += p.speed*dt*0.06;
        if(p.x>1.05){ p.x=-0.05; p.line=Math.floor(Math.random()*waves.length); }
        const x=p.x*w, y=waveY(p.line,x,time);
        p.renderX=x; p.renderY=y;
        if(p.line>0 && Math.random()<0.0007*dt && !reduce){
          const toLine=p.line-1; const toX=Math.min(w*1.02,x+80+Math.random()*110);
          p.hop={fromX:x,toX,fromY:y,toY:waveY(toLine,toX,time),toLine,t:0};
        }
      }
      ctx.beginPath(); ctx.arc(p.renderX,p.renderY,p.size,0,Math.PI*2);
      ctx.fillStyle='rgba(235,245,255,0.85)'; ctx.fill();
    });
  }

  function drawStars(){
    stars.forEach(s=>{ s.tw+=s.sp; const a=s.a+Math.sin(s.tw)*0.12; ctx.beginPath(); ctx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2); ctx.fillStyle=`rgba(220,230,245,${Math.max(0.03,a)})`; ctx.fill(); });
  }

  function drawComets(dt){
    comets.forEach((c,i)=>{
      c.x += c.drift*dt; c.y += c.speed*dt;
      if(c.y>1.25||c.x<-0.25){ comets[i]=spawnComet(false); return; }
      const x=c.x*w,y=c.y*h, tailX=x+c.len*0.45, tailY=y-c.len;
      const g=ctx.createLinearGradient(x,y,tailX,tailY); g.addColorStop(0,`rgba(255,255,255,${c.a})`); g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.strokeStyle=g; ctx.lineWidth=c.thick; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(tailX,tailY); ctx.stroke();
      ctx.beginPath(); ctx.arc(x,y,c.thick+0.6,0,Math.PI*2); ctx.fillStyle=`rgba(255,255,255,${c.a+0.15})`; ctx.fill();
    });
  }

  function frame(now){
    const dt=Math.min(40, now-last); last=now;
    if(!reduce) t += dt*0.001;
    drawBackground();
    drawAscii(t);
    drawWaves(t);
    updatePackets(reduce?16:dt,t);
    drawStars();
    drawComets(reduce?8:dt);
    raf=requestAnimationFrame(frame);
  }

  if(reduce){ drawBackground(); drawAscii(0); drawWaves(0); drawStars(); drawComets(1); }
  else { raf=requestAnimationFrame(frame); }
  window.addEventListener('beforeunload', ()=>cancelAnimationFrame(raf));
}
const tips = [
  "Practice every day to keep your streak!",
  "German nouns are capitalized.",
  "Don't forget the Umlauts: ä, ö, ü.",
  "Der, die, das - learn the gender with each noun.",
  "Speak out loud to improve pronunciation.",
];
const duoFab = document.getElementById('duoFab');
const duoBubble = document.getElementById('duoBubble');
duoFab.addEventListener('click', ()=>{
  duoBubble.textContent = tips[Math.floor(Math.random()*tips.length)];
  duoBubble.hidden = !duoBubble.hidden;
});
if('serviceWorker' in navigator){ navigator.serviceWorker.register('/sw.js').catch(()=>{}); }
const searchInput = document.getElementById('lessonSearch');
if(searchInput){
  searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.toLowerCase().trim();
    if(!q) return;
    const all=[]; UNITS.forEach(u=>u.lessons.forEach(l=>all.push(l)));
    const found = all.find(l=>l.title.toLowerCase().includes(q));
    if(found){ startLesson(found); searchInput.value=''; }
  });
}
init();
setInterval(()=>{ /* keep alive */ }, 1000);
