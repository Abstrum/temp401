const SLK={name:'Snake & Ladder',max:4,social:true,
 start(S){S.pos=S.seats.map(()=>0);S.turn=0;S.ph='roll';S.die=0;S.pend=null;S.st='play';S.at=Date.now();S.lg='';S.win=-1;S.rn=S.rn||0},
 act(S,si,m){return m.t==='roll'&&S.st==='play'&&S.turn===si&&S.ph==='roll'&&this.roll(S)},
 roll(S){const i=S.turn,d=1+rnd(6),p=S.pos[i];let to=p+d;if(to>100)to=p;const moved=to!==p,dest=moved?(SNK[to]||LAD[to]||to):to;
  S.die=d;S.rn=(S.rn||0)+1;S.pos[i]=to;S.pend={from:p,dest,to,ex:d===6};S.ph='anim';S.at=Date.now();S.lg=S.seats[i].n+' rolled '+d+(!moved?' (needs an exact roll)':dest>to?' and climbs a ladder 🪜':dest<to?' and meets a snake 🐍':'');return true},
 tick(S,now){if(S.st!=='play')return false;const seat=S.seats[S.turn];if(!seat)return false;
  if(S.ph==='anim'){const P=S.pend;if(now-S.at>1350+Math.max(0,P.to-P.from)*250+(P.dest!==P.to?500:200)){S.pos[S.turn]=P.dest;if(P.dest===100){S.st='over';S.win=S.turn}else if(!P.ex)S.turn=(S.turn+1)%S.seats.length;S.ph='roll';S.pend=null;S.at=now;return true}return false}
  if((seat.b&&now-S.at>1400)||(!seat.b&&now-S.at>S.lim))return this.roll(S);return false},
 score(S,i){return S.pos?(S.pos[i]?'square '+S.pos[i]:'start'):''},
 result(S){return esc(S.seats[S.win].n)+' wins! 🎉'},
 ctl(S,me){const my=S.st==='play'&&S.turn===me&&S.ph==='roll';return `<div class="dice-row"><div class="die${my?' act':''}" id="sdie">${pips(S.die||0)}</div>${my?'<button class="btn pri" id="mroll">Roll</button>':''}</div>`},
 build(S,el){let g='';for(let r=0;r<10;r++)for(let c=0;c<10;c++){const br=9-r,n=br*10+(br%2?9-c:c)+1;g+=`<i${(r+c)%2?' class="a"':''}><b>${n}</b></i>`}
  let o='';
  Object.entries(LAD).forEach(([a,b])=>{const[x1,y1]=slXY(+a),[x2,y2]=slXY(b),ax=x1*10+5,ay=y1*10+5,bx=x2*10+5,by=y2*10+5,dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=-uy*1.4,py=ux*1.4;
   o+=`<path d="M${ax+px} ${ay+py}L${bx+px} ${by+py}M${ax-px} ${ay-py}L${bx-px} ${by-py}" stroke="#a8742c" stroke-width="1" fill="none" stroke-linecap="round"/>`;
   for(let t=3;t<len-1;t+=4.2){const cx=ax+ux*t,cy=ay+uy*t;o+=`<path d="M${cx+px} ${cy+py}L${cx-px} ${cy-py}" stroke="#a8742c" stroke-width=".9"/>`}});
  Object.entries(SNK).forEach(([a,b],i)=>{const[x1,y1]=slXY(+a),[x2,y2]=slXY(b),ax=x1*10+5,ay=y1*10+5,bx=x2*10+5,by=y2*10+5,dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy),px=-dy/len,py=dx/len;let d='';
   for(let q=0;q<=20;q++){const t=q/20,w=Math.sin(t*Math.PI*3+i)*2.6*Math.min(1,t*4+.2);d+=(q?'L':'M')+(ax+dx*t+px*w).toFixed(1)+' '+(ay+dy*t+py*w).toFixed(1)}
   const col=`hsl(${(i*47+120)%360} 65% 42%)`;o+=`<path d="${d}" stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".88"/><circle cx="${ax}" cy="${ay}" r="2.1" fill="${col}"/><circle cx="${ax-.7}" cy="${ay-.5}" r=".35" fill="#fff"/><circle cx="${ax+.7}" cy="${ay-.5}" r=".35" fill="#fff"/>`});
  el.innerHTML=`<div class="slb"><div class="slg">${g}</div><svg class="sls" viewBox="0 0 100 100">${o}</svg><div class="slt">${S.seats.map((s,i)=>`<span class="slk" style="background:${MPC[i]}"></span>`).join('')}</div></div>`},
 render(S,R,el){const key=R.id+'|'+S.seats.length;if(el.dataset.b!==key){this.build(S,el);el.dataset.b=key;el._h=null}
  const ks=$$('.slk',el),hold=R.dh>Date.now();
  const place=(k,i,p)=>{let x=0,y=10;if(p>=1){[x,y]=slXY(p)}k.style.left=(x*10+.9+(i%2)*4.6)+'%';k.style.top=(y*10+.9+(i>>1)*4.6)+'%'};
  S.seats.forEach((s,i)=>{const k=ks[i];if(!k)return;const tgt=S.pos[i]||0;
   if(k._p===undefined){k.style.transitionDuration='0s';place(k,i,tgt);k._p=tgt;k._g=tgt;return}
   if(hold||k._g===tgt)return;
   clearTimeout(k._t);k._g=tgt;const cur=k._p;
   if(tgt>cur&&tgt-cur<=6){let p=cur;k.style.transitionDuration='.2s';const step=()=>{p++;k._p=p;place(k,i,p);k.classList.remove('hp');void k.offsetWidth;k.classList.add('hp');SFX.play('step');if(p<tgt)k._t=setTimeout(step,250)};step()}
   else{if(tgt>0)SFX.play(tgt>cur?'up':'down');k.style.transitionDuration='.9s';k._p=tgt;place(k,i,tgt)}})}};
