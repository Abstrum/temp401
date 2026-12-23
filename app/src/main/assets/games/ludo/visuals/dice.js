function dFace(sel,v,r){const d=$(sel);if(!d)return;SFX.play('roll');d.classList.remove('drop');void d.offsetWidth;d.classList.add('drop');d.innerHTML=pips(1+rnd(6));let n=0;const iv=setInterval(()=>{const e=$(sel);if(!e||++n>7){clearInterval(iv);return}e.innerHTML=pips(1+rnd(6))},100);
 setTimeout(()=>{clearInterval(iv);const e=$(sel);if(e)e.innerHTML=pips(v)},900);setTimeout(()=>{const e=$(sel);if(e)e.classList.remove('drop')},1050)}
function dDrop(v){const r=R;r.dh=Date.now()+1300;dFace('#die',v);clearTimeout(r.dt);r.dt=setTimeout(()=>{if(R===r){r.dh=0;onState()}},1330)}
function dAnim(v){const r=R;dFace('#die',v);setTimeout(()=>{if(R!==r)return;r.hold=false;r.snap=null;onState()},1400)}
