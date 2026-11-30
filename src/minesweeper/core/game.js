import {validate,neighbors,populate} from './board.js';
export function createGame(w,h,m,mode='custom'){
  if(!validate(w,h,m)) throw new RangeError('Invalid board');
  return {w,h,m,mode,status:'ready',elapsed:0,cells:Array.from({length:w*h},()=>({mine:false,n:0,open:false,flag:false}))};
}
const active=g=>g.status==='ready'||g.status==='playing';
const valid=(g,i)=>Number.isInteger(i)&&i>=0&&i<g.cells.length;
export function flag(g,i){
  if(active(g)&&valid(g,i)&&!g.cells[i].open) g.cells[i].flag=!g.cells[i].flag;
}
export function reveal(g,i,rng=Math.random){
  if(!active(g)||!valid(g,i)||g.cells[i].flag||g.cells[i].open)return;
  if(g.status==='ready'){populate(g,i,rng);g.status='playing';}
  const queue=[i],seen=new Set(queue);
  for(let k=0;k<queue.length;k++){
    const j=queue[k],c=g.cells[j];
    if(c.flag||c.open)continue;
    c.open=true;
    if(c.mine){g.status='lost';return;}
    if(c.n===0)for(const p of neighbors(j,g.w,g.h))if(!seen.has(p)){seen.add(p);queue.push(p);}
  }
  if(g.cells.every(c=>c.mine||c.open))g.status='won';
}
export function chord(g,i){
  if(g.status!=='playing'||!valid(g,i)||!g.cells[i].open||!g.cells[i].n)return;
  const ns=neighbors(i,g.w,g.h);
  if(ns.filter(j=>g.cells[j].flag).length!==g.cells[i].n)return;
  for(const j of ns){reveal(g,j);if(g.status!=='playing')break;}
}
