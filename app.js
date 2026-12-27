{
const $=s=>document.querySelector(s),main=$('#main'),SITE=!!window.SITE;
// on the public site, leave out where each task stands in the study guides
if(SITE){for(const x of [...CHAPTERS,...QUIZ])x.src='';for(const d of DECKS)d.part='';for(const s of QUIZ)for(const q of s.qs){const i=q.length-1;if(typeof q[i]==='string'&&/^(Revision|Tasks?) ?[^=]*$/.test(q[i])&&q[i].length<40)q[i]=''}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const glue=s=>s.replace(/(^| )-(?=\w)/g,'$1-\u2060'); // keeps a suffix on one line with its hyphen
const plural=(n,w)=>n+' '+w+(n===1?'':'s');

/* ---------- content ---------- */
const chap=Object.fromEntries(CHAPTERS.map(c=>[c.id,c]));
for(const q of QUIZ)q.ch??='mus';
const cards=[],byKey={};
for(const d of DECKS){d.ch??=d.id[0]==='m'?'mus':'wp';d.list=d.cards.trim().split('\n').map(l=>{const [f,m,x]=l.split('|').map(s=>s.trim());const c={key:d.id+':'+f,f,m,x,deck:d};byKey[c.key]=c;cards.push(c);return c})}
const kind=t=>/^[oie]$/.test(t)?'v':t.endsWith('-')?'p':t[0]==='-'?'s':'r';
const words=[];
for(const [ch,src,lex] of WORDSETS)for(const l of src.trim().split('\n')){
  const [a,def]=l.split(' = '),parts=a.split(' ').map(t=>({t:t.replace(/-/g,''),k:kind(t),m:lex[t]||LEX[t]||''})),id=parts.map(p=>p.t).join('');
  if(!words.some(w=>w.id===id))words.push({id,parts,def,ch}); // a word used in two chapters stays in the first
}
for(const f of FIGS){f.bones=f.file==='skeleton.svg';[,,f.w,f.h]=f.vb.split(' ').map(Number);f.list=f.labels.trim().split('\n').map(l=>{
  const [n,note,t,p]=l.split(' | '),[name,alt]=n.split('='),[x,y]=t.split(' ').map(Number),[px,py]=p?p.split(' ').map(Number):[];
  const key=f.bones&&(BONES.find(b=>b[1]===name)||BONES.find(b=>b[1]===name+(f.id==='arm'?' of the hand':' of the foot')));
  return {name:name.trim(),alt:alt?alt.split(','):[],note,x,y,px,py,bone:key?key[0]:''}})}
const wordBy=Object.fromEntries(words.map(w=>[w.id,w]));
const bone=Object.fromEntries(BONES.map(b=>[b[0],b]));
const KIND={p:'prefix',r:'root',v:'combining vowel',s:'suffix'};
const wordHTML=w=>`<div class="word">${w.parts.map(p=>`<span class="${p.k}"><b>${p.t}</b><small>${p.k==='v'?'':p.m}</small></span>`).join('')}</div>`;

/* ---------- saved progress ----------
   c: card key -> [interval days, due day, time, times seen, lapses]
   q: quiz id -> [best, total, time]   w: word id -> [right 0/1, time]   b: bone+mode -> [right 0/1, time]
   a: 'set:question' -> [right 0/1, time]   l: 'figure:label' -> [right 0/1, time]   f: 'figure:mode' -> [best, total, time]
   x: exam -> [right, total, seconds, time]
   j: card key, in the jumping game -> [right 0/1, time]   g: 'jump:chapter' -> [best score, words right, time], the higher score wins
   k: card key -> [mastered, so left out of the jumping game 0/1, time]   m: no longer used (credits once shared by all jumping games)
   s: 'jump:chapter' -> the game in progress: [score, words done (0: no game), right, perfect landings in a row, most in a row, credits earned, score to beat, time, credits, time it was started]
   r: 'all' or number of the week -> [best score of one jumping game, words in that game, time], for the ranking on the public site */
// SITE: the copy that runs on its own website (its index.html sets window.SITE) instead of on claude.ai
const LS='medical-english-v1';
const blank=()=>({c:{},q:{},w:{},b:{},a:{},l:{},f:{},x:{},j:{},g:{},k:{},m:{},s:{},r:{}});
const at={c:2,q:2,w:1,b:1,a:1,l:1,f:2,x:3,j:1,g:0,k:1,m:1,s:7,r:0};
let S=blank();
const merge=(a,b)=>{const o=blank();for(const k in o){Object.assign(o[k],a?.[k]);for(const [i,v] of Object.entries(b?.[k]||{}))if(Array.isArray(v)&&(!o[k][i]||v[at[k]]>o[k][i][at[k]]))o[k][i]=v.map(Number)}return o};
try{S=merge(S,JSON.parse(localStorage.getItem(LS)))}catch{}
// the same progress always gives the same text, whatever order it was made in; otherwise two open devices would keep correcting each other
const pack=s=>JSON.stringify(Object.fromEntries(Object.entries(s).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:a>b?1:0))])));
const read=j=>{try{return merge(blank(),JSON.parse(j))}catch{return blank()}};
let doc=null,remote='',busy=false,again=false,timer,where='Your progress is kept in this browser.';
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch{}clearTimeout(timer);timer=setTimeout(push,1200)};
async function push(){
  if(!doc)return;if(busy){again=true;return}
  if(pack(S)===remote)return;
  const d=doc;busy=true; // the account can change while a save is under way
  try{const s=await put(d);if(d!==doc)return;remote=s;setWhere('Your progress is saved to your account, on every device.')}
  catch{if(d!==doc)return;setWhere('Saving to your account failed. Progress is kept in this browser and will be retried.');setTimeout(push,20000)}
  busy=false;if(again){again=false;push()}
}
// writes S to the saved document. Where the document can be updated in one step, what another device saved meanwhile is added first
async function put(d){
  let s=pack(S);
  if(d.change)await d.change(j=>{if(d!==doc)throw Error('signed out');if(j)S=merge(S,JSON.parse(j));return s=pack(S)});
  else await d.set({json:s});
  return s;
}
const setWhere=t=>{where=t;const e=$('#where');if(e)e.textContent=t};
async function connect(){
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;
    const id=await user.id();if(!id)return;
    follow(db.doc('data/users/'+id+'/progress'));
  }catch{}
}
// keeps S and the saved document d in step; returns the function that stops it
function follow(d){
    return d.onSnapshot(s=>{
      if(s.metadata?.fromCache)return;
      if(s.exists){const r=read(s.data().json),j=pack(r);if(j!==remote||!doc){remote=j;S=merge(S,r);try{localStorage.setItem(LS,JSON.stringify(S))}catch{}if(view==='today')render()}}
      doc=d;setWhere('Your progress is saved to your account, on every device.');push();
    },()=>setWhere('Your account could not be reached. Progress is kept in this browser.'));
}

/* ---------- sign-in, only on the public site ---------- */
let A=null,me=null,stop=null,aMsg='',aAsk=false; // A: account.js, me: {id, name, email}
const OWNER='medical-english-owner',store=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const forget=()=>{clearTimeout(timer);stop?.();stop=doc=null;busy=again=false;remote='';S=blank();R.me=undefined;store(LS);store(OWNER);Q=E=F=sess=null;where='Your progress is kept in this browser.'};
function signedIn(u){
  if(me?.id===u?.id){me=u;return}
  stop?.();stop=doc=null;busy=again=false;remote='';me=u;R.me=undefined;R.form=false;
  if(u){
    // progress made before signing in joins the account; another person's does not
    let o=null;try{o=localStorage.getItem(OWNER)}catch{}
    if(o&&o!==u.id){forget()}
    store(OWNER,u.id);where='Opening your saved progress…';stop=follow(A.progress(u.id));
  }else where='Your progress is kept in this browser.';
  aAsk=false;badge();if(['today','account'].includes(view))render();else if(view==='jump'&&!J)board();
}
function badge(){
  let b=$('#acct');if(!b){b=document.createElement('a');b.id='acct';b.href='#account';$('.top').append(b)}
  b.className=me?'in':'';b.textContent=me?(me.name||me.email||'?')[0].toUpperCase():'Sign in';b.setAttribute('aria-label',me?'Your account':'Sign in');
}
const authSays=x=>({'auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/popup-blocked':'Your browser blocked the Google window. Allow pop-ups for this site and try again.','auth/network-request-failed':'There is no internet connection. Try again in a moment.','auth/user-mismatch':'That is a different Google account. Choose the one you are signed in with.'})[x?.code]??'That did not work. Try again in a moment.';
async function accounts(){
  if(!SITE||!window.FIREBASE)return;badge();
  try{A=await import('./account.js');A.watch(signedIn);if(view==='account')render();else if(view==='jump'&&!J)board()}catch{aMsg='Sign-in could not be loaded. Check your connection and reload the page.';if(view==='account')render()}
}

/* ---------- speech ---------- */
let tts=null,said=null;
const sayBtn=t=>`<button class="say" data-say="${esc(t)}" aria-label="Hear it" ${tts?'':'hidden'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button>`;
const spoken=f=>f.replace(/\(.*?\)/g,'').replace(/\//g,'').replace(/(^|\s)-|-(?=,|$)/g,'$1').trim();
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-say]');if(!b||!tts)return;
  said?.classList.remove('on');said=b;b.classList.add('on');
  try{await tts.speak(b.dataset.say,{language:'en',rate:.85})}catch(x){if(x?.code==='not_granted'){tts=null;document.querySelectorAll('.say').forEach(s=>s.hidden=true)}}
  b.classList.remove('on');
});

/* ---------- skeleton picture ---------- */
let skel='';
const drawSkel=(box,vb,label)=>{box.innerHTML=skel||'';const s=box.querySelector('svg');if(!s)return null;s.removeAttribute('id');if(vb)s.setAttribute('viewBox',vb);if(label)s.setAttribute('aria-label',label);return s};
const light=(svg,ids,cls='on')=>{svg.querySelectorAll('.'+cls).forEach(e=>e.classList.remove(cls));for(const i of ids)svg.querySelectorAll(`[data-b="${i}"]`).forEach(e=>e.classList.add(cls))};

