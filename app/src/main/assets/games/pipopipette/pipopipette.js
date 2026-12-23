const PPK={name:'La Pipopipette',max:4,opt1:true,
 init(S){S.N=4},
 opts(S){return `<div class="ppb" id="mopt">${[3,4,5,6,7,10].map(n=>`<button class="btn sm${S.N===n?' pri':''}" data-n="${n}">${n}×${n}</button>`).join('')}</div>`},
 opt(S,m){if([3,4,5,6,7,10].includes(m.n)){S.N=m.n;return true}return false},
 start(S){const N=S.N;S.H=Array.from({length:N+1},()=>Array(N).fill(-1));S.V=Array.from({length:N},()=>Array(N+1).fill(-1));S.O=Array.from({length:N},()=>Array(N).fill(-1));S.sc=S.seats.map(()=>0);S.turn=0;S.st='play';S.at=Date.now();S.lg=''},
 sd(S,r,c){return(S.H[r][c]>=0)+(S.H[r+1][c]>=0)+(S.V[r][c]>=0)+(S.V[r][c+1]>=0)},
 adj(S,t,r,c){const N=S.N;return(t==='h'?[[r-1,c],[r,c]]:[[r,c-1],[r,c]]).filter(([y,x])=>y>=0&&x>=0&&y<N&&x<N)},
 act(S,si,m){if(m.t!=='line'||S.st!=='play'||S.turn!==si)return false;const t=m.ln,r=m.r,c=m.c;if(t!=='h'&&t!=='v')return false;const A=t==='h'?S.H:S.V;if(!Number.isInteger(r)||!Number.isInteger(c)||!A[r]||A[r][c]!==-1)return false;
  A[r][c]=si;let got=0;this.adj(S,t,r,c).forEach(([y,x])=>{if(S.O[y][x]<0&&this.sd(S,y,x)===4){S.O[y][x]=si;S.sc[si]++;got++}});
  if(!got)S.turn=(S.turn+1)%S.seats.length;
  if(S.sc.reduce((a,b)=>a+b,0)===S.N*S.N)S.st='over';S.at=Date.now();return true},
 pick(S){const free=[],N=S.N;for(let r=0;r<=N;r++)for(let c=0;c<N;c++)if(S.H[r][c]<0)free.push(['h',r,c]);for(let r=0;r<N;r++)for(let c=0;c<=N;c++)if(S.V[r][c]<0)free.push(['v',r,c]);if(!free.length)return null;
  const take=free.filter(([t,r,c])=>this.adj(S,t,r,c).some(([y,x])=>this.sd(S,y,x)===3)),safe=free.filter(([t,r,c])=>this.adj(S,t,r,c).every(([y,x])=>this.sd(S,y,x)<2));
  let pool=take.length?take:safe;if(!pool.length){const cost=([t,r,c])=>this.adj(S,t,r,c).filter(([y,x])=>this.sd(S,y,x)===2).length,mn=Math.min(...free.map(cost));pool=free.filter(f=>cost(f)===mn)}
  const f=pool[rnd(pool.length)];return{t:'line',ln:f[0],r:f[1],c:f[2]}},
 tick(S,now){const seat=S.seats[S.turn];if(S.st!=='play'||!seat)return false;if((seat.b&&now-S.at>700)||(!seat.b&&now-S.at>S.lim)){const mv=this.pick(S);if(mv)return this.act(S,S.turn,mv)}return false},
 score(S,i){return S.sc?S.sc[i]+' boxes':''},
 result(S){const mx=Math.max(...S.sc),w=S.seats.filter((s,i)=>S.sc[i]===mx);return w.length>1?'Draw!':esc(w[0].n)+' wins! 🎉'},
 ctl(){return ''},
 render(S,R,el,me){const my=S.st==='play'&&S.turn===me,key=S.v+'|'+my+'|'+S.st+'|'+S.N+'|'+S.seats.length;if(S.v!==undefined&&el._k===key)return;el._k=key;
  const N=S.N,Z=56,P=28,W=N*Z+2*P,pv=el._pv||null,nk=new Set();let o=`<svg class="ppsv" viewBox="0 0 ${W} ${W}" role="img" aria-label="Game board">`;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(S.O[r][c]>=0){const q=S.O[r][c],id='b'+r+'_'+c;nk.add(id);o+=`<g${pv&&!pv.has(id)?' class="pnb"':''}><rect x="${P+c*Z+4}" y="${P+r*Z+4}" width="${Z-8}" height="${Z-8}" rx="8" fill="${MPC[q]}" fill-opacity=".3"/><text x="${P+c*Z+Z/2}" y="${P+r*Z+Z/2+6}" text-anchor="middle" font-size="18" font-weight="800" fill="${MPC[q]}">${esc((S.seats[q].n[0]||'?').toUpperCase())}</text></g>`}
  const ln=(t,r,c)=>{const x=P+c*Z,y=P+r*Z,x2=t==='h'?x+Z:x,y2=t==='h'?y:y+Z,v=(t==='h'?S.H:S.V)[r][c];
   if(v>=0){const id=t+r+'_'+c;nk.add(id);return `<line${pv&&!pv.has(id)?' class="pnw"':''} x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${MPC[v]}" stroke-width="7" stroke-linecap="round"/>`}
   return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-opacity=".14" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`+(my?`<line class="pph" data-t="${t}" data-r="${r}" data-c="${c}" x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke-width="26" stroke-linecap="round"/>`:'')};
  for(let r=0;r<=N;r++)for(let c=0;c<N;c++)o+=ln('h',r,c);for(let r=0;r<N;r++)for(let c=0;c<=N;c++)o+=ln('v',r,c);
  for(let r=0;r<=N;r++)for(let c=0;c<=N;c++)o+=`<circle cx="${P+c*Z}" cy="${P+r*Z}" r="5.5" fill="currentColor"/>`;
  el._pv=nk;setH(el,o+'</svg>')}};
