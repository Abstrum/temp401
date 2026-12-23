// ---- lobby / session ----
function beat(){if(!L||!Net.mode)return;const now=Date.now();const gap=L.lb?now-L.lb:0;L.lb=now;if(gap>9000&&R){R.rx=now;if(R.host&&R.seen){Object.keys(R.seen).forEach(u=>R.seen[u]=now);R.t0=now}}Net.pub(LBT+'lobby',{k:'p',n:L.me,r:R?R.id:null});L.pl.set(uid,{n:L.me,r:R?R.id:null,seen:now});
 if(R&&R.host){advert();pubState()}if(R&&!R.host&&R.S&&now-R.rx>300000)leaveRoom('Lost contact with the host');renderLobby()}
function onNet(tp,m){if(!m||m.u===uid||!L)return;const now=Date.now();
 if(tp===LBT+'lobby'){
  if(m.k==='p'&&typeof m.n==='string'){L.pl.set(m.u,{n:m.n.slice(0,12),r:m.r||null,seen:now});if(R&&R.host){R.seen[m.u]=now;revive(R.S,m.u)}
   if(m.n===L.me&&L.me===store.get('ldU')&&m.u<uid&&!R){const b=L.me.slice(0,-4);L.me=b+(1000+rnd(9000));store.set('ldU',L.me);setUser();toast('Name was taken, you are now '+L.me)}}
  else if(m.k==='rm'&&typeof m.id==='string'&&/^[a-z0-9]{5}$/.test(m.id)){L.rm.set(m.id,{k:'rm',id:m.id,nm:String(m.nm).slice(0,16),h:m.u,hn:String(m.hn).slice(0,12),n:+m.n||0,st:m.st==='lobby'?'lobby':'play',cs:Array.isArray(m.cs)?m.cs.slice(0,4):[],tg:+m.tg||0,seen:now})}
  else if(m.k==='q')setTimeout(beat,rnd(600));
  else if(m.k==='bye'){L.pl.delete(m.u);[...L.rm].forEach(([id,r])=>{if(r.h===m.u)L.rm.delete(id)});if(R&&!R.host&&R.hu===m.u&&!R.in)leaveRoom('Host left the room')}
  else if(m.k==='rx'){L.rm.delete(m.id);if(R&&!R.host&&R.id===m.id)leaveRoom('Host closed the room')}
 }else if(R&&tp===LBT+'g/'+R.id){
  if(m.k==='s'&&!R.host&&m.u===R.hu&&m.S&&m.S.seats&&m.S.tk){R.S=m.S;R.rx=now;R.dl=now+(m.S.rem||0);onState()}
  else if(m.k==='a'&&R.host)hostAct(m);
  else if(m.k==='c')addChat(m,true)}}
function renderLobby(){if(!L||!$('#rooms'))return;const now=Date.now();
 for(const [u,p] of L.pl)if(now-p.seen>14000)L.pl.delete(u);
 for(const [id,r] of L.rm)if(now-r.seen>14000)L.rm.delete(id);
 const pl=[...L.pl.values()].sort((a,b)=>a.n.localeCompare(b.n)),rm=[...L.rm.values()].sort((a,b)=>a.id<b.id?-1:1),sig=JSON.stringify([pl.map(p=>[p.n,p.r]),rm.map(r=>[r.id,r.nm,r.n,r.st,r.hn,r.cs,r.tg])]);
 if(sig===lsig)return;lsig=sig;
 $('#rooms').innerHTML=rm.length?rm.map(r=>`<div class="lrow"><div><b>${esc(r.nm)}</b><div class="mut sm2">host ${esc(r.hn)} · ${r.n}/4 · ${r.st==='lobby'?'open':'in game'}${r.tg?' · first to '+r.tg:''}</div><div class="dots">${r.cs.map(c=>`<i class="dot c${+c%4}"></i>`).join('')}</div></div><button class="btn sm pri" data-join="${r.id}"${r.st!=='lobby'||r.n>=4?' disabled':''}>${r.st!=='lobby'?'Live':r.n>=4?'Full':'Join'}</button></div>`).join(''):'<p class="mut">No rooms yet. Create the first one!</p>';}
