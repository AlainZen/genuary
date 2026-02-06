// ============================================
// JOUR 31 : GLSL Day (Shader simulation)
// ============================================
let DESSIN = 31;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Simule un effet shader avec des patterns
  for (let y = 0; y < NP; y += 5) {
    for (let x = 0; x < NP; x += 5) {
      // Calcul "shader-like"
      let u = x / NP;
      let v = y / NP;
      let pattern = sin(u * 20 * PI) * cos(v * 20 * PI);

      if (pattern > 0) {
        LPRINT(`M${x},${y}`);
        LPRINT(`D${x + 3},${y + 3}`);
      }
    }
  }

  TRACE();
}
