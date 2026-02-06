// ============================================
// JOUR 9 : Crazy Automaton
// ============================================
let DESSIN = 9;
let NP = 480,
  PI = Math.PI;
let GRID = 48;

function setup() {
  INIT();

  let cells = [];
  let size = NP / GRID;

  // Init random
  for (let i = 0; i < GRID; i++) {
    cells[i] = [];
    for (let j = 0; j < GRID; j++) {
      cells[i][j] = (i * j) % 3 == 0 ? 1 : 0;
    }
  }

  // Dessine les cellules vivantes
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      if (cells[i][j] == 1) {
        let x = i * size;
        let y = j * size;
        LPRINT(`M${int(x)},${int(y)}`);
        LPRINT(`D${int(x + size)},${int(y)}`);
        LPRINT(`D${int(x + size)},${int(y + size)}`);
        LPRINT(`D${int(x)},${int(y + size)}`);
        LPRINT(`D${int(x)},${int(y)}`);
      }
    }
  }

  TRACE();
}
