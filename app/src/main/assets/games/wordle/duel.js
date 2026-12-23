function wdAnim(el,side,t){const a=el.querySelector('#arm'+side),b=el.querySelector('#bz'+side);[a,b].forEach(x=>{if(x){x.classList.remove('on');x.getBoundingClientRect();x.classList.add('on')}});setTimeout(()=>{a&&a.classList.remove('on');b&&b.classList.remove('on')},1700);wdBuzz(t)}
function wdDraw(el){const S=WD.S,me=WD.me;if(!S||!el||me<0||!S.seats[1-me])return;const q=s=>el.querySelector(s);if(!q('.wd'))return;
 const gv=S.gv,iG=me===gv,iU=me===1-gv,opp=S.seats[1-me],on=esc(opp.n),len=S.len,mx=S.mx||10,ph=S.ph,gs=S.gs||[];WD.buf=WD.buf.slice(0,len);
 setH(q('.wdlv'),`<div>${wdChain(S.lv[me])}<b>YOU</b></div><div>${wdChain(S.lv[1-me])}<b>${on.toUpperCase()}</b></div>`);
 const tile=(c,cl)=>`<i class="wdt ${cl}">${c}</i>`;let rows='';
 if(ph==='give'){const b=iG?WD.buf:'';rows=`<div class="wdr">${Array.from({length:len},(_,i)=>tile(b[i]||'','cur'+(b[i]?' f':''))).join('')}</div>`}
 else for(let r=0;r<mx;r++){const g=gs[r];if(!g&&ph==='end'&&S.ro&&S.rv&&r===gs.length&&S.ro.t!=='win'&&S.ro.t!=='lose')rows+=`<div class="wdr">${[...S.rv].map((c,i)=>`<i class="wdt g rv" style="animation-delay:${(i*.28).toFixed(2)}s">${c}</i>`).join('')}</div>`;else if(g)rows+=`<div class="wdr">${[...g.w].map((c,i)=>tile(c,g.c[i])).join('')}</div>`;else{const act=iU&&ph==='guess'&&r===gs.length;rows+=`<div class="wdr">${Array.from({length:len},(_,i)=>tile((act&&WD.buf[i])||'',act?'cur'+(WD.buf[i]?' f':''):'')).join('')}</div>`}}
 let m='',x='',lb='',vd='';
 if(ph==='give'){m=iG?'Your turn, give a word':`${on} is choosing a word…`;if(iG)lb=`<div class="wdbt"><span class="wdcap">Letters</span>${[4,5,6,7,8,9,10].map(n=>`<button class="btn sm${n===len?' pri':''}" data-wa="l${n}">${n}</button>`).join('')}</div><div class="wdbt"><span class="wdcap">Tries</span><button class="btn sm" data-wa="m-"${mx<=1?' disabled':''}>−</button><b>${mx}</b><button class="btn sm" data-wa="m+"${mx>=10?' disabled':''}>+</button></div>`}
 else if(ph==='guess'){m=iU?`Guess the word · ${gs.length}/${mx}`:`${on} is guessing · ${gs.length}/${mx}`;if(iG)x=`<div class="wdw">Your word: <b>${esc(wdDec(S.k))}</b></div>`}
 else if(ph==='mercy')m=iG?`${on} gave up!`:'You gave up. Waiting for the verdict…';
 else if(ph==='end'&&S.ro){const o=S.ro,w=esc(S.rv),mine=o.g===me,itw=t=>`<span class="wdit" style="animation-delay:${(len*.28+.15).toFixed(2)}s"> ${t}</span>`;
  m=o.t==='win'?(mine?'Solved it! +1 life':`${on} solved it. +1 life for them`):o.t==='lose'?(mine?`Out of tries. It was ${w}. −1 life`:`${on} ran out of tries. It was ${w}`):o.t==='mercy'?(mine?`Mercy! No life lost.${itw(`It was ${w}`)}`:`You showed mercy.${itw(`It was ${w}`)}`):(mine?`No mercy!${itw(`It was ${w}. −1 life`)}`:`No mercy! ${on} loses a life.${itw(`It was ${w}`)}`);
  vd=m;m='';if(S.st==='play')x='<div class="mut sm2">Next round starting…</div>'}
 q('.wdmid').style.setProperty('--n',len);
 setH(q('.wdmid'),`${lb}${vd?`<div class="wdv">${vd}</div>`:''}${rows}<div class="wdm">${m}</div>${x}`);
 let kb='';const dis=WD.sent?' disabled':'';
 if((iG&&ph==='give')||(iU&&ph==='guess')){const st={},p={g:5,h:4,b:3,y:3,x:1};gs.forEach(g=>[...g.w].forEach((c,i)=>{const s=g.c[i];if(!st[c]||p[s]>p[st[c]])st[c]=s}));
  kb=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map((r,ri)=>`<div class="wdk">${[...r].map(c=>`<button data-wk="${c}"${st[c]?' class="'+st[c]+'"':''}${dis}>${c}</button>`).join('')}${ri===2?`<button data-wa="bk" class="w2"${dis}>⌫</button>`:''}</div>`).join('');
  const full=WD.buf.length===len&&!WD.sent;
  kb+=ph==='give'?`<div class="wdbt"><button class="btn pri" data-wa="ck"${full?'':' disabled'}>Set word</button></div>`:`<div class="wdbt"><button class="btn" data-wa="up"${dis}>Give up</button><button class="btn pri" data-wa="ck"${full?'':' disabled'}>Check</button></div>`}
 else if(iG&&ph==='mercy')kb='<div class="wdbt"><button class="btn" data-wa="mc">Mercy</button><button class="btn pri" data-wa="nm">No mercy</button></div>';
 setH(q('.wdkb'),kb)}
