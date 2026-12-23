// ===== logo animation (from Logo_Loader.html) =====
const NS='http://www.w3.org/2000/svg',XC=1288,YM=2576;
const CYAN=[0,174,255],BLK=[0,0,0],WHT=[255,255,255];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};      // smoothstep
const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const mixc=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
const mk=(tag,at)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);return e};
const path=(d,o={})=>mk('path',{d,fill:o.fill||'none',stroke:o.stroke||'#000','stroke-width':20,'stroke-linecap':'round','stroke-linejoin':'round'});

// ---- piece specs: init(p) builds the shapes, upd(p,s) poses them ----
const specs=[];
// head (top) / tail (bottom, mirrored): the point flattens into a wide top edge while the base narrows and drops (flip), then it detaches and moves away
specs.push({z:0,y:552,mirror:true,init(p){p.h=path('');p.strokes.push(p.h)},upd(p,s){
  const f=sm(s/.6),u=sm((s-.4)/.6),up=190*u;
  const P2=[XC-380*f,470-up],P3=[XC+380*f,470-up];
  const hw=122-62*f,by=634+236*f-up;
  p.h.setAttribute('d',`M${XC-hw} ${by}L${P2[0]} ${P2[1]}L${P3[0]} ${P3[1]}L${XC+hw} ${by}`);
}});
// upper chamfers (lower ones mirrored): swing flat, pointing in toward the centre
[['M985 880L1125 690',985,53.6],['M1590 880L1450 690',1590,-53.6]].forEach(([d,px,a])=>{
  specs.push({z:0,y:785,mirror:true,init(p){p.c=path(d);p.strokes.push(p.c)},upd(p,s){p.gi.setAttribute('transform',`rotate(${a*sm(s)} ${px} 880)`)}});
});
// side lines, four segments each so the glow can roll up them
[985,1590].forEach(x=>[[880,1134],[1134,1287],[1287,1440],[1440,1696]].forEach(([a,b])=>{
  specs.push({z:0,y:(a+b)/2,mirror:false,init(p){p.l=path(`M${x} ${a}L${x} ${b}`);p.strokes.push(p.l)},upd(){}});
}));
// bars (top, bottom mirrored): split in the middle, halves slide apart and turn into a "/ \" shape
[-1,1].forEach(sd=>{
  const d=sd<0?'M962 634H1287.5V690H962Z':'M1287.5 634H1613V690H1287.5Z';
  const o=sd<0?'M1287.5 634H962V690H1287.5':'M1287.5 634H1613V690H1287.5';
  const cx=sd<0?1124.75:1450.25;
  specs.push({z:1,y:662,mirror:true,init(p){
    p.f=path(d,{fill:'rgb(0,174,255)',stroke:'none'});p.f.setAttribute('stroke-width',0);
    p.o=path(o);p.i=path('M1287.5 634V690');
    p.fills.push(p.f);p.strokes.push(p.o);p.plain.push(p.i);
  },upd(p,s){
    const e1=sm(s/.5),e2=sm((s-.3)/.7);
    p.gi.setAttribute('transform',`translate(${sd*138*e1} 0) rotate(${sd*42*e2} ${cx} 662)`);
    p.i.setAttribute('stroke-opacity',sm(s/.15)); // inner edge fades in only once the halves part
  }});
});
// cyan lines: top and bottom shrink into their own centre, the middle one splits and its halves go outward
[1134.5,1440.5].forEach(y=>{
  specs.push({z:2,y,mirror:false,init(p){p.l=path('',{stroke:'rgb(0,174,255)'});p.cys.push(p.l)},upd(p,s){
    const L=361.5*(1-.6*sm(s));
    p.l.setAttribute('d',`M${XC-L} ${y}L${XC+L} ${y}`);
  }});
});
[-1,1].forEach(sd=>{
  const d=sd<0?'M842 1287.5L1287.5 1287.5':'M1287.5 1287.5L1733 1287.5';
  specs.push({z:2,y:1287.5,mirror:false,init(p){p.l=path(d,{stroke:'rgb(0,174,255)'});p.cys.push(p.l)},upd(p,s){
    p.gi.setAttribute('transform',`translate(${sd*170*sm(s)} 0)`);
  }});
});

// ---- build ----
const root=document.getElementById('g');
const pieces=[];
specs.forEach(sp=>{
  // pieces marked mirror:true are drawn twice: once as specified (top) and once flipped about the centre (bottom)
  (sp.mirror?[false,true]:[false]).forEach(flip=>{
    const o=mk('g',flip?{transform:`matrix(1 0 0 -1 0 ${YM})`}:{});
    const gi=mk('g',{});o.appendChild(gi);
    const p={wrap:o,gi,spec:sp,strokes:[],cys:[],fills:[],plain:[],halos:[],y:flip?YM-sp.y:sp.y,z:sp.z};
    sp.init(p);
    [...p.strokes,...p.cys].forEach(el=>{
      const h2=path('',{stroke:'rgb(0,174,255)'}),h1=path('',{stroke:'rgb(0,174,255)'});
      h2.setAttribute('stroke-width',90);h1.setAttribute('stroke-width',54);
      p.halos.push({el,h1,h2});
    });
    p.halos.forEach(h=>{gi.appendChild(h.h2);gi.appendChild(h.h1)});
    [...p.fills,...p.strokes,...p.cys,...p.plain].forEach(el=>gi.appendChild(el));
    pieces.push(p);
  });
});
pieces.sort((a,b)=>a.z-b.z).forEach(p=>root.appendChild(p.wrap));
const ymin=Math.min(...pieces.map(p=>p.y)),ymax=Math.max(...pieces.map(p=>p.y));
pieces.forEach(p=>p.n=(p.y-ymin)/(ymax-ymin)); // 0 = top, 1 = bottom

// t: 0..1. First half: pieces change into the sketch pose (wave and glow rise from the bottom).
// Short hold. Second half: the exact same moves in reverse (wave and glow come down from the top).
function render(t){
  let out,u;
  if(t<.46){out=true;u=t/.46}
  else if(t<.54){out=null;u=1}
  else{out=false;u=(t-.54)/.46}
  pieces.forEach(p=>{
    let s,gl;
    if(out===null){s=1;gl=0}
    else{
      const delay=(out?1-p.n:p.n)*.35,q=clamp((u-delay)/.65,0,1);
      s=out?ease(q):1-ease(q);
      gl=Math.pow(Math.sin(Math.PI*q),1.4);
    }
    p.spec.upd(p,s);
    p.halos.forEach(h=>{
      const d=h.el.getAttribute('d');h.h1.setAttribute('d',d);h.h2.setAttribute('d',d);
      h.h1.setAttribute('stroke-opacity',(.3*gl).toFixed(3));h.h2.setAttribute('stroke-opacity',(.13*gl).toFixed(3));
    });
    p.strokes.concat(p.plain).forEach(el=>el.setAttribute('stroke',mixc(BLK,CYAN,gl*.9)));
    p.cys.forEach(el=>el.setAttribute('stroke',mixc(CYAN,[200,240,255],gl)));
    p.fills.forEach(el=>el.setAttribute('fill',mixc(CYAN,WHT,gl*.55)));
  });
}
