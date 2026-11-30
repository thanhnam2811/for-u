import {validate,neighbors,presets} from './core/board.js';
const key='for-u:minesweeper:v1';
export function load(){
  try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
}
export function save(data){try{localStorage.setItem(key,JSON.stringify(data));return true;}catch{return false;}}
export function validGame(g){
  if(!g||!validate(g.w,g.h,g.m)||!['ready','playing'].includes(g.status)||!Number.isFinite(g.elapsed)||g.elapsed<0||!Array.isArray(g.cells)||g.cells.length!==g.w*g.h)return false;
  if(g.mode!=='custom'&&(!presets[g.mode]||presets[g.mode].some((v,i)=>v!==[g.w,g.h,g.m][i])))return false;
  if(!g.cells.every(c=>c&&typeof c.mine==='boolean'&&typeof c.open==='boolean'&&typeof c.flag==='boolean'&&Number.isInteger(c.n)&&c.n>=0&&c.n<=8&&!(c.open&&(c.flag||c.mine))))return false;
  if(g.status==='ready')return g.cells.every(c=>!c.mine&&!c.open&&c.n===0);
  return g.cells.filter(c=>c.mine).length===g.m&&g.cells.some(c=>c.open)&&g.cells.some(c=>!c.mine&&!c.open)&&g.cells.every((c,i)=>c.n===neighbors(i,g.w,g.h).filter(j=>g.cells[j].mine).length);
}
