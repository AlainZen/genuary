// ============================================
// JOUR 29 : Genetic Evolution
// ============================================
let DESSIN = 29;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Population de formes qui évoluent
  let generation = [5, 6, 7, 8, 9, 10, 11, 12];

  for (let g = 0; g < generation.length; g++) {
    let sides = generation[g];
    let CX = 100 + (g % 4) * 100;
    let CY = 100 + int(g / 4) * 200;
    let R = 40;

    for (let i = 0; i <= sides; i++) {
      let angle = (2 * PI * i) / sides;
      let X = int(CX + R * cos(angle));
      let Y = int(CY + R * sin(angle));
      if (i == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}