function wdPaint(th,S,i){if(!th)return;const has=!!(S&&S.th&&i>=0&&i<2&&S.th[i]!=null),act=has&&S.st==='play'&&S.ph!=='end'&&S.turn===i&&WD.dl&&WD.dl[i]!=null;
 th.classList.toggle('none',!has);th.classList.toggle('off',!act);if(!act){th.classList.remove('low');return}
 const r=Math.max(0,WD.dl[i]-Date.now()),f=Math.min(1,r/6e4);
 th.style.setProperty('--tc',`hsl(${Math.round(125*f)} 85% 52%)`);th.querySelector('.wdfl').style.height=(f*100)+'%';th.classList.toggle('low',r<1e4)}
function wdTh(){const el=WD.el;if(!el||!el.isConnected){clearInterval(WD.ti);WD.ti=0;return}const S=WD.S,me=WD.me;
 wdPaint(el.querySelector('.wdth:not(.wdop)'),S,me);wdPaint(el.querySelector('.wdop'),S,me>=0?1-me:-1)}
function wdTap(){const S=WD.S,me=WD.me;if(!S||S.st!=='play'||S.ph==='end'||S.turn!==me||!WD.dl||WD.dl[me]==null)return;WD.dl[me]=Math.min(Date.now()+6e4,WD.dl[me]+1000);wdTh();mpAct({t:'tap'})}
function wdType(ch){const S=WD.S,me=WD.me;if(!S||S.st!=='play'||WD.sent)return;if(!((S.ph==='give'&&me===S.gv)||(S.ph==='guess'&&me===1-S.gv)))return;if(ch==='BK')WD.buf=WD.buf.slice(0,-1);else if(WD.buf.length<S.len)WD.buf+=ch;wdDraw($('#mboard'))}
function wdSubmit(){const S=WD.S,me=WD.me;if(!S||S.st!=='play'||WD.sent)return;const g=S.ph==='give'&&me===S.gv,u=S.ph==='guess'&&me===1-S.gv;if(!(g||u)||WD.buf.length!==S.len)return;WD.sent=1;mpAct({t:g?'word':'guess',w:WD.buf});setTimeout(()=>{WD.sent=0;wdDraw($('#mboard'))},2500);wdDraw($('#mboard'))}
function wdClick(e){const R=MP.R;if(!R||!R.S||!MP.K||!MP.K.wd)return;const k=e.target.closest('[data-wk],[data-wa]');if(!k||k.disabled)return;
 if(k.dataset.wk)return wdType(k.dataset.wk);const a=k.dataset.wa;
 if(a==='bk')wdType('BK');else if(a==='ck')wdSubmit();else if(a==='up')mpAct({t:'giveup'});else if(a==='mc')mpAct({t:'mercy'});else if(a==='nm')mpAct({t:'nomercy'});else if(a[0]==='l')mpAct({t:'len',n:+a.slice(1)});else if(a==='m-'||a==='m+')mpAct({t:'mx',n:(R.S.mx||10)+(a==='m+'?1:-1)})}
