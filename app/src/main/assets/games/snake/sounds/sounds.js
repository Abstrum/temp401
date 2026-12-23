// ===== SNAKE & LADDER: ladder climb, snake slide =====
(({tone,noise,add})=>add({
  up(){tone(300,.4,{type:'triangle',to:900,v:.14})},
  down(){tone(700,.5,{type:'sawtooth',to:120,v:.1});noise(.4,{f:'highpass',hz:4000,v:.1})}
}))(SFX);
