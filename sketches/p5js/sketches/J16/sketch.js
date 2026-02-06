// ============================================
// JOUR 16 : Order and Disorder
// ============================================
let DESSIN = 16;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Moitié ordonnée, moitié chaotique
  for (let i = 0; i < 10; i++) {
    // Côté ordre
    let x1 = 50 + i * 35;
    let y1 = 200;
    LPRINT(`M${x1},${y1}`);
    LPRINT(`D${x1},${y1 + 50}`);

    // Côté désordre
    let x2 = 300 + ((i * 23) % 100);
    let y2 = 150 + ((i * 37) % 150);
    LPRINT(`M${x2},${y2}`);
    LPRINT(`D${x2 + ((i * 13) % 40)},${y2 + ((i * 19) % 40)}`);
  }

  TRACE();
}