function ludoInit(){GAME={'#/dice':'dice','#/killudo':'killudo'}[location.hash]||'ludo';LBT='schlerium/v1/'+(GAME==='ludo'?'':GAME+'/');const me=pubName();
 if(!me){$('#lneed').classList.remove('hidden');$('#lname').onclick=openAuth;$('#lnet').textContent='name needed';return}
 $('#lobby').classList.remove('hidden');L={pl:new Map(),rm:new Map(),me};R=null;lsig='';
 $('#lme').textContent=me;
 Net.h=onNet;Net.onup=()=>{if(L)setTimeout(beat,200)};Net.onlost=()=>{toast('Connection lost. Reconnecting…');if(R&&R.in){netRecon();return}ludoStop();setTimeout(()=>{if(inLG())route(true)},900)};
 loadMqtt(()=>{if(!L)return;Net.start(mode=>{if(!L)return;
  $('#lnet').textContent=mode==='mqtt'?'live · public lobby':mode==='local'?'offline · tabs on this device only':'unavailable';
  Net.sub(LBT+'lobby');Net.pub(LBT+'lobby',{k:'q'});beat();
  LT.push(setInterval(beat,4000),setInterval(()=>{renderLobby();hostTick();clock()},400))})});
 $('#lmk').onclick=createRoom;$('#rooms').onclick=e=>{const b=e.target.closest('[data-join]');if(b&&!b.disabled)joinRoom(b.dataset.join)};
 $('#gl').onclick=()=>leaveRoom();$('#gctl').onchange=e=>{if(e.target.id==='tgi'&&R&&R.host)hostCtl('target',e.target.value)};$('#gctl').onclick=e=>{const b=e.target.closest('[data-g]');if(b&&R&&R.host)hostCtl(b.dataset.g)};
 $('#bwrap').onclick=e=>{const g=e.target.closest('.tk.go');if(g&&R)act('move',{p:+g.dataset.i})};
 $('#die').onclick=()=>{if($('#die').classList.contains('act'))act('roll')};
 $('#chf').onsubmit=e=>{e.preventDefault();const i=$('#chi'),v=i.value.trim().slice(0,120);if(!v||!R||Date.now()-(R.lc||0)<400)return;R.lc=Date.now();i.value='';const me=R.S&&R.S.seats.find(s=>s.u===uid),m={k:'c',n:L.me,c:me?me.c:0,m:v};Net.pub(LBT+'g/'+R.id,m);addChat(m)}}
let netRec=false;
function netRecon(){if(netRec||!L)return;netRec=true;Net.reset();const go=()=>{Net.start(m=>{if(!L){netRec=false;return}if(m==='mqtt'){netRec=false;const e=$('#lnet');if(e)e.textContent='live · public lobby';beat()}else if(R){Net.reset();setTimeout(()=>{if(L)go();else netRec=false},3000)}else netRec=false})};go()}
function ludoStop(){if(R)leaveRoom();if(L&&Net.mode)Net.pub(LBT+'lobby',{k:'bye'});Net.stop();LT.forEach(clearInterval);LT=[];L=null;R=null;lsig=''}
addEventListener('pagehide',()=>{if(L&&Net.mode){if(R&&R.host&&R.S&&R.S.st==='lobby')Net.pub(LBT+'lobby',{k:'rx',id:R.id});Net.pub(LBT+'lobby',{k:'bye'})}});
const act=(t,x)=>{if(!R)return;if(R.host)hostAct({u:uid,t,...(x||{})});else Net.pub(LBT+'g/'+R.id,{k:'a',t,...(x||{})})};
function showGame(on){$('#lobby').classList.toggle('hidden',on);$('#game').classList.toggle('hidden',!on)}
function createRoom(){if(R||!L)return;const id=rid(5),v=($('#rname').value.trim().replace(/\s+/g,' ').slice(0,16))||(L.me+"'s room");
 R={id,host:true,hu:uid,rx:Date.now(),dl:0,seen:{},t0:Date.now(),in:true,S:{g:GAME,sc:newSc(),kl:newKl(),tg:50,nm:v,st:'lobby',seats:[{u:uid,n:L.me,c:0,b:false}],tk:newTk(),tn:0,r:0,rv:0,sx:0,ph:'',lg:'Room open: invite players or add bots',lim:30000,at:Date.now(),rem:0}};
 Net.sub(LBT+'g/'+id);showGame(true);buildBoard();$('#chat').innerHTML='';pubState();beat()}
function joinRoom(id){if(R||!L)return;const r=L.rm.get(id);if(!r||r.st!=='lobby'||r.n>=4){toast('That room is not open');return}
 R={id,host:false,hu:r.h,S:null,rx:Date.now(),dl:0,in:false};Net.sub(LBT+'g/'+id);showGame(true);buildBoard();$('#chat').innerHTML='';$('#gt').textContent=r.nm;$('#gs').textContent='Joining…';
 const r0=R,sj=()=>Net.pub(LBT+'g/'+id,{k:'a',t:'join',n:L.me});sj();r0.jr=setInterval(()=>{if(R===r0&&!r0.in)sj();else clearInterval(r0.jr)},1200);r0.jt=setTimeout(()=>{if(R===r0&&!r0.in)leaveRoom('Room did not respond')},9000)}
function leaveRoom(msg){if(!R)return;const r=R;R=null;clearTimeout(r.jt);clearInterval(r.jr);
 if(r.host)Net.pub(LBT+'lobby',{k:'rx',id:r.id});else Net.pub(LBT+'g/'+r.id,{k:'a',t:'leave'});
 Net.unsub(LBT+'g/'+r.id);if(L)L.rm.delete(r.id);
 if($('#game')){showGame(false);$('#chat').innerHTML='';$('#bwrap').innerHTML=''}
 if(msg)toast(msg);lsig='';beat()}
