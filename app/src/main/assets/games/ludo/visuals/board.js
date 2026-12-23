// ---- board + panels ----
function boardSVG(){let s='<svg viewBox="0 0 15 15" class="lb nt" role="img" aria-label="Ludo board"><rect class="bgr" width="15" height="15" rx=".6"/>';
 BOFF.forEach(([x,y],c)=>{s+=`<g class="base c${c}"><rect class="bb" x="${x}" y="${y}" width="6" height="6" rx=".35"/><rect class="bi" x="${x+1}" y="${y+1}" width="4" height="4" rx=".3"/>`+[[2,2],[4,2],[2,4],[4,4]].map(([a,b])=>`<circle class="bs" cx="${x+a}" cy="${y+b}" r=".44"/>`).join('')+'</g>'});
 TRACK.forEach(([c,r],i)=>{const st=[0,13,26,39].indexOf(i);s+=`<rect class="bc${st>=0?' c'+st:''}" x="${c}" y="${r}" width="1" height="1"/>`+(SAFE.has(i)&&st<0?`<text class="sf" x="${c+.5}" y="${r+.52}">★</text>`:'')});
 HC.forEach((h,c)=>h.forEach(([x,y])=>s+=`<rect class="bc hc c${c}" data-c="${c}" x="${x}" y="${y}" width="1" height="1"/>`));
 s+='<g class="ctr"><polygon class="c0" points="6,6 7.5,7.5 6,9"/><polygon class="c1" points="6,6 7.5,7.5 9,6"/><polygon class="c2" points="9,6 7.5,7.5 9,9"/><polygon class="c3" points="6,9 7.5,7.5 9,9"/></g>';
 for(let c=0;c<4;c++)for(let i=0;i<4;i++)s+=`<g class="tk c${c}" data-c="${c}" data-i="${i}" style="display:none"><circle class="tb" r=".36"/><circle class="th" cx="-.11" cy="-.13" r=".12"/></g>`;
 return s+'</svg>'}
function buildBoard(){if(GAME==='dice'){$('#bwrap').innerHTML='';R.cache={};return}$('#bwrap').innerHTML=boardSVG();const svg=$('#bwrap svg');R.tg=[0,1,2,3].map(c=>[0,1,2,3].map(i=>svg.querySelector(`.tk[data-c="${c}"][data-i="${i}"]`)));R.cache={}}
function updateBoard(){const S=R.S,svg=$('#bwrap svg');if(!svg||!R.tg)return;const me=S.seats.find(s=>s.u===uid),go=me&&S.st==='play'&&S.ph==='move'&&S.tn===me.c&&!(R.dh>Date.now())?movable(S,me.c,S.r):[],cells={},P=[];
 R.tg.forEach(a=>a.forEach(e=>e.style.display='none'));
 S.seats.forEach(s=>{for(let i=0;i<4;i++){const p=S.tk[s.c][i];let k,x,y,f=0;
  if(p<0){k='b'+s.c+i;const a=[[2,2],[4,2],[2,4],[4,4]][i];x=BOFF[s.c][0]+a[0];y=BOFF[s.c][1]+a[1]}
  else if(p>=56){k='f'+s.c+i;const d=FIN[s.c],o=(i-1.5)*.22;x=d[0]+(s.c%2?o:0);y=d[1]+(s.c%2?0:o);f=1}
  else if(p<=50){const a=absOf(s.c,p);k='a'+a;x=TRACK[a][0]+.5;y=TRACK[a][1]+.5}
  else{const h=HC[s.c][p-51];k='h'+s.c+p;x=h[0]+.5;y=h[1]+.5}
  const t={c:s.c,i,k,x,y,f};P.push(t);(cells[k]=cells[k]||[]).push(t)}});
 P.forEach(t=>{const g=cells[t.k],j=g.indexOf(t);let dx=0,dy=0,sc=t.f?.5:1;if(g.length>1&&!t.f){const o=[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]][j%4];dx=o[0];dy=o[1];sc=.68}
  const el=R.tg[t.c][t.i];el.style.display='';el.style.transform=`translate(${t.x+dx}px,${t.y+dy}px) scale(${sc})`;el.classList.toggle('go',!!me&&t.c===me.c&&go.includes(t.i))});
 svg.querySelectorAll('.hc').forEach(e=>e.classList.toggle('shut',shut(S,+e.dataset.c)));svg.querySelectorAll('.base').forEach((b,c)=>{b.classList.toggle('on',S.st==='play'&&S.tn===c);b.classList.toggle('off',!S.seats.some(s=>s.c===c))});
 if(svg.classList.contains('nt'))setTimeout(()=>svg.classList.remove('nt'),80)}
