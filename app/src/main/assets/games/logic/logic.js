// ---- Logic Arena: shared reasoning puzzles, built on the universal room machinery (mpInit / mpHost / mpPub / mpRender) ----
const LGL='ABCDEFGHIJKLMNOPQRSTUVWXYZ',LGD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const lgR=(a,b)=>a+rnd(b-a+1),lgPick=a=>a[rnd(a.length)],lgSh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const LGG=[
 // arithmetic series
 ()=>{const s=lgR(2,20),d=lgR(3,12),a=[0,1,2,3,4].map(i=>s+d*i),r=s+d*5;
  return{t:`Find the next number:\n${a.join(', ')}, ?`,a:String(r),h:'Look at the difference between consecutive terms.',e:`Each term goes up by ${d} (${a[0]} + ${d} = ${a[1]}, and so on). After ${a[4]} comes ${a[4]} + ${d} = ${r}.`}},
 // geometric series
 ()=>{const s=lgR(1,5),r=lgR(2,4),a=[0,1,2,3].map(i=>s*r**i),n=s*r**4;
  return{t:`Find the next number:\n${a.join(', ')}, ?`,a:String(n),h:'Each term is the previous one multiplied by the same number.',e:`Each term is ${r} times the one before it (${a[0]} × ${r} = ${a[1]}). So ${a[3]} × ${r} = ${n}.`}},
 // growing differences
 ()=>{let v=lgR(1,10),df=lgR(1,4);const k=lgR(1,3),a=[v],ds=[];for(let i=0;i<5;i++){ds.push(df);v+=df;df+=k;a.push(v)}
  return{t:`Find the next number:\n${a.slice(0,5).join(', ')}, ?`,a:String(a[5]),h:'The gaps between terms are themselves changing by a fixed amount.',e:`The gaps are ${ds.slice(0,4).join(', ')}, and each gap is ${k} bigger than the last. The next gap is ${ds[4]}, so ${a[4]} + ${ds[4]} = ${a[5]}.`}},
 // interleaved series
 ()=>{const a1=lgR(2,15),s1=lgR(2,5),b1=lgR(40,70),s2=lgR(2,6),a=[a1,b1,a1+s1,b1-s2,a1+2*s1,b1-2*s2],n=a1+3*s1;
  return{t:`Find the next number:\n${a.join(', ')}, ?`,a:String(n),h:'Two different series are mixed together. Look at every other number.',e:`Two series are mixed. The 1st, 3rd and 5th terms (${a1}, ${a1+s1}, ${a1+2*s1}) go up by ${s1}; the 2nd, 4th and 6th (${b1}, ${b1-s2}, ${b1-2*s2}) go down by ${s2}. The 7th term continues the rising series: ${a1+2*s1} + ${s1} = ${n}.`}},
 // fibonacci-like
 ()=>{const a=[lgR(1,5),lgR(1,6)];for(let i=0;i<5;i++)a.push(a[i]+a[i+1]);
  return{t:`Find the next number:\n${a.slice(0,6).join(', ')}, ?`,a:String(a[6]),h:'Each term is built from the two terms before it.',e:`Each term is the sum of the two before it (${a[0]} + ${a[1]} = ${a[2]}). So ${a[4]} + ${a[5]} = ${a[6]}.`}},
 // squares + constant
 ()=>{const n=lgR(1,6),c=lgR(1,9),a=[0,1,2,3,4].map(i=>(n+i)**2+c),r=(n+5)**2+c;
  return{t:`Find the next number:\n${a.join(', ')}, ?`,a:String(r),h:'Think of perfect squares with something added.',e:`The terms are squares plus ${c}: ${n}² + ${c}, ${n+1}² + ${c}, ${n+2}² + ${c}, and so on. The next is ${n+5}² + ${c} = ${r}.`}},
 // letter series
 ()=>{const s=lgR(0,25),k=lgR(2,5),a=[0,1,2,3,4].map(i=>LGL[(s+k*i)%26]),r=LGL[(s+k*5)%26];
  return{t:`Find the next letter:\n${a.join(', ')}, ?`,a:r,h:'Count how many places each letter moves forward in the alphabet.',e:`Each letter moves ${k} places forward (wrapping from Z back to A). ${a[4]} + ${k} places = ${r}.`}},
 // coding-decoding
 ()=>{const k=lgR(1,4)*(Math.random()<.5?1:-1),enc=w=>[...w].map(c=>LGL[(LGL.indexOf(c)+k+26)%26]).join('');
  const [w1,w2]=lgSh(['PLANET','BRIDGE','MARKET','CANDLE','FOREST','GARDEN','SILVER','TEMPLE','ROCKET','WINDOW']);
  return{t:`In a certain code, ${w1} is written as ${enc(w1)}.\nHow is ${w2} written in that code?`,a:enc(w2),h:'Compare the first letters of the word and its code. Every letter shifts by the same amount.',e:`Every letter is shifted ${Math.abs(k)} place${Math.abs(k)>1?'s':''} ${k>0?'forward':'back'} in the alphabet (${w1[0]} becomes ${enc(w1)[0]}). Applying the same shift to ${w2} gives ${enc(w2)}.`}},
 // ranking
 ()=>{const o=lgSh(['P','Q','R','S','T','U']).slice(0,4),st=lgSh([0,1,2].map(i=>`${o[i]} is taller than ${o[i+1]}.`)),[lab,ix]=lgPick([['the tallest',0],['the shortest',3],['the second tallest',1],['the second shortest',2]]);
  return{t:`${st.join('\n')}\nWho is ${lab}?`,a:o[ix],h:'Chain the statements into one line from tallest to shortest.',e:`Chaining the statements gives the order, tallest to shortest: ${o.join(' > ')}. So ${lab} is ${o[ix]}.`}},
 // direction sense
 ()=>{const [a,b,c]=lgPick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]),m=lgPick([10,20,50]);
  return{t:`Ravi walks ${a*m} m north, turns right and walks ${b*m} m.\nHow far is he from where he started? (in metres)`,a:String(c*m),h:'The two walks make a right-angled triangle.',e:`Turning right from north means he now walks east, so the two walks are at a right angle. The distance back is the hypotenuse: √(${a*m}² + ${b*m}²) = ${c*m} m.`}},
 // ages
 ()=>{if(Math.random()<.5){const B=lgR(8,20),d=lgR(20,32),S=2*B+d;
   return{t:`The ages of Asha and her father add up to ${S} years.\nHer father is ${d} years older. How old is Asha?`,a:String(B),h:'If Asha is x, her father is x + the difference. Add them up.',e:`Let Asha be x. Her father is x + ${d}. So x + x + ${d} = ${S}, which gives 2x = ${S-d} and x = ${B}.`}}
  const sm=lgR(4,15),k=lgR(2,4);
  return{t:`Tom is ${k} times as old as Sam. Together they are ${sm*(k+1)} years old.\nHow old is Tom?`,a:String(sm*k),h:`Sam's age plus ${k} times Sam's age is the total.`,e:`Let Sam be x. Tom is ${k}x. So x + ${k}x = ${sm*(k+1)}, which gives ${k+1}x = ${sm*(k+1)} and x = ${sm}. Tom is ${k} × ${sm} = ${sm*k}.`}},
 // custom operation
 ()=>{const F=lgPick([[(a,b)=>2*a+b,'a ★ b = 2a + b'],[(a,b)=>a*b-a,'a ★ b = ab − a'],[(a,b)=>a*a+b,'a ★ b = a² + b'],[(a,b)=>a*b+2*b,'a ★ b = ab + 2b']]),x=lgR(2,9),y=lgR(2,9),z=lgR(2,6),f=F[0],r1=f(x,y);
  if(Math.random()<.5)return{t:`If ${F[1]}, find ${x} ★ ${y}.`,a:String(r1),h:'Replace a and b with the numbers.',e:`Put a = ${x} and b = ${y} into the rule (${F[1]}). That gives ${r1}.`};
  return{t:`If ${F[1]}, find (${x} ★ ${y}) ★ ${z}.`,a:String(f(r1,z)),h:'Solve the bracket first, then use the result as a.',e:`First the bracket: ${x} ★ ${y} = ${r1}. Then ${r1} ★ ${z} = ${f(r1,z)}.`}},
 // odd one out
 ()=>{if(Math.random()<.5){const k=lgR(3,9),m=lgSh([2,3,4,5,6,7,8,9,11,12,13]).slice(0,5),odd=m[0]*k+lgR(1,k-1),four=m.slice(1).map(x=>x*k);
   return{t:`Which number does not belong?\n${lgSh([...four,odd]).join(', ')}`,a:String(odd),h:'Four of them share a common factor.',e:`${four.join(', ')} are all multiples of ${k}. ${odd} is not a multiple of ${k}, so it is the odd one out.`}}
  const r=lgSh([2,3,4,5,6,7,8,9,10,11,12]).slice(0,5),odd=r[0]**2+1,four=r.slice(1).map(x=>x*x);
  return{t:`Which number does not belong?\n${lgSh([...four,odd]).join(', ')}`,a:String(odd),h:'Four of them are perfect squares.',e:`${four.join(', ')} are all perfect squares. ${odd} is not a perfect square, so it is the odd one out.`}},
 // classic puzzles
 ()=>{const v=rnd(4);
  if(v===0){const N=lgR(20,60);return{t:`A lily patch doubles in size every day. It covers the whole pond on day ${N}.\nOn which day did it cover exactly half the pond?`,a:String(N-1),h:'Work backwards: what was it the day before?',e:`The patch doubles every day, so the day before it was full it was exactly half full: day ${N-1}.`}}
  if(v===1){const n=lgR(3,9);return{t:`${n} machines take ${n} minutes to make ${n} widgets.\nHow many minutes would 100 machines take to make 100 widgets?`,a:String(n),h:'Find how long one machine takes to make one widget.',e:`Each machine makes 1 widget in ${n} minutes. So 100 machines make 100 widgets in the same ${n} minutes.`}}
  if(v===2){const b=lgR(2,15),d=lgR(50,100);return{t:`A bat and a ball cost ₹${2*b+d} together.\nThe bat costs ₹${d} more than the ball.\nHow many rupees does the ball cost?`,a:String(b),h:'If the ball costs x, the bat costs x plus the difference.',e:`Let the ball be x. The bat is x + ${d}. So 2x + ${d} = ${2*b+d}, which gives 2x = ${2*b} and x = ${b}.`}}
  const i=rnd(7),n=lgR(20,200),ans=LGD[(i+n)%7];
  return{t:`Today is ${LGD[i]}.\nWhat day of the week will it be after ${n} days?`,a:ans,al:[ans.slice(0,3)],h:'Divide by 7 and use only the remainder.',e:`Days repeat every 7. ${n} ÷ 7 leaves a remainder of ${n%7}, so it is ${n%7} day${n%7===1?'':'s'} after ${LGD[i]}: ${ans}.`}}
];
const lgNorm=s=>String(s).toLowerCase().replace(/[\s,₹]/g,'');
function lgCheck(q,inp){const x=lgNorm(inp);if(!x||x.length>40)return false;const all=[q.a,...(q.al||[])].map(lgNorm);if(all.includes(x))return true;if(/^-?\d+(\.\d+)?$/.test(x))return all.some(a=>a!==''&&+a===+x);return false}