/* ---------- today ---------- */
const st=c=>S.c[c.key];
const isDue=c=>{const s=st(c);return s&&s[3]>0&&s[1]<=today()};
const isNew=c=>{const s=st(c);return !s||!s[3]};
const V={};
V.today=()=>{
  const [id,bones]=DAILY[today()%DAILY.length],w=wordBy[id];
  const due=cards.filter(isDue).length,fresh=!cards.some(c=>!isNew(c));
  const weak=cards.filter(c=>st(c)?.[4]>0).sort((a,b)=>st(b)[4]-st(a)[4]).slice(0,8);
  main.innerHTML=`<section class="hero"><div class="wrap"><div class="txt">
    <h1>Word of the day</h1>
    ${wordHTML(w)}
    <p>${w.def[0].toUpperCase()+w.def.slice(1)} ${sayBtn(w.id)}</p>
    <div class="acts"><button class="btn go" id="start">${due?'Review '+plural(due,'card'):fresh?'Start with 10 cards':'Learn 10 new cards'}</button><a class="btn" href="#builder">Build words</a></div>
  </div><div class="fig" id="fig"></div></div></section>
  <section class="wrap sec" style="padding-bottom:0"><a class="wide jlink" href="#jump"><span class="n">Word jump</span><span class="small mute">A jumping game: hold, let go and land on the right word</span></a></section>
  <section class="wrap sec"><h2>Chapters</h2><ul class="decks">${CHAPTERS.map(c=>{const t=tally(c.id),D=cards.filter(x=>x.deck.ch===c.id),k=D.filter(x=>!isNew(x)).length,u=D.filter(isDue).length;return `<li><a href="#ch-${c.id}"><span class="n">${c.name}</span><span class="small mute">${u?plural(u,'card')+' due':t.n||k?Math.round((k+t.r)/(D.length+t.t)*100)+'%':'New'}</span><span class="small mute">${c.src}</span><span class="bar"><i style="width:${(k+t.r)/(D.length+t.t)*100}%"></i></span></a></li>`}).join('')}</ul></section>
  ${weakest().length?`<section class="wrap sec" style="padding-top:0"><h2>Your weakest chapters</h2>${strength(weakest().slice(0,3))}</section>`:''}
  ${weak.length?`<section class="wrap sec" style="padding-top:0"><h2>Words you miss most</h2><ul class="weak">${weak.map(c=>`<li><b>${c.f}</b> <span class="mute">${c.m}</span></li>`).join('')}</ul></section>`:''}
  <footer class="note"><div class="wrap"><p id="where">${where}</p><p>${SITE?'For learning the language of medicine, not for medical advice. The answers and explanations were written with AI and no teacher has checked them, so compare doubtful ones with your textbook.':'Content follows your Medical English Study Guides I and II. The guides have no answer key, so Claude wrote the answers and explanations: check doubtful ones against your class notes.'} Skeleton drawing: LadyofHats, Wikimedia Commons, public domain. The other figures name their authors on their own pages.</p>
  ${SITE&&window.FIREBASE&&!me?'<p><a href="#account">Sign in with Google</a> to keep your progress on all your devices.</p>':''}<details class="move"><summary>Move progress to another device</summary><p>Copy your progress code here, then paste it on the other device. Nothing you already have there is lost.</p><div class="acts"><button class="btn" id="mvc">Copy progress code</button></div><textarea id="mvt" rows="3" aria-label="Progress code" placeholder="Paste a progress code" spellcheck="false"></textarea><div class="acts"><button class="btn" id="mva">Add this progress</button></div><p id="mvm" role="status"></p></details></div></footer>`;
  $('#mvc').onclick=async()=>{const j=JSON.stringify(S);try{await navigator.clipboard.writeText(j);$('#mvm').textContent='Copied. Paste it on the other device.'}catch{$('#mvt').value=j;$('#mvt').select();$('#mvm').textContent='Copy the selected code, then paste it on the other device.'}};
  $('#mva').onclick=()=>{let j;try{j=JSON.parse($('#mvt').value)}catch{}
    const n=j&&typeof j==='object'?Object.keys(at).reduce((n,k)=>n+Object.values(j[k]||{}).filter(Array.isArray).length,0):0;
    if(!n){$('#mvm').textContent='This is not a progress code. Copy the whole code and try again.';return}
    S=merge(S,j);save();V.today();$('.move').open=true;$('#mvm').textContent='Your progress was added.'};
  const low=bones.includes('lumbar'),s=drawSkel($('#fig'),low?'112 118 184 210':'112 10 184 205','Skeleton with '+bones.split(' ').map(b=>bone[b][1]).join(' and ')+' highlighted');
  if(s){light(s,bones.split(' '))}
  $('#start').onclick=()=>{deckId='all';sess=null;location.hash='cards'};
  wireDrill();
};

/* ---------- cards ---------- */
let deckId='all',flip=false,sess=null;
const deckOpts=whole=>CHAPTERS.map(c=>`<optgroup label="${c.name}">${whole?`<option value="ch:${c.id}">${c.name}: all cards</option>`:''}${DECKS.filter(d=>d.ch===c.id).map(d=>`<option value="${d.id}">${d.name}</option>`).join('')}</optgroup>`).join('');
const newSess=extra=>{const pool=deckId==='all'?cards:deckId.startsWith('ch:')?cards.filter(c=>c.deck.ch===deckId.slice(3)):DECKS.find(d=>d.id===deckId).list;const due=shuffle(pool.filter(isDue)),fresh=pool.filter(isNew).slice(0,10);let q=[...due,...fresh];if(!q.length&&extra)q=shuffle(pool).slice(0,20);return {q,total:q.length,done:0,shown:false,undo:null,right:0}};
const nextIv=(s,g)=>{const iv=s?.[0]||0;return g===0?0:g===1?Math.max(1,Math.round(iv*1.3)):iv===0?1:iv===1?3:Math.min(365,Math.round(iv*2.3))};
const ivText=n=>n===0?'again soon':n===1?'tomorrow':n<30?'in '+n+' days':n<360?'in '+plural(Math.round(n/30),'month'):'in a year';
function grade(g){
  const c=sess.q.shift(),s=st(c),iv=nextIv(s,g);
  sess.undo={c,old:s,done:sess.done,right:sess.right,q:[c,...sess.q]};
  S.c[c.key]=[iv,today()+iv,Date.now(),(s?.[3]||0)+1,(s?.[4]||0)+(g===0?1:0)];
  if(g===0)sess.q.splice(Math.min(4,sess.q.length),0,c);else{sess.done++;if(!sess.again?.has(c.key))sess.right++}
  if(g===0)(sess.again??=new Set).add(c.key);
  sess.shown=false;save();V.cards();
}
V.cards=()=>{
  sess??=newSess();const c=sess.q[0];
  main.innerHTML=`<section class="stage"><div class="wrap">
  <div class="row"><select id="deck" aria-label="Deck"><option value="all">All decks</option>${deckOpts(true)}</select>
  <div class="seg" role="group" aria-label="Card direction"><button data-f="0" aria-pressed="${!flip}">Term first</button><button data-f="1" aria-pressed="${flip}">Meaning first</button></div></div>
  ${c?`<div><div class="bar" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${sess.total}" aria-valuenow="${sess.done}"><i style="width:${sess.done/sess.total*100}%"></i></div></div>
  <div class="card" id="card" aria-live="polite">${cardHTML(c)}</div>
  ${sess.shown?`<div class="grades">${['Again','Hard','Good'].map((t,g)=>`<button class="btn ${g===2?'go':''}" data-g="${g}"><span>${t}</span><small>${ivText(nextIv(st(c),g))}</small></button>`).join('')}</div>`:`<button class="btn go" id="show">Show answer</button>`}
  <div class="row"><span class="small mute">${sess.done} of ${sess.total} done</span>${sess.undo?'<button class="link" id="undo">Undo last answer</button>':''}</div>`
  :`<div class="card"><h1>${sess.total?'Session finished':'Nothing due here'}</h1><p class="mute">${sess.total?`${sess.right} of ${sess.total} right the first time. Missed cards return first.`:'You have seen every card in this deck and none is due today.'}</p><div class="acts" style="justify-content:center"><button class="btn go" id="more">${sess.total?'Next session':'Practise anyway'}</button><a class="btn" href="#today">Back to today</a></div>${sess.undo?'<button class="link" id="undo">Undo last answer</button>':''}</div>`}
  </div></section>`;
  const d=$('#deck');d.value=deckId;d.onchange=()=>{deckId=d.value;sess=null;V.cards()};
  main.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flip=b.dataset.f==='1';if(sess)sess.shown=false;V.cards()});
  main.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>grade(+b.dataset.g));
  const sh=$('#show');if(sh)sh.onclick=()=>{sess.shown=true;V.cards()};
  const mo=$('#more');if(mo)mo.onclick=()=>{sess=newSess(true);V.cards()};
  const u=$('#undo');if(u)u.onclick=()=>{const o=sess.undo;S.c[o.c.key]=o.old?[o.old[0],o.old[1],Date.now(),o.old[3],o.old[4]]:[0,0,Date.now(),0,0];sess.q=o.q;sess.done=o.done;sess.right=o.right;sess.undo=null;sess.shown=true;save();V.cards()};
};
const cardHTML=c=>{
  const f=`<div class="big">${c.f}</div>`,m=`<div class="mid">${c.m}</div>`;
  return (flip?m:f)+(sess.shown?'<hr>'+(flip?f:m)+(c.x?`<p class="ex">${c.x}</p>`:''):'')+(sess.shown||!flip?sayBtn(spoken(c.f)):'')+(sess.shown?'':`<p class="small mute">${c.deck.name}</p>`)};

/* ---------- builder ---------- */
let bCh='all',bMode='build',cur=null,cuts=new Set,made=[],tiles=[],res=null,last=[];
function nextWord(){
  const own=words.filter(w=>bCh==='all'||w.ch===bCh),pool=own.filter(w=>!last.includes(w.id)),miss=pool.filter(w=>S.w[w.id]?.[0]===0),fresh=pool.filter(w=>!S.w[w.id]);
  const from=miss.length&&Math.random()<.35?miss:fresh.length?fresh.slice(0,12):pool;
  cur=from[Math.random()*from.length|0];last=[cur.id,...last].slice(0,8);res=null;cuts=new Set;made=[];
  const has=new Set(cur.parts.map(p=>p.t+p.k)),all=[...new Map(words.flatMap(w=>w.parts).map(p=>[p.t+p.k,p])).values()].filter(p=>!has.has(p.t+p.k)&&p.k!=='v'&&!cur.parts.some(q=>q.m===p.m));
  const ex=['r','r','s','s'].concat(cur.parts.some(p=>p.k==='p')?['p']:[]).map(k=>{const o=all.filter(p=>p.k===k);const p=o[Math.random()*o.length|0];all.splice(all.indexOf(p),1);return p});
  if(!cur.parts.some(p=>p.k==='v'))ex.push({t:'o',k:'v'});
  tiles=shuffle([...cur.parts,...ex]).map((p,i)=>({...p,i}));
}
const rule=w=>{const p=w.parts,o=[];p.forEach((x,i)=>{const n=p[i+1];if(!n)return;
  if(x.k==='v'&&n.k==='s')o.push(`-${n.t} begins with a consonant, so the root keeps its combining vowel.`);
  if(x.k==='v'&&n.k==='r')o.push(`A combining vowel links ${p[i-1].t} to the next root, ${n.t}.`);
  if(x.k==='r'&&n.k==='s'&&/^[aeiou]/.test(n.t))o.push(`-${n.t} begins with a vowel, so no combining vowel is needed after ${x.t}.`)});return glue(o.join(' '))};
