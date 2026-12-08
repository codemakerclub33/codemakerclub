const NR_VIZUINI = 9;
const DURATA = 30;
const grila = document.querySelector("#grila");
const elScor = document.querySelector("#scor");
const elTimp = document.querySelector("#timp");
const elRecord = document.querySelector("#record");
const butonStart = document.querySelector("#start");
const mesaj = document.querySelector("#mesaj");
const vizuini = [];

let scor = 0;
let timpRamas = DURATA;
let joculMerge = false;
let pozitieMonstru = -1;
let ceasTimp = null;
let ceasMonstru = null;
let record = Number(localStorage.getItem("recordMonstri")) || 0;
elRecord.textContent = record;

for (let i = 0; i < NR_VIZUINI; i++) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.className = "vizuina";
  buton.setAttribute("aria-label", "Vizuină " + (i + 1));
  buton.innerHTML = '<span class="sprite" aria-hidden="true"></span>';
  buton.addEventListener("click", function () { apasaVizuina(i); });
  grila.appendChild(buton);
  vizuini.push(buton);
}

function ascundeMonstru() {
  if (pozitieMonstru !== -1) {
    vizuini[pozitieMonstru].classList.remove("monstru");
    pozitieMonstru = -1;
  }
}

function arataMonstru() {
  ascundeMonstru();
  pozitieMonstru = Math.floor(Math.random() * NR_VIZUINI);
  vizuini[pozitieMonstru].classList.add("monstru");
}

function apasaVizuina(numar) {
  if (joculMerge && numar === pozitieMonstru) {
    scor = scor + 1;
    elScor.textContent = scor;
    ascundeMonstru();
  }
}

function pornesteJocul() {
  if (joculMerge) { return; }
  scor = 0;
  timpRamas = DURATA;
  joculMerge = true;
  elScor.textContent = "0";
  elTimp.textContent = String(DURATA);
  mesaj.textContent = "";
  butonStart.disabled = true;
  arataMonstru();
  ceasMonstru = setInterval(arataMonstru, 800);
  ceasTimp = setInterval(trecePeSecunda, 1000);
}

function trecePeSecunda() {
  timpRamas = timpRamas - 1;
  elTimp.textContent = timpRamas;
  if (timpRamas <= 0) { terminaJocul(); }
}

function terminaJocul() {
  joculMerge = false;
  clearInterval(ceasMonstru);
  clearInterval(ceasTimp);
  ascundeMonstru();
  butonStart.disabled = false;
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordMonstri", String(record));
    elRecord.textContent = record;
    mesaj.textContent = "Record nou: " + scor;
  } else {
    mesaj.textContent = "Scor: " + scor;
  }
}

butonStart.addEventListener("click", pornesteJocul);
