// ---- intro ----
const logoSrc=(k,still)=>'data:image/svg+xml,'+encodeURIComponent(still?LOGO[k].replace('</style>','*{animation:none!important;stroke-dasharray:none!important}<\/style>'):LOGO[k]);
const logoKey=()=>['holo','diesel'].includes(store.get('ldTheme'))?'d':'l';
function setMark(){const h=logoSrc(logoKey(),true);$('#nl').src=h;const p=$('.plg img');if(p)p.src=h}
let logoRun=0;
function animLogo(){$('#logo').src='data:image/svg+xml,'+encodeURIComponent(LOGO[logoKey()]+'<!--'+(++logoRun)+'-->')}
const intro=$('#intro'),app=$('#app');
let playing=true,skip=false;const D=3400;
const KNOWN=['default','metal','marine','holo','aero','diesel'].includes(store.get('ldTheme'));
let noPick=KNOWN,pickDone=false;
function endIntro(){intro.classList.add('hide');if(!noPick){pick.classList.add('inst');showPick();setTimeout(()=>pick.classList.remove('inst'),80)}setTimeout(()=>{intro.style.display='none';playing=false;skip=false;if(noPick){noPick=false;pick.classList.remove('show');pick.classList.add('gone')}bdShow()},800)}
function playIntro(){
  if(playing&&intro.style.display!=='none'&&!intro.classList.contains('hide')&&!skip&&performance.now()>1)return;
  playing=true;skip=false;intro.style.display='grid';intro.offsetWidth;intro.classList.remove('hide');
  animLogo();const t0=performance.now();
  (function f(n){if(skip)return endIntro();if(n-t0<D)requestAnimationFrame(f);else setTimeout(endIntro,450)})(t0);
}
setMark();
$('#replay').onclick=e=>{e.preventDefault();$('#prof').close();playIntro()};
