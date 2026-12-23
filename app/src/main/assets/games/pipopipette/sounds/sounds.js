// ===== LA PIPOPIPETTE: line drawn, box completed =====
(({tone,noise,add})=>add({
  line(){tone(430,.09,{type:'triangle',to:260,v:.18});noise(.03,{hz:2500,v:.08})},
  box(){tone(660,.14,{v:.14});tone(880,.18,{at:.09,v:.14});tone(1175,.26,{at:.19,v:.12})}
}))(SFX);
