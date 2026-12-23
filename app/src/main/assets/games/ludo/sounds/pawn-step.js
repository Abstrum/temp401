// ===== MOVEMENT: a pawn stepping one square =====
(({tone,noise,add})=>add({
  step(){tone(520,.07,{type:'square',to:640,v:.05})}
}))(SFX);
