// ============================================
// JOUR 26 : Recursive Grids
// ============================================
let DESSIN = 26;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  function drawGrid(x, y, size, depth) {
    if (depth <= 0 || size < 20) return;

    let half = size / 2;

    // Dessine la grille
    LPRINT(`M${int(x)},${int(y)}`);
    LPRINT(`D${int(x + size)},${int(y)}`);
    LPRINT(`D${int(x + size)},${int(y + size)}`);
    LPRINT(`D${int(x)},${int(y + size)}`);
    LPRINT(`D${int(x)},${int(y)}`);

    LPRINT(`M${int(x + half)},${int(y)}`);
    LPRINT(`D${int(x + half)},${int(y + size)}`);
    LPRINT(`M${int(x)},${int(y + half)}`);
    LPRINT(`D${int(x + size)},${int(y + half)}`);

    // Récursion dans les cellules
    if (depth % 2 == 0) {
      drawGrid(x, y, half, depth - 1);
      drawGrid(x + half, y + half, half, depth - 1);
    }
  }

  drawGrid(40, 40, 400, 4);

  TRACE();
}