const LGK={name:'Logic Arena',max:4,social:true,late:true,lg:true,
 init(S){S.turn=-1;S.lim=30000},
 opts(){return '<p class="mut" style="margin-top:10px">Everyone gets the same reasoning puzzle. Type your answer, or ask for a hint (once per question). Giving up does not lock you out: you can still answer. When someone gets it right, everyone else has 12 seconds. Once the answer is revealed, the answer box locks until every player taps Next. You can also join a game that is already running.</p>'},
 start(S){S.st='play';S.qn=0;S.seats.forEach(s=>{s.sc=0});LGK.next(S)},
 next(S){const g=lgPick(LGG)(),now=Date.now();S.qn=(S.qn||0)+1;S.q={t:g.t,a:g.a,al:g.al||[],h:g.h,e:g.e};S.ph='ask';S.ct=0;S.cl=0;S.fs=0;S.why='';S.turn=-1;S.at=now;S.seats.forEach(s=>{s.sv=0;s.gv=0;s.vt=0;s.bt=0})},
 reveal(S,now){S.ph='rev';S.ct=0;S.cl=0;S.why=S.seats.some(s=>s.sv)?'':'Nobody solved it. ';S.at=now;S.seats.forEach(s=>{s.vt=s.b?1:0})},
 solve(S,s,now){s.sv=1;s.sc=(s.sc||0)+1;if(!S.fs){S.fs=1;S.ct=now+12000}},
 chk(S,now){if(S.ph!=='ask')return;if(S.seats.every(s=>s.sv||s.gv)||(S.ct&&now>=S.ct))LGK.reveal(S,now)},
 act(S,si,m){const s=S.seats[si];if(!s||S.st!=='play'||!m)return false;const now=Date.now();
  if(m.t==='solve'){if(S.ph!=='ask'||s.sv||!lgCheck(S.q,m.w))return false;LGK.solve(S,s,now);LGK.chk(S,now);return true}
  if(m.t==='giveup'){if(S.ph!=='ask'||s.sv||s.gv)return false;s.gv=1;LGK.chk(S,now);return true}
  if(m.t==='hint'){if(S.ph!=='ask'||s.hq===S.qn)return false;s.hq=S.qn;return true}
  if(m.t==='next'){if(S.ph!=='rev'||s.vt)return false;s.vt=1;if(S.seats.every(x=>x.vt||x.b))LGK.next(S);return true}
  return false},
 tick(S,now){if(S.st!=='play')return false;let ch=false;
  const gp=S.lt?now-S.lt:0;S.lt=now;if(gp>5000&&S.ct){S.ct+=gp;ch=true}
  if(S.ph==='ask'){
   for(const s of S.seats){if(!s.b||s.sv||s.gv)continue;
    if(!s.bt){s.bt=now+7000+rnd(26000);s.bw=Math.random()<.55?1:0;continue}
    if(now>=s.bt){if(s.bw)LGK.solve(S,s,now);else s.gv=1;ch=true}}
   const p=S.ph;LGK.chk(S,now);if(S.ph!==p)ch=true}
  else{for(const s of S.seats)if(s.b&&!s.vt){s.vt=1;ch=true}
   if(S.seats.every(s=>s.vt)){LGK.next(S);ch=true}}
  return ch},
 pub(S,now){S.cl=S.ct?Math.max(0,S.ct-now):0},
 score(S,i){const s=S.seats[i];return '✔ '+(s.sc||0)+(S.ph==='ask'?(s.sv?' ✅':s.gv?' 🏳️':''):S.ph==='rev'?(s.sv?' ✅':''):'')},
 result(){return ''},ctl(){return ''},
 render(S,R,el,me){if(!el.querySelector('.lgw'))lgBuild(el);lgPaint(R,el.querySelector('.lgw'))}};
