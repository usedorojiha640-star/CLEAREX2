'use strict';

// Each fixed half stays visible behind the falling upper and rising lower leaf.
function face(position, letter, moving = false) {
  const half = document.createElement('span');
  half.className = 'half ' + position + (moving ? ' leaf' : '');
  const glyph = document.createElement('i');
  glyph.textContent = letter;
  half.append(glyph);
  return half;
}

function flipBoard(board, code) {
  if (board.dataset.code === code) return;
  const previous = board.dataset.code || '';
  board.dataset.code = code;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tiles = Array.from(code, (letter, index) => {
    const tile = document.createElement('span');
    tile.className = 'tile';
    const start = previous[index] || ' ';
    const frames = reduced ? [] : previous ? [letter] : ['C', 'X', letter];
    let current = start;
    function settle(character) {
      tile.replaceChildren(face('upper', character), face('lower', character));
    }
    function turn() {
      if (!tile.isConnected) return;
      const next = frames.shift();
      if (next === undefined) return settle(letter);
      const front = face('upper', current, true);
      const back = face('lower', next, true);
      tile.replaceChildren(face('upper', next), face('lower', current), front, back);
      current = next;
      window.setTimeout(turn, 250);
    }
    settle(reduced ? letter : start);
    if (!reduced) window.setTimeout(turn, 45 * index);
    return tile;
  });
  board.replaceChildren(...tiles);
}
