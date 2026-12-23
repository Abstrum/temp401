// ---- host transfer (Chase only) ----
function mpXfer(to){const R=MP.R,S=R.S,now=Date.now();S.rem=S.st==='play'&&S.ph==='guess'?Math.max(0,S.lim-(now-S.at)):0;
 R.host=false;R.hu=to;R.rx=now;R.dl=now+S.rem;Bus.pub(mpTop(MP.k,'r/'+R.id),{k:'x',to,S});mpRender();toast('Host passed to '+(S.seats[1]?S.seats[1].n:'the other player'))}
function mpTakeover(m){const R=MP.R;R.hu=m.to;R.rx=Date.now();
 if(m.to!==uid){R.S=m.S;R.in=true;mpRender();return}
 const S=m.S,now=Date.now();R.host=true;R.S=S;R.in=true;
 if(S.ph==='guess'){S.at=now-(S.lim-(S.rem||0));if(S.bt)S.bt=S.seats.map(s=>s.b?now+4000+rnd(4000):0)}else S.at=now;
 R.hb=0;R.ad=0;R.tt=0;R.ov=0;S.v=(S.v||0)+1;mpPub();toast('You are now the host')}
function wcSfx(S,R){const k=S.ph==='end'?S.rd:0;if(R._wcx===undefined){R._wcx=k;return}if(k&&k!==R._wcx){const me=S.seats.findIndex(s=>s.u===uid);if(me>=0&&S.ro&&S.ro.w>=0)Rec.add('wordduel',S.ro.w===me,S);SFX.play(S.ro&&S.ro.w===me?'win':S.ro&&S.ro.w>=0?'lose':'turn')}R._wcx=k}
function wcBoard(S,i,own,L,mx){const gs=(S.gs&&S.gs[i])||[],act=own&&S.ph==='guess'&&!S.fin[i];
 let o=`<div class="wcb"><b>${own?'YOU':esc(S.seats[i].n.toUpperCase())}${S.fin[i]?' · DONE':''}</b>`;
 for(let r=0;r<mx;r++){const g=gs[r];o+=`<div class="wcr${own?'':' o'}" style="--n:${L}">`;
  if(g)for(let k=0;k<L;k++)o+=`<i class="wct ${g.c[k]}">${own?g.w[k]:''}</i>`;
  else{const cur=act&&r===gs.length;for(let k=0;k<L;k++)o+=`<i class="wct${cur?' cur':''}">${cur?(WC.buf[k]||''):''}</i>`}
  o+='</div>'}
 return o+'</div>'}
