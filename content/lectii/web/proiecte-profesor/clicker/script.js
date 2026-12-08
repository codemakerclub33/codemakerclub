const upgradeuri = [
  { nume: "Mănușă", descriere: "+1 la fiecare clic", pretStart: 10, crestere: 1.5, tip: "clic", valoare: 1, cumparate: 0 },
  { nume: "Ajutor", descriere: "+1 pe secundă", pretStart: 25, crestere: 1.5, tip: "secunda", valoare: 1, cumparate: 0 },
  { nume: "Atelier", descriere: "+5 pe secundă", pretStart: 150, crestere: 1.6, tip: "secunda", valoare: 5, cumparate: 0 }
];

let monede = 0;

function pretUpgrade(upgrade) {
  return Math.floor(upgrade.pretStart * Math.pow(upgrade.crestere, upgrade.cumparate));
}

function calculeazaPerClic() {
  let total = 1;
  for (const upgrade of upgradeuri) {
    if (upgrade.tip === "clic") {
      total = total + upgrade.valoare * upgrade.cumparate;
    }
  }
  return total;
}

function calculeazaPerSecunda() {
  let total = 0;
  for (const upgrade of upgradeuri) {
    if (upgrade.tip === "secunda") {
      total = total + upgrade.valoare * upgrade.cumparate;
    }
  }
  return total;
}

const zona = document.querySelector("#upgradeuri");
const elMonede = document.querySelector("#monede");
const butoaneUpgrade = [];

function actualizeaza() {
  elMonede.textContent = monede;
  document.querySelector("#perClic").textContent = calculeazaPerClic();
  document.querySelector("#perSecunda").textContent = calculeazaPerSecunda();
  butoaneUpgrade.forEach(function (buton, index) {
    const upgrade = upgradeuri[index];
    buton.textContent = upgrade.nume + " — " + upgrade.descriere + " (" + pretUpgrade(upgrade) + ")";
  });
}

function salveaza() {
  const date = {
    monede: monede,
    cumparate: upgradeuri.map(function (upgrade) { return upgrade.cumparate; })
  };
  localStorage.setItem("clickerSalvare", JSON.stringify(date));
}

function incarca() {
  const text = localStorage.getItem("clickerSalvare");
  if (text === null) { return; }
  let date;
  try {
    date = JSON.parse(text);
  } catch (eroare) {
    return;
  }
  if (date === null || typeof date.monede !== "number" || !Array.isArray(date.cumparate)) { return; }
  monede = date.monede;
  date.cumparate.forEach(function (numar, index) {
    if (upgradeuri[index] !== undefined && typeof numar === "number") {
      upgradeuri[index].cumparate = numar;
    }
  });
}

function cumpara(numar) {
  const upgrade = upgradeuri[numar];
  const pret = pretUpgrade(upgrade);
  if (monede < pret) {
    document.querySelector("#mesaj").textContent = "Nu ai destule monede.";
    return;
  }
  monede = monede - pret;
  upgrade.cumparate = upgrade.cumparate + 1;
  document.querySelector("#mesaj").textContent = "";
  actualizeaza();
  salveaza();
}

upgradeuri.forEach(function (upgrade, index) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.addEventListener("click", function () { cumpara(index); });
  zona.appendChild(buton);
  butoaneUpgrade.push(buton);
});

incarca();
actualizeaza();

document.querySelector("#moneda").addEventListener("click", function () {
  monede = monede + calculeazaPerClic();
  document.querySelector("#mesaj").textContent = "";
  actualizeaza();
  salveaza();
});

setInterval(function () {
  monede = monede + calculeazaPerSecunda();
  actualizeaza();
  salveaza();
}, 1000);

document.querySelector("#reset").addEventListener("click", function () {
  monede = 0;
  for (const upgrade of upgradeuri) { upgrade.cumparate = 0; }
  salveaza();
  actualizeaza();
  document.querySelector("#mesaj").textContent = "";
});
