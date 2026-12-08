const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const SOL = INALTIME - 50;
const GRAVITATIE = 1500;
const VITEZA_BATAIE = 420;
const VITEZA_TEVI = 160;
const LATIME_TEAVA = 60;
const SPATIU = 160;

const pasare = { x: 80, y: 180, raza: 14, vy: 0 };
let stare = "asteptare";
let timpAnterior = null;
let tevi = [];
let distantaPanaLaTeava = 0;
let scor = 0;
let record = Number(localStorage.getItem("recordPasare")) || 0;
document.querySelector("#record").textContent = record;

function bloc(x, y, lat, inal, fata, umbra, lumina) {
  ctx.fillStyle = fata;
  ctx.fillRect(x, y, lat, inal);
  ctx.fillStyle = lumina;
  ctx.fillRect(x, y, lat, 2);
  ctx.fillStyle = umbra;
  ctx.fillRect(x + lat - 2, y, 2, inal);
  ctx.fillRect(x, y + inal - 2, lat, 2);
}

function deseneazaPasare() {
  const x = pasare.x;
  const y = pasare.y;
  const aripa = pasare.vy < 0 ? -5 : 3;
  bloc(x - 12, y - 4, 16, 10, "#f4a261", "#c46b2a", "#ffe8c2");
  bloc(x + 2, y - 12, 10, 10, "#f4a261", "#c46b2a", "#ffe8c2");
  bloc(x + 10, y - 6, 6, 4, "#e76f51", "#9b3a2a", "#ffb4a2");
  bloc(x - 4, y + aripa, 8, 5, "#e09a4f", "#a86b2a", "#ffe8c2");
  ctx.fillStyle = "#f4f7f2";
  ctx.fillRect(x + 6, y - 9, 4, 4);
  ctx.fillStyle = "#1b2830";
  ctx.fillRect(x + 8, y - 7, 2, 2);
}

function bateAripile() {
  if (stare !== "zboara") { return; }
  pasare.vy = -VITEZA_BATAIE;
}

function miscaPasare(dt) {
  pasare.vy = pasare.vy + GRAVITATIE * dt;
  pasare.y = pasare.y + pasare.vy * dt;
  if (pasare.y - pasare.raza < 0 || pasare.y + pasare.raza > SOL) {
    terminaJocul();
  }
}

function adaugaTeava() {
  const margine = 40;
  const centru = margine + SPATIU / 2 + Math.random() * (SOL - SPATIU - margine * 2);
  tevi.push({ x: LATIME, centru: centru, trecut: false });
}

function miscaTevi(dt) {
  distantaPanaLaTeava = distantaPanaLaTeava - VITEZA_TEVI * dt;
  if (distantaPanaLaTeava <= 0) {
    adaugaTeava();
    distantaPanaLaTeava = 230;
  }
  for (const teava of tevi) {
    teava.x = teava.x - VITEZA_TEVI * dt;
  }
  tevi = tevi.filter(function (teava) { return teava.x + LATIME_TEAVA > 0; });
}

function cercLovesteDreptunghi(cx, cy, raza, rx, ry, rl, ri) {
  const px = Math.min(rx + rl, Math.max(cx, rx));
  const py = Math.min(ry + ri, Math.max(cy, ry));
  const dx = cx - px;
  const dy = cy - py;
  return dx * dx + dy * dy < raza * raza;
}

function seCiocneste(teava) {
  const sus = teava.centru - SPATIU / 2;
  const jos = teava.centru + SPATIU / 2;
  const lovesteSus = cercLovesteDreptunghi(pasare.x, pasare.y, pasare.raza, teava.x, 0, LATIME_TEAVA, sus);
  const lovesteJos = cercLovesteDreptunghi(pasare.x, pasare.y, pasare.raza, teava.x, jos, LATIME_TEAVA, SOL - jos);
  return lovesteSus || lovesteJos;
}

function numaraScor() {
  for (const teava of tevi) {
    if (!teava.trecut && teava.x + LATIME_TEAVA < pasare.x) {
      teava.trecut = true;
      scor = scor + 1;
      document.querySelector("#scor").textContent = scor;
    }
  }
}

function terminaJocul() {
  if (stare === "gata") { return; }
  stare = "gata";
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordPasare", String(record));
    document.querySelector("#record").textContent = record;
  }
  document.querySelector("#mesaj").textContent = "Scor " + scor + ". Record " + record + ". Apasă ca să reiei.";
}

function deseneazaTeava(teava) {
  const sus = teava.centru - SPATIU / 2;
  const jos = teava.centru + SPATIU / 2;
  if (sus > 0) bloc(teava.x, 0, LATIME_TEAVA, sus, "#2d6a4f", "#1b4332", "#52b788");
  if (SOL - jos > 0) bloc(teava.x, jos, LATIME_TEAVA, SOL - jos, "#2d6a4f", "#1b4332", "#52b788");
}

function deseneaza() {
  ctx.fillStyle = "#90e0ef";
  ctx.fillRect(0, 0, LATIME, INALTIME);
  ctx.fillStyle = "#2d6a4f";
  ctx.fillRect(0, SOL, LATIME, INALTIME - SOL);
  for (const teava of tevi) { deseneazaTeava(teava); }
  deseneazaPasare();
}

function actualizeaza(dt) {
  if (dt > 0.05) { dt = 0.05; }
  miscaPasare(dt);
  if (stare !== "zboara") { return; }
  miscaTevi(dt);
  for (const teava of tevi) {
    if (seCiocneste(teava)) { terminaJocul(); return; }
  }
  numaraScor();
}

function pornesteDinNou() {
  tevi = [];
  distantaPanaLaTeava = 0;
  scor = 0;
  document.querySelector("#scor").textContent = "0";
  pasare.y = 180;
  pasare.vy = 0;
  stare = "zboara";
  timpAnterior = null;
  document.querySelector("#mesaj").textContent = "Ține pasărea între țevi.";
}

function cadru(timp) {
  if (timpAnterior === null) { timpAnterior = timp; }
  const dt = (timp - timpAnterior) / 1000;
  timpAnterior = timp;
  if (stare === "zboara") { actualizeaza(dt); }
  deseneaza();
  requestAnimationFrame(cadru);
}

function laZbor() {
  if (stare !== "zboara") { pornesteDinNou(); }
  bateAripile();
}

document.querySelector("#zboara").addEventListener("click", laZbor);
panza.addEventListener("click", laZbor);
document.addEventListener("keydown", function (eveniment) {
  if (eveniment.code !== "Space") { return; }
  eveniment.preventDefault();
  laZbor();
});

requestAnimationFrame(cadru);
