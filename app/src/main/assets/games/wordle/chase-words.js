const WC={buf:'',pk:'',sent:0,S:null,me:-1,pool:[],pt:0};
// ---- live word source: Datamuse (free, no key). Falls back to the built-in list if offline ----
const WCBAD=/offensive|slur|vulgar|derogatory|disparag|obscene|taboo|sexual|genital|vulva|penis|vagina|intercourse|prostitut|pornograph|given name|surname|capital of|abbreviation|acronym|chemical element|symbol for|a city in|a town in|a river in|an island|province|prefecture|county/i;
const WCPOS={n:'noun',v:'verb',adj:'adj',adv:'adv'};
function wcParse(j,L,used){const pool=[];
 for(const e of(Array.isArray(j)?j:[])){const raw=String(e&&e.word||'');if(raw!==raw.toLowerCase()||!/^[a-z]+$/.test(raw)||raw.length!==L)continue;
  const w=raw.toUpperCase(),ds=(e.defs||[]).slice(0,4);if(!ds.length)continue;let pos='',parts=[];
  for(const d of ds){const ix=d.indexOf('\t'),ps=ix>0?d.slice(0,ix):'',t=(ix>=0?d.slice(ix+1):d).trim();if(!pos)pos=ps;if(ps!==pos||WCBAD.test(t))continue;
   let c=t.replace(/\s*\([^)]*\)/g,'').trim();if(c.length<8||new RegExp(raw,'i').test(c))continue;if(parts.length&&parts.some(q=>q.slice(0,12)===c.slice(0,12)))continue;parts.push(c);if(parts.length>=2)break}
  if(!parts.length)continue;let m=parts.map(q=>q.split(';').slice(0,2).join(';').trim()).join(' / ');
  if(m.length>200)m=m.slice(0,197).replace(/\s+\S*$/,'')+'…';m=m[0].toUpperCase()+m.slice(1);
  if(/s$/.test(raw)&&!/(ss|us|is|os|as)$/.test(raw))continue;if(L>=5&&/ed$/.test(raw)&&pos==='v')continue;if(L>=6&&/ing$/.test(raw)&&pos==='v')continue;
  let f=0;for(const t of(e.tags||[]))if(String(t).startsWith('f:'))f=parseFloat(String(t).slice(2))||0;if(f<.05)continue;
  pool.push({w,m,t:WCPOS[pos]||'',f})}
 return pool}
async function wcFetchWord(L,used){const lets='aaabbbcccdddeefffgghhhiijkkllmmmnnoopppqrrrssstttuvwy';
 for(let a=0;a<5;a++){const c=lets[rnd(lets.length)];let j;
  try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),6000);const r=await fetch('https://api.datamuse.com/words?sp='+encodeURIComponent(c+'?'.repeat(L-1))+'&md=df&max=1000',{signal:ac.signal});clearTimeout(tm);if(!r.ok)continue;j=await r.json()}catch(e){continue}
  const pool=wcParse(j,L,used);if(!pool.length)continue;
  const fresh=pool.filter(x=>!used.includes(L+':'+x.w)),com=fresh.filter(x=>x.f>=4),voc=fresh.filter(x=>x.f<4&&x.f>=1);
  let from=Math.random()<.9?com:voc;if(!from.length)from=com.length?com:voc;if(!from.length)continue;
  const p=from[rnd(from.length)];return{w:p.w,m:p.m,t:p.t,r:'',pool:pool.map(x=>x.w)}}
 return null}
function wcLocal(L,used){const list=WCB[L]||WCB[5];let p=list.filter(e=>!used.includes(L+':'+e.w));if(!p.length)p=list;const e=p[rnd(p.length)];return{w:e.w,m:e.m,t:e.c,r:e.r,pool:[]}}
function wcPick(S){const L=S.len,tok=++WC.pt;
 wcFetchWord(L,S.ud||[]).catch(()=>null).then(r=>r||wcLocal(L,S.ud||[])).then(r=>{const R=MP.R;if(!R||!R.host||R.S!==S||S.ph!=='load'||tok!==WC.pt)return;WCK.begin(S,r);S.v=(S.v||0)+1;mpPub()})}
