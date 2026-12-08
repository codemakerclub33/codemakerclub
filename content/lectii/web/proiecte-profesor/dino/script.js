const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const SOL = 180;
const GRAVITATIE = 2400;
const VITEZA_SALT = 750;
const elScor = document.querySelector("#scor");
const elRecord = document.querySelector("#record");
const mesaj = document.querySelector("#mesaj");

const dino = { x: 40, y: SOL - 48, latime: 36, inaltime: 48, vy: 0, peSol: true };
let stare = "asteptare";
let distantaParcursa = 0;
let timpAnterior = null;
let cactusi = [];
let distantaPanaLaCactus = 400;
let viteza = 300;
let scor = 0;
let record = Number(localStorage.getItem("recordDino")) || 0;
elRecord.textContent = record;

function deseneazaSol() {
  ctx.fillStyle = "#e9c46a";
  ctx.fillRect(0, SOL, LATIME, INALTIME - SOL);
  ctx.strokeStyle = "#ca6702";
  const mutare = distantaParcursa % 40;
  for (let x = -mutare; x < LATIME; x = x + 40) {
    ctx.beginPath();
    ctx.moveTo(x, SOL);
    ctx.lineTo(x + 20, SOL + 8);
    ctx.stroke();
  }
}

function bloc(x, y, lat, inal, fata, umbra, lumina) {
  ctx.fillStyle = fata;
  ctx.fillRect(x, y, lat, inal);
  const muchie = 2;
  ctx.fillStyle = lumina;
  ctx.fillRect(x, y, lat, muchie);
  ctx.fillStyle = umbra;
  ctx.fillRect(x + lat - muchie, y, muchie, inal);
  ctx.fillRect(x, y + inal - muchie, lat, muchie);
}

function deseneazaDino() {
  const x = dino.x;
  const y = dino.y;
  let stanga = 0;
  let dreapta = 0;
  if (!dino.peSol) {
    stanga = 6;
    dreapta = 6;
  } else if (stare === "alearga") {
    if (Math.floor(distantaParcursa / 20) % 2 === 0) stanga = 8;
    else dreapta = 8;
  }

  bloc(x - 6, y + 22, 10, 8, "#4f8f3a", "#2d5a22", "#8ed066");
  bloc(x + 4, y + 16, 24, 16, "#3f7d32", "#24521c", "#6aaa48");
  bloc(x + 8, y + 32 - stanga, 8, 16, "#2f6b28", "#1d4318", "#5a9440");
  bloc(x + 20, y + 32 - dreapta, 8, 16, "#2f6b28", "#1d4318", "#5a9440");
  bloc(x + 14, y, 18, 18, "#57a03d", "#2f6b28", "#a4e07a");
  bloc(x + 30, y + 8, 10, 8, "#6aaa48", "#3f7d32", "#c6ee9a");
  ctx.fillStyle = "#f4f7f2";
  ctx.fillRect(x + 24, y + 4, 6, 6);
  ctx.fillStyle = "#1b2830";
  ctx.fillRect(x + 27, y + 6, 3, 3);
}

function deseneazaCactus(cactus) {
  const x = cactus.x;
  const y = SOL - cactus.inaltime;
  const lat = cactus.latime;
  bloc(x + 6, y, lat - 12, cactus.inaltime, "#3d8c40", "#1d4318", "#8ed066");
  if (cactus.inaltime > 34) {
    bloc(x, y + 8, 8, 8, "#3d8c40", "#1d4318", "#8ed066");
    bloc(x + lat - 8, y + 16, 8, 8, "#3d8c40", "#1d4318", "#8ed066");
  }
}

function deseneaza() {
  ctx.fillStyle = "#f4e1c1";
  ctx.fillRect(0, 0, LATIME, INALTIME);
  deseneazaSol();
  for (const cactus of cactusi) { deseneazaCactus(cactus); }
  deseneazaDino();
}

function adaugaCactus() {
  const inalt = 30 + Math.floor(Math.random() * 30);
  cactusi.push({ x: LATIME, latime: 22, inaltime: inalt });
}

function miscaCactusi(dt) {
  distantaPanaLaCactus = distantaPanaLaCactus - viteza * dt;
  if (distantaPanaLaCactus <= 0) {
    adaugaCactus();
    distantaPanaLaCactus = 280 + Math.random() * 180;
  }
  for (const cactus of cactusi) {
    cactus.x = cactus.x - viteza * dt;
  }
  cactusi = cactusi.filter(function (cactus) { return cactus.x + cactus.latime > 0; });
}

function seCiocnesc(cactus) {
  const margine = 4;
  const stangaDino = dino.x + margine;
  const dreaptaDino = dino.x + dino.latime - margine;
  const susDino = dino.y + margine;
  const josDino = dino.y + dino.inaltime;
  const stangaCactus = cactus.x + 2;
  const dreaptaCactus = cactus.x + cactus.latime - 2;
  const susCactus = SOL - cactus.inaltime;
  return dreaptaDino > stangaCactus &&
    stangaDino < dreaptaCactus &&
    josDino > susCactus &&
    susDino < SOL;
}

function sari() {
  if (stare !== "alearga" || !dino.peSol) { return; }
  dino.vy = -VITEZA_SALT;
  dino.peSol = false;
}

function terminaJocul() {
  stare = "gata";
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordDino", String(record));
    elRecord.textContent = record;
    mesaj.textContent = "Record nou: " + scor + ". Apasă ca să reiei.";
  } else {
    mesaj.textContent = "Scor " + scor + ". Record " + record + ". Apasă ca să reiei.";
  }
}

function pornesteDinNou() {
  cactusi = [];
  distantaPanaLaCactus = 400;
  distantaParcursa = 0;
  viteza = 300;
  scor = 0;
  elScor.textContent = "0";
  dino.y = SOL - dino.inaltime;
  dino.vy = 0;
  dino.peSol = true;
  stare = "alearga";
  timpAnterior = null;
  mesaj.textContent = "Spațiu sau butonul Sari.";
}

function actualizeaza(dt) {
  if (dt > 0.05) { dt = 0.05; }
  viteza = Math.min(520, viteza + 8 * dt);
  distantaParcursa = distantaParcursa + viteza * dt;
  scor = Math.floor(distantaParcursa / 20);
  elScor.textContent = scor;
  miscaCactusi(dt);
  dino.vy = dino.vy + GRAVITATIE * dt;
  dino.y = dino.y + dino.vy * dt;
  if (dino.y + dino.inaltime >= SOL) {
    dino.y = SOL - dino.inaltime;
    dino.vy = 0;
    dino.peSol = true;
  }
  for (const cactus of cactusi) {
    if (seCiocnesc(cactus)) { terminaJocul(); return; }
  }
}

function cadru(timp) {
  if (timpAnterior === null) { timpAnterior = timp; }
  const dt = (timp - timpAnterior) / 1000;
  timpAnterior = timp;
  if (stare === "alearga") { actualizeaza(dt); }
  deseneaza();
  requestAnimationFrame(cadru);
}

function laSalt() {
  if (stare === "gata" || stare === "asteptare") { pornesteDinNou(); return; }
  sari();
}

document.querySelector("#sari").addEventListener("click", laSalt);
document.addEventListener("keydown", function (eveniment) {
  if (eveniment.code !== "Space") { return; }
  eveniment.preventDefault();
  laSalt();
});

const preferaFaraMiscare = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!preferaFaraMiscare) { pornesteDinNou(); }
requestAnimationFrame(cadru);
