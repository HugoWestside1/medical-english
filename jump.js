// The jumping game: tap a word to choose its block, hold anywhere to charge, release to jump.
// app.js calls JUMP.mount(box, options). Nothing here touches saved progress; results go out through the callbacks.
const JUMP=(()=>{
const SPEED=240,GUIDED=3,TRIES=3; // ground units per second of holding, jumps that show the landing spot, jumps allowed for each word
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- choosing words ---------- */
const FILLER=new Set('a an the of or and to by with for that which is are as at its any part where who when very made'.split(' '));
const stem=w=>w.replace(/(ies|es|s)$/,'').replace(/(ing|ed|e|y)$/,'');
const sense=c=>c.sense??=new Set(c.m.toLowerCase().replace(/[^a-z ]+/g,' ').split(' ').filter(w=>w&&!FILLER.has(w)).map(stem));
const label=c=>c.f.replace(/\s*\((pl\.|of a)[^)]*\)/,'');
const isPart=c=>/^-|-$|-,|\/o\b/.test(c.f);
const names=c=>label(c).toLowerCase().split(/, /);
// true when both cards could answer the same prompt
function alike(a,b){
  if(names(a).some(n=>names(b).includes(n)))return true;
  const A=sense(a),B=sense(b),both=[...A].filter(w=>B.has(w)).length;
  if(!A.size||!B.size)return a.m===b.m;
  return isPart(a)||isPart(b)?both>0:both===Math.min(A.size,B.size)||both/(A.size+B.size-both)>.6;
}
function rivals(cards,card,n){
  const own=cards.filter(c=>c!==card&&isPart(c)===isPart(card)&&!alike(c,card)),deck=own.filter(c=>c.deck===card.deck),out=[];
  const a=label(card).toLowerCase(),near=c=>{const b=label(c).toLowerCase();return a.slice(-4)===b.slice(-4)||a.slice(0,4)===b.slice(0,4)};
  for(const c of [...shuffle(deck.filter(near)).slice(0,Math.random()<.7?n:0),...shuffle(deck),...shuffle(own)]){
    if(out.length===n)break;if(!out.includes(c)&&!out.some(o=>alike(o,c)))out.push(c)}
  return out;
}

/* ---------- drawing: a ground plane seen from above at an angle ---------- */
const X=.866,Y=.5,sx=(x,y)=>(x-y)*X,sy=(x,y)=>-(x+y)*Y;
const DIRS={left:[0,1],up:[Math.SQRT1_2,Math.SQRT1_2],right:[1,0]};
const KINDS=[
  {name:'carton',box:1,h:40,top:'#fffafc',l:'#f3c3d2',r:'#e39cb4',deco(g,w){g.fillStyle='#c22a60';const a=w*.17,b=w*.52;g.fillRect(-a,-b,2*a,2*b);g.fillRect(-b,-a,2*b,2*a)}},
  {name:'petri dish',h:20,top:'#fbe9ee',l:'#e6cfe3',r:'#c3a4cd',deco(g,w){ring(g,w*.86,'#fff',2);for(const [x,y,r,c] of [[-.35,.25,.17,'#cf3f70'],[.3,.4,.1,'#8a55b8'],[.1,-.3,.22,'#e27a9d'],[-.4,-.3,.09,'#8a55b8'],[.5,-.05,.08,'#cf3f70']])disc(g,x*w,y*w,r*w,c)}},
  {name:'gauze roll',h:38,top:'#fffdfa',l:'#f4ebe6',r:'#d9c7cb',deco(g,w){for(const k of [.8,.62,.44])ring(g,w*k,'#dccbd0',1.4);disc(g,0,0,w*.24,'#a98fa8')}},
  {name:'red cell',h:26,top:'#e8607f',l:'#d8456b',r:'#a92557',deco(g,w){disc(g,0,0,w*.62,'#cf3f63');disc(g,-w*.06,w*.06,w*.44,'#c23059')}},
  {name:'pill pack',box:1,h:24,top:'#e9ddf3',l:'#b592d6',r:'#8a62b4',deco(g,w){for(const x of [-.45,.45])for(const y of [-.45,.45]){disc(g,x*w+1.5,y*w-1.5,w*.27,'#b79bd3');disc(g,x*w,y*w,w*.25,'#fff');disc(g,x*w,y*w,w*.16,x*y>0?'#f7b3c6':'#f4eaf9')}}},
  {name:'bone',h:44,top:'#fdf3e6',l:'#f3e2d0',r:'#d3b8a8',deco(g,w){ring(g,w*.82,'#e2c9b4',1.4);disc(g,0,0,w*.4,'#d9798d');for(let i=0;i<9;i++){const a=i/9*6.283;disc(g,Math.cos(a)*w*.62,Math.sin(a)*w*.62,w*.055,'#c9a894')}}},
  {name:'book',box:1,h:28,top:'#5b3480',l:'#fff6f0',r:'#ecdcdf',edge:'#432360',deco(g,w){g.strokeStyle='#d9b4e6';g.lineWidth=1.4;g.strokeRect(-w*.72,-w*.72,w*1.44,w*1.44);g.fillStyle='#f4d7e3';g.fillRect(-w*.4,w*.1,w*.8,w*.16);g.fillRect(-w*.4,-w*.2,w*.8,w*.1)}},
];
function disc(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function ring(g,r,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
const poly=(g,c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
function drawBlock(g,b,x,y,press){ // x, y: middle of the top on screen
  const k=b.kind,w=b.w,lift=(1-b.in)*30,h=k.h*(1-press*.42),t=y+k.h-h-lift+b.sink;
  g.save();g.globalAlpha=b.alpha*Math.min(1,b.in);
  g.save();g.globalAlpha*=.16;g.fillStyle='#3a1450';g.translate(x+w*.62,y+k.h-1);g.scale(1,.42);g.beginPath();g.arc(0,0,w*1.75,0,7);g.fill();g.restore();
  if(b.sink){g.beginPath();g.rect(x-200,y-300,400,300+k.h+w*.72);g.clip()}
  if(k.box){
    const W=w*2*X,H=w;
    poly(g,k.l,[x-W,t],[x,t+H],[x,t+H+h],[x-W,t+h]);poly(g,k.r,[x+W,t],[x,t+H],[x,t+H+h],[x+W,t+h]);
    if(k.edge){for(const f of [0,.82])for(const s of [-1,1])poly(g,k.edge,[x+s*W,t+h*f],[x,t+H+h*f],[x,t+H+h*(f+.18)],[x+s*W,t+h*(f+.18)])}
  }else{
    const rx=w*1.2247,ry=w*.7071,s=g.createLinearGradient(x-rx,0,x+rx,0);s.addColorStop(0,k.l);s.addColorStop(.35,k.l);s.addColorStop(1,k.r);
    g.fillStyle=s;g.beginPath();g.ellipse(x,t+h,rx,ry,0,0,Math.PI);g.lineTo(x-rx,t);g.ellipse(x,t,rx,ry,0,Math.PI,0,true);g.closePath();g.fill();
  }
  g.translate(x,t);g.transform(X,-Y,-X,-Y,0,0);g.fillStyle=k.top;
  if(k.box)g.fillRect(-w,-w,2*w,2*w);else disc(g,0,0,w,k.top);
  k.deco(g,w);
  if(b.glow){g.globalAlpha*=b.glow;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(0,0,w*(.3+(1-b.glow)*1.5),0,7);g.stroke()}
  g.restore();
}
function drawHero(g,x,y,press,turn,side){ // a small doctor; x, y: the feet
  g.save();g.translate(x,y);
  g.translate(0,-22);g.rotate(turn);g.translate(0,22);g.scale(1+press*.28,1-press*.38);
  const coat=g.createLinearGradient(-13,0,13,0);coat.addColorStop(0,'#fff');coat.addColorStop(.55,'#f8eef6');coat.addColorStop(1,'#cdb6d8');
  g.fillStyle='#432360';g.beginPath();g.ellipse(0,-2,11,5,0,0,7);g.fill();
  g.fillStyle=coat;g.beginPath();g.moveTo(-13,-3);g.quadraticCurveTo(-8,-18,-7,-31);g.quadraticCurveTo(0,-37,7,-31);g.quadraticCurveTo(8,-18,13,-3);g.quadraticCurveTo(0,4,-13,-3);g.fill();
  g.strokeStyle='#b81f58';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(-5,-32);g.quadraticCurveTo(side*2,-14,5,-32);g.stroke();
  g.beginPath();g.moveTo(side*1,-23);g.lineTo(side*2,-15);g.stroke();disc(g,side*2,-13,2.6,'#b81f58');
  const head=g.createRadialGradient(-4,-46,1,0,-42,11);head.addColorStop(0,'#8c5fb4');head.addColorStop(1,'#432360');
  g.fillStyle=head;g.beginPath();g.arc(0,-42,10,0,7);g.fill();
  g.strokeStyle='#f0b9cb';g.lineWidth=2;g.beginPath();g.ellipse(0,-45,9.4,3,0,.1,3.04);g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(side*4,-43.4,3.2,0,7);g.fill();disc(g,side*4,-43.4,1.2,'#b592d6');
  g.restore();
}

/* ---------- sound ---------- */
let audio=null,hum=null;
const wake=()=>{try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}};
function tone(f,at=0,len=.18,vol=.09,type='sine'){
  if(!audio||audio.state!=='running')return;const t=audio.currentTime+at,o=audio.createOscillator(),v=audio.createGain();
  o.type=type;o.frequency.value=f;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(v).connect(audio.destination);o.start(t);o.stop(t+len+.02);
}
function humOn(){
  if(!audio||audio.state!=='running')return;const t=audio.currentTime,o=audio.createOscillator(),v=audio.createGain();
  o.type='triangle';o.frequency.setValueAtTime(190,t);o.frequency.linearRampToValueAtTime(560,t+1.5);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.035,t+.08);o.connect(v).connect(audio.destination);o.start(t);hum=[o,v];
}
function humOff(){if(!hum)return;const [o,v]=hum,t=audio.currentTime;hum=null;v.gain.cancelScheduledValues(t);v.gain.setValueAtTime(.03,t);v.gain.linearRampToValueAtTime(0,t+.05);o.stop(t+.06)}

/* ---------- one game: it goes on until the jumps and credits run out, or the player quits ----------
   o: {cards, all, weight(card), again(card), known(card), credits, onCredits(total), best: score to beat, from: saved game or null, onSave(game), onQuit(), sound, onWord(card, right), onRepeat(card, on), onKnow(card, on), onEnd(result)} */
function mount(box,o){
  box.innerHTML=`<canvas aria-label="Jumping game"></canvas><div class="jhud"><div class="jtop"><div class="jleft"><span class="jtry" id="jt" role="img"></span><span class="jcred" id="jcr"></span></div><div class="jmid"><p class="jscore"><span>Score:</span> <b id="jsc">0</b></p><p class="jbest" id="jb2" ${o.best?'':'hidden'}><i><u></u></i><span>Best ${o.best}</span></p></div></div><div class="jq" role="status"><small id="jk"></small><p id="jm"></p></div><p class="jsay" id="jsay" role="status" hidden></p></div><div class="jfoot"><p class="jhint" id="jh"></p><div class="jout" id="jo" role="alertdialog" aria-label="Choose how to go on" hidden></div><div class="jmark" id="jma" hidden></div></div>`;
  const cv=box.querySelector('canvas'),g=cv.getContext('2d'),el=i=>box.querySelector('#'+i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W=0,H=0,foot=0,k=1,dpr=1,css={},mode='wait',turn=0,score=0,streak=0,best=0,right=0,jumps=0,late=[],missed=new Set,slips=new Set,seen=new Set,card=null,clean=true;
  let press=0,held=0,aim=null,fly=null,after=0,last=0,sound=o.sound,wait=false,mark=null,tries=TRIES,credits=o.credits||0,earned=0,beat=false,due=0,shown=0,want=false,tags=new Map,dead=false,floats=[],bits=[];
  const cam={x:0,y:0,vx:0,vy:0},block=(x,y,w,c)=>({x,y,w,c,kind:pick(KINDS.filter(q=>q!==blocks.at(-1)?.kind)),in:0,age:0,q:0,v:0,alpha:1,sink:0,glow:0,state:''});
  let blocks=[],cur,opts=[];
  const me={x:0,y:0,z:0,turn:0,side:1,alpha:1,q:0,v:0};
  blocks.push(cur=block(0,0,30));cur.in=cur.age=1;

  function size(){
    const r=box.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);dpr=d;W=r.width;H=r.height;foot=W<=600?124:78;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
    k=Math.max(.72,Math.min(W/400,(H-180-foot)/302,1.45));tags.clear();const s=getComputedStyle(box);css={ink:s.color,bg:getComputedStyle(document.body).backgroundColor};
    for(const n of ['ok','no','suf','vow']){const p=document.createElement('i');p.style.color=`var(--${n})`;box.append(p);css[n]=getComputedStyle(p).color;p.remove()}css.hot=css.suf;
  }
  const watch=new ResizeObserver(size);watch.observe(box);size();
  const theme=new MutationObserver(size);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  const dark=matchMedia('(prefers-color-scheme:dark)');dark.addEventListener('change',size);
  const at=(x,y,z=0)=>[W/2+(sx(x,y)-cam.x)*k,H-Math.max(Math.min(H*.26,170*k),foot+62*k)+(sy(x,y)-cam.y-z)*k];

  function choose(){
    // words marked Review again or missed return after a few others; ones left over from earlier rounds take about half the turns
    const i=late.findIndex(l=>l.turn<=turn);if(i>=0)return late.splice(i,1)[0].card;
    const ok=o.cards.filter(c=>!o.known(c)),pool=ok.filter(c=>!seen.has(c)),due=pool.filter(o.again);
    if(due.length&&Math.random()<.5)return pick(due);
    const other=ok.filter(c=>c!==card),from=pool.length?pool:other.length?other:ok,w=from.map(o.weight);
    let r=Math.random()*w.reduce((a,b)=>a+b,0);return from.find((_,j)=>(r-=w[j])<0)||from[0];
  }
  const queue=c=>{if(!late.some(l=>l.card===c))late.push({card:c,turn:turn+3})};
  function next(){
    
    let c,r;for(let i=0;i<20;i++){c=choose();if(!c)return finish();r=rivals(o.cards.length>40?o.cards:o.all,c,turn<5?1:2);seen.add(c);if(r.length)break}
    card=c;clean=true;turn++;tries=TRIES;status();
    const dirs=shuffle(Object.keys(DIRS)).slice(0,r.length+1),w=Math.max(21,29-turn*.4);
    opts=shuffle([c,...r]).map((q,i)=>{const d=dirs[i],n=d==='up'?rnd(210,250):rnd(112,160),b=block(cur.x+DIRS[d][0]*n,cur.y+DIRS[d][1]*n,w,q);b.dir=d;b.wait=i*.05;return b});
    blocks.push(...opts);aim=null;
    el('jk').textContent=`Word ${turn}: which ${isPart(c)?'word part':'term'} means`;el('jm').textContent=c.m;
    mode='ready';hint();
  }
  function say(t,bad){const e=el('jsay');e.textContent=t;e.className='jsay '+(bad?'no':'ok');e.hidden=!t}

  /* score, tries and credits */
  const bump=(e,to=1.35)=>{if(!calm)e.animate?.([{transform:'scale(1)'},{transform:`scale(${to})`,offset:.3},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.2,.8,.3,1)'})};
  function status(){
    const t=el('jt');t.innerHTML='<i></i>'.repeat(TRIES);[...t.children].forEach((e,i)=>e.className=i<tries?'on':'');t.setAttribute('aria-label',tries===1?'1 jump left for this word':tries+' jumps left for this word');
    el('jcr').textContent=credits===1?'1 credit':credits+' credits';
  }
  const setCredits=n=>{credits=n;o.onCredits(n);status();bump(el('jcr'),1.25)};
  function lose(){tries--;status();bump(el('jt'),1.25)}
  const ask=(html,main,on)=>{ // a card with choices, over the blocks
    mode='out';pend=false;hint();el('jma').hidden=true;const e=el('jo');e.hidden=false;e.innerHTML=html;
    for(const i in on)el(i).onclick=()=>{e.hidden=true;drawMark();on[i]()};el(main).focus({preventScroll:true})};
  const go=()=>{mode='ready';hint()};
  function out(){ // three jumps used on this word: a credit buys one more, otherwise the game is over
    missed.add(card);want=false;
    if(credits)return ask(`<p><b>Three jumps used</b> Use a credit for one more? You have ${credits}.</p><div><button class="btn" id="joe">End game</button><button class="btn go" id="jou">Use 1 credit</button></div>`,'jou',{joe:finish,
      jou(){tries=1;setCredits(credits-1);bump(el('jt'),1.25);if(sound){tone(523,0,.15,.06);tone(784,.09,.25,.06)}go()}});
    o.onSave(null);if(sound){tone(392,0,.25,.06);tone(311,.16,.25,.06);tone(262,.32,.5,.06)}
    ask('<p><b>Game over</b> Three jumps used and no credits left. The answer was <em></em>.</p><div><button class="btn go" id="joe">See your result</button></div>','joe',{joe:finish});el('jo').querySelector('em').textContent=label(card);
  }
  function pause(){
    want=false;const n=turn-1;ask(`<p><b>Paused</b> ${n?`Score ${score} after ${n} ${n===1?'word':'words'}. Your game is saved.`:'Nothing to save yet.'}</p><div><button class="btn" id="jos">${n?'Save and quit':'Quit'}</button><button class="btn go" id="jok">Keep playing</button></div>${n?'<button class="link" id="joe">End this game</button>':''}`,'jok',{jos(){stop();o.onQuit()},jok:go,...n&&{joe(){turn--;finish()}}});
  }
  function chase(){ // the line under the score fills up toward the best score
    if(!o.best)return;const e=el('jb2');e.querySelector('u').style.width=Math.min(100,shown/o.best*100)+'%';
    if(shown>o.best&&!beat){beat=true;e.classList.add('won');e.querySelector('span').textContent='New best';bump(e,1.3);if(sound)[659,784,988,1319].forEach((f,i)=>tone(f,.1+i*.09,.3,.06));
      if(!calm)for(let i=0;i<26;i++)bits.push({x:me.x,y:me.y,z:40,vx:rnd(-130,130),vy:rnd(-130,130),vz:rnd(120,260),age:-.2})}
  }
  status();

  function hint(){const t=mode!=='ready'||jumps>=GUIDED&&aim?'':aim?'Hold anywhere, let go to jump':jumps<GUIDED||wait?'Tap the word you want to jump to':'';el('jh').textContent=t}

  /* the last word: bring it back, or leave it out from now on; both can be undone */
  function drawMark(focus){
    const m=mark,e=el('jma');e.hidden=!m;if(!m)return;
    e.innerHTML='<p><b></b> <i></i></p><div><span></span></div>';e.querySelector('b').textContent=label(m.card);e.querySelector('i').textContent=m.card.m;
    const say=m.state==='know'?"Mastered, won't come up":m.state==='repeat'||m.auto?'Will come back':'';e.querySelector('span').textContent=say;
    const add=(t,f)=>{const b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=()=>{f();drawMark(true)};e.querySelector('div').append(b)};
    if(m.state)add('Undo',()=>{if(m.state==='know')o.onKnow(m.card,false);else o.onRepeat(m.card,false);
      late=late.filter(l=>l.card!==m.card);if(m.state==='repeat')missed.delete(m.card);m.state='';if(m.auto)queue(m.card)});
    else{
      if(!m.auto)add('Review again',()=>{m.state='repeat';o.onRepeat(m.card,true);missed.add(m.card);queue(m.card)});
      add('Mastered',()=>{m.state='know';o.onKnow(m.card,true);late=late.filter(l=>l.card!==m.card)});
    }
    if(focus)e.querySelector('button')?.focus({preventScroll:true});
  }

  /* input: choose a block, then hold anywhere */
  const live=()=>opts.filter(b=>b.state==='');
  function hit(x,y){ // the option whose block or sign is under the finger
    let best=null,d=1e9;for(const b of live()){const [bx,by]=at(b.x,b.y),dx=Math.max(0,Math.abs(x-bx)-(b.tw||0)/2,0),top=by-(b.w*.72+13)*k-(b.th||0)-8,bottom=by+(b.kind.h+b.w)*k;
      const inX=Math.abs(x-bx)<=Math.max(b.w*X*2*k,(b.tw||0)/2)+8;if(!inX||y<top||y>bottom)continue;const q=Math.hypot(x-bx,(y-(top+bottom)/2)*.5);if(q<d){d=q;best=b}}
    return best}
  function select(b){if(!b||aim===b)return;aim=b;wait=false;if(b.dir!=='up')me.side=b.dir==='left'?-1:1;b.v-=5;if(sound)tone(660,0,.07,.03);hint()}
  function down(t){
    if(mode==='drop'){pend=true;return}
    if(mode!=='ready')return;if(!aim){wait=true;hint();return}
    mode='hold';held=t;say('');hint();if(sound)humOn()}
  let pend=false;
  function up(t){
    pend=false;if(mode!=='hold')return false;humOff();
    const dx=aim.x-me.x,dy=aim.y-me.y,need=Math.hypot(dx,dy),d=Math.min(Math.max(0,t-held)/1000*SPEED,330);
    if(d<34){mode='ready';hint();return false} // a tap, not a jump
    jumps++;fly={t:0,len:.34+d/1100,x:me.x,y:me.y,tx:me.x+dx/need*d,ty:me.y+dy/need*d,d,need,to:aim};mode='fly';me.v-=7;if(sound)tone(300,0,.12,.05,'triangle');return true;
  }
  const cancel=()=>{pend=false;if(mode==='hold'){mode='ready';humOff();hint()}};
  let press0=null;
  cv.onpointerdown=e=>{if(e.button||!e.isPrimary)return;wake();try{cv.setPointerCapture(e.pointerId)}catch{}
    const r=cv.getBoundingClientRect();press0=hit(e.clientX-r.left,e.clientY-r.top);
    if(mode==='ready'&&!aim&&press0){select(press0);press0=null;return}
    down(e.timeStamp)};
  cv.onpointerup=e=>{const jumped=up(e.timeStamp);if(!jumped&&mode==='ready'&&press0)select(press0);press0=null};
  cv.onpointercancel=cancel;cv.oncontextmenu=e=>e.preventDefault();
  const KEY={ArrowLeft:'left',ArrowUp:'up',ArrowRight:'right'};
  const kd=e=>{if(e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|BUTTON|^A$/.test(e.target.tagName)&&!KEY[e.key])return;const d=KEY[e.key];if(!d&&e.key!==' ')return;e.preventDefault();if(e.repeat)return;wake();if(d){if(mode==='ready')select(live().find(b=>b.dir===d))}else down(e.timeStamp)};
  const ku=e=>{if(e.key===' ')up(e.timeStamp)};
  addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',cancel);

  /* landing */
  const on=(b,x,y)=>b.kind.box?Math.max(Math.abs(x-b.x),Math.abs(y-b.y))<=b.w+3:Math.hypot(x-b.x,y-b.y)<=b.w*1.06+3;
  const float=(p,t,b)=>floats.push({p,t,x:b.x,y:b.y,age:0});
  function land(){
    const b=fly.to;me.z=0;me.turn=0;
    if(on(cur,me.x,me.y)){jumps--;me.v+=9;cur.v+=7;mode='ready';hint();return}
    if(!on(b,me.x,me.y)){
      lose();streak=0;const far=fly.d>fly.need;mode='fall';after=0;if(sound)tone(170,0,.35,.08,'triangle');
      say(far?'Too far. Hold a little less.':'Too short. Hold a little longer.',true);return}
    me.v+=11;b.v+=9;
    if(b.c!==card){
      lose();streak=0;b.state='wrong';mode='sink';after=0;if(sound){tone(210,0,.2,.07,'triangle');tone(160,.13,.3,.07,'triangle')}
      say(`${label(b.c)}: ${b.c.m}`,true);
      if(clean){clean=false;o.onWord(card,false);missed.add(card);slips.add(card);queue(card)}
      return}
    const mid=Math.hypot(me.x-b.x,me.y-b.y)<7;let p=0;
    if(clean){if(!slips.has(card))right++;o.onWord(card,true);if(mid){streak++;best=Math.max(best,streak);p=2*streak}else{streak=0;p=1}}else streak=0;
    score+=p;if(mid){earned++;setCredits(credits+1)}if(p||mid)float(p,mid?streak>1?`Perfect ×${streak}`:'Perfect':'',b);
    if(sound){if(mid){const n=[523,587,659,784,880,1047][Math.max(1,Math.min(streak,6))-1];tone(n,0,.3,.08);tone(n*1.5,.07,.4,.06)}else tone(392,0,.2,.07)}
    if(mid){b.glow=1;if(!calm)for(let i=0;i<12;i++)bits.push({x:b.x,y:b.y,z:2,vx:rnd(-70,70),vy:rnd(-70,70),vz:rnd(60,150),age:0})}
    b.state='right';for(const q of opts)if(q!==b)q.state='gone';cur=b;mode='done';after=0;mark={card,state:'',auto:!clean};drawMark();o.onSave({credits,score,turn,right,streak,best,earned});
  }
  let vz=0;
  function back(){ // put the doctor back on the last block: same word, nothing lost
    me.x=cur.x;me.y=cur.y;me.z=44;me.alpha=1;me.turn=0;me.q=me.v=0;mode='drop';vz=0;const l=live();aim=l.length===1?l[0]:l.includes(aim)?aim:null;if(aim&&aim.dir!=='up')me.side=aim.dir==='left'?-1:1;
  }
  function finish(){if(dead)return;mode='over';stop();o.onEnd({earned,score,right,jumps,best,missed:[...missed].filter(c=>!o.known(c)),words:turn})}
  function stop(){if(dead)return;dead=true;humOff();watch.disconnect();theme.disconnect();dark.removeEventListener('change',size);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',cancel)}

  // a damped spring in small steps, so that it stays steady when a frame is late
  function spring(a,q,v,to,dt,w,z){for(let i=0;i<4;i++){a[v]+=((to-a[q])*w*w-2*z*w*a[v])*dt/4;a[q]+=a[v]*dt/4}}
  const pop=t=>t>=1?1:1+2.2*(t-1)**3+1.2*(t-1)**2; // grows a little past full size, then settles
  function step(dt,now){
    if(want&&mode==='ready')pause();
    press=mode==='hold'?1-Math.exp(-Math.max(0,now-held)/1000*2.3):0;
    for(const b of blocks){
      if(b.wait>0)b.wait-=dt;else if(b.age<1){b.age=Math.min(1,b.age+dt*(calm?9:3.6));b.in=calm?b.age:Math.max(0,pop(b.age))}
      const held=b===cur&&mode==='hold';spring(b,'q','v',held?press:0,dt,held?40:26,held?1:.32);
      if(b.state==='gone')b.alpha=Math.max(0,b.alpha-dt*4.5);b.glow=Math.max(0,b.glow-dt*1.8);
      if(b.state==='wrong'&&(mode!=='sink'||after>.18)){b.sink+=dt*110;b.alpha=Math.max(0,b.alpha-dt*1.8)}
    }
    blocks=blocks.filter(b=>b.alpha>0&&(b===cur||b.x+b.y>cur.x+cur.y-520));
    spring(me,'q','v',press,dt,mode==='hold'?40:24,mode==='hold'?1:.42);me.q=Math.max(-.45,Math.min(1.1,me.q));after+=dt;
    if(mode==='fly'){
      fly.t+=dt/fly.len;const t=Math.min(1,fly.t);me.x=lerp(fly.x,fly.tx,t);me.y=lerp(fly.y,fly.ty,t);me.z=4*t*(1-t)*(50+fly.d*.2);me.turn=calm?0:me.side*Math.PI*2*t*t*(3-2*t);if(t===1)land();
    }else if(mode==='fall'){me.z-=dt*(90+after*620);me.alpha=Math.max(0,1-Math.max(0,after-.12)*5);if(after>.45)back()}
    else if(mode==='sink'){if(after>.18){me.z-=dt*110;me.alpha=Math.max(0,1-(after-.18)*2)}if(after>.8)back()}
    else if(mode==='drop'){vz+=900*dt;me.z=Math.max(0,me.z-vz*dt);if(!me.z){me.v+=8;cur.v+=6;mode='ready';if(tries<1)out();else if(pend){pend=false;down(now)}else hint()}}
    else if(mode==='done'&&after>(clean?.24:.7)){say('');next()}
    // the camera leans toward the target during the jump, then settles on the new block
    const lean=mode==='fly'?.35*Math.min(1,fly.t):0,tx=lerp(sx(cur.x,cur.y),sx(me.x,me.y),lean),ty=lerp(sy(cur.x,cur.y),sy(me.x,me.y),lean);
    if(calm){cam.x=tx;cam.y=ty}else{spring(cam,'x','vx',tx,dt,8.5,1);spring(cam,'y','vy',ty,dt,8.5,1)}
    for(const p of floats){p.age+=dt;if(p.age>.75&&p.p){due+=p.p;p.p=0;bump(el('jsc'),1.4);if(sound)tone(988,0,.12,.035)}}floats=floats.filter(p=>p.age<1.2);
    if(shown<due){shown=calm?due:Math.min(due,shown+Math.max(1,(due-shown)*dt*9));el('jsc').textContent=Math.floor(shown);chase()}
    for(const p of bits){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vz-=330*dt;p.z+=p.vz*dt}bits=bits.filter(p=>p.age<.7);
  }

  const font=s=>`500 ${s}px Figtree,system-ui,sans-serif`;
  function sign(t,ink,paper,tip){ // the word on its sign, painted once and then copied, because soft shadows are slow to draw
    const id=[t,ink,paper,Math.round(tip)].join('|');let c=tags.get(id);if(c)return c;
    const max=Math.min(140*k,W*.36);let s=Math.max(15,Math.min(17.5,16*k)),lines=[t];g.save();
    const wide=()=>Math.max(...lines.map(l=>g.measureText(l).width));g.font=font(s);
    if(wide()>max&&t.includes(' ')){const w=t.split(' ');let cut=1,m=1e9;for(let c=1;c<w.length;c++){const q=Math.max(g.measureText(w.slice(0,c).join(' ')).width,g.measureText(w.slice(c).join(' ')).width);if(q<m){m=q;cut=c}}lines=[w.slice(0,cut).join(' '),w.slice(cut).join(' ')]}
    while(wide()>max&&s>12){s-=.5;g.font=font(s)}
    const w=wide()+22,h=lines.length*s*1.22+13;g.restore();
    const cv=document.createElement('canvas'),p=14,q=cv.getContext('2d');cv.width=Math.ceil((w+2*p)*dpr);cv.height=Math.ceil((h+2*p+8)*dpr);q.setTransform(dpr,0,0,dpr,p*dpr,p*dpr);
    q.shadowColor='#3a145033';q.shadowBlur=10*dpr;q.shadowOffsetY=3*dpr;q.fillStyle=paper;
    q.beginPath();q.roundRect(0,0,w,h,13);const px=Math.max(16,Math.min(w-16,w/2+tip));q.moveTo(px-6,h-.5);q.lineTo(px,h+7);q.lineTo(px+6,h-.5);q.fill();
    q.shadowColor='transparent';q.fillStyle=ink;q.font=font(s);q.textAlign='center';q.textBaseline='middle';lines.forEach((l,j)=>q.fillText(l,w/2,h/2+(j-(lines.length-1)/2)*s*1.22+1));
    if(tags.size>60)tags.clear();tags.set(id,c={cv,w,h,p});return c;
  }
  function tag(b){
    const [x,y]=at(b.x,b.y),good=b.state==='right',bad=b.state==='wrong',on=aim===b&&!good&&!bad;
    const ink=good||bad||on?css.bg:css.ink,paper=good?css.ok:bad?css.no:on?css.ink:css.bg;
    b.tw??=sign(label(b.c),ink,paper,0).w;const w=b.tw,cx=Math.max(w/2+6,Math.min(W-w/2-6,x)),c=sign(label(b.c),ink,paper,cx===x||mode==='done'?0:x-cx);b.th=c.h;
    b.up=lerp(b.up||0,on?5:0,.25);const top=y-(b.w*.72+13)*k-c.h-b.up-(1-b.in)*20;
    g.globalAlpha=Math.min(1,b.in)*(b.state==='gone'?b.alpha:1)*(bad?Math.min(1,b.alpha*2):1);
    g.drawImage(c.cv,cx-w/2-c.p,top-c.p,c.cv.width/dpr,c.cv.height/dpr);g.globalAlpha=1;
  }
  function draw(){
    g.clearRect(0,0,W,H);
    const bx=b=>{const [x,y]=at(b.x,b.y);if(y<-90||y>H+90)return;g.save();g.translate(x,y);g.scale(k,k);drawBlock(g,b,0,0,b.q);
      if(b===aim&&b.state===''&&mode!=='done'){const t=b.kind.h*b.q*.42-(1-b.in)*30;g.translate(0,t);g.transform(X,-Y,-X,-Y,0,0);g.strokeStyle='#b81f58';g.lineWidth=2.4;g.beginPath();b.kind.box?g.rect(-b.w-4,-b.w-4,2*b.w+8,2*b.w+8):g.arc(0,0,b.w+4,0,7);g.stroke()}
      g.restore()};
    const hero=()=>{const [x,y]=at(me.x,me.y,me.z),low=['fly','fall','sink','drop'].includes(mode)?0:cur.kind.h*cur.q*.42*k;
      g.save();g.globalAlpha=me.alpha;
      if(mode==='fly'){const [ux,uy]=at(me.x,me.y);g.save();g.globalAlpha=.14;g.fillStyle='#3a1450';g.beginPath();g.ellipse(ux,uy,13*k,6*k,0,0,7);g.fill();g.restore()}
      g.translate(x,y+low);g.scale(k,k);drawHero(g,0,0,me.q,me.turn,me.side);g.restore()};
    const list=[...blocks].sort((a,b)=>b.x+b.y-a.x-a.y);let drawn=mode!=='fall';
    for(const b of list){if(!drawn&&b.x+b.y<me.x+me.y){hero();drawn=true}bx(b)}
    if(!drawn)hero();
    if(mode==='hold'&&jumps<GUIDED){ // the first jumps show where the doctor would land
      const d=Math.min(Math.max(0,performance.now()-held)/1000*SPEED,330),n=Math.hypot(aim.x-me.x,aim.y-me.y),[x,y]=at(me.x+(aim.x-me.x)/n*d,me.y+(aim.y-me.y)/n*d);
      g.save();g.translate(x,y);g.scale(k*1.2247,k*.7071);g.strokeStyle=css.no;g.lineWidth=2.5;g.beginPath();g.arc(0,0,9,0,7);g.stroke();disc(g,0,0,3,css.no);g.restore()}
    opts.filter(b=>b.alpha>0).forEach(tag);
    if(mode!=='fall')hero();
    for(const p of bits){const [x,y]=at(p.x,p.y,p.z);g.globalAlpha=Math.min(1,1-p.age/.7);disc(g,x,y,2.6*k,p.vx>0?'#cf3f70':'#8a55b8')}g.globalAlpha=1;
    for(const p of floats){ // the points wait over the doctor, then fly up into the score
      const [x0,y0]=at(p.x,p.y,72),x=Math.max(80,Math.min(W-80,x0)),q=Math.max(1,k),f=Math.max(0,Math.min(1,(p.age-.35)/.4)),e=calm?0:f*f*(3-2*f),pop=Math.min(1,p.age*8);g.textAlign='center';
      if(p.t){g.globalAlpha=Math.max(0,Math.min(1,(.95-p.age)*4));g.fillStyle=css.ok;g.font=`600 ${14.5*q}px Figtree,system-ui,sans-serif`;g.fillText(p.t,x,y0+4);
        g.globalAlpha=1-e*.4;g.fillStyle=css.vow;g.font=`600 ${14.5*q}px Figtree,system-ui,sans-serif`;if(e<1)g.fillText('+1 credit',lerp(x,48,e),lerp(y0-62*q,48,e))}
      if(p.p){g.globalAlpha=1-e*.35;g.fillStyle=css.hot;g.font=`400 ${(p.t?38:30)*q*pop*(1-e*.25)}px Newsreader,Georgia,serif`;g.fillText('+'+p.p,lerp(x,W/2,e),lerp(y0-20*q,44,e))}
    }g.globalAlpha=1;
  }
  function frame(now){
    if(dead)return;if(!box.isConnected)return stop();
    const dt=Math.min(.04,(now-(last||now))/1000);last=now;step(dt,now);if(!dead){draw();requestAnimationFrame(frame)}
  }
  if(o.from){({score,turn,right,streak,best,earned}=o.from);due=shown=score;el('jsc').textContent=score;if(o.best&&score>o.best){beat=true;el('jb2').classList.add('won');el('jb2').querySelector('span').textContent='New best'}chase()}
  next();requestAnimationFrame(frame);document.fonts?.load('500 16px Figtree').then(()=>{tags.clear();for(const b of opts)b.tw=undefined}).catch(()=>{});
  return {stop,pause(){if(mode!=='out')want=true},sound:v=>{sound=v;wake();if(!v)humOff()},wake,
    peek:()=>({tries,credits,shown,cam:[cam.x,cam.y],me:[me.x,me.y,me.z,me.q],mark:mark&&{f:mark.card.f,state:mark.state,auto:mark.auto},aim:aim&&label(aim.c),late:late.map(l=>l.card.f),mode,turn,score,streak,right,card:card.f,opts:live().map(b=>({dir:b.dir,ok:b.c===card,f:label(b.c),need:Math.hypot(b.x-me.x,b.y-me.y),x:at(b.x,b.y)[0],y:at(b.x,b.y)[1]}))})};
}
// a still picture for the menu
function scene(cv){
  const g=cv.getContext('2d');g.setTransform(1.5,0,0,1.5,0,0);const b=(n,x,y,w)=>drawBlock(g,{kind:KINDS.find(k=>k.name===n),w,in:1,alpha:1,sink:0,glow:0},x,y,0);
  b('gauze roll',94,88,25);b('pill pack',318,92,25);b('petri dish',206,176,31);
  g.save();g.strokeStyle='#b81f58';g.lineWidth=2;g.lineCap='round';g.setLineDash([1,7]);g.beginPath();g.moveTo(214,160);g.quadraticCurveTo(268,-28,316,78);g.stroke();g.restore();
  drawHero(g,206,176,0,0,1);
}
return {mount,scene,rivals,alike,label,SPEED,wake};
})();
