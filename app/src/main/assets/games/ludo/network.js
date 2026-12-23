// ---- transport ----
const Net={mode:'',cs:[],bc:null,subs:new Set(),seen:new Set(),sq:0,h:null,onlost:null,onup:null,
 start(done){let fired=false;const fin=m=>{if(fired)return;fired=true;this.mode=m;done(m)};
  const fb=()=>{try{this.bc=new BroadcastChannel('schlerium-v1');this.bc.onmessage=e=>{const d=e.data;if(d&&this.subs.has(d.t)&&this.h)this.h(d.t,d.m)};fin('local')}catch{fin('none')}};
  if(!window.mqtt)return fb();
  let pend=BRK.length;const settle=()=>{if(--pend===0&&!fired)fb()};
  BRK.forEach(url=>{let ok=false,dead=false,c,t;
   try{c=mqtt.connect(url,{clientId:'sch_'+uid+'_'+rid(4),clean:true,connectTimeout:5000,reconnectPeriod:0,keepalive:30,will:{topic:LBT+'lobby',payload:JSON.stringify({k:'bye',u:uid}),qos:0,retain:false}})}catch{return settle()}
   const fail=()=>{if(ok||dead)return;dead=true;clearTimeout(t);try{c.end(true)}catch{}settle()};
   t=setTimeout(fail,6500);
   c.on('connect',()=>{if(ok||dead)return;ok=true;clearTimeout(t);this.cs.push(c);this.subs.forEach(tp=>c.subscribe(tp));const late=fired;fin('mqtt');settle();if(late&&this.onup)this.onup()});
   c.on('message',(tp,p)=>{try{const m=JSON.parse(p.toString());if(m.i){if(this.seen.has(m.i))return;this.seen.add(m.i);if(this.seen.size>400)this.seen.delete(this.seen.values().next().value)}if(this.h&&this.subs.has(tp))this.h(tp,m)}catch(e){console.error(e)}});
   c.on('error',fail);
   c.on('close',()=>{if(!ok)fail();else if(this.cs.includes(c)){this.cs=this.cs.filter(x=>x!==c);if(!this.cs.length&&this.onlost)this.onlost()}})})},
 sub(tp){this.subs.add(tp);this.cs.forEach(c=>c.subscribe(tp))},
 unsub(tp){this.subs.delete(tp);this.cs.forEach(c=>c.unsubscribe(tp))},
 pub(tp,m){m={...m,u:uid,i:uid+'.'+(++this.sq)};if(this.cs.length)this.cs.forEach(c=>c.publish(tp,JSON.stringify(m)));else if(this.bc)this.bc.postMessage({t:tp,m})},
 reset(){const cs=this.cs;this.cs=[];cs.forEach(c=>{try{c.end(true)}catch{}});if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.mode=''},
 stop(){this.subs.clear();const cs=this.cs;this.cs=[];cs.forEach(c=>{try{c.end(false)}catch{}});if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.mode=''}};
function loadMqtt(cb){if(window.mqtt)return cb();let d=false;const f=()=>{if(!d){d=true;cb()}};const s=document.createElement('script');s.src=MQTT_SRC;s.onload=f;s.onerror=f;document.head.append(s);setTimeout(f,6000)}
