// ---- Buckshot Roulette: 2-player rooms (host + guest, or host + bot). Game code is embedded in a sandboxed iframe ----
const BSK={name:'Buckshot Roulette',max:2,bs:true,optsOver:true,
 init(S){S.items=1;S.mn=0;S.w=[0,0];S.win=-1},
 opts(S){return `<div class="ppb" id="mopt"><button class="btn sm${S.items?' pri':''}" data-n="1">With items</button><button class="btn sm${S.items?'':' pri'}" data-n="0">Without items</button></div>`},
 opt(S,m){if(m.n===0||m.n===1){S.items=m.n;return true}return false},
 start(S){S.mn=(S.mn||0)+1;S.st='play';S.win=-1;S.ab=0;S.bot=S.seats[1]&&S.seats[1].b?1:0;S.lg=''},
 act(S,si,m){if(m.t==='bsover'&&si===0&&S.st==='play'){S.win=m.w?0:1;S.w[S.win]++;S.st='over';return true}return false},
 leave(S,si){if(S.st==='play'){S.st='over';S.win=0;S.ab=1;S.w[0]++}S.seats.splice(si,1);S.w[1]=0;return true},
 tick(){return false},
 score(S,i){return S.w?S.w[i]+' wins':''},
 result(S){return S.ab?'Opponent left. '+esc(S.seats[0].n)+' wins':esc(S.seats[S.win].n)+' wins this match! 🎉'},
 ctl(){return ''},
 render(S,R,el,me){const key=R.id+'|'+S.mn;if(el.dataset.b===key)return;el.dataset.b=key;
  const f=document.createElement('iframe');f.title='Buckshot Roulette';f.setAttribute('sandbox','allow-scripts');f.setAttribute('allow','autoplay;fullscreen');
  f.style.cssText='width:100%;height:72dvh;min-height:420px;border:2px solid currentColor;border-radius:12px;background:#0b0b0b;display:block;margin-top:12px';
  const opp=S.seats[me===0?1:0],role=S.bot?'bot':(me===0?'host':'guest');
  MP.bs={f,mn:S.mn,ready:false,q:(MP.gq||[]).filter(m=>m.mn===S.mn),topic:mpTop(MP.k,'r/'+R.id)};MP.gq=[];
  f.name=JSON.stringify({role,items:S.items,opp:!opp?'':opp.n});f.src='games/buckshot/buckshot.html';el.innerHTML='';el.append(f)}};
const bsOverCtl=(S,K)=>K.opts(S)+'<div class="ppb" style="margin-top:10px">'+(S.seats.length<K.max?'<button class="btn sm" id="mbot">+ Bot</button>':'')+(S.seats.length>=2?'<button class="btn pri" id="mag">Next match</button>':'')+'</div>';
function bsIn(m){const b=MP.bs;if(b&&b.mn===m.mn){if(b.ready)b.f.contentWindow.postMessage({bs:1,m:m.m},'*');else b.q.push(m)}else{(MP.gq=MP.gq||[]).push(m);if(MP.gq.length>200)MP.gq.shift()}}
addEventListener('message',e=>{const b=MP.bs,d=e.data;if(!b||!d||!d.bs||e.source!==b.f.contentWindow)return;
 if(d.ready){b.ready=true;b.q.forEach(x=>b.f.contentWindow.postMessage({bs:1,m:x.m},'*'));b.q=[]}
 else if(d.send){if(MP.R)Bus.pub(b.topic,{k:'g',mn:b.mn,m:d.send})}
 else if(d.over!==undefined&&MP.R&&MP.R.host)mpAct({t:'bsover',w:d.over})});
KS.bs=BSK;
V.buckshot={t:'Buckshot Roulette · veloux',h:()=>mpView('Buckshot Roulette','Two players, one shotgun each. Choose with or without items when you create the room, and change it between matches. Nobody online? Add the bot.'),i(){mpInit('bs')}};
