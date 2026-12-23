// ===== WORD DUEL: secret word guessed correctly (bright rising ding-ding-ding-DING) =====
(({tone,noise,add})=>add({
  correct(){[659,784,988,1319].forEach((f,i)=>tone(f,i===3?.4:.1,{type:'triangle',at:i*.09,v:.15}));tone(1319,.5,{at:.36,v:.05})}
}))(SFX);
