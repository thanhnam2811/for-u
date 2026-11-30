export function bindInput(board,act){
  const index=e=>{const b=e.target.closest('button[data-i]');return b&&board.contains(b)?Number(b.dataset.i):null;};
  board.addEventListener('click',e=>{const i=index(e);if(i!==null)act(i,'primary');});
  board.addEventListener('contextmenu',e=>{const i=index(e);if(i!==null){e.preventDefault();act(i,'flag');}});
  board.addEventListener('keydown',e=>{const i=index(e);if(i!==null&&e.key.toLowerCase()==='f'){e.preventDefault();act(i,'flag');}});
}
