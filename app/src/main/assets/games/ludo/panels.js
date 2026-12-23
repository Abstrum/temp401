function onState(){if(!R||!R.S||!$('#game'))return;const N=R.S;
 if(N.g==='dice'&&R.prv!==undefined&&N.rv!==R.prv&&N.rv>0&&R.last&&!R.hold){R.snap=R.last;R.hold=true;dAnim(N.r)}
 R.prv=N.rv;const S=R.hold&&R.snap?R.snap:N,me=S.seats.find(s=>s.u===uid);
 if(!R.host){if(me){R.in=true;clearTimeout(R.jt);clearInterval(R.jr)}else if(R.in)return leaveRoom('You were removed from the room');else if(S.st!=='lobby'||S.seats.length>=4)return leaveRoom('Room is full or already started')}
 $('#gt').textContent=S.nm;$('#gs').textContent=S.st==='lobby'?'Waiting · '+S.seats.length+'/4':S.st==='play'?'In game':'Finished';
 updateBoard();if(S.g==='dice')renderScores(S);sfxLudo(S,me);
 const my=!!me&&S.st==='play'&&S.tn===me.c,d=$('#die');
 if(S.g==='dice'){if(!R.hold){R.rv=S.rv;d.innerHTML=pips(S.r)}}
 else{if(R.rv!==S.rv){const first=R.rv===undefined;R.rv=S.rv;if(S.rv&&!first&&S.st==='play')dDrop(S.r)}if(!(R.dh>Date.now()))d.innerHTML=pips(S.r)}
 d.classList.toggle('act',my&&S.ph==='roll'&&!R.hold);
 let m;if(S.st==='lobby')m=R.host?(S.seats.length<2?'Add a bot or wait for players':'Ready. Start when you like'):'Waiting for the host to start'+(S.g==='dice'?' · first to '+S.tg:'')+(S.g==='killudo'?' · capture to unlock your gate':'');
 else if(S.st==='done')m='🏆 '+nmOf(S,S.wn)+' wins!';
 else if(my)m=S.ph==='roll'?'Your turn: tap the dice':S.ph==='move'?'Pick a glowing token':'No moves';
 else m=nmOf(S,S.tn)+"'s turn";
 if(R.hold||R.dh>Date.now())m='Rolling…';$('#gmsg').textContent=m;$('#glg').textContent=R.dh>Date.now()?'':S.lg||'';
 const pl=[0,1,2,3].map(c=>{const s=S.seats.find(x=>x.c===c);if(!s)return S.st==='lobby'?`<div class="lrow open"><span><i class="dot c${c}"></i> <span class="mut">open seat</span></span></div>`:'';
  return `<div class="lrow${S.st==='play'&&S.tn===c?' turn':''}"><span><i class="dot c${c}"></i> <b>${esc(s.n)}</b>${s.b?' 🤖':''}${s.u===uid?' (you)':''}${S.g==='killudo'?(S.kl&&S.kl[c]?' 🔓':' 🔒'):''}</span><span class="mut sm2">${S.g==='dice'?(S.sc[c]||0)+' / '+S.tg:S.tk[c].filter(q=>q===56).length+'/4 home'}</span></div>`}).join('');
 if(R.cache.pl!==pl){R.cache.pl=pl;$('#gpl').innerHTML=pl}
 const h=[];if(R.host&&S.st==='lobby'){if(S.g==='dice')h.push('<label class="sm2">Target score <input type="number" id="tgi" min="1" max="500" step="1" value="'+S.tg+'" style="width:90px"></label>');if(S.seats.length<4)h.push('<button class="btn sm" data-g="bot">+ Add bot</button>');if(S.seats.length>=2)h.push('<button class="btn sm pri" data-g="start">Start game</button>')}
 if(R.host&&S.st==='done')h.push('<button class="btn sm pri" data-g="again">Play again</button>');
 const hs=h.join(' ');if(R.cache.ct!==hs){R.cache.ct=hs;$('#gctl').innerHTML=hs}
 if(S.g==='dice'&&!R.hold)R.last=JSON.parse(JSON.stringify(S))}
function clock(){if(!R||!R.S||!$('#gtm'))return;const S=R.S,s=S.seats.find(x=>x.c===S.tn);$('#gtm').textContent=S.st==='play'&&s&&!s.b&&S.rem?'⏱ '+Math.max(0,Math.ceil((R.dl-Date.now())/1000))+'s':''}
function addChat(m,pop){const box=$('#chat');if(!box||!m||typeof m.m!=='string')return;const c=[0,1,2,3].includes(m.c)?m.c:0,d=document.createElement('div');d.className='cm';
 d.innerHTML=`<i class="dot c${c}"></i> <b>${esc(String(m.n).slice(0,12))}</b> ${esc(m.m.slice(0,120))}`;box.append(d);while(box.children.length>60)box.firstChild.remove();box.scrollTop=box.scrollHeight;if(pop)chatPop(m,c)}
function chatPop(m,c){const w=$('#toasts');if(!w)return;while(w.children.length>=4)w.firstChild.remove();const t=document.createElement('div');t.className='t cp';t.innerHTML=`<i class="dot c${c}"></i> <b>${esc(String(m.n).slice(0,12))}</b> ${esc(m.m.slice(0,120))}`;w.append(t);setTimeout(()=>t.remove(),3100)}
