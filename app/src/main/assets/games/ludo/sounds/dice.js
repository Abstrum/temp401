// ===== DICE: Ludo, Killudo, Dice, Snake & Ladder =====
(({tone,noise,add})=>add({
  roll(){for(let i=0;i<7;i++)noise(.05,{at:i*.09,hz:900+Math.random()*1800,v:.2});tone(190,.12,{type:'triangle',to:90,v:.2,at:.78})}
}))(SFX);