function finish(ok){res=ok;S.w[cur.id]=[ok?1:0,Date.now()];save();V.builder()}
V.builder=()=>{
  if(!cur)nextWord();const w=cur,n=w.id.length,own=words.filter(x=>bCh==='all'||x.ch===bCh),known=own.filter(x=>S.w[x.id]?.[0]===1).length;
  const used=new Set(made.map(t=>t.i));
  const tile=(t,a)=>`<button class="tile ${t.k}" data-${a}="${t.i}" aria-label="${KIND[t.k]} ${t.t}">${t.k==='s'?'-':''}${t.t}${t.k==='p'?'-':''}</button>`;
  main.innerHTML=`<section class="stage"><div class="wrap">
  <div class="row"><h1>Word builder</h1><div class="seg" role="group" aria-label="Exercise"><button data-m="build" aria-pressed="${bMode==='build'}">Build it</button><button data-m="split" aria-pressed="${bMode==='split'}">Split it</button></div></div>
  <select id="bch" aria-label="Chapter"><option value="all">All chapters</option>${CHAPTERS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select>
  <div class="card">
  ${res!==null?`<div class="word" style="font-size:clamp(28px,6vw,46px);justify-content:center">${wordHTML(w).replace(/^<div class="word">|<\/div>$/g,'')}</div><p>${w.def} ${sayBtn(w.id)}</p><div class="fb ${res?'ok':'no'}" role="status"><b>${res?'Correct.':'Not quite.'}</b> ${res?'':bMode==='build'?`You built <i>${made.map(t=>t.t).join('')}</i>. `:`You cut <i>${pieces().join(' / ')}</i>. `}${rule(w)}</div>`
  :bMode==='build'?`<p class="mid">${w.def}</p><div class="slot" aria-label="Your word">${made.map(t=>tile(t,'back')).join('')||'<span class="mute small">Tap the parts in order</span>'}</div><div class="tiles">${tiles.filter(t=>!used.has(t.i)).map(t=>tile(t,'add')).join('')}</div>`
  :`<p class="mute">Tap between the letters to cut the word into ${w.parts.length} parts. A combining vowel is its own part.</p><div class="letters" style="grid-template-columns:repeat(${n},minmax(0,1fr));max-width:${n*36}px">${[...w.id].map(l=>`<span aria-hidden="true">${l}</span>`).join('')}${Array.from({length:n-1},(_,i)=>`<button class="cut" data-c="${i+1}" aria-pressed="${cuts.has(i+1)}" aria-label="Cut between ${w.id.slice(0,i+1)} and ${w.id.slice(i+1)}" style="left:${(i+.5)/n*100}%;width:${100/n}%"></button>`).join('')}</div><p class="small mute">${cuts.size} of ${w.parts.length-1} cuts</p>`}
  </div>
  ${res!==null?'<button class="btn go" id="next">Next word</button>':`<div class="grades" style="grid-template-columns:1fr 1fr"><button class="btn" id="give">Show me</button><button class="btn go" id="check" ${(bMode==='build'?made.length:cuts.size)?'':'disabled'}>Check</button></div>`}
  <div class="row"><span class="small mute">${known} of ${own.length} words solved</span><span class="small mute"><span style="color:var(--pre)">prefix</span> · <span style="color:var(--root)">root</span> · <span style="color:var(--vow)">vowel</span> · <span style="color:var(--suf)">suffix</span></span></div></div></section>`;
  const on=(a,f)=>main.querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>f(b.dataset[a]));
  const bc=$('#bch');bc.value=bCh;bc.onchange=()=>{bCh=bc.value;nextWord();V.builder();$('#bch').focus()};
  on('m',m=>{if(m!==bMode){bMode=m;nextWord();V.builder()}});
  on('add',i=>{made.push(tiles.find(t=>t.i==i));V.builder()});
  on('back',i=>{made=made.filter(t=>t.i!=i);V.builder()});
  on('c',c=>{c=+c;cuts.has(c)?cuts.delete(c):cuts.add(c);V.builder();$(`[data-c="${c}"]`).focus({preventScroll:true})});
  if($('#next'))$('#next').onclick=()=>{nextWord();V.builder()};
  if($('#check')){$('#check').onclick=()=>finish(bMode==='build'?made.map(t=>t.t+t.k).join('|')===w.parts.map(p=>p.t+p.k).join('|'):pieces().join('|')===w.parts.map(p=>p.t).join('|'));
  $('#give').onclick=()=>finish(false)}
};
const pieces=()=>{const c=[0,...[...cuts].sort((a,b)=>a-b),cur.id.length];return c.slice(1).map((e,i)=>cur.id.slice(c[i],e))};

/* ---------- skeleton ---------- */
let sMode='explore',sel='femur',ask=null,pickd=null,opts=[],streak=[0,0],lastB=[];
const FIND=BONES.filter(b=>b[0]!=='coccyx');
function nextBone(){
  const pool=(sMode==='find'?FIND:BONES).filter(b=>!lastB.includes(b[0])),miss=pool.filter(b=>S.b[b[0]+sMode]?.[0]===0);
  const from=miss.length&&Math.random()<.4?miss:pool;ask=from[Math.random()*from.length|0];lastB=[ask[0],...lastB].slice(0,6);pickd=null;
  const col=sMode==='form'?3:1;opts=shuffle([ask,...shuffle(BONES.filter(b=>b[col]!==ask[col])).filter((b,i,a)=>a.findIndex(x=>x[col]===b[col])===i).slice(0,3)]);
}
const answer=id=>{if(pickd)return;pickd=id;const ok=id===ask[0];streak[1]++;if(ok)streak[0]++;S.b[ask[0]+sMode]=[ok?1:0,Date.now()];save();V.skeleton()};
V.skeleton=()=>{
  if(sMode!=='explore'&&!ask)nextBone();
  const b=sMode==='explore'?bone[sel]:ask,col=sMode==='form'?3:1,ok=pickd===ask?.[0];
  const facts=`<div class="facts"><div class="big">${b[1]} ${sayBtn(b[1])}</div><p>${b[2]}</p><p><b style="font-weight:500;color:var(--root)">${b[3]}</b> <span class="mute">· ${b[4]}</span></p></div>`;
  const old=$('#sk');
  const modes=[['explore','Explore'],['find','Find'],['name','Name'],['form','Word form']].map(([k,t])=>`<button data-m="${k}" aria-pressed="${sMode===k}">${t}</button>`).join('');
  const side=`${sMode==='explore'?facts+`<div class="names">${BONES.map(x=>`<button data-n="${x[0]}" aria-pressed="${sel===x[0]}">${x[1]}</button>`).join('')}</div>`
  :`<h1>${sMode==='find'?'Tap the '+ask[1]:sMode==='name'?'Which bone is highlighted?':'Which combining form fits?'}</h1>
  ${sMode==='find'?'':`<div class="opts">${opts.map(o=>{const c=pickd?(o===ask?'ok':o[0]===pickd?'no':''):'';return `<button class="opt ${c}" data-o="${o[0]}" ${pickd?'disabled':''}>${o[col]}${c?`<i>${c==='ok'?'Correct':'Your answer'}</i>`:''}</button>`}).join('')}</div>`}
  ${pickd?`<div class="fb ${ok?'ok':'no'}" role="status"><b>${ok?'Correct.':sMode==='find'?'That is the '+bone[pickd][1]+'.':'Not quite.'}</b> ${ask[1]}: ${ask[2]}. ${ask[3]}, as in ${ask[4]}</div><button class="btn go" id="next">Next bone</button>`:''}
  <p class="small mute">${streak[1]?`${streak[0]} of ${streak[1]} right`:'Bones you miss come back sooner.'}</p>`}`;
  if(old){old.innerHTML=side;$('#modes').innerHTML=modes}
  else{main.innerHTML=`<section class="stage sk"><div class="wrap"><div class="top2"><p><a class="back" href="#figures">All figures</a></p><div class="seg" id="modes" role="group" aria-label="Exercise">${modes}</div></div><div class="skbox" id="box"></div><div class="side" id="sk">${side}</div></div></section>`;drawSkel($('#box'),null,'Front view of the human skeleton')}
  const nm=$('.names');if(nm&&nm.scrollWidth>nm.clientWidth)nm.scrollLeft=nm.querySelector('[aria-pressed=true]').offsetLeft-80;
  const svg=$('#box svg');$('#box').className='skbox'+(sMode==='find'?' tall':'');
  if(svg){
    // on a phone, naming exercises zoom to the half of the body that holds the bone
    const half=innerWidth<=600&&(sMode==='name'||sMode==='form');
    svg.setAttribute('viewBox',!half?'55 10 360 822':/femur|patella|tibia|fibula|tarsals|toes/.test(ask[0])?'55 375 360 460':'55 10 360 490');
    const showing=sMode==='explore'?[sel]:sMode==='find'?(pickd&&!ok?[pickd]:[]):[ask[0]];
    light(svg,showing);light(svg,pickd?[ask[0]]:[],'good');if(pickd)svg.querySelectorAll('.good').forEach(e=>e.classList.remove('on'));
    svg.classList.toggle('pick',sMode==='explore'||sMode==='find'&&!pickd);
    svg.onclick=e=>{
      if(sMode!=='explore'&&(sMode!=='find'||pickd))return;
      const hits=[];for(const [r,k] of [[0,1],[5,8],[10,8]])for(let i=0;i<k;i++){const a=i/k*6.283,h=document.elementFromPoint(e.clientX+r*Math.cos(a),e.clientY+r*Math.sin(a))?.closest('[data-b]')?.dataset.b;if(h&&!hits.includes(h))hits.push(h)}
      if(!hits.length)return;
      if(sMode==='explore'){sel=hits[0];V.skeleton()}else answer(hits.includes(ask[0])?ask[0]:hits[0]);
    };
  }
  const on=(a,f)=>main.querySelectorAll(`[data-${a}]`).forEach(x=>x.onclick=()=>f(x.dataset[a]));
  on('m',m=>{sMode=m;ask=null;pickd=null;streak=[0,0];V.skeleton()});
  on('n',n=>{sel=n;V.skeleton();$(`[data-n="${n}"]`).focus({preventScroll:true})});
  on('o',answer);
  if($('#next'))$('#next').onclick=()=>{nextBone();V.skeleton()};
};

/* ---------- results by chapter ---------- */
const items={}; // chapter -> [[store, key], ...] every question, figure label and word that can be answered
for(const c of CHAPTERS)items[c.id]=[];
for(const s of QUIZ)s.qs.forEach((_,i)=>items[s.ch].push(['a',s.id+':'+i]));
for(const f of FIGS)f.list.forEach((_,i)=>items[f.ch].push(['l',f.id+':'+i]));
for(const w of words)items[w.ch].push(['w',w.id]);
const tally=ch=>{let r=0,n=0;for(const [k,i] of items[ch]){const v=S[k][i];if(v){n++;r+=v[0]}}return {ch,r,n,t:items[ch].length,p:n?r/n:0}};
const weakest=()=>CHAPTERS.map(c=>tally(c.id)).filter(t=>t.n>=5).sort((a,b)=>a.p-b.p);
const pct=p=>Math.round(p*100)+'%';
const strength=l=>`<ul class="str">${l.map(t=>`<li><span class="n">${chap[t.ch].name}</span><span class="sc">${pct(t.p)}</span><span class="bar"><i style="width:${t.p*100}%"></i></span><span class="small mute">${t.r} of ${t.n} right</span>${t.ch==='wp'?'<a class="link" href="#builder">Practise</a>':`<button class="link" data-drill="${t.ch}" aria-label="Practise ${chap[t.ch].name}">Practise</button>`}</li>`).join('')}</ul>`;
const wireDrill=()=>main.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>drill(b.dataset.drill));
// missed questions first, then new ones, then the rest
function drill(ch){
  const refs=shuffle(poolOf([ch])),v=r=>r[0]==='fig'?S.l[r[1]+':'+r[2]]:S.a[r[0]+':'+r[1]],rank=r=>{const x=v(r);return !x?1:x[0]?2:0};
  start('drill',chap[ch].name+': practice',refs.sort((a,b)=>rank(a)-rank(b)).slice(0,15),ch);location.hash==='#quiz'?render():location.hash='quiz';
}

