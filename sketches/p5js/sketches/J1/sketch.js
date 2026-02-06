// ============================================
// JOUR 1 : One color, one shape
// ============================================
let DESSIN = 1;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2,
  R = NP * 0.4;

function setup() {
  INIT();

  // Un seul cercle, une seule couleur
  for (let I = 0; I < 360; I += 5) {
    let X = int(CX + R * cos((I * PI) / 180));
    let Y = int(CY + R * sin((I * PI) / 180));
    if (I == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  TRACE();
}