addEventListener('keydown',e=>{if(!MP.K||!MP.K.wd||!MP.R||!MP.R.S||e.ctrlKey||e.metaKey||e.altKey)return;const t=document.activeElement;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 if(/^[a-zA-Z]$/.test(e.key))wdType(e.key.toUpperCase());else if(e.key==='Backspace'){wdType('BK');e.preventDefault()}else if(e.key==='Enter')wdSubmit()});
const WDK={name:'Word Duel',max:2,wd:true,
 init(S){S.lim=36e5},
 opts(){return '<p class="mut" style="margin-top:10px">Take turns: one of you sets a secret word, the other gets the number of tries they set (1 to 10). Solve it: +1 life. Fail: −1 life. Both start with 6 lives and the first to reach 0 loses. On each turn the player gets a 60-second thermometer that drains, and both players can watch it live. Tap your bulb to add a second. If it runs dry before your turn ends, you lose on the spot.</p>'},
 start(S){S.lv=[6,6];S.gv=0;S.rd=1;S.st='play';S.lg='';S.win=-1;S.ev=null;S.len=5;S.mx=10;const n0=Date.now();S.td=S.seats.map(x=>x.b?null:0);S.th=S.seats.map(x=>x.b?null:6e4);S.tl=0;S.dth=-1;WDK.round(S)},
 round(S){S.ph='give';S.k='';S.gs=[];S.rv='';S.ro=null;S.turn=S.gv;S.at=Date.now()},
 end(S,t){const gu=1-S.gv,d=t==='win'?1:t==='mercy'?0:-1;S.lv[gu]=Math.max(0,Math.min(6,S.lv[gu]+d));S.rv=wdDec(S.k);S.ro={t,g:gu,d};S.ph='end';S.turn=gu;S.at=Date.now();if(S.lv[gu]<=0){S.st='over';S.win=S.gv}},
 act(S,si,m){if(!m||S.st!=='play')return false;const gv=S.gv,gu=1-gv,now=Date.now();
  if(m.t==='tap'){if(!S.td||!(S.td[si]>0))return false;S.td[si]=Math.min(now+6e4,S.td[si]+1000);return true}
  if(m.t==='len'&&S.ph==='give'&&si===gv&&Number.isInteger(m.n)&&m.n>=4&&m.n<=10){S.len=m.n;S.at=now;return true}
  if(m.t==='mx'&&S.ph==='give'&&si===gv&&Number.isInteger(m.n)&&m.n>=1&&m.n<=10){S.mx=m.n;S.at=now;return true}
  if(m.t==='word'&&S.ph==='give'&&si===gv){const w=String(m.w||'').toUpperCase();if(!/^[A-Z]+$/.test(w)||w.length!==S.len)return false;S.k=wdEnc(w);S.gs=[];S.ph='guess';S.turn=gu;S.at=now;return true}
  if(m.t==='guess'&&S.ph==='guess'&&si===gu){const w=String(m.w||'').toUpperCase();if(!/^[A-Z]+$/.test(w)||w.length!==S.len||S.gs.length>=(S.mx||10))return false;const sec=wdDec(S.k);S.gs.push({w,c:wdCol(sec,w)});S.at=now;if(w===sec)WDK.end(S,'win');else if(S.gs.length>=(S.mx||10))WDK.end(S,'lose');return true}
  if(m.t==='giveup'&&S.ph==='guess'&&si===gu){S.ph='mercy';S.turn=gv;S.at=now;S.ev={w:gu,t:'up',n:(S.ev?S.ev.n:0)+1};return true}
  if((m.t==='mercy'||m.t==='nomercy')&&S.ph==='mercy'&&si===gv){S.ev={w:gv,t:m.t,n:(S.ev?S.ev.n:0)+1};WDK.end(S,m.t);return true}
  return false},
 pub(S,now){if(!S.td)return;S.td=S.td.map((d,i)=>{const x=S.seats[i];if(!x||x.b)return null;const a=S.st==='play'&&S.ph!=='end'&&S.turn===i;return a?(d>0?d:now+6e4):0});S.th=S.td.map(d=>d==null?null:d>0?Math.max(0,d-now):6e4)},
 tick(S,now){if(S.st!=='play')return false;
  if(S.td){const gp=S.tl?now-S.tl:0;S.tl=now;if(gp>5000)S.td=S.td.map(d=>d>0?d+gp:d);
   for(let i=0;i<S.td.length;i++)if(S.td[i]>0&&now>S.td[i]+800){S.lv[i]=0;S.st='over';S.win=1-i;S.dth=i;S.at=now;return true}}
  const gv=S.gv,gu=1-gv,G=S.seats[gv],U=S.seats[gu];if(!G||!U)return false;
  if(S.ph==='give'&&G.b&&now-S.at>1300){const L=[4,5,6,7,8,9,10][rnd(7)],l=WDW[L],d=l.filter(w=>/(.).*\1/.test(w)),p=Math.random()<.5?d:l;S.len=L;return WDK.act(S,gv,{t:'word',w:p[rnd(p.length)]})}
  if(S.ph==='guess'&&U.b&&now-S.at>1200){const l=WDW[S.len]||[],used=new Set(S.gs.map(x=>x.w)),cand=l.filter(w=>!used.has(w)&&S.gs.every(x=>wdCol(w,x.w)===x.c));
   if(!cand.length&&S.gs.length>=4)return WDK.act(S,gu,{t:'giveup'});
   const pool=cand.length?cand:l.filter(w=>!used.has(w));let w=pool.length?pool[rnd(pool.length)]:'';if(!w)for(let i=0;i<S.len;i++)w+=String.fromCharCode(65+rnd(26));
   return WDK.act(S,gu,{t:'guess',w})}
  if(S.ph==='mercy'&&G.b&&now-S.at>1500)return WDK.act(S,gv,{t:Math.random()<.5?'mercy':'nomercy'});
  if(S.ph==='end'&&now-S.at>4500){S.gv=1-S.gv;S.rd++;WDK.round(S);return true}
  return false},
 score(S,i){return S.lv?S.lv[i]+' lives':''},
 result(S){const w=S.seats[S.win];if(S.dth>=0&&S.seats[S.dth])return esc(S.seats[S.dth].n)+' burned out! '+(w?esc(w.n):'?')+' wins! 🎉';return (w?esc(w.n):'?')+' survives and wins! 🎉'},
 ctl(){return ''},
 render(S,R,el,me){wdSfx(S,R);if(!el.querySelector('.wd'))el.innerHTML='<div class="wd"><div class="wdsce"></div><div class="wdlv"></div><div class="wdbody"><div class="wdth off"><div class="wdtube"><i class="wdfl"></i></div><button type="button" class="wdbulb" aria-label="Add one second">TAP</button></div><div class="wdmid"></div><div class="wdth wdop off"><div class="wdtube"><i class="wdfl"></i></div><div class="wdbulb"></div></div></div><div class="wdkb"></div></div>';
  if(!el._wdl){el._wdl=1;el.addEventListener('click',wdClick)}
  if(!el._wtb){el._wtb=1;el.querySelector('.wdbulb').addEventListener('pointerdown',e=>{e.preventDefault();wdTap()})}
  WD.S=S;WD.me=me;WD.el=el;if(WD.ths!==S.th){WD.ths=S.th;const n0=Date.now();WD.dl=(S.th||[]).map(x=>x==null?null:n0+x)}
  const key=S.rd+'|'+S.ph+'|'+S.gs.length;if(WD.pk!==key){WD.pk=key;WD.buf='';WD.sent=0}
  setH(el.querySelector('.wdsce'),wdScene());wdDraw(el);wdTh();if(!WD.ti)WD.ti=setInterval(wdTh,100);
  if(el._er!==R.id){el._er=R.id;el._ev=S.ev?S.ev.n:0}else if(S.ev&&S.ev.n!==el._ev){el._ev=S.ev.n;wdAnim(el,S.ev.w===me?'L':'R',S.ev.t)}}};
KS.wd=WDK;
V['word-duel']={t:'Word Duel · veloux',h:()=>mpView('Word Duel','Wordle, but head to head. Take turns setting a secret word (4 to 10 letters); your rival gets the number of tries you set, up to 10. Solve it to win a life, fail and lose one. Both start with 6 lives, last one alive wins. Green is the right spot, yellow is in the word elsewhere, blue is in the word elsewhere and appears more than once. Half green, half blue means one of a double letter is in the right spot and the other is still missing; both right turns them fully green. Stuck? Give up, and the word-giver chooses mercy or no mercy.','#/wordduel'),i(){mpInit('wd')}};