/* ---------- dragging: a chip onto a target, or a tap on each ---------- */
function dnd(root,targets,drop,tap){
  root.querySelectorAll('.chip').forEach(c=>{
    let x0,y0,g=null,over=null,moved=false;
    const near=(x,y)=>{let best=null,d=26;for(const t of root.querySelectorAll(targets)){const r=t.getBoundingClientRect(),q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;best=t}}return best};
    const end=()=>{g?.remove();g=null;over?.classList.remove('over');c.classList.remove('lift')};
    c.onpointerdown=e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;moved=false;try{c.setPointerCapture(e.pointerId)}catch{}
      c.onpointermove=e=>{
        if(!moved&&Math.hypot(e.clientX-x0,e.clientY-y0)<7)return;
        if(!moved){moved=true;g=c.cloneNode(true);g.className='chip ghost';g.removeAttribute('data-k');document.body.append(g);c.classList.add('lift')}
        g.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-115%)`;
        const t=near(e.clientX,e.clientY);if(t!==over){over?.classList.remove('over');t?.classList.add('over');over=t}
      }};
    c.onpointerup=()=>{c.onpointermove=null;const t=over;if(moved){end();if(t)drop(c.dataset.k,t);over=null}};
    c.onpointercancel=()=>{c.onpointermove=null;end();over=null};
    c.onclick=()=>{if(moved){moved=false;return}tap(c.dataset.k)};
  });
}

/* ---------- figures ---------- */
let F=null; // {id, mode, sel, pick, put, miss, order, at, msg}
const figBy=Object.fromEntries(FIGS.map(f=>[f.id,f]));
const plate=(f,pins,o={})=>`<div class="plate ${f.bones?'bones':''}"><div class="figbox" style="--w:${f.w};--h:${f.h}">${f.bones?'<div class="inl" data-inl></div>':`<img src="${f.file}" alt="${o.alt||f.name}" draggable="false">`}<svg class="lead" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${o.only==null?f.list.map((l,i)=>lead(l,i)).join(''):lead(f.list[o.only],o.only)}</svg><div class="pins">${pins}</div></div></div>`;
const lead=(l,i)=>l.px==null?'':`<path data-l="${i}" d="M${l.px} ${l.py}L${l.x} ${l.y}"/>`;
const dot=l=>l.px==null?'':`<i class="tip" style="left:${l.x}%;top:${l.y}%"></i>`;
const pinAt=l=>`left:${l.px??l.x}%;top:${l.py??l.y}%`;
const inline=(f,on)=>{const b=main.querySelector('[data-inl]');if(b){const s=drawSkel(b,f.vb,f.name);if(s&&on)light(s,[on])}};
const okName=(l,a)=>[l.name,...l.alt].some(x=>norm(x)===norm(a));
const newFig=(id,mode)=>{const n=figBy[id].list.length;F={id,mode,sel:mode==='study'?0:null,pick:null,put:{},miss:[],order:shuffle([...Array(n).keys()]),at:0,done:null,msg:''}};
const mark=(i,ok)=>{S.l[F.id+':'+i]=[ok?1:0,Date.now()];save()};
function finishFig(){
  const n=figBy[F.id].list.length,r=n-F.miss.length,k=F.id+':'+F.mode,o=S.f[k];
  if(!o||r/n>=o[0]/o[1])S.f[k]=[r,n,Date.now()];F.end=true;save();
}
function place(chip,pin){
  if(F.put[pin])return;const l=figBy[F.id].list;chip=+chip;pin=+pin;
  if(l[chip].name===l[pin].name){F.put[pin]=true;if(!F.miss.includes(pin))mark(pin,true);F.msg=`<b>Correct.</b> ${l[pin].name}: ${l[pin].note}`;F.ok=true;F.last=pin}
  else{if(!F.miss.includes(chip)){F.miss.push(chip);mark(chip,false)}F.msg=`<b>Not there.</b> Number ${pin+1} is not the ${l[chip].name}.`;F.ok=false;F.bad=pin}
  F.pick=null;F.sel=null;if(Object.keys(F.put).length===l.length)finishFig();
  V.figures();F.bad=null;
}
function typed(a){
  const l=figBy[F.id].list[F.sel],ok=okName(l,a);F.done=ok;F.put[F.sel]=true;if(!ok)F.miss.push(F.sel);mark(F.sel,ok);
  F.msg=ok?`<b>Correct.</b> ${l.name}: ${l.note}`:`<b>This is the ${l.name}.</b> ${a?`You wrote “${esc(a)}”. `:''}${l.note[0].toUpperCase()+l.note.slice(1)}`;F.ok=ok;
  if(Object.keys(F.put).length===figBy[F.id].list.length)finishFig();
  V.figures();
}
const nextType=()=>{const n=figBy[F.id].list.length;F.done=null;F.msg='';for(let k=1;k<=n;k++){const i=((F.sel??-1)+k)%n;if(!F.put[i]){F.sel=i;break}}};
const gallery=(l,ch)=>`<ul class="gal">${l.map(f=>{const b=['place','type'].map(m=>S.f[f.id+':'+m]).filter(Boolean).sort((a,b)=>b[0]/b[1]-a[0]/a[1])[0];return `<li><a href="#fig-${f.id}"><span class="th">${f.bones?`<span class="inl" data-th="${f.id}"></span>`:`<img src="${f.file}" alt="" loading="lazy">`}</span><span class="n">${f.name}</span>${ch?`<span class="small mute">${chap[f.ch].name}</span>`:''}<span class="small mute">${b?`Best ${b[0]} of ${b[1]}`:plural(f.list.length,'label')}</span></a></li>`}).join('')}</ul>`;
const thumbs=()=>main.querySelectorAll('[data-th]').forEach(e=>drawSkel(e,figBy[e.dataset.th].vb));
V.figures=()=>{
  if(!arg){
    main.innerHTML=`<section class="wrap sec"><h1>Figures</h1><p class="mute lede">Study each figure, then label it by dragging the names or typing them.</p>
    <a class="wide" href="#skeleton"><span class="n">Skeleton explorer</span><span class="small mute">Tap any of the 25 bones, or find and name them</span></a>
${gallery(FIGS,true)}</section>`;thumbs();return}
  const f=figBy[arg],L=f.list;if(!F||F.id!==arg)newFig(arg,'study');
  if(F.mode==='type'&&F.sel==null&&!F.end)nextType();
  const study=F.mode==='study',left=F.order.filter(i=>!F.put[i]);
  const pins=L.map((l,i)=>`${dot(l)}<button class="pin ${F.sel===i?'sel':''} ${F.put[i]?(F.miss.includes(i)?'was':'ok'):''} ${F.bad===i?'bad':''}" style="${pinAt(l)}" data-pin="${i}" aria-label="Marker ${i+1}${study||F.put[i]?', '+l.name:''}">${i+1}</button>`).join('');
  const s=study?L[F.sel]:null;
  const list=`<ol class="key">${L.map((l,i)=>study||F.put[i]?`<li value="${i+1}"><button data-pin="${i}" aria-pressed="${F.sel===i}">${l.name}</button></li>`:'').join('')}</ol>`;
  const fb=F.msg?`<div class="fb ${F.ok?'ok':'no'}" role="status">${F.msg}</div>`:'';
  const n=L.length,side=study?`<div class="facts"><div class="big">${s.name} ${sayBtn(s.name)}</div><p>${s.note[0].toUpperCase()+s.note.slice(1)}</p></div>${list}`
  :F.end?`<h2>${n-F.miss.length} of ${n} right the first time</h2>${fb}<div class="acts"><button class="btn go" id="again">Try again</button><button class="btn" id="other">${F.mode==='place'?'Now type the names':'Place the names'}</button></div>${list}`
  :F.mode==='place'?`<div class="tray"><p class="mute" id="how">${F.pick!=null?`Now tap the marker for <b>${L[F.pick].name}</b>.`:F.sel!=null?`Now tap the name for number <b>${F.sel+1}</b>.`:'Drag each name onto its marker, or tap a name and then a marker.'}</p><div class="chips">${left.map(i=>`<button class="chip" data-k="${i}" aria-pressed="${F.pick===i}">${L[i].name}</button>`).join('')}</div>${fb}</div><p class="small mute">${n-left.length} of ${n} placed</p>`
  :`<h2>What is number ${F.sel+1}?</h2>${F.done==null?`<form class="ty" id="f"><input type="text" id="typed" aria-label="Name of number ${F.sel+1}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn go">Check</button></form><button class="link" id="give">Show me</button>`:`${fb}<button class="btn go" id="next">Next</button>`}<p class="small mute">${Object.keys(F.put).length} of ${n} named. Tap a marker to choose it.</p>`;
  const modes=[['study','Study'],['place','Place names'],['type','Type names']].map(([k,t])=>`<button data-m="${k}" aria-pressed="${F.mode===k}">${t}</button>`).join('');
  if(!$(`#fg[data-id="${f.id}"]`)){
    const [who,file,lic]=f.credit?f.credit.split('|'):[];
    main.innerHTML=`<section class="stage fgs"><div class="wrap" id="fg" data-id="${f.id}"><div class="hd"><p><a class="back" href="#figures">All figures</a></p><h1>${f.name}</h1><div class="seg" id="modes" role="group" aria-label="Exercise"></div></div>${plate(f,'')}<div class="side" id="sd"></div>
    <p class="cred small mute">${f.bones?'Drawing: LadyofHats, public domain.':who?`Drawing: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${lic?who.replace(/, CC BY.*$/,''):who}</a>${lic?`, <a href="${lic}" target="_blank" rel="noopener">${who.match(/CC BY.*$/)[0]}</a>`:''}. Labels removed and colours changed${/SA/.test(who)?'; this version has the same licence':''}.`:'Simplified drawing made for this app, not to scale.'}</p></div></section>`;inline(f)}
  $('#fg').className='wrap '+(study||F.end?'':'work '+F.mode);
  $('#modes').innerHTML=modes;$('.pins').innerHTML=pins;$('#sd').innerHTML=side;
  if(f.bones){const v=$('.inl svg');if(v)light(v,F.sel!=null&&L[F.sel].bone?[L[F.sel].bone]:[])}
  main.querySelectorAll('.lead path').forEach(p=>p.classList.toggle('sel',+p.dataset.l===F.sel));
  const on=(a,g)=>main.querySelectorAll(`[data-${a}]`).forEach(x=>x.onclick=()=>g(x.dataset[a]));
  on('m',m=>{newFig(f.id,m);V.figures()});
  on('pin',i=>{i=+i;if(study){F.sel=i;V.figures()}else if(F.end)return;else if(F.mode==='place'){if(F.put[i])return;if(F.pick!=null)place(F.pick,i);else{F.sel=F.sel===i?null:i;F.msg='';V.figures()}}else if(!F.put[i]){F.sel=i;F.done=null;F.msg='';V.figures()}});
  if(F.mode==='place'&&!F.end)dnd(main,'.pin:not(.ok):not(.was)',(k,t)=>place(k,t.dataset.pin),k=>{if(F.sel!=null)place(k,F.sel);else{F.pick=F.pick===+k?null:+k;F.msg='';V.figures()}});
  const w=$('#f');if(w){w.onsubmit=e=>{e.preventDefault();const v=$('#typed').value.trim();if(v)typed(v)};if(matchMedia('(hover:hover)').matches||F.at++)$('#typed').focus({preventScroll:true})}
  if($('#give'))$('#give').onclick=()=>typed('');
  if($('#next')){$('#next').onclick=()=>{nextType();V.figures()};$('#next').focus({preventScroll:true})}
  if($('#again'))$('#again').onclick=()=>{newFig(f.id,F.mode);V.figures()};
  if($('#other'))$('#other').onclick=()=>{newFig(f.id,F.mode==='place'?'type':'place');V.figures()};
};

