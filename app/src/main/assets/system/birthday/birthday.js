// ===== CEO BIRTHDAY SPECIAL =====
// Edit BD.name and BD.md (MM-DD) below. Force it any day with ?bday in the URL, disable with ?bday=0.
const BD={name:'Our CEO',md:'11-10',msg:'Wishing you a year full of big ideas, bigger wins and plenty of cake. Thank you for everything you build. 🎉'};
const bdOn=(()=>{try{if(/[?&]bday=0/.test(location.search))return false;if(/[?&]bday/.test(location.search))return true}catch(e){}const d=new Date();return String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')===BD.md})();
let bdShown=false;
const Conf=(()=>{const cv=document.createElement('canvas');cv.id='bconf';document.body.append(cv);const g=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,col=['#ff5fa2','#ffc93c','#2fd4a0','#4da3ff','#b45ef0','#ff7a59','#ffffff'];
 let P=[],rate=0,run=0,last=0,acc=0,d=1;
 const size=()=>{d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d};addEventListener('resize',size);size();
 const wake=()=>{if(!run){run=1;last=performance.now();requestAnimationFrame(loop)}};
 const fall=()=>P.push({t:'c',x:Math.random()*innerWidth,y:-12,vx:(Math.random()-.5)*50,vy:70+Math.random()*90,r:Math.random()*6,vr:(Math.random()-.5)*8,w:6+Math.random()*6,h:4+Math.random()*5,c:col[rnd(col.length)],ph:Math.random()*6});
 function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,innerWidth,innerHeight);
  const r=document.body.classList.contains('ingame')?0:rate;acc+=r*dt;while(acc>=1){acc--;fall()}
  P=P.filter(p=>{if(p.t==='c'){p.ph+=dt*3;p.x+=(p.vx+Math.sin(p.ph)*30)*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.g){p.vy+=260*dt;p.vx*=.992}if(p.y>innerHeight+20)return false;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.abs(Math.cos(p.ph)));g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore();return true}
   p.vx*=.985;p.vy=p.vy*.985+170*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0)return false;g.globalAlpha=Math.min(1,p.l*1.6);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,7);g.fill();g.globalAlpha=1;return true});
  if(P.length||r>0)requestAnimationFrame(loop);else{run=0;g.clearRect(0,0,innerWidth,innerHeight)}}
 return{rate(r){rate=reduce?0:r;if(rate)wake()},
  burst(x,y,n){if(reduce)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,s=120+Math.random()*420;P.push({t:'c',g:1,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-200,r:Math.random()*6,vr:(Math.random()-.5)*14,w:6+Math.random()*6,h:4+Math.random()*5,c:col[rnd(col.length)],ph:Math.random()*6})}wake()},
  fw(x,y){if(reduce)return;const c=col[rnd(col.length-1)],n=44;for(let i=0;i<n;i++){const a=i/n*6.283,s=90+Math.random()*190;P.push({t:'s',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,s:2+Math.random()*2,l:.9+Math.random()*.7,c:i%5?c:'#fff'})}wake()}}})();
