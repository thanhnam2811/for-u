export function render(board,g){
  if(board.children.length!==g.cells.length){
    board.replaceChildren(...g.cells.map((_,i)=>{
      const b=document.createElement('button');b.type='button';b.dataset.i=i;b.className='cell';return b;
    }));
  }
  board.style.setProperty('--cols',g.w);
  g.cells.forEach((c,i)=>{
    const b=board.children[i],showMine=g.status==='lost'&&c.mine,wrong=g.status==='lost'&&c.flag&&!c.mine;
    const open=c.open||showMine;
    b.className='cell'+(open?' open':'')+(c.open&&c.mine?' exploded':'')+(wrong?' wrong':'');
    b.dataset.n=c.open&&!c.mine?c.n:0;
    b.textContent=wrong?'×':showMine?'✹':c.flag||(g.status==='won'&&c.mine)?'⚑':c.open&&c.n?String(c.n):'';
    b.setAttribute('aria-label',`Hàng ${Math.floor(i/g.w)+1}, cột ${i%g.w+1}: ${wrong?'cờ sai':showMine?'mìn':c.flag?'có cờ':c.open?c.n||'trống':'chưa mở'}`);
    b.setAttribute('aria-disabled',String(['won','lost'].includes(g.status)));
  });
}