function wcHtml(S,me){const opp=S.seats[1-me];if(!opp)return'';const ph=S.ph,host=me===0;
 if(ph==='load')return '<div class="wcs"><p class="mut" style="margin:28px 0">Picking a word…</p></div>';
 const L=S.rl||S.len,mx=S.rmx||S.mx,on=esc(opp.n),gs=(S.gs&&S.gs[me])||[];let o='<div class="wcs">';
 if(ph!=='setup'){
  o+=`<div class="wch"><span>Round ${S.rd}</span><span>${L} letters · ${mx} tries</span></div>`;
  const ch=(S.hu||[]).map((h,i)=>h&&S.seats[i]?`<span class="wcc">💡 ${i===me?'You':esc(S.seats[i].n)} used the hint</span>`:'').join('');if(ch)o+=`<div>${ch}</div>`;
  if(ph==='end'&&S.ro){const r=S.ro,why=r.why==='time'?'Time is up. ':r.why==='tries'?'All tries used. ':'';
   const vd=r.t==='solve'?(r.w===me?'You solved it first! +1 point':`${on} solved it first. +1 point for them`):r.t==='draw'?why+'Nobody got closer. No point this round':why+(r.w===me?'You got closest! +1 point':`${on} got closest. +1 point for them`);
   o+=`<div class="wdv">${vd}</div><div class="wcm"><b>${esc(S.rv)}</b> <span class="mut">${esc(S.mt||'')}${S.rg?' · '+esc(S.rg):''}</span><p>${esc(S.mn||'')}</p></div>`}
  if(ph==='guess'){o+=`<div class="wcm">📖 <i>${esc(S.mt||'meaning')}</i> · ${esc(S.mn||'')}</div>`;
   if(S.hl&&S.hl[me])o+=`<div class="wcm">💡 The word contains the letter <b>${esc(S.hl[me])}</b></div>`;
   o+='<div class="wctm">⏱ <b id="mtm"></b></div>'}
  o+=wcBoard(S,me,true,L,mx);
  if(ph==='guess'&&!S.fin[me]){const st={},p={g:5,h:4,b:3,y:3,x:1},dis=WC.sent?' disabled':'';gs.forEach(g=>[...g.w].forEach((c,i)=>{const s=g.c[i];if(!st[c]||p[s]>p[st[c]])st[c]=s}));
   o+=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map((r,ri)=>`<div class="wdk">${[...r].map(c=>`<button data-ck="${c}"${st[c]?' class="'+st[c]+'"':''}${dis}>${c}</button>`).join('')}${ri===2?`<button data-ca="bk" class="w2"${dis}>⌫</button>`:''}</div>`).join('');
   o+=`<div class="wdbt">${S.hu[me]?'':'<button class="btn" data-ca="hint">💡 Reveal a letter</button>'}<button class="btn pri" data-ca="ck"${WC.buf.length===L&&!WC.sent?'':' disabled'}>Check</button></div>`}
  else if(ph==='guess')o+='<p class="mut">You are out of tries. Waiting for the round to finish…</p>';
  o+=wcBoard(S,1-me,false,L,mx)}
 if(ph!=='guess'){
  o+=host?`<div class="wdmid" style="margin-top:14px"><div class="wdbt"><span class="wdcap">Letters</span>${[4,5,6,7,8,9,10].map(n=>`<button class="btn sm${n===S.len?' pri':''}" data-ca="l${n}">${n}</button>`).join('')}</div><div class="wdbt"><span class="wdcap">Tries</span><button class="btn sm" data-ca="m-"${S.mx<=1?' disabled':''}>−</button><b>${S.mx}</b><button class="btn sm" data-ca="m+"${S.mx>=10?' disabled':''}>+</button></div><div class="wdbt"><span class="wdcap">Round time</span><button class="btn sm" data-ca="t-"${S.tm<=30?' disabled':''}>−</button><b>${wcT(S.tm)}</b><button class="btn sm" data-ca="t+"${S.tm>=600?' disabled':''}>+</button></div><div class="wdbt"><button class="btn pri" data-ca="go">${S.rd?'Next round':'Start round'}</button></div></div>`
   :`<p class="mut" style="margin-top:14px">Next round: ${S.len} letters · ${S.mx} tries · ${wcT(S.tm)}</p><p class="mut">Waiting for the host to start ${S.rd?'the next':'the first'} round…</p>`}
 return o+'</div>'}
function wcRedraw(){const el=$('#mboard');if(el&&WC.S)setH(el,wcHtml(WC.S,WC.me))}
function wcType(ch){const S=WC.S,me=WC.me;if(!S||S.st!=='play'||S.ph!=='guess'||WC.sent||S.fin[me])return;if(ch==='BK')WC.buf=WC.buf.slice(0,-1);else if(WC.buf.length<S.rl)WC.buf+=ch;wcRedraw()}
function wcSubmit(){const S=WC.S,me=WC.me;if(!S||S.st!=='play'||S.ph!=='guess'||WC.sent||S.fin[me]||WC.buf.length!==S.rl)return;WC.sent=1;mpAct({t:'guess',w:WC.buf});setTimeout(()=>{WC.sent=0;wcRedraw()},2500);wcRedraw()}
function wcClick(e){const R=MP.R;if(!R||!R.S||!MP.K||!MP.K.wc)return;const k=e.target.closest('[data-ck],[data-ca]');if(!k||k.disabled)return;const S=R.S;
 if(k.dataset.ck)return wcType(k.dataset.ck);const a=k.dataset.ca;
 if(a==='bk')wcType('BK');else if(a==='ck')wcSubmit();else if(a==='hint')mpAct({t:'hint'});else if(a==='go')mpAct({t:'go'});else if(a[0]==='l')mpAct({t:'len',n:+a.slice(1)});else if(a==='m-'||a==='m+')mpAct({t:'mx',n:S.mx+(a==='m+'?1:-1)});else if(a==='t-'||a==='t+')mpAct({t:'tm',n:S.tm+(a==='t+'?30:-30)})}
