const CPW={g:['👻','Phasing ghost'],u:['🎯','Ubique'],f:['🌫️','Fog of war']},CPR=24,CPT=45000;
function carClaimStep(P,d,T){const out=[];for(let n=1;n<=CAR.MAXSTEP;n++){const mv=carStep(P,out);if(P.some(p=>p.on&&p.id>0&&p.id!==99&&(p.vx||p.vy)&&carCol(p.id)===T&&Math.hypot(p.x-d.x,p.y-d.y)<p.r+CPR))return n;if(!mv)break}return -1}
function carSpawn(S){const L=CAR.L;for(let i=0;i<80;i++){const x=190+rnd(L-380),y=190+rnd(L-380);if(S.pcs.every(p=>Math.hypot(p[2]-x,p[3]-y)>CAR.RC+CPR+6))return{id:Date.now(),t:'guf'[rnd(3)],x,y,left:CPT}}return null}
// your own art: drop ghost.png, ubique.png, fog.png into assets/games/carrom/powers/images (emoji is used if a file is missing)
const CPF={g:'ghost',u:'ubique',f:'fog'},CPI={};
for(const k in CPF){CPI[k]=new Image();CPI[k].src='games/carrom/powers/images/'+CPF[k]+'.png'}
const cpHas=k=>CPI[k].complete&&CPI[k].naturalWidth>0;
const cpIcon=k=>cpHas(k)?`<img src="${CPI[k].src}" alt="" style="width:20px;height:20px;object-fit:contain;vertical-align:middle">`:CPW[k][0];
const carWait=()=>8000+rnd(12000);
function carUse(S,si,p){const st=S.seats[si],inv=S.inv&&st&&S.inv[st.n];
 if(!S.pw||S.st!=='play'||S.turn!==si||S.fin||!CPW[p]||!inv||!(inv[p]>0))return false;
 if(p==='f'){const n=S.seats.length;let j=(si+1)%n;for(let k=1;k<n&&carC(S,j)===carC(S,si);k++)j=(si+k+1)%n;
  S.fog=S.fog||{};if(S.seats[j].b||S.fog[j])return false;S.fog[j]=1;S.lg=st.n+' used Fog of war on '+S.seats[j].n}
 else{const on=S.on&&S.on.si===si?S.on:(S.on={si});if(on[p])return false;on[p]=1}
 inv[p]--;return true}
