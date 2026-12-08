const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const PODEA = INALTIME - 40;

const minge = { x: 80, y: 40, raza: 18, vx: 80, vy: 0 };
const culori = [
  { fata: "#e63946", umbra: "#9b2226", lumina: "#ff8fa3" },
  { fata: "#1d78d8", umbra: "#1d4e89", lumina: "#90c2ff" },
  { fata: "#f9a825", umbra: "#b08900", lumina: "#ffe08a" },
  { fata: "#2a9d8f", umbra: "#1b4332", lumina: "#8fd4c8" }
];
let numarCuloare = 0;

const GRAVITATIE = 900;
const PIERDERE = 0.8;

function deseneaza() {
  ctx.fillStyle = "#d8f3dc";
  ctx.fillRect(0, 0, LATIME, INALTIME);
  ctx.fillStyle = "#2d6a4f";
  ctx.fillRect(0, PODEA, LATIME, INALTIME - PODEA);
  const culoare = culori[numarCuloare];
  const lat = minge.raza * 2;
  bloc(minge.x - minge.raza, minge.y - minge.raza, lat, lat, culoare.fata, culoare.umbra, culoare.lumina);
  ctx.fillStyle = "#f4f7f2";
  ctx.fillRect(minge.x - 8, minge.y - 4, 5, 5);
  ctx.fillRect(minge.x + 3, minge.y - 4, 5, 5);
  ctx.fillStyle = "#1b2830";
  ctx.fillRect(minge.x - 6, minge.y - 2, 3, 3);
  ctx.fillRect(minge.x + 5, minge.y - 2, 3, 3);
}

function bloc(x, y, lat, inal, fata, umbra, lumina) {
  ctx.fillStyle = fata;
  ctx.fillRect(x, y, lat, inal);
  ctx.fillStyle = lumina;
  ctx.fillRect(x, y, lat, 3);
  ctx.fillStyle = umbra;
  ctx.fillRect(x + lat - 4, y, 4, inal);
  ctx.fillRect(x, y + inal - 4, lat, 4);
}

function actualizeaza(dt) {
  if (dt > 0.05) { dt = 0.05; }
  minge.vy = minge.vy + GRAVITATIE * dt;
  minge.y = minge.y + minge.vy * dt;
  minge.x = minge.x + minge.vx * dt;

  if (minge.y + minge.raza > PODEA) {
    minge.y = PODEA - minge.raza;
    minge.vy = -Math.abs(minge.vy) * PIERDERE;
  }
  if (minge.x < minge.raza || minge.x > LATIME - minge.raza) {
    minge.vx = -minge.vx;
    minge.x = Math.min(LATIME - minge.raza, Math.max(minge.raza, minge.x));
  }
}

const preferaFaraMiscare = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let ruleaza = !preferaFaraMiscare;
let timpAnterior = null;

function cadru(timp) {
  if (timpAnterior === null) { timpAnterior = timp; }
  const dt = (timp - timpAnterior) / 1000;
  timpAnterior = timp;
  if (ruleaza) { actualizeaza(dt); }
  deseneaza();
  requestAnimationFrame(cadru);
}

document.querySelector("#pauza").textContent = ruleaza ? "Oprește" : "Pornește";
requestAnimationFrame(cadru);

document.querySelector("#pauza").addEventListener("click", function () {
  ruleaza = !ruleaza;
  timpAnterior = null;
  document.querySelector("#pauza").textContent = ruleaza ? "Oprește" : "Pornește";
});

document.querySelector("#sus").addEventListener("click", function () {
  minge.vy = -420;
});

document.querySelector("#culoare").addEventListener("click", function () {
  numarCuloare = (numarCuloare + 1) % culori.length;
});