addEventListener('keydown',e=>{if(!MP.K||!MP.K.wc||!MP.R||!MP.R.S||e.ctrlKey||e.metaKey||e.altKey)return;const t=document.activeElement;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 if(/^[a-zA-Z]$/.test(e.key))wcType(e.key.toUpperCase());else if(e.key==='Backspace'){wcType('BK');e.preventDefault()}else if(e.key==='Enter')wcSubmit()});
const WCK={name:'Word Chase',max:2,wc:true,xfer:true,
 init(S){S.lim=36e5;S.len=5;S.mx=6;S.tm=120;S.turn=-1},
 opts(){return '<p class="mut" style="margin-top:10px">A fresh word is fetched live from a huge dictionary (common everyday words and rarer vocabulary), and both of you race to guess it. The meaning of the word is shown as your clue. The host chooses the letters, tries and round time before every round, and can hand over the host role at any time. First to solve it wins the round. If nobody does before tries or time run out, whoever got the most letters in the right place wins. You can see how the other player\'s guesses scored (green = right spot, yellow = in the word elsewhere, blue = in the word elsewhere and appears more than once, half green/half blue = one of a double letter is in the right spot, the other still missing) but never their letters. The hint button reveals one random letter of the word to you only, and everyone sees that you used it.</p>'},
 start(S){S.sc=S.seats.map(()=>0);S.rd=0;S.st='play';S.ph='setup';S.win=-1;S.lg='';S.ud=[];S.gs=[[],[]];S.hu=[0,0];S.hl=['',''];S.fin=[0,0];S.ro=null;S.rv='';S.k='';S.mn='';S.mt='';S.rg='';S.at=Date.now()},
 begin(S,r){const L=S.len,now=Date.now();S.ud=S.ud||[];S.ud.push(L+':'+r.w);WC.pool=r.pool||[];
  S.k=wdEnc(r.w);S.mn=r.m;S.mt=r.t||'';S.rg=r.r||'';S.rl=L;S.rmx=S.mx;S.rd++;S.gs=S.seats.map(()=>[]);S.hu=S.seats.map(()=>0);S.hl=S.seats.map(()=>'');S.fin=S.seats.map(()=>0);S.ro=null;S.rv='';S.ph='guess';S.lim=S.tm*1000;S.at=now;S.bt=S.seats.map(s=>s.b?now+3500+rnd(4000):0)},
 xferBtn(S,R){if(!R.host||S.ph==='load'||S.seats.length!==2||!S.seats[1].u||S.seats[1].b)return'';return `<div class="ppb" style="margin-top:10px"><button class="btn sm" id="mxf">Make ${esc(S.seats[1].n)} the host</button></div>`},
 swap(S){[S.seats,S.sc,S.gs,S.hu,S.hl,S.fin,S.bt].forEach(a=>{if(Array.isArray(a)&&a.length>1){const t=a[0];a[0]=a[1];a[1]=t}});if(/'s room$/.test(S.nm||''))S.nm=S.seats[0].n+"'s room"},
 best(S,i){let b=0;S.gs[i].forEach(g=>{let a=0,o=0;for(const ch of g.c){if(ch==='g'||ch==='h')a++;else if(ch!=='x')o++}b=Math.max(b,a*20+o)});return b},
 end(S,ro){S.ro=ro;S.rv=wdDec(S.k);S.ph='end';S.at=Date.now();if(ro.w>=0)S.sc[ro.w]++},
 close(S,why){const a=this.best(S,0),b=this.best(S,1);this.end(S,{t:a===b?'draw':'close',w:a===b?-1:(a>b?0:1),why})},
 act(S,si,m){if(!m||S.st!=='play')return false;const cfg=S.ph==='setup'||S.ph==='end';
  if(cfg&&si===0){if(m.t==='len'&&Number.isInteger(m.n)&&m.n>=4&&m.n<=10){S.len=m.n;return true}
   if(m.t==='mx'&&Number.isInteger(m.n)&&m.n>=1&&m.n<=10){S.mx=m.n;return true}
   if(m.t==='tm'&&Number.isInteger(m.n)&&m.n>=30&&m.n<=600){S.tm=m.n;return true}
   if(m.t==='go'){S.ph='load';S.at=Date.now();wcPick(S);return true}}
  if(S.ph!=='guess')return false;
  if(m.t==='hint'){if(S.hu[si])return false;const sec=wdDec(S.k),known=new Set();S.gs[si].forEach(g=>[...g.w].forEach((c,i)=>{if(g.c[i]!=='x')known.add(c)}));
   let c=[...new Set(sec)].filter(x=>!known.has(x));if(!c.length)c=[...new Set(sec)];S.hl[si]=c[rnd(c.length)];S.hu[si]=1;return true}
  if(m.t==='guess'&&!S.fin[si]){const w=String(m.w||'').toUpperCase();if(!/^[A-Z]+$/.test(w)||w.length!==S.rl||S.gs[si].length>=S.rmx)return false;const sec=wdDec(S.k);
   S.gs[si].push({w,c:wdCol(sec,w)});
   if(w===sec){S.fin[si]=1;this.end(S,{t:'solve',w:si})}
   else if(S.gs[si].length>=S.rmx){S.fin[si]=1;if(S.fin.every(x=>x))this.close(S,'tries')}
   return true}
  return false},
 tick(S,now){if(S.st!=='play')return false;
  if(S.ph==='load'){if(now-S.at>14000){this.begin(S,wcLocal(S.len,S.ud||[]));return true}return false}
  if(S.ph!=='guess')return false;
  if(now-S.at>S.lim+800){this.close(S,'time');return true}
  for(let i=0;i<S.seats.length;i++){const s=S.seats[i];if(!s.b||S.fin[i]||!S.bt||now<S.bt[i])continue;
   const gs=S.gs[i],L=S.rl,used=new Set(gs.map(x=>x.w)),pool=[...new Set([...(WC.pool||[]),...(WCB[L]||[]).map(e=>e.w),...(WDW[L]||[])])].filter(w=>w.length===L&&!used.has(w)),cand=pool.filter(w=>gs.every(x=>wdCol(w,x.w)===x.c)),p=(cand.length&&Math.random()<.85)?cand:pool;
   S.bt[i]=now+4000+rnd(6000);if(!p.length)continue;
   return this.act(S,i,{t:'guess',w:p[rnd(p.length)]})}
  return false},
 score(S,i){return S.sc?S.sc[i]+' wins':''},
 result(S){return ''},
 ctl(){return ''},
 render(S,R,el,me){wcSfx(S,R);if(!el._wcl){el._wcl=1;el.addEventListener('click',wcClick)}
  WC.S=S;WC.me=me;const key=S.rd+'|'+S.ph+'|'+((S.gs&&S.gs[me])||[]).length;if(WC.pk!==key){WC.pk=key;WC.buf='';WC.sent=0}
  setH(el,wcHtml(S,me))}};
KS.wc=WCK;
V['word-chase']={t:'Word Chase · veloux',h:()=>mpView('Word Chase','The system picks a word and you both race to guess it. First to solve wins the round, or the closest guess when tries or time run out. You see how the other player is doing, but not their letters. Learn the meaning after every round, and use a hint if you are stuck.','#/wordduel'),i(){mpInit('wc')}};