/* ---------- questions, shared by quizzes and the exam ----------
   it = {r: reference, ans, opts, seq, pair, pick, slot}; a reference is [set id, index] or ['fig', figure id, label index] */
const item=r=>({r,ans:null});
const norm=s=>s.toLowerCase().replace(/[^a-z]/g,'').replace(/ae|oe/g,'e').replace(/our/g,'or');
const setBy=Object.fromEntries(QUIZ.map(s=>[s.id,s]));
const ref=r=>{
  if(r[0]!=='fig')return setBy[r[0]].qs[r[1]];
  const f=figBy[r[1]],l=f.list[r[2]],q=['Which structure does the marker show?',l.name,shuffle(f.list.filter(x=>x!==l)).slice(0,3).map(x=>x.name),l.name+': '+l.note];q.fig=[f,r[2]];return q};
const chOf=r=>r[0]==='fig'?figBy[r[1]].ch:setBy[r[0]].ch;
const poolOf=chs=>[...QUIZ.filter(s=>chs.includes(s.ch)).flatMap(s=>s.qs.map((_,i)=>[s.id,i])),...FIGS.filter(f=>chs.includes(f.ch)).flatMap(f=>f.list.map((_,i)=>['fig',f.id,i]))];
const type=q=>typeof q[1]==='boolean'?'tf':typeof q[1]==='string'?'mc':q[1].type?'ty':q[1].match?'ma':'or';
const ansText=q=>({tf:()=>q[1]?'True':'False',mc:()=>q[1],ty:()=>q[1].type[0],or:()=>q[1].order.join(', '),ma:()=>q[1].match.map(p=>p.join(': ')).join('; ')})[type(q)]();
const why=q=>glue(q[type(q)==='mc'?3:2]);
const right=it=>{const q=ref(it.r),t=type(q);if(it.ans===null)return false;
  return t==='ty'?q[1].type.some(x=>norm(x)===norm(it.ans)):t==='ma'?q[1].match.every((_,i)=>it.ans[i]===i):it.ans===(t==='or'?q[1].order.join(', '):ansText(q))};
const record=(r,ok)=>{const v=[ok?1:0,Date.now()];if(r[0]==='fig')S.l[r[1]+':'+r[2]]=v;else S.a[r[0]+':'+r[1]]=v};
// draws the question into #qb. done: show the solution. on(change): called after every change with true when the answer is complete
function ask1(it,done,on){
  const q=ref(it.r),t=type(q),box=$('#qb');
  it.opts??=t==='tf'?['True','False']:t==='mc'?shuffle([q[1],...q[2]]):t==='or'?shuffle(q[1].order):t==='ma'?shuffle(q[1].match.map((_,i)=>i)):[];
  if(t==='or'){it.seq??=[]}if(t==='ma'){it.pair??={}}
  let b='';
  if(t==='mc'||t==='tf')b=`<div class="opts">${it.opts.map((o,i)=>{const c=done?(o===ansText(q)?'ok':o===it.ans?'no':''):o===it.ans?'mine':'';return `<button class="opt ${c}" data-o="${i}" ${done?'disabled':`aria-pressed="${o===it.ans}"`}>${esc(o)}${done&&c?`<i>${c==='ok'?'Correct':'Your answer'}</i>`:''}</button>`}).join('')}</div>`;
  if(t==='ty')b=`<form class="ty" id="f"><input type="text" id="typed" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(it.ans||'')}" ${done?'disabled':''}><button class="btn go" ${done||on.live?'hidden':''}>Check</button></form>`;
  if(t==='or')b=`<div class="slot">${it.seq.map((o,i)=>`<button class="tile r" data-u="${i}" ${done?'disabled':''}>${esc(o)}</button>`).join('')||'<span class="mute small">Tap them in order</span>'}</div><div class="tiles">${it.opts.filter(o=>!it.seq.includes(o)).map(o=>`<button class="tile r" data-p="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  if(t==='ma'){const M=q[1].match,used=Object.values(it.pair);
    b=`<ul class="mt">${M.map((m,i)=>{const p=it.pair[i],c=done?(p===i?'ok':'no'):'';return `<li class="${c}"><span class="l">${esc(m[0])}</span><button class="ms ${it.slot===i?'sel':''} ${p==null?'':'full'}" data-s="${i}" ${done?'disabled':''} aria-label="${esc(m[0])}: ${p==null?'empty':esc(M[p][1])}">${p==null?'<span class="mute small">Drop the match here</span>':esc(M[p][1])}</button>${c==='no'?`<span class="fix small">Correct: ${esc(m[1])}</span>`:''}</li>`}).join('')}</ul>${done||used.length===M.length?'':`<div class="chips tray">${it.opts.filter(i=>!used.includes(i)).map(i=>`<button class="chip" data-k="${i}" aria-pressed="${it.pick===i}">${esc(M[i][1])}</button>`).join('')}</div>`}`}
  const fig=q.fig?(([f,i])=>plate(f,`${dot(f.list[i])}<span class="pin sel" style="${pinAt(f.list[i])}">?</span>`,{only:i,alt:'Figure: '+f.name}))(q.fig):'';
  box.innerHTML=`${fig}${!q.fig&&!(Q&&view!=='exam'&&Q.id===it.r[0])?`<p class="small mute ctx">${setBy[it.r[0]].name}${t==='ty'?': type your answer':''}</p>`:''}<p class="q">${esc(q[0]).replace('____','<span aria-label="blank">______</span>')}</p>${b}`;
  if(q.fig)inline(q.fig[0],q.fig[0].list[q.fig[1]].bone);
  if(done)return;
  const each=(a,g)=>box.querySelectorAll(`[data-${a}]`).forEach(x=>x.onclick=()=>g(x.dataset[a])),again=f=>{ask1(it,false,on);on(f)};
  each('o',i=>{it.ans=it.opts[i];again(true)});
  each('p',p=>{it.seq.push(p);const f=it.seq.length===it.opts.length;it.ans=f?it.seq.join(', '):null;again(f)});
  each('u',i=>{it.seq.splice(i,1);it.ans=null;again(false)});
  if(t==='ma'){
    const set=(k,s)=>{k=+k;for(const i in it.pair)if(it.pair[i]===k)delete it.pair[i];it.pair[s]=k;it.pick=null;it.slot=null;const f=Object.keys(it.pair).length===q[1].match.length;it.ans=f?{...it.pair}:null;again(f)};
    each('s',s=>{s=+s;if(it.pick!=null)return set(it.pick,s);if(it.pair[s]!=null){delete it.pair[s];it.ans=null;return again(false)}it.slot=it.slot===s?null:s;again(false)});
    dnd(box,'.ms',(k,e)=>set(k,e.dataset.s),k=>{if(it.slot!=null)set(k,it.slot);else{it.pick=it.pick===+k?null:+k;again(it.ans!==null)}});
  }
  if(t==='ty'){const y=$('#typed');$('#f').onsubmit=e=>{e.preventDefault();const v=y.value.trim();if(v){it.ans=v;on(true,true)}};y.oninput=()=>{if(on.live)it.ans=y.value.trim()||null};if(matchMedia('(hover:hover)').matches)y.focus({preventScroll:true})}
}
const missList=l=>`<ul class="miss">${l.map(it=>{const q=ref(it.r);return `<li>${q.fig?esc(q.fig[0].name)+', marked structure':esc(q[0]).replace(/____\.?/,'…')}<br>${type(q)==='ma'?`<b>${q[1].match.map(p=>esc(p.join(': '))).join('<br>')}</b>`:`<b>${esc(ansText(q))}.</b>`}${it.ans&&typeof it.ans==='string'?` <span class="mute">You answered: ${esc(it.ans)}.</span>`:it.ans===null?' <span class="mute">No answer.</span>':''} <span class="mute">${esc(why(q))}</span></li>`}).join('')}</ul>`;

/* ---------- quiz ---------- */
let Q=null,qCh='mus'; // Q = {id, name, list: [items], i, checked, retry}
const start=(id,name,refs,ch)=>{Q={id,name,ch,list:refs.map(item),i:0,checked:false}};
const mixed=chs=>shuffle(poolOf(chs)).slice(0,15);
function check(){const it=Q.list[Q.i];if(Q.checked||it.ans===null)return;Q.checked=true;it.ok=right(it);record(it.r,it.ok);save();V.quiz()}
function advance(){Q.i++;Q.checked=false;
  if(Q.i>=Q.list.length&&!Q.saved){Q.saved=true;const n=Q.list.length,r=Q.list.filter(x=>x.ok).length;
    if(!Q.retry&&setBy[Q.id]){const o=S.q[Q.id],p=r/n;S.q[Q.id]=[o&&o[0]/o[1]>p?o[0]:r,o&&o[0]/o[1]>p?o[1]:n,Date.now()];save()}}
  V.quiz()}
