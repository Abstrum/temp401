// ===== Ludo (live multiplayer over a free public MQTT broker; falls back to same-device tabs) =====
let LBT='schlerium/v1/',GAME='ludo';const BRK=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],MQTT_SRC='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';
const TRACK=(()=>{const t=[],a=(c,r)=>t.push([c,r]);for(let c=1;c<=5;c++)a(c,6);for(let r=5;r>=0;r--)a(6,r);a(7,0);a(8,0);for(let r=1;r<=5;r++)a(8,r);for(let c=9;c<=14;c++)a(c,6);a(14,7);a(14,8);for(let c=13;c>=9;c--)a(c,8);for(let r=9;r<=14;r++)a(8,r);a(7,14);a(6,14);for(let r=13;r>=9;r--)a(6,r);for(let c=5;c>=0;c--)a(c,8);a(0,7);a(0,6);return t})();
const HC=[[1,2,3,4,5].map(x=>[x,7]),[1,2,3,4,5].map(y=>[7,y]),[13,12,11,10,9].map(x=>[x,7]),[13,12,11,10,9].map(y=>[7,y])];
const SAFE=new Set([0,8,13,21,26,34,39,47]),CN=['Red','Green','Yellow','Blue'],BOFF=[[0,0],[9,0],[9,9],[0,9]],FIN=[[6.55,7.5],[7.5,6.55],[8.45,7.5],[7.5,8.45]],BN=['Pixel','Orbit','Nimbus','Sprocket','Zephyr','Comet'];
const absOf=(c,p)=>(c*13+p)%52,newTk=()=>({0:[-1,-1,-1,-1],1:[-1,-1,-1,-1],2:[-1,-1,-1,-1],3:[-1,-1,-1,-1]});
const nmOf=(S,c)=>(S.seats.find(s=>s.c===c)||{n:CN[c]}).n;
const shut=(S,c)=>S.g==='killudo'&&!(S.kl&&S.kl[c]);
const land=(S,c,p,r)=>{if(p<0)return 0;const n=p+r;return shut(S,c)&&n>50?n%51:n};
const canMove=(S,c,i,r)=>{const p=S.tk[c][i];return p<0?r===6:shut(S,c)||p+r<=56};
const movable=(S,c,r)=>[0,1,2,3].filter(i=>canMove(S,c,i,r));
const nextC=(S,c)=>{for(let k=1;k<=4;k++){const n=(c+k)%4;if(S.seats.some(s=>s.c===n))return n}return c};
const setPh=(S,ph)=>{S.ph=ph;S.at=Date.now()};
function score(S,c,i,r){const p=S.tk[c][i],np=land(S,c,p,r);let s=p<0?0:p+r;if(p<0)s+=60;if(np===56)s+=80;if(np<=50){const a=absOf(c,np);if(SAFE.has(a))s+=25;else S.seats.forEach(o=>{if(o.c!==c)S.tk[o.c].forEach(q=>{if(q>=0&&q<=50&&absOf(o.c,q)===a)s+=100})})}return s}
const pickMove=(S,c,r)=>movable(S,c,r).sort((a,b)=>score(S,c,b,r)-score(S,c,a,r))[0];
const PP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const pips=n=>[...Array(9).keys()].map(i=>'<i'+((PP[n]||[]).includes(i)?' class="on"':'')+'></i>').join('');
const inLG=()=>['#/ludo','#/dice','#/killudo','#/pipopipette','#/snake','#/carrom','#/carrom-classic','#/karrom','#/wordduel','#/word-duel','#/word-chase','#/logic'].includes(location.hash);
let uid=rid(10),L=null,R=null,LT=[],lsig='';