function bdCake(){let c='';[72,91,110,129,148].forEach(x=>{c+=`<rect x="${x-4}" y="66" width="8" height="26" rx="2" fill="${x%2?'#4da3ff':'#ffc93c'}" stroke="#3a1230" stroke-width="3"/><g class="fl"><ellipse cx="${x}" cy="54" rx="6" ry="11" fill="#ff9f1c"/><ellipse cx="${x}" cy="57" rx="3" ry="6" fill="#fff3a0"/></g>`});
 const w='q13.33 14 26.67 0'+' t26.67 0'.repeat(5);
 return `<svg class="bdcake" id="bdsvg" viewBox="0 0 220 200" role="img" aria-label="Birthday cake with candles"><ellipse cx="110" cy="186" rx="100" ry="11" fill="rgba(0,0,0,.4)"/><rect x="30" y="134" width="160" height="50" rx="10" fill="#ff8fc0" stroke="#3a1230" stroke-width="4"/><path d="M30 146${w}V134H30Z" fill="#fff" stroke="#3a1230" stroke-width="4" stroke-linejoin="round"/><rect x="55" y="92" width="110" height="44" rx="9" fill="#b45ef0" stroke="#3a1230" stroke-width="4"/><path d="M55 102q13.75 12 27.5 0t27.5 0t27.5 0t27.5 0V92H55Z" fill="#fff" stroke="#3a1230" stroke-width="4" stroke-linejoin="round"/>${c}<circle cx="60" cy="166" r="4" fill="#ffc93c"/><circle cx="95" cy="170" r="4" fill="#4da3ff"/><circle cx="130" cy="164" r="4" fill="#2fd4a0"/><circle cx="162" cy="169" r="4" fill="#ffc93c"/><circle cx="85" cy="120" r="3.5" fill="#ffc93c"/><circle cx="125" cy="123" r="3.5" fill="#2fd4a0"/></svg>`}
let bdFw=0;
function bdShow(){if(!bdOn||bdShown||document.getElementById('bday'))return;bdShown=true;
 const o=document.createElement('div');o.id='bday';o.setAttribute('role','dialog');o.setAttribute('aria-label','Birthday celebration');
 o.innerHTML=`<div class="bdc"><div class="bdk">✦ Today is a special day ✦</div><h2 class="bdt">Happy Birthday</h2><div class="bdn"></div>${bdCake()}<p class="bdm"></p><div class="bdbt"><button type="button" class="bdb" id="bdblow">🕯 Blow out the candles</button><button type="button" class="bdb alt" id="bdgo">Enter veloux →</button></div></div>`;
 $('.bdn',o).textContent='🎂 '+BD.name+' 🎂';$('.bdm',o).textContent=BD.msg;document.body.append(o);requestAnimationFrame(()=>o.classList.add('in'));
 try{SFX.play('win')}catch(e){}
 Conf.burst(innerWidth/2,innerHeight*.35,140);
 const spark=()=>Conf.fw(innerWidth*(.15+Math.random()*.7),innerHeight*(.12+Math.random()*.4));spark();
 bdFw=setInterval(spark,900);
 $('#bdblow',o).onclick=()=>{$('#bdsvg',o).classList.add('off');$('#bdblow',o).hidden=true;$('.bdk',o).textContent='✦ Make a wish ✦';try{SFX.play('correct')}catch(e){}
  Conf.burst(innerWidth/2,innerHeight*.45,200);for(let i=0;i<5;i++)setTimeout(spark,i*220)};
 $('#bdgo',o).onclick=()=>{clearInterval(bdFw);o.classList.add('out');Conf.burst(innerWidth/2,innerHeight*.5,120);setTimeout(()=>{o.remove();toast('🎉 Happy birthday, '+BD.name+'!')},650)}}
if(bdOn){document.body.classList.add('bday');
 const st=document.createElement('div');st.id='bstrip';const one='<span>🎉 Happy Birthday '+esc(BD.name)+' 🎂</span><span>✦</span><span>🎈 Cake mode: on</span><span>✦</span>';st.innerHTML='<div>'+one.repeat(16)+'</div>';document.body.insertBefore(st,document.querySelector('header'));
 const bl=document.createElement('div');bl.className='bdl';bl.textContent='Happy Birthday, '+BD.name;$('#intro .wm').after(bl);
 const bb=document.createElement('button');bb.id='bbtn';bb.type='button';bb.title='Birthday celebration';bb.setAttribute('aria-label','Replay birthday celebration');bb.textContent='🎂';bb.onclick=()=>{bdShown=false;bdShow()};document.body.append(bb);
 const fs=$('#pfcopy');if(fs)fs.textContent+=' · 🎂 Happy birthday, '+BD.name+'!';
 Conf.rate(16);
 addEventListener('pointerdown',e=>{if(document.body.classList.contains('ingame')||e.target.closest('#bday'))return;Conf.burst(e.clientX,e.clientY,14)})}