const setRow=s=>`<li><button data-s="${s.id}"><span class="n">${s.name}</span><span class="small mute">${plural(s.qs.length,'question')}${s.src?'. '+s.src:''}</span><span class="sc">${S.q[s.id]?S.q[s.id][0]+'/'+S.q[s.id][1]:''}</span></button></li>`;
const wireSets=()=>main.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=setBy[b.dataset.s];start(s.id,s.name,s.qs.map((_,i)=>[s.id,i]),s.ch);location.hash==='#quiz'?V.quiz():location.hash='quiz'});
const quizChs=CHAPTERS.filter(c=>QUIZ.some(s=>s.ch===c.id));
V.quiz=()=>{
  if(!Q){
    main.innerHTML=`<section class="stage"><div class="wrap"><h1>Quizzes</h1>
    <a class="wide" href="#exam"><span class="n">${E&&!E.over?'Continue your exam':'Exam mode'}</span><span class="small mute">Timed test on the chapters you choose, with your weakest chapters</span></a>
    <div class="row"><select id="qc" aria-label="Chapter">${quizChs.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><button class="btn" id="mix">Mixed test</button></div>
    <ul class="sets">${QUIZ.filter(s=>s.ch===qCh).map(setRow).join('')}</ul>${SITE?'':`<p class="small mute">The tasks follow ${chap[qCh].src} of your guide. Claude wrote the answers and explanations.</p>`}</div></section>`;
    const c=$('#qc');c.value=qCh;c.onchange=()=>{qCh=c.value;V.quiz();$('#qc').focus()};
    $('#mix').onclick=()=>{start('mix',chap[qCh].name+': mixed test',mixed([qCh]),qCh);V.quiz()};wireSets();return}
  const leave=()=>{Q=null;V.quiz();scrollTo(0,0)};
  if(Q.i>=Q.list.length){
    const miss=Q.list.filter(x=>!x.ok),n=Q.list.length;
    main.innerHTML=`<section class="stage"><div class="wrap"><h1>${n-miss.length} of ${n} right</h1><p class="mute">${Q.name}</p>${miss.length?missList(miss):'<p>No mistakes.</p>'}<div class="acts">${miss.length?'<button class="btn go" id="re">Retry the missed ones</button>':''}<button class="btn ${miss.length?'':'go'}" id="out">All quizzes</button></div></div></section>`;
    if($('#re'))$('#re').onclick=()=>{start(Q.id,Q.name,miss.map(x=>x.r),Q.ch);Q.retry=true;V.quiz();scrollTo(0,0)};
    $('#out').onclick=leave;return}
  const it=Q.list[Q.i],q=ref(it.r),t=type(q),done=Q.checked;
  main.innerHTML=`<section class="stage"><div class="wrap"><div class="row"><span class="mute">${Q.name}, question ${Q.i+1} of ${Q.list.length}</span><button class="link" id="out">Leave quiz</button></div><div class="bar"><i style="width:${(Q.i+(done?1:0))/Q.list.length*100}%"></i></div><div id="qb"></div>
  ${done?`<div class="fb ${it.ok?'ok':'no'}" role="status"><b>${it.ok?'Correct.':t==='ma'?`${q[1].match.filter((_,i)=>it.ans[i]===i).length} of ${q[1].match.length} pairs right.`:'The answer is '+esc(ansText(q))+'.'}</b> ${esc(why(q))}</div><button class="btn go" id="next">${Q.i+1<Q.list.length?'Next question':'See result'}</button>`:t==='ma'?'<button class="btn go" id="chk" disabled>Check</button>':''}</div></section>`;
  ask1(it,done,full=>{if(t==='ma'){const c=$('#chk');c.disabled=!full}else if(full)check()});
  if($('#chk')){$('#chk').disabled=it.ans===null;$('#chk').onclick=check}
  $('#out').onclick=leave;
  if($('#next')){$('#next').onclick=()=>{advance();scrollTo(0,0)};$('#next').focus({preventScroll:true})}
};

/* ---------- exam ---------- */
let E=null,setup={chs:null,n:20,pace:45},clock;
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const leftS=()=>Math.max(0,Math.ceil((E.end-Date.now())/1000));
function startExam(){
  // take turns between chapters, about one figure question in five
  const per=setup.chs.map(ch=>{const all=shuffle(poolOf([ch])),fig=all.filter(r=>r[0]==='fig'),q=all.filter(r=>r[0]!=='fig'),o=[];while(q.length||fig.length)o.push((o.length%5===2&&fig.length||!q.length?fig:q).pop());return o});
  const refs=[];for(let i=0;refs.length<setup.n&&per.some(p=>p.length);i++){const p=per[i%per.length];if(p.length)refs.push(p.shift())}
  E={list:shuffle(refs).map(item),i:0,t0:Date.now(),end:Date.now()+refs.length*setup.pace*1000};V.exam();scrollTo(0,0);
}
function endExam(){
  if(!E||E.over)return;clearInterval(clock);E.over=true;E.used=Math.min(Math.round((Date.now()-E.t0)/1000),Math.round((E.end-E.t0)/1000));E.late=Date.now()>=E.end;
  for(const it of E.list){it.ok=right(it);record(it.r,it.ok)}
  S.x['e'+E.t0]=[E.list.filter(x=>x.ok).length,E.list.length,E.used,Date.now()];save();if(view==='exam'){V.exam();scrollTo(0,0)}
}
V.exam=()=>{
  clearInterval(clock);
  if(!E){
    setup.chs??=quizChs.map(c=>c.id);const w=weakest(),h=Object.values(S.x).sort((a,b)=>b[3]-a[3]).slice(0,5),seg=(k,o,l)=>`<div class="seg" role="group" aria-label="${l}">${o.map(([v,t])=>`<button data-${k}="${v}" aria-pressed="${setup[k==='n'?'n':'pace']===v}">${t}</button>`).join('')}</div>`;
    const total=Math.min(setup.n,poolOf(setup.chs).length),secs=total*setup.pace;
    main.innerHTML=`<section class="stage"><div class="wrap"><p><a class="back" href="#quiz">All quizzes</a></p><h1>Exam mode</h1><p class="mute">A mixed test against the clock. You see the answers at the end.</p>
    <div class="fset"><div class="row"><h2>Chapters</h2><button class="link" id="all">${setup.chs.length===quizChs.length?'Clear all':'Choose all'}</button></div><div class="tog">${quizChs.map(c=>`<button data-c="${c.id}" aria-pressed="${setup.chs.includes(c.id)}">${c.name}</button>`).join('')}</div></div>
    <div class="two"><div class="fset"><h2>Questions</h2>${seg('n',[[10,'10'],[20,'20'],[40,'40']],'Number of questions')}</div><div class="fset"><h2>Pace</h2>${seg('t',[[60,'Calm'],[45,'Normal'],[30,'Fast']],'Pace')}</div></div>
    <button class="btn go" id="go" ${total?'':'disabled'}>${total?`Start: ${total} questions in ${secs%60?mmss(secs):secs/60} minutes`:'Choose a chapter'}</button>
    <div class="fset"><h2>Your weakest chapters</h2>${w.length?strength(w.slice(0,5)):'<p class="mute">Answer at least five questions in a chapter and it appears here, weakest first.</p>'}</div>
    ${h.length?`<div class="fset"><h2>Past exams</h2><ul class="hist">${h.map(x=>`<li><span>${new Date(x[3]).toLocaleDateString('en-GB',{day:'numeric',month:'long'})}</span><span class="mute">${mmss(x[2])} min</span><span class="sc">${x[0]}/${x[1]}</span></li>`).join('')}</ul></div>`:''}</div></section>`;
    main.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c,a=setup.chs;setup.chs=a.includes(c)?a.filter(x=>x!==c):[...a,c];V.exam();$(`[data-c="${c}"]`).focus({preventScroll:true})});
    main.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{setup.n=+b.dataset.n;V.exam()});main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{setup.pace=+b.dataset.t;V.exam()});
    $('#all').onclick=()=>{setup.chs=setup.chs.length===quizChs.length?[]:quizChs.map(c=>c.id);V.exam()};$('#go').onclick=startExam;wireDrill();return}
  if(E.over){
    const miss=E.list.filter(x=>!x.ok),n=E.list.length,by={};for(const it of E.list){const c=chOf(it.r);(by[c]??={ch:c,r:0,n:0}).n++;if(it.ok)by[c].r++}
    const l=Object.values(by).map(b=>({...b,p:b.r/b.n})).sort((a,b)=>a.p-b.p);
    main.innerHTML=`<section class="stage"><div class="wrap"><h1>${n-miss.length} of ${n} right</h1><p class="mute">${E.late?'Time was up':'Finished in '+mmss(E.used)+' minutes'}. ${pct((n-miss.length)/n)} correct.</p><div class="fset"><h2>Result by chapter, weakest first</h2>${strength(l)}</div>${miss.length?`<div class="fset"><h2>To review</h2>${missList(miss)}</div>`:''}<div class="acts"><button class="btn go" id="new">New exam</button><a class="btn" href="#quiz">All quizzes</a></div></div></section>`;
    $('#new').onclick=()=>{E=null;V.exam();scrollTo(0,0)};wireDrill();return}
  if(Date.now()>=E.end)return endExam();
  const it=E.list[E.i],n=E.list.length,open=()=>E.list.filter(x=>x.ans===null).length;
  main.innerHTML=`<section class="stage"><div class="wrap"><div class="row"><span class="mute">Question ${E.i+1} of ${n}</span><span class="clk" id="clk" role="timer" aria-label="Time left"></span></div>
  <div class="dots" role="group" aria-label="Questions">${E.list.map((x,i)=>`<button data-j="${i}" class="${x.ans===null?'':'has'}" ${i===E.i?'aria-current="true"':''} aria-label="Question ${i+1}${x.ans===null?'':', answered'}"></button>`).join('')}</div><div id="qb"></div>
  <div class="grades two2"><button class="btn" id="prev" ${E.i?'':'disabled'}>Back</button><button class="btn ${E.i<n-1?'go':''}" id="nx" ${E.i<n-1?'':'disabled'}>Next</button></div>
  ${E.ask?`<div class="fb no" role="status"><b>${plural(open(),'question')} without an answer.</b> Finish anyway?</div><div class="acts"><button class="btn go" id="yes">Finish exam</button><button class="btn" id="no">Keep going</button></div>`:`<button class="${E.i===n-1?'btn go':'link'}" id="fin">Finish exam</button>`}</div></section>`;
  const go=i=>{E.i=i;E.ask=false;V.exam();scrollTo(0,0)};
  const on=(full,enter)=>{main.querySelector(`[data-j="${E.i}"]`).classList.toggle('has',it.ans!==null);if(enter&&E.i<n-1)go(E.i+1)};on.live=true;ask1(it,false,on);
  main.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>go(+b.dataset.j));
  $('#prev').onclick=()=>go(E.i-1);$('#nx').onclick=()=>go(E.i+1);
  if($('#fin'))$('#fin').onclick=()=>{if(open()){E.ask=true;V.exam();$('#yes').focus()}else endExam()};
  if($('#yes')){$('#yes').onclick=endExam;$('#no').onclick=()=>go(Math.max(0,E.list.findIndex(x=>x.ans===null)))}
  const tick=()=>{const s=leftS(),c=$('#clk');if(!s)return endExam();if(c){c.textContent=mmss(s);c.classList.toggle('low',s<=60)}};tick();clock=setInterval(tick,500);
};

