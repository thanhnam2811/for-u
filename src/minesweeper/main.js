import '../style.css';
import './style.css';
import {presets,validate} from './core/board.js';
import {createGame,reveal,flag,chord} from './core/game.js';
import {load,save,validGame} from './storage.js';
import {render} from './ui/renderer.js';
import {bindInput} from './ui/input.js';
const $=id=>document.getElementById(id), data=load();
let g=validGame(data.game)?data.game:createGame(...presets.beginner,'beginner');
let stats=data.stats&&typeof data.stats==='object'?data.stats:{}, flagMode=false, last=performance.now();
const board=$('board');
function tick(){const now=performance.now();if(g.status==='playing'&&!document.hidden)g.elapsed+=Math.max(0,now-last)/1000;last=now;}
function persist(){const ok=save({game:['ready','playing'].includes(g.status)?g:null,stats});$('save-state').textContent=ok?'Đã lưu trên thiết bị':'Không thể lưu trên thiết bị';}
function update(){
  render(board,g);
  $('mines').textContent=String(g.m-g.cells.filter(c=>c.flag).length).padStart(3,'0');
  if(g.status==='won')$('mines').textContent='000';
  $('timer').textContent=String(Math.floor(g.elapsed)).padStart(3,'0');
  $('face').textContent=g.status==='won'?'😎':g.status==='lost'?'😵':'🙂';
  $('status').textContent={ready:'Chọn một ô để bắt đầu',playing:'Đang chơi',won:'Bạn đã chiến thắng!',lost:'Trúng mìn! Thử lại nhé.'}[g.status];
  const s=stats[g.mode==='custom'?`custom:${g.w}x${g.h}:${g.m}`:g.mode]||{};
  $('stats').textContent=`Thắng: ${s.won||0} · Thua: ${s.lost||0} · Kỷ lục: ${s.best==null?'—':s.best+' giây'}`;
}
function act(i,kind){
  tick();const before=g.status;
  if(kind==='flag'||flagMode)flag(g,i);else if(g.cells[i].open)chord(g,i);else reveal(g,i);
  if(before!==g.status&&['won','lost'].includes(g.status)){
    const key=g.mode==='custom'?`custom:${g.w}x${g.h}:${g.m}`:g.mode;
    const s=stats[key]||{won:0,lost:0,best:null};
    if(g.status==='won'){s.won++;const t=Math.floor(g.elapsed);s.best=s.best==null?t:Math.min(s.best,t);}else s.lost++;
    stats[key]=s;
  }
  update();persist();
}
function start(w,h,m,mode){
  if(!validate(w,h,m)){$('error').textContent='Bàn 5–40 ô mỗi chiều, số mìn từ 1 đến tổng số ô trừ 9.';return;}
  if(g.status==='playing'&&!confirm('Bỏ ván đang chơi và bắt đầu ván mới?'))return;
  g=createGame(w,h,m,mode);last=performance.now();$('error').textContent='';sync();update();persist();
}
function sync(){$('difficulty').value=g.mode;$('custom').hidden=g.mode!=='custom';$('width').value=g.w;$('height').value=g.h;$('count').value=g.m;}
bindInput(board,act);
$('face').onclick=()=>start(g.w,g.h,g.m,g.mode);
$('difficulty').onchange=e=>{const mode=e.target.value;if(mode==='custom'){$('custom').hidden=false;return;}start(...presets[mode],mode);sync();};
$('custom').onsubmit=e=>{e.preventDefault();start(...['width','height','count'].map(id=>Number($(id).value)),'custom');};
$('flag-mode').onclick=()=>{flagMode=!flagMode;$('flag-mode').setAttribute('aria-pressed',String(flagMode));$('flag-mode').textContent=flagMode?'⚑ Cắm cờ: Bật':'⚑ Cắm cờ: Tắt';};
$('theme-toggle').onclick=()=>{const dark=document.documentElement.classList.toggle('dark');try{localStorage.setItem('theme',dark?'dark':'light');}catch{}};
setInterval(()=>{tick();$('timer').textContent=String(Math.floor(g.elapsed)).padStart(3,'0');if(g.status==='playing')persist();},1000);
document.addEventListener('visibilitychange',()=>{last=performance.now();persist();});
window.addEventListener('pagehide',()=>{tick();persist();});
sync();update();persist();
