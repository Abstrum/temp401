// ===== LUDO FAMILY: pawn captured, pawn reaches home =====
(({tone,noise,add})=>add({
  capture(){tone(320,.28,{type:'sawtooth',to:80,v:.13});noise(.15,{hz:600,v:.22})},
  home(){tone(784,.1,{v:.12});tone(1047,.1,{at:.08,v:.12});tone(1319,.2,{at:.16,v:.11})}
}))(SFX);
