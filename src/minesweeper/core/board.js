export const presets = { beginner:[9,9,10], intermediate:[16,16,40], expert:[30,16,99] };
export function validate(w,h,m) {
  return [w,h,m].every(Number.isInteger) && w>=5 && w<=40 && h>=5 && h<=40 && m>=1 && m<=w*h-9;
}
export function neighbors(i,w,h) {
  const x=i%w,y=Math.floor(i/w),out=[];
  for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++)
    if((dx||dy)&&x+dx>=0&&x+dx<w&&y+dy>=0&&y+dy<h) out.push((y+dy)*w+x+dx);
  return out;
}
export function populate(g,first,rng=Math.random) {
  const safe=new Set([first,...neighbors(first,g.w,g.h)]);
  const pool=g.cells.map((_,i)=>i).filter(i=>!safe.has(i));
  for(let k=0;k<g.m;k++){
    const j=k+Math.floor(rng()*(pool.length-k));
    [pool[k],pool[j]]=[pool[j],pool[k]];
    g.cells[pool[k]].mine=true;
  }
  g.cells.forEach((c,i)=>c.n=neighbors(i,g.w,g.h).filter(j=>g.cells[j].mine).length);
}
