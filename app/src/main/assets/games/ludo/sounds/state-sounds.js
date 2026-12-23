function sfxLudo(S,me){const sn=R.sx,cur={st:S.st,tn:S.tn,tk:S.tk?JSON.stringify(S.tk):''};R.sx=cur;if(!sn)return;
 if(S.st==='done'&&sn.st!=='done'){if(me){const w=S.wn===me.c;Rec.add(GAME,w,S);SFX.play(w?'win':'lose')}return}
 if(cur.tk&&sn.tk&&cur.tk!==sn.tk){let cap=0,home=0,mv=0;const o=JSON.parse(sn.tk);for(const c in S.tk)S.tk[c].forEach((p,i)=>{const q=o[c]&&o[c][i];if(q===undefined||p===q)return;if(p<0&&q>=0)cap++;else if(p>=56&&q<56)home++;else mv++});SFX.play(cap?'capture':home?'home':mv?'step':'turn');return}
 if(S.st==='play'&&me&&cur.tn!==sn.tn&&S.tn===me.c)SFX.play('turn')}
