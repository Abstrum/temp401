// ---- host-side rules ----
function addSeat(S,u,n,b){const c=[0,2,1,3].find(c=>!S.seats.some(s=>s.c===c));if(c===undefined)return;S.seats.push({u,n,c,b});S.lg=n+' joined'}
function revive(S,u){const s=S.seats.find(x=>x.u===u);if(s&&s.b&&s.l){s.b=false;s.l=false;S.lg=s.n+' is back'}}
function dropSeat(S,u){const i=S.seats.findIndex(s=>s.u===u);if(i<0)return;const s=S.seats[i];if(S.st==='lobby'){S.seats.splice(i,1);S.lg=s.n+' left'}else{s.b=true;s.l=true;S.lg=s.n+' left, a bot takes over'}}
function hRoll(){const S=R.S,c=S.tn,r=1+rnd(6);S.r=r;S.rv++;S.sx=r===6?S.sx+1:0;
 if(S.sx>=3){S.sx=0;S.lg=nmOf(S,c)+' rolled a third 6: turn lost';return setPh(S,'skip')}
 if(!movable(S,c,r).length){S.lg=nmOf(S,c)+' rolled '+r+': no moves';setPh(S,'skip')}else{S.lg=nmOf(S,c)+' rolled '+r;setPh(S,'move')}}
function hMove(i){const S=R.S,c=S.tn,r=S.r,p=S.tk[c][i],np=land(S,c,p,r);S.tk[c][i]=np;let cap=0;
 if(np<=50){const a=absOf(c,np);if(!SAFE.has(a))S.seats.forEach(o=>{if(o.c!==c)S.tk[o.c].forEach((q,j)=>{if(q>=0&&q<=50&&absOf(o.c,q)===a){S.tk[o.c][j]=-1;cap++}})})}
 const fin=np===56;let op=0;if(S.g==='killudo'&&cap&&!S.kl[c]){S.kl[c]=true;op=1}
 if(S.tk[c].every(q=>q===56)){S.st='done';S.wn=c;S.ph='';S.lg=nmOf(S,c)+' got all four home!';return}
 S.lg=nmOf(S,c)+(cap?' captured '+cap+(cap>1?' tokens!':' token!')+(op?' 🔓 Gate opens!':''):fin?' brought a token home!':' moved');
 if(r===6||cap||fin){if(r!==6)S.sx=0;setPh(S,'roll')}else{S.tn=nextC(S,c);S.sx=0;setPh(S,'roll')}}
const newSc=()=>({0:0,1:0,2:0,3:0}),newKl=()=>({0:false,1:false,2:false,3:false});
function dRoll(){const S=R.S,c=S.tn,r=1+rnd(6);S.r=r;S.rv++;const t=(S.sc[c]||0)+r;
 if(t>S.tg)S.lg=nmOf(S,c)+' rolled '+r+': too high, stays at '+(S.sc[c]||0)+' (needs '+(S.tg-(S.sc[c]||0))+' or less)';
 else{S.sc[c]=t;if(t===S.tg){S.st='done';S.wn=c;S.ph='';S.lg=nmOf(S,c)+' hit exactly '+t+' and wins!';return}
 S.lg=nmOf(S,c)+' rolled '+r+' (total '+t+')'}S.tn=nextC(S,c);setPh(S,'roll');S.at=Date.now()+3000}
