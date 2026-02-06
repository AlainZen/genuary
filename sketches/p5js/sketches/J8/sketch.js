// ============================================
// JOUR 8 : A City
// ============================================
let DESSIN = 8;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Skyline de buildings
  for (let I = 0; I < 20; I++) {
    let x = I * 25;
    let h = 100 + ((I * 17) % 200);
    let w = 20;

    LPRINT(`M${x},${NP}`);
    LPRINT(`D${x},${NP - h}`);
    LPRINT(`D${x + w},${NP - h}`);
    LPRINT(`D${x + w},${NP}`);
  }

  TRACE();
}
