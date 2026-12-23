// ===== WORD DUEL SOUNDS =====
// Buzzer (wdBuzz below) = the giver's mercy / no-mercy buzz. 'correct' (defined in SFX above) = word solved.
// wdSfx runs from WDK.render: plays 'correct' once per round for both players when the guesser solves the word.
// The first render in a room is silent so rejoining a finished round does not replay it.
function wdSfx(S,R){const k=S.ph==='end'&&S.ro&&S.ro.t==='win'?S.rd:0;if(R._wsx===undefined){R._wsx=k;return}if(k&&k!==R._wsx)SFX.play('correct');R._wsx=k}
function wdBuzz(t){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=WD.ac||(WD.ac=new A()),o=c.createOscillator(),g=c.createGain(),m=t==='mercy';o.type=m?'sine':'square';o.frequency.value=m?660:150;g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+(m?.18:.35))}catch(e){}}
const wdScene=()=>`<svg class="wdsc" viewBox="0 0 400 190" role="img" aria-label="Two players facing each other with a buzzer each"><path d="M16 14C90 9 150 14 210 11C290 8 350 13 384 18C386 60 378 100 372 150C370 168 350 178 330 178L70 181C36 181 18 172 18 150C16 100 14 60 16 14Z"/>
<g><circle cx="70" cy="58" r="26"/><circle class="f" cx="80" cy="54" r="3.4"/><path d="M70 74q4-5 8 0t8 0"/><path d="M42 178C40 124 52 98 72 90C92 98 100 126 100 178"/></g>
<g><circle cx="330" cy="58" r="26"/><circle cx="320" cy="53" r="5.5"/><path d="M330 74q-4-5-8 0t-8 0"/><path d="M358 178C360 124 348 98 328 90C308 98 300 126 300 178"/></g>
<g class="bz" id="bzL"><path d="M118 176L128 158H166L176 176"/><path d="M134 158L138 148H156L160 158"/><path d="M127 172L135 160M141 172L147 160M155 172L161 160"/></g>
<g class="bz" id="bzR"><path d="M224 176L234 158H272L282 176"/><path d="M240 158L244 148H262L266 158"/><path d="M233 172L241 160M247 172L253 160M261 172L267 160"/></g>
<g class="arm" id="armL"><path d="M98 122L134 140"/><circle cx="140" cy="142" r="6.5"/></g><g class="arm" id="armR"><path d="M302 122L266 140"/><circle cx="260" cy="142" r="6.5"/></g></svg>`;
const wdChain=n=>{let o='<svg class="wdch" viewBox="0 0 230 28">';for(let i=0;i<5;i++)o+=`<path d="M${25+i*40} 14H${43+i*40}" stroke="${i<n-1?'#ff5a5a':'currentColor'}" stroke-width="3.4"/>`;for(let i=0;i<6;i++)o+=`<circle cx="${14+i*40}" cy="14" r="9" fill="${i<n?'#ff6b6b':'transparent'}" stroke="currentColor" stroke-width="3.4"/>`;return o+'</svg>'};