function renderScores(S){$('#bwrap').innerHTML=`<div class="sbh">First to <b>${S.tg}</b></div>`+S.seats.slice().sort((a,b)=>a.c-b.c).map(s=>{const v=S.sc[s.c]||0;return `<div class="srow"><div class="row"><span><i class="dot c${s.c}"></i> <b>${esc(s.n)}</b>${S.tn===s.c&&S.st==='play'?' ◀':''}</span><span class="sscore">${v}</span></div><div class="sbar"><i class="c${s.c}" style="width:${Math.min(100,v/S.tg*100)}%"></i></div></div>`}).join('')}
function hostAct(a){const S=R&&R.S;if(!S)return;const u=a.u;R.seen[u]=Date.now();if(a.t!=='leave')revive(S,u);
 if(a.t==='join'){if(S.st==='lobby'&&S.seats.length<4&&!S.seats.some(s=>s.u===u)&&typeof a.n==='string')addSeat(S,u,a.n.slice(0,12),false)}
 else if(a.t==='leave')dropSeat(S,u);
 else if(S.st==='play'){const s=S.seats.find(s=>s.c===S.tn);if(!s||s.u!==u)return;if(a.t==='roll'&&S.ph==='roll'&&Date.now()>=S.at)S.g==='dice'?dRoll():hRoll();else if(a.t==='move'&&S.ph==='move'&&movable(S,S.tn,S.r).includes(a.p))hMove(a.p)}
 pubState()}
function hostCtl(t,v){const S=R.S;
 if(t==='bot'&&S.st==='lobby'&&S.seats.length<4){const used=S.seats.map(s=>s.n),f=BN.filter(n=>!used.includes(n));addSeat(S,'bot'+rid(3),f[rnd(f.length)],true)}
 else if(t==='start'&&S.st==='lobby'&&S.seats.length>=2){S.st='play';S.tk=newTk();S.sc=newSc();S.kl=newKl();S.tn=Math.min(...S.seats.map(s=>s.c));S.sx=0;S.r=0;S.lg='Game on!';setPh(S,'roll')}
 else if(t==='target'&&S.st==='lobby')S.tg=Math.max(1,Math.min(500,Math.round(+v)||50));
 else if(t==='again'&&S.st==='done'){S.seats=S.seats.filter(s=>!(s.b&&s.l));S.st='lobby';S.tk=newTk();S.sc=newSc();S.kl=newKl();S.lg='Rematch lobby'}
 pubState()}
function hostTick(){if(!R||!R.host||!R.S)return;const S=R.S,now=Date.now();let ch=false;
 const gp=R.tt?now-R.tt:0;R.tt=now;if(gp>5000){S.at+=gp;Object.keys(R.seen).forEach(u=>R.seen[u]=now)}
 S.seats.slice().forEach(s=>{if(!s.b&&s.u!==uid&&now-(R.seen[s.u]||R.t0)>600000){dropSeat(S,s.u);ch=true}});
 if(S.st==='play'){const s=S.seats.find(x=>x.c===S.tn);if(s){const el=now-S.at;
  const aw=!s.b&&s.u!==uid&&now-(R.seen[s.u]||R.t0)>10000;
  if(S.ph==='skip'){if(el>2000){S.tn=nextC(S,S.tn);S.sx=0;setPh(S,'roll');ch=true}}
  else if(S.ph==='roll'){if(el>((s.b||aw)?900:S.lim)){S.g==='dice'?dRoll():hRoll();ch=true}}
  else if(S.ph==='move'){const m=movable(S,S.tn,S.r);if(el>(s.b||aw||m.length===1?1900:S.lim)){hMove(pickMove(S,S.tn,S.r));ch=true}}}}
 if(ch)pubState()}
function pubState(){const S=R.S,now=Date.now();S.rem=S.st==='play'&&(S.ph==='roll'||S.ph==='move')?Math.min(S.lim,Math.max(0,S.lim-(now-S.at))):0;R.dl=now+S.rem;Net.pub(LBT+'g/'+R.id,{k:'s',S});advert();onState()}
function advert(){const S=R.S,r={k:'rm',id:R.id,nm:S.nm,h:uid,hn:L.me,n:S.seats.length,st:S.st,cs:S.seats.map(s=>s.c),tg:S.g==='dice'?S.tg:0};Net.pub(LBT+'lobby',r);L.rm.set(R.id,{...r,u:uid,seen:Date.now()})}