/* ---------- jumping game ---------- */
let J=null,jOpen=false,jCh='all',jEnd=null,jSound=true;
try{jSound=localStorage.getItem('medical-english-sound')!=='off'}catch{}
// words missed in the cards come up more often, then new ones; words missed or marked Review again in the game have their own turns (again)
const jWeight=c=>{const j=S.j[c.key],s=st(c);return s?.[4]>0&&s[0]<7?6:j?1:3};
const jKnown=c=>S.k[c.key]?.[0]===1,jAgain=c=>S.j[c.key]?.[0]===0,jWas=new Map,jCredits=g=>g?g[8]??S.m.credits?.[0]??0:0;
const jSaved=ch=>S.s['jump:'+ch]?.[1]>0?S.s['jump:'+ch]:null;let jPick=false;
function jRecord(c,ok){
  S.j[c.key]=[ok?1:0,Date.now()];
  if(!ok){const s=st(c);S.c[c.key]=[0,today(),Date.now(),(s?.[3]||0)+1,(s?.[4]||0)+1]} // back in today's cards
  save();
}
/* ---------- ranking, only on the public site ----------
   A game counts in the week in which it was started. Weeks begin on Monday, 00:00 UTC. */
const R={me:undefined,tab:'week',form:false,msg:'',lists:{},busy:false}; // me: own entry, null: not in the ranking, undefined: not known yet
const weekOf=t=>Math.floor((Math.floor(t/864e5)+3)/7);
const wordsFor=n=>Math.ceil((Math.sqrt(1+4*n)-1)/2); // fewest words that can bring n points
function rankNote(score,words,start){
  const w=weekOf(Date.now());for(const k of weekOf(start)===w?['all',w]:['all'])if(score>(S.r[k]?.[0]||0))S.r[k]=[score,words,Date.now()];
}
function myBest(){ // for the entry: the best of this browser, the account and the entry itself
  const w=weekOf(Date.now()),o=R.me,top=l=>l.filter(Boolean).reduce((a,b)=>b[0]>a[0]?b:a,[0,0]);
  const old=Object.entries(S.g).filter(([k])=>k.startsWith('jump:')).map(([,v])=>[v[0],Math.max(v[1],wordsFor(v[0]))]); // from before the ranking
  const wk=top([S.r[w],o?.week===w&&[o.score,o.words]]),all=top([S.r.all,o&&[o.all,o.allWords],wk,...old]);
  return {all:all[0],allWords:all[1],week:w,score:wk[0],words:wk[1]};
}
async function rankSend(name=R.me?.name){
  if(!A||!me||!name)return;
  const v={name,...myBest()},o=R.me,id=me.id;
  if(o&&o.name===name&&o.all===v.all&&(o.week===v.week&&o.score===v.score||!v.score&&o.week!==v.week))return;
  await A.ranking.save(id,v);if(me?.id===id){R.me=v;R.lists={}}
}
const nick=/^[\p{L}\p{N}][\p{L}\p{M}\p{N} _.-]{1,19}$/u;
async function board(){
  const e=$('#rank');if(!e||!SITE||!window.FIREBASE||!A)return;
  const tab=R.tab,w=weekOf(Date.now()),key=tab==='week'?w:'all',who=me?.id;
  try{
    if(me&&R.me===undefined){const m=await A.ranking.mine(who);if(me?.id!==who)return;R.me=m}
    if(R.me)await rankSend().catch(()=>{});
    let l=R.lists[key];if(!l||Date.now()-l.t>60000)l=R.lists[key]={t:Date.now(),rows:await (tab==='week'?A.ranking.week(w):A.ranking.all())};
    if($('#rank')&&R.tab===tab&&me?.id===who)drawBoard(l.rows.map(p=>({id:p.id,name:String(p.name),n:tab==='week'?p.score:p.all})));
  }catch(x){const b=$('#rank');if(!b)return;
    if(x?.code==='permission-denied'){b.hidden=true;return} // the database rules for the ranking are not in place
    b.hidden=false;b.innerHTML='<h2>Ranking</h2><p class="mute">The ranking could not be loaded.</p><button class="btn" id="rre">Try again</button>';$('#rre').onclick=board}
}
function drawBoard(rows){
  const b=$('#rank'),mine=me&&R.me?(R.tab==='week'?myBest().score:myBest().all):0,listed=rows.some(r=>r.id===me?.id),place=r=>rows.filter(q=>q.n>r.n).length+1,last=rows.length>=20?rows.at(-1).n:0;
  const days=7-(Math.floor(Date.now()/864e5)+3)%7;
  b.hidden=false;b.innerHTML=`<div class="row"><h2>Ranking</h2><div class="seg" role="group" aria-label="Ranking"><button data-r="week" aria-pressed="${R.tab==='week'}">This week</button><button data-r="all" aria-pressed="${R.tab==='all'}">All time</button></div></div>
  ${!me?'<p><a href="#account">Sign in with Google</a> to join the ranking.</p>'
  :R.form?`<form id="rf" class="rform"><label for="rn">Nickname</label><div><input type="text" id="rn" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(R.me?.name||'')}"><button class="btn go">${R.me?'Save':'Join'}</button><button class="btn" type="button" id="rx">Cancel</button></div><p class="small mute">Everyone can see your nickname and best scores. Your Google name and email stay private.</p></form>`
  :R.me?`<p class="small">Playing as <b>${esc(R.me.name)}</b> <button class="link" id="rj">Change nickname</button><button class="link" id="rl">Leave the ranking</button></p>`
  :'<button class="btn" id="rj">Join the ranking</button>'}<p class="small rmsg" id="rmsg" role="status">${esc(R.msg)}</p>
  ${rows.length?`<ol class="ranks">${rows.map(r=>`<li class="${r.id===me?.id?'mine':''}"><span class="pl">${place(r)}</span><span class="nm">${esc(r.name)}${r.id===me?.id?' <small>You</small>':''}</span><b>${r.n}</b></li>`).join('')}</ol>`:`<p class="mute">${R.tab==='week'?'Nobody has a score this week yet. The first place is free.':'Nobody is in the ranking yet.'}</p>`}
  ${R.me&&!listed?`<p>${mine?`You have ${plural(mine,'point')}, ${last-mine+1} short of the top 20.`:R.tab==='week'?'You have no score this week yet. Start a new game to get one.':'Play a game to get a score.'}</p>`:''}
  <p class="small mute">${R.tab==='week'?`Each player's best single game started this week. The list starts again on Monday, ${days===1?'tomorrow':'in '+days+' days'}.`:"Each player's best single game."}</p>`;
  const say=t=>{R.msg=t;const m=$('#rmsg');if(m)m.textContent=t},again=()=>drawBoard(rows);
  b.querySelectorAll('[data-r]').forEach(t=>t.onclick=()=>{R.tab=t.dataset.r;R.msg='';board().then(()=>$(`[data-r="${R.tab}"]`)?.focus({preventScroll:true}))});
  if($('#rj'))$('#rj').onclick=()=>{R.form=true;R.msg='';again();$('#rn').focus()};
  if($('#rx'))$('#rx').onclick=()=>{R.form=false;R.msg='';again();$('#rj').focus()};
  if($('#rl'))$('#rl').onclick=async()=>{try{await A.ranking.leave(me.id);R.me=null;R.lists={};R.msg='You left the ranking. Your scores are still saved for you.';board()}catch{say('That did not work. Try again in a moment.')}};
  if($('#rf'))$('#rf').onsubmit=async e=>{e.preventDefault();const n=$('#rn').value.trim().replace(/\s+/g,' ');
    if(!nick.test(n))return say('Use 2 to 20 letters or numbers. Spaces, dots, hyphens and underscores are fine too.');
    if(R.busy)return;R.busy=true;say('Saving…');
    try{await rankSend(n);R.form=false;R.msg='';R.lists={};board()}catch{say('That did not work. Try again in a moment.')}R.busy=false};
}
V.jump=()=>{
  J?.stop();J=null;
  if(!jPick&&!jEnd){const l=['all',...CHAPTERS.map(c=>c.id)].filter(jSaved).sort((a,b)=>jSaved(b)[7]-jSaved(a)[7]);if(l.length)jCh=l[0]} // open on the latest saved game
  const best=S.g['jump:'+jCh],game=jSaved(jCh),r=jEnd,mine=cards.filter(c=>jCh==='all'||c.deck.ch===jCh),known=mine.filter(jKnown),left=mine.length-known.length;
  main.innerHTML=`<section class="jump" id="jb"><div class="jmenu"><div class="jfig"><canvas id="jp" width="600" height="380" aria-hidden="true"></canvas></div>
  ${r?`<h1 class="jbig"><b>${r.score}</b> ${r.score===1?'point':'points'}${r.record?', a new best':''}</h1><p class="mute">${r.right} of ${plural(r.words,'word')} right the first time${r.best>1?`, ${r.best} perfect landings in a row`:''}.</p>
  ${r.missed.length?`<div class="jmiss"><h2>Look at these again</h2><ul class="miss">${r.missed.map(c=>`<li><b>${c.f}</b> ${c.m} ${sayBtn(spoken(c.f))}</li>`).join('')}</ul></div>`:''}`
  :game?`<h1>Word jump</h1><p>You have a saved game: ${plural(game[0],'point')} and ${plural(jCredits(game),'credit')} after ${plural(game[1],'word')}.</p>`
  :`<h1>Word jump</h1><p>Tap the right word, then hold anywhere on the screen and let go to jump. The longer you hold, the farther you go.</p><p class="mute">You have three jumps for each word. A perfect landing in the middle earns extra points and a credit, and a credit buys one more jump in the same game. It goes on until your jumps and credits run out.</p>`}
  <select id="jc" aria-label="Chapter"><option value="all">All chapters</option>${CHAPTERS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select>
  <div class="acts">${game?`<button class="btn go" id="jco" ${left?'':'disabled'}>Continue</button>`:''}<button class="btn ${game?'':'go'}" id="jgo" ${left?'':'disabled'}>${game?'New game':r?'Play again':'Play'}</button><button class="btn" id="jso" aria-pressed="${jSound}">Sound ${jSound?'on':'off'}</button></div>
  ${left?'':'<p>You have mastered every word here. Put one back to play.</p>'}${best?`<p class="small mute">Best score here: ${best[0]}</p>`:''}
  ${known.length?`<details class="jknown" ${jOpen?'open':''}><summary>Mastered words: ${known.length}</summary><p class="small mute">These stay out of the game.</p><ul class="miss">${known.map(c=>`<li><span><b>${c.f}</b> ${c.m}</span><button class="btn" data-back="${esc(c.key)}" aria-label="Put back ${esc(c.f)}">Put back</button></li>`).join('')}</ul></details>`:''}<div class="rank" id="rank" hidden></div></div></section>`;
  board();
  JUMP.scene($('#jp'));
  const c=$('#jc');c.value=jCh;c.onchange=()=>{jCh=c.value;jPick=true;jEnd=null;V.jump();$('#jc').focus()};
  const kd=$('.jknown');if(kd)kd.ontoggle=()=>{jOpen=kd.open};
  main.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{S.k[b.dataset.back]=[0,Date.now()];save();const y=scrollY;V.jump();scrollTo(0,y)});
  $('#jso').onclick=()=>{jSound=!jSound;try{localStorage.setItem('medical-english-sound',jSound?'on':'off')}catch{}$('#jso').textContent='Sound '+(jSound?'on':'off');$('#jso').setAttribute('aria-pressed',jSound)};
  const play=from=>{
    JUMP.wake();jEnd=null;const ch=jCh,b=$('#jb'),k='jump:'+ch,was=from?from[6]:S.g[k]?.[0]||0;let saved=!!from;const t0=from?from[9]??from[7]:Date.now(); // saved: the stored game is this one
    const keep=(g,on)=>{if(g)rankNote(g.score,g.turn??g.words,t0);if(g&&g.score>(S.g[k]?.[0]||0))S.g[k]=[g.score,g.right,Date.now()];S.s[k]=on?[g.score,g.turn,g.right,g.streak,g.best,g.earned,was,Date.now(),g.credits,t0]:[0,0,0,0,0,0,0,Date.now(),0,0];save()};
    const menu=()=>{J=null;if(view==='jump'){V.jump();scrollTo(0,0);($('#jco')||$('#jgo')).focus({preventScroll:true})}};
    J=JUMP.mount(b,{cards:cards.filter(c=>ch==='all'||c.deck.ch===ch),all:cards,sound:jSound,weight:jWeight,again:jAgain,known:jKnown,credits:jCredits(from),best:was,
      from:from&&{score:from[0],turn:from[1],right:from[2],streak:from[3],best:from[4],earned:from[5]},
      onCredits:n=>{const g=S.s[k];if(saved&&g?.[1]>0){S.s[k]=[...g.slice(0,7),Date.now(),n,t0];save()}},onWord:jRecord,
      onRepeat:(c,on)=>{if(on)jWas.set(c.key,S.j[c.key]?.[0]??1);S.j[c.key]=[on?0:jWas.get(c.key)??1,Date.now()];save()},
      onKnow:(c,on)=>{S.k[c.key]=[on?1:0,Date.now()];save()},
      onSave:g=>{saved=true;keep(g,!!g)},onQuit:menu,onEnd:r=>{r.record=r.score>was;keep(r,false);jEnd=r;menu()}});
    const q=document.createElement('button');q.className='link jquit';q.textContent='Pause';q.onclick=()=>J?.pause();b.append(q);
  };
  $('#jgo').onclick=()=>play(null);if($('#jco'))$('#jco').onclick=()=>play(jSaved(jCh));
};

/* ---------- chapter page ---------- */
const deckRow=d=>{const n=d.list.length,k=d.list.filter(c=>!isNew(c)).length,u=d.list.filter(isDue).length;return `<li><button data-deck="${d.id}"><span class="n">${d.name}</span><span class="small mute">${u?u+' due':k?k+' of '+n:plural(n,'card')}</span><span class="small mute">${d.part}</span><span class="bar"><i style="width:${k/n*100}%"></i></span></button></li>`};
const wireDecks=()=>main.querySelectorAll('[data-deck]').forEach(b=>b.onclick=()=>{deckId=b.dataset.deck;sess=null;location.hash='cards'});
V.chapter=()=>{
  const c=chap[arg],t=tally(arg),D=DECKS.filter(d=>d.ch===arg),G=FIGS.filter(f=>f.ch===arg),Z=QUIZ.filter(s=>s.ch===arg),W=words.filter(w=>w.ch===arg);
  main.innerHTML=`<section class="wrap sec"><p><a class="back" href="#today">Today</a></p><h1>${c.name}</h1><p class="mute lede">${c.src?c.src+'. ':''}${t.n?`${t.r} of ${t.n} answers right so far, ${t.t-t.n} still to try.`:'You have not started this chapter yet.'}</p>
  <div class="acts"><button class="btn go" data-deck="ch:${arg}">Study the cards</button><button class="btn" id="bw">Build ${plural(W.length,'word')}</button>${Z.length?`<button class="btn" data-drill="${arg}">Practise questions</button>`:''}</div>
  <h2>Cards</h2><ul class="decks">${D.map(deckRow).join('')}</ul>${G.length?`<h2>Figures</h2>${gallery(G)}`:''}${arg==='mus'?'<a class="wide" href="#skeleton"><span class="n">Skeleton explorer</span><span class="small mute">Tap any of the 25 bones, or find and name them</span></a>':''}${Z.length?`<h2>Quizzes</h2><ul class="sets">${Z.map(setRow).join('')}</ul>`:''}</section>`;
  thumbs();wireDecks();wireSets();wireDrill();$('#bw').onclick=()=>{bCh=arg;cur=null;location.hash='builder'};
};

/* ---------- account ---------- */
V.account=()=>{
  if(!SITE||!window.FIREBASE){location.hash='today';return}
  const msg=`<p id="am" role="status">${esc(aMsg)}</p>`;
  main.innerHTML=`<section class="stage"><div class="wrap acc">${me?`<h1>Your account</h1><p>${me.name?`${esc(me.name)}<br>`:''}<span class="mute">${esc(me.email)}</span></p><p class="mute" id="where">${where}</p>
    <div class="acts"><button class="btn go" id="out">Sign out</button></div>${msg}
    ${aAsk?`<div class="fb no"><b>Delete your account and all saved progress?</b> This cannot be undone. Google will ask you to confirm who you are.</div><div class="acts"><button class="btn go" id="yes">Delete everything</button><button class="btn" id="no">Keep my account</button></div>`:'<button class="link" id="del">Delete my account</button>'}`
  :`<h1>Sign in</h1><p class="mute">Keep your progress on all your devices. What you have already done in this browser is added to your account.</p>
    <button class="btn goog" id="gin" ${A?'':'disabled'}><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Sign in with Google</button>${msg}
    <p class="small mute">The site stores your name, email address and study progress with Google Firebase, only to keep your progress. You can delete them here at any time. If you join the ranking of the jumping game, everyone can see your nickname and best scores there, never your Google name or email address. You can also study without signing in.</p>`}</div></section>`;
  const say=t=>{aMsg=t;const e=$('#am');if(e)e.textContent=t},tap=(id,g)=>{const b=$('#'+id);if(b)b.onclick=()=>g(b)};
  tap('gin',async b=>{say('');b.disabled=true;try{await A.signIn();aMsg=''}catch(x){say(authSays(x))}b.disabled=false});
  tap('out',async b=>{say('Saving your progress…');b.disabled=true;
    try{if(doc&&pack(S)!==remote)await Promise.race([put(doc),new Promise((_,no)=>setTimeout(no,8000))]);else if(!doc)throw 0;
      forget();aMsg='';await A.signOut()}catch{say('Your latest progress could not be saved, so you are still signed in. Check your connection and try again.');b.disabled=false}});
  tap('del',()=>{aAsk=true;aMsg='';V.account()});tap('no',()=>{aAsk=false;V.account()});
  tap('yes',async b=>{b.disabled=true;try{await A.confirmUser()}catch(x){say(authSays(x));b.disabled=false;return}
    const u=me;forget();try{await A.remove();aMsg='Your account and saved progress are deleted.'}catch{aMsg='Deleting did not finish. Try again in a moment.';if(me===u){store(OWNER,u.id);stop=follow(A.progress(u.id))}}aAsk=false;V.account()});
};

/* ---------- glossary ---------- */
let term='',gDeck='all';
V.glossary=()=>{
  main.innerHTML=`<section class="wrap gl"><h1>Glossary</h1><div class="row"><input type="search" id="find" placeholder="Search: kidney, nephr, pain" aria-label="Search the glossary" style="flex:2 1 260px"><select id="gd" aria-label="Deck"><option value="all">All decks</option>${deckOpts()}</select></div><p class="small mute" id="cnt" role="status"></p><dl id="dl"></dl></section>`;
  const i=$('#find'),g=$('#gd');i.value=term;g.value=gDeck;
  const list=()=>{term=i.value;gDeck=g.value;const t=term.toLowerCase().trim(),flat=t.replace(/[\/-]/g,'');
    const r=cards.filter(c=>(gDeck==='all'||c.deck.id===gDeck)&&(!t||c.m.toLowerCase().includes(t)||flat&&(c.f+' '+c.x).toLowerCase().replace(/[\/-]/g,'').includes(flat)));
    $('#cnt').textContent=r.length?plural(r.length,'entry').replace('entrys','entries'):'Nothing found. Try the English word or fewer letters.';
    $('#dl').innerHTML=r.map(c=>`<div><dt class="${c.deck.ch==='wp'?c.deck.id[0]:''}">${c.f}</dt><dd>${c.m}</dd>${c.x?`<dd class="small">${c.x}</dd>`:''}</div>`).join('')};
  i.oninput=list;g.onchange=list;list();
};

/* ---------- routing and keys ---------- */
let view='today',arg='';
const TAB={skeleton:'figures',exam:'quiz',chapter:'today'};
function render(){V[view]();const t='#'+(TAB[view]||view);document.querySelectorAll('#nav a').forEach(a=>a.hash===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
function route(){
  const h=location.hash.slice(1),[p,x]=[h.slice(0,h.indexOf('-')),h.slice(h.indexOf('-')+1)];clearInterval(clock);if(h!=='jump'){J?.stop();J=null;jEnd=null}
  if(p==='fig'&&figBy[x]){view='figures';arg=x}else if(p==='ch'&&chap[x]){view='chapter';arg=x}else{view=V[h]&&h!=='chapter'?h:'today';arg=''}
  if(view==='cards'&&sess&&!sess.q.length)sess=null;render();scrollTo(0,0)}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName))return;
  const n=+e.key;
  if(view==='cards'&&sess?.q.length){
    if(!sess.shown&&(e.key===' '||e.key==='Enter')&&!e.target.closest('button,a')){e.preventDefault();sess.shown=true;V.cards()}
    else if(sess.shown&&n>=1&&n<=3)grade(n-1);
  }
  if(['quiz','skeleton','exam'].includes(view)&&n)main.querySelectorAll('[data-o]')[n-1]?.click();
});
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({Q,E,F,qCh,deckId,flip,term}));
const boot=d=>{if(d?.Q?.list?.[0]?.r)Q=d.Q;if(d?.E?.list)E=d.E;if(d?.F&&figBy[d.F.id])F=d.F;if(d?.qCh)qCh=d.qCh;if(d?.deckId)deckId=d.deckId;flip=!!d?.flip;term=d?.term||'';route()};
hot?.ready?hot.ready(boot):boot(hot?.data);
fetch('skeleton.svg').then(r=>r.ok?r.text():Promise.reject()).then(t=>{skel=t;if(!['cards','builder','glossary','jump'].includes(view)){main.innerHTML='';render()}}).catch(()=>{});
accounts();
if(SITE&&window.speechSynthesis){
  const all=()=>speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),voice=()=>{const v=all();return v.find(x=>/^en.GB/i.test(x.lang)&&x.localService)||v.find(x=>/^en.(GB|US)/i.test(x.lang))||v[0]};
  tts={speak:(t,o)=>new Promise(done=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=voice();u.lang=v?.lang||'en-GB';if(v)u.voice=v;u.rate=o.rate;u.onend=u.onerror=done;speechSynthesis.speak(u)})};
  document.querySelectorAll('.say').forEach(b=>b.hidden=false);
}
if(window.claude?.use){connect();claude.use('tts').then(t=>{if(t){tts=t;document.querySelectorAll('.say').forEach(b=>b.hidden=false)}}).catch(()=>{})}
}
