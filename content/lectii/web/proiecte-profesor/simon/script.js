const butoane = document.querySelectorAll(".culoare");
let secventa = [];
let pozitie = 0;
let acceptaApasari = false;
let record = Number(localStorage.getItem("recordSimon")) || 0;
document.querySelector("#record").textContent = record;

function pauza(milisecunde) {
  return new Promise(function (gata) {
    setTimeout(gata, milisecunde);
  });
}

function aprinde(numar) { butoane[numar].classList.add("aprins"); }
function stinge(numar) { butoane[numar].classList.remove("aprins"); }

function adaugaPas() {
  const nou = Math.floor(Math.random() * 4);
  secventa.push(nou);
  document.querySelector("#runda").textContent = secventa.length;
}

async function arataSecventa() {
  acceptaApasari = false;
  document.querySelector("#mesaj").textContent = "Privește.";
  await pauza(800);
  for (const numar of secventa) {
    aprinde(numar);
    await pauza(600);
    stinge(numar);
    await pauza(300);
  }
  pozitie = 0;
  acceptaApasari = true;
  document.querySelector("#mesaj").textContent = "Acum tu.";
}

function terminaJocul() {
  acceptaApasari = false;
  const runda = secventa.length - 1;
  if (runda > record) {
    record = runda;
    localStorage.setItem("recordSimon", String(record));
    document.querySelector("#record").textContent = record;
  }
  document.querySelector("#mesaj").textContent = "Runda " + runda + ". Mai încercăm?";
  document.querySelector("#start").disabled = false;
}

function apasaCuloare(numar) {
  if (!acceptaApasari) { return; }
  aprinde(numar);
  setTimeout(function () { stinge(numar); }, 300);
  if (numar !== secventa[pozitie]) {
    terminaJocul();
    return;
  }
  pozitie = pozitie + 1;
  if (pozitie === secventa.length) {
    acceptaApasari = false;
    setTimeout(function () {
      adaugaPas();
      arataSecventa();
    }, 600);
  }
}

butoane.forEach(function (buton) {
  buton.addEventListener("click", function () {
    apasaCuloare(Number(buton.dataset.numar));
  });
});

document.querySelector("#start").addEventListener("click", function () {
  secventa = [];
  document.querySelector("#start").disabled = true;
  adaugaPas();
  arataSecventa();
});
