const LUNGIME = 5;
const INCERCARI = 6;
const CUVINTE = ["SOARE", "MIERE", "LACUL", "URSUL", "NORUL", "BARCA", "LEMNE", "FRUNZ"];
const azi = new Date();
const numarZi = azi.getFullYear() * 372 + azi.getMonth() * 31 + azi.getDate();
const secret = CUVINTE[numarZi % CUVINTE.length];

const tabla = document.querySelector("#tabla");
const tastatura = document.querySelector("#tastatura");
const mesaj = document.querySelector("#mesaj");
const casute = [];
const taste = {};
let rand = 0;
let coloana = 0;
let joculSaTerminat = false;

for (let r = 0; r < INCERCARI; r++) {
  const linie = document.createElement("div");
  linie.className = "rand";
  const casuteRand = [];
  for (let c = 0; c < LUNGIME; c++) {
    const casuta = document.createElement("div");
    casuta.className = "casuta";
    linie.appendChild(casuta);
    casuteRand.push(casuta);
  }
  tabla.appendChild(linie);
  casute.push(casuteRand);
}

function creazaTasta(valoare, eticheta) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.textContent = eticheta;
  buton.addEventListener("click", function () { apasaTasta(valoare); });
  tastatura.appendChild(buton);
  return buton;
}

for (const litere of ["ABCDEFGHIJ", "KLMNOPQRS", "TUVWXYZ"]) {
  for (const litera of litere) {
    taste[litera] = creazaTasta(litera, litera);
  }
}
creazaTasta("STERGE", "Șterge");
creazaTasta("GATA", "Gata");

function scrieLitera(litera) {
  if (joculSaTerminat || coloana >= LUNGIME) { return; }
  casute[rand][coloana].textContent = litera;
  coloana = coloana + 1;
}

function stergeLitera() {
  if (joculSaTerminat || coloana === 0) { return; }
  coloana = coloana - 1;
  casute[rand][coloana].textContent = "";
}

function evalueaza(incercare) {
  const rezultat = Array(LUNGIME).fill("lipsa");
  const ramase = secret.split("");
  for (let i = 0; i < LUNGIME; i++) {
    if (incercare[i] === secret[i]) {
      rezultat[i] = "corect";
      ramase[i] = null;
    }
  }
  for (let i = 0; i < LUNGIME; i++) {
    if (rezultat[i] !== "corect") {
      const pozitie = ramase.indexOf(incercare[i]);
      if (pozitie !== -1) {
        rezultat[i] = "prezent";
        ramase[pozitie] = null;
      }
    }
  }
  return rezultat;
}

function coloreazaTasta(litera, stare) {
  const tasta = taste[litera];
  if (tasta === undefined) { return; }
  if (tasta.classList.contains("corect")) { return; }
  if (tasta.classList.contains("prezent") && stare === "lipsa") { return; }
  tasta.classList.remove("prezent", "lipsa");
  tasta.classList.add(stare);
}

function trimiteIncercarea() {
  if (joculSaTerminat) { return; }
  if (coloana < LUNGIME) {
    mesaj.textContent = "Cuvântul are 5 litere.";
    return;
  }
  let incercare = "";
  for (const casuta of casute[rand]) {
    incercare = incercare + casuta.textContent;
  }
  const rezultat = evalueaza(incercare);
  for (let i = 0; i < LUNGIME; i++) {
    casute[rand][i].classList.add(rezultat[i]);
    coloreazaTasta(incercare[i], rezultat[i]);
  }
  const aCastigat = rezultat.every(function (stare) { return stare === "corect"; });
  rand = rand + 1;
  coloana = 0;
  if (aCastigat) {
    joculSaTerminat = true;
    mesaj.textContent = "Ai găsit cuvântul.";
  } else if (rand === INCERCARI) {
    joculSaTerminat = true;
    mesaj.textContent = "Cuvântul era " + secret + ".";
  } else {
    mesaj.textContent = "";
  }
}

function apasaTasta(tasta) {
  if (tasta === "STERGE") { stergeLitera(); return; }
  if (tasta === "GATA") { trimiteIncercarea(); return; }
  scrieLitera(tasta);
}

document.addEventListener("keydown", function (eveniment) {
  const tasta = eveniment.key.toUpperCase();
  if (tasta === "BACKSPACE") { stergeLitera(); return; }
  if (tasta === "ENTER") { trimiteIncercarea(); return; }
  if (tasta.length === 1 && tasta >= "A" && tasta <= "Z") { scrieLitera(tasta); }
});