KS.lg=LGK;

function lgBuild(el){
 el.innerHTML=`<div class="lgw" style="display:grid;gap:14px;margin-top:6px">
<div class="card"><div class="mut sm2 lgn"></div><div class="lgq" style="font-size:20px;font-weight:700;white-space:pre-line;margin-top:6px"></div><div class="lgs" style="margin-top:12px;font-weight:700"></div>
<div class="lgr hidden" style="margin-top:12px"><div style="font-size:18px"><b class="lgra"></b></div><p class="lgre" style="margin-top:8px"></p><div class="row" style="margin-top:12px"><button type="button" class="btn pri lgnx">Next</button><span class="mut sm2 lgvt"></span></div></div></div>
<div class="card"><div class="crow"><input type="text" class="lga" placeholder="Type your answer" autocomplete="off" autocapitalize="off" maxlength="40"><button type="button" class="btn pri sm lgsb">Submit</button></div>
<div class="lgf" style="min-height:22px;margin-top:8px"></div>
<div class="lghb hidden" style="margin:6px 0 10px;padding:8px 12px;border-left:4px solid var(--c);border-radius:6px;background:rgba(128,128,128,.15)"></div>
<div class="row"><button type="button" class="btn sm lgh" style="flex:1">Hint</button><button type="button" class="btn sm lgg" style="flex:1">Give up</button></div></div>
<div class="card"><h3 style="margin-bottom:8px">Rough sheet</h3><p class="mut sm2" style="margin-bottom:10px">Only you can see this. Pick Scroll to move around; the sheet grows as you draw near the edge.</p>
<div class="chips"><button type="button" class="chip lgt on" data-m="pen">Pen</button><button type="button" class="chip lgt" data-m="erase">Eraser</button><button type="button" class="chip lgt" data-m="scroll">Scroll</button><button type="button" class="chip lgt" data-m="clear">Clear</button></div>
<div style="height:300px;overflow:auto;border:2px solid rgba(128,128,128,.7);border-radius:10px;background:#fff;overscroll-behavior:contain"><canvas class="lgc" style="display:block;background-image:linear-gradient(#e3e6f0 1px,transparent 1px),linear-gradient(90deg,#e3e6f0 1px,transparent 1px);background-size:28px 28px"></canvas></div></div></div>`;
 const w=el.querySelector('.lgw'),q=s=>w.querySelector(s),cur=()=>{const R=MP.R;if(!R||!R.S||R.S.st!=='play')return null;const me=R.S.seats.findIndex(x=>x.u===uid);return me<0?null:{R,S:R.S,me,s:R.S.seats[me]}};
 const sub=()=>{const c=cur();if(!c||c.S.ph!=='ask'||c.s.sv||w._sv===c.S.qn)return;const i=q('.lga'),v=i.value.trim();if(!v)return;
  if(lgCheck(c.S.q,v)){w._sv=c.S.qn;i.value='';SFX.play('correct');mpAct({t:'solve',w:v})}
  else{w._fb='❌ Not quite. Try again.';w._cls='bad';i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake')}
  lgPaint(c.R,w)};
 q('.lgsb').onclick=sub;q('.lga').addEventListener('keydown',e=>{if(e.key==='Enter')sub()});
 q('.lgg').onclick=()=>{const c=cur();if(c&&c.S.ph==='ask'&&!c.s.sv&&!c.s.gv){mpAct({t:'giveup'});c.s.gv=1;lgPaint(c.R,w)}};
 q('.lgh').onclick=()=>{const c=cur();if(c&&c.S.ph==='ask'&&c.s.hq!==c.S.qn){mpAct({t:'hint'});c.s.hq=c.S.qn;lgPaint(c.R,w)}};
 q('.lgnx').onclick=()=>{const c=cur();if(c&&c.S.ph==='rev'&&!c.s.vt){mpAct({t:'next'});c.s.vt=1;lgPaint(c.R,w)}};
 lgSheet(w);
 const iv=setInterval(()=>{if(!w.isConnected){clearInterval(iv);return}const R=MP.R;if(R&&R.S&&MP.K===LGK)lgPaint(R,w)},500)}

function lgPaint(R,w){const S=R.S;if(!S||S.st!=='play'||!S.q)return;const me=S.seats.findIndex(x=>x.u===uid);if(me<0)return;
 const s=S.seats[me],ask=S.ph==='ask',q=x=>w.querySelector(x),now=Date.now();
 if(w._qn!==S.qn){w._qn=S.qn;w._fb='';w._cls='';w._sv=0;q('.lga').value=''}
 const solved=!!s.sv||w._sv===S.qn;
 q('.lgn').textContent='Question '+S.qn;q('.lgq').textContent=S.q.t;
 let dl=0;if(R.host)dl=S.ct||0;else{if(w._ds!==S){w._ds=S;w._dd=S.cl?Date.now()+S.cl:0}dl=w._dd}
 q('.lgs').textContent=ask&&dl?'⏱ '+Math.max(0,Math.ceil((dl-now)/1000))+'s left: someone already solved it':'';
 q('.lgr').classList.toggle('hidden',ask);
 if(!ask){q('.lgra').textContent=(S.why||'')+'Answer: '+S.q.a;q('.lgre').textContent=S.q.e||'';
  const need=S.seats.filter(x=>!x.b),ready=need.filter(x=>x.vt).length,nx=q('.lgnx');
  nx.textContent=s.vt?'Waiting for others…':'Next';nx.disabled=!!s.vt;q('.lgvt').textContent=ready+'/'+need.length+' ready'}
 const can=ask&&!solved;
 q('.lga').disabled=!can;q('.lgsb').disabled=!can;q('.lgg').disabled=!(ask&&!solved&&!s.gv);
 const used=s.hq===S.qn,hb=q('.lghb');q('.lgh').disabled=!can||used;q('.lgh').textContent=used?'Hint used':'Hint';
 hb.classList.toggle('hidden',!(used&&ask));if(used)hb.textContent='Hint: '+S.q.h;
 let fb=w._fb,cl=w._cls;
 if(solved){fb='✅ Correct!';cl='ok'}else if(!ask){fb='Answer locked until the next question.';cl=''}else if(s.gv&&!fb){fb='You gave up, but you can still answer.';cl=''}
 const f=q('.lgf');f.textContent=fb||'';f.style.color=cl==='ok'?'#2fd45a':cl==='bad'?'#e5484d':''}

function lgSheet(w){const cv=w.querySelector('.lgc'),x=cv.getContext('2d');let W=1200,H=900,mode='pen',dr=0,lx=0,ly=0;
 const prep=()=>{x.lineCap='round';x.lineJoin='round'},size=()=>{cv.width=W;cv.height=H;cv.style.width=W+'px';cv.style.height=H+'px';prep()};size();
 const ext=(nw,nh)=>{const t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').drawImage(cv,0,0);W=nw;H=nh;size();x.drawImage(t,0,0)};
 const set=m=>{mode=m;cv.style.touchAction=m==='scroll'?'auto':'none';w.querySelectorAll('.lgt').forEach(b=>b.classList.toggle('on',b.dataset.m===m))};
 w.querySelectorAll('.lgt').forEach(b=>b.onclick=()=>{if(b.dataset.m==='clear'){if(confirm('Clear the whole sheet?'))x.clearRect(0,0,W,H)}else set(b.dataset.m)});
 const st=(a,b)=>{x.globalCompositeOperation=mode==='erase'?'destination-out':'source-over';x.strokeStyle='#14182e';x.lineWidth=mode==='erase'?20:2.5;x.beginPath();x.moveTo(lx,ly);x.lineTo(a+.01,b);x.stroke();lx=a;ly=b};
 cv.onpointerdown=e=>{if(mode==='scroll')return;dr=1;try{cv.setPointerCapture(e.pointerId)}catch{}const r=cv.getBoundingClientRect();lx=e.clientX-r.left;ly=e.clientY-r.top;st(lx,ly);e.preventDefault()};
 cv.onpointermove=e=>{if(!dr)return;const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;st(a,b);if(a>W-250&&(W+800)*H<=16e6)ext(W+800,H);if(b>H-250&&W*(H+800)<=16e6)ext(W,H+800)};
 cv.onpointerup=cv.onpointercancel=()=>{dr=0};set('pen')}

V.logic={t:'Logic Arena · veloux',h:()=>mpView('Logic Arena','Everyone gets the same reasoning puzzle: number series, codes, rankings, ages and more. Answer first, use a hint, or give up, and keep rough work on your own sheet. Add a bot if you want to play solo.'),i(){mpInit('lg')}};
