# LECȚIA 2 — Clicker: monede, upgrade-uri și salvare automată
### Liste de obiecte și salvare
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Azi faci un **clicker**: apeși pe un obiect și câștigi. Apoi cumperi ajutoare. Unele măresc câștigul la clic, altele lucrează singure, în fiecare secundă. Jocul se **salvează** în browser.  
> Proiect: **„Clickerul meu”** · folder: `Prenume_Nume_W6_L2` (ex. `Ana_Pop_W6_L2`)

---

## Ce facem azi
La finalul orei ai un buton mare, trei îmbunătățiri cu preț care crește și o salvare care rămâne după ce închizi pagina. Obiectul pe care apeși și numele îmbunătățirilor sunt ale tale.

Datele stau într-o listă de obiecte. Dacă adaugi un obiect nou, pagina îl arată singură.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Nu este un joc cu bani adevărați. „Monedele” sunt puncte.  
- Nu cerem nume, cont sau parolă. Salvarea este un număr și o listă scurtă, doar în browserul tău.  
- Butonul se apasă când vrei tu. Nu clipește.  
- Pauză la 20–30 de minute.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Pagina (**Exemplul 1**) |
| 15–35 | Lista de îmbunătățiri (**Exemplul 2**) |
| 35–60 | Preț, clic și pe secundă (**Exemplul 3**) |
| 60–85 | Butoanele de cumpărare (**Exemplul 4**) |
| 85–110 | Salvarea (**Exemplul 5**) |
| 110–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `Math.pow(1.5, n)` | 1,5 la puterea n | prețul crește |
| `JSON.stringify(date)` | Transformă un obiect în text | ca să îl salvăm |
| `JSON.parse(text)` | Transformă textul înapoi în obiect | la încărcare |
| `localStorage` cheia `clickerSalvare` | Ține minte monedele și cumpărăturile | doar în browserul tău |

---

## 1. Pagina

### Exemplul 1 — Ce se vede

```html
<main class="joc">
  <h1>Clicker</h1>
  <p>Monede: <strong id="monede">0</strong></p>
  <p>Pe clic: <strong id="perClic">1</strong> · Pe secundă: <strong id="perSecunda">0</strong></p>
  <button id="moneda" type="button" aria-label="Câștigă o monedă">⭐</button>
  <div id="upgradeuri"></div>
  <button id="reset" type="button">Începe de la zero</button>
  <p id="mesaj" role="status"></p>
</main>
```

Pune emoticoana ta pe buton. Stilul: butonul mare, cel puțin 48 px, și un rând pentru fiecare îmbunătățire.

**Încearcă tu (12 min)**  
- [ ] Pagina se deschide, cu butonul și „0” monede

---

## 2. Datele

### Exemplul 2 — O listă de obiecte

```javascript
const upgradeuri = [
  { nume: "Mănușă", descriere: "+1 la fiecare clic", pretStart: 10, crestere: 1.5, tip: "clic", valoare: 1, cumparate: 0 },
  { nume: "Ajutor", descriere: "+1 pe secundă", pretStart: 25, crestere: 1.5, tip: "secunda", valoare: 1, cumparate: 0 },
  { nume: "Atelier", descriere: "+5 pe secundă", pretStart: 150, crestere: 1.6, tip: "secunda", valoare: 5, cumparate: 0 }
];
```

Schimbă numele, ca să fie ale tale. Între obiecte pui virgulă. După ultimul, nu.

**Încearcă tu (10 min)**  
- [ ] Lista are trei obiecte, fiecare cu `tip` `"clic"` sau `"secunda"`

---

## 3. Calculele

### Exemplul 3 — Preț, pe clic, pe secundă

```javascript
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
```

Prima cumpărare costă `pretStart`, pentru că `Math.pow(crestere, 0)` este 1. A doua costă mai mult.

**Încearcă tu (15 min)**  
- [ ] În consolă, `pretUpgrade(upgradeuri[0])` dă 10 înainte de cumpărare

---

## 4. Cumpărarea

### Exemplul 4 — Butoane făcute din listă

```javascript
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

function cumpara(numar) {
  const upgrade = upgradeuri[numar];
  const pret = pretUpgrade(upgrade);
  if (monede < pret) {
    document.querySelector("#mesaj").textContent = "Nu ai destule monede.";
    return;
  }
  monede = monede - pret;
  upgrade.cumparate = upgrade.cumparate + 1;
  actualizeaza();
}

upgradeuri.forEach(function (upgrade, index) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.addEventListener("click", function () { cumpara(index); });
  zona.appendChild(buton);
  butoaneUpgrade.push(buton);
});
actualizeaza();

document.querySelector("#moneda").addEventListener("click", function () {
  monede = monede + calculeazaPerClic();
  actualizeaza();
});

setInterval(function () {
  monede = monede + calculeazaPerSecunda();
  actualizeaza();
}, 1000);
```

`forEach` dă și obiectul, și poziția lui. Butonul cumpără poziția aceea.

**Încearcă tu (20 min)**  
- [ ] Un clic adaugă 1. După mănușă, un clic adaugă 2  
- [ ] Nu poți cumpăra dacă nu ai destule monede  
- [ ] Textul butonului arată și prețul curent. Actualizează-l în `actualizeaza`

---

## 5. Salvarea

### Exemplul 5 — Scriem și citim cu grijă

```javascript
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

incarca();
actualizeaza();

document.querySelector("#reset").addEventListener("click", function () {
  monede = 0;
  for (const upgrade of upgradeuri) { upgrade.cumparate = 0; }
  salveaza();
  actualizeaza();
});
```

`JSON.stringify` face text. `JSON.parse` îl citește înapoi. Dacă textul este stricat, verificarea oprește încărcarea, ca jocul să nu pornească cu date ciudate.

Apoi apelează `salveaza()` în trei locuri: la sfârșitul lui `cumpara`, după ce clic-ul adaugă monede și la sfârșitul ceasului de o secundă.

**Încearcă tu (15 min)**  
- [ ] Reîncarci pagina și monedele rămân  
- [ ] „Începe de la zero” șterge progresul

---

## De făcut azi — „Clickerul meu”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un clic adaugă monede. O îmbunătățire se poate cumpăra și schimbă câștigul. |
| **Complet** | Minim + trei îmbunătățiri dintr-o listă, preț care crește, câștig pe secundă, salvare `clickerSalvare` și buton de reset. |

### Exercițiul A — Jocul (obligatoriu)
`Prenume_Nume_W6_L2` merge după reîncărcare.

### Exercițiul B — Îl faci al tău
Schimbă emoticoana și numele unei îmbunătățiri. Adaugă un al patrulea obiect în listă, fără să copiezi alte funcții.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function pretUpgrade(upgrade) {
  return upgrade.pretStart * upgrade.crestere * upgrade.cumparate;
}
function cumpara(numar) {
  if (monede < pretUpgrade(upgradeuri[numar])) {
    monede = monede - pretUpgrade(upgradeuri[numar]);
  }
}
localStorage.setItem("clickerSalvare", { monede: monede });
```

### Exercițiul D — Explică cu cuvintele tale
De ce ținem îmbunătățirile într-o listă? Ce face `JSON.stringify`? De ce verificăm datele la încărcare?

**Gata când:**  
- [ ] Salvare și reset merg  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Butonul de cumpărare se dezactivează când nu ai destule monede  
- [ ] Afișează de câte ori ai cumpărat fiecare îmbunătățire  
- [ ] O îmbunătățire nouă dă +1 pe clic și +1 pe secundă. Cum o scrii în listă?

---

## Greșeli frecvente
1. **Virgulă lipsă** între obiecte.  
2. **Prețul nu crește** pentru că `cumparate` rămâne 0.  
3. **Salvezi obiectul**, nu textul. `localStorage` primește text, deci `JSON.stringify`.  
4. **`JSON.parse` pe `null`** crapă. Verifici întâi dacă există salvare.  
5. **Ceasul de o secundă** adaugă și când pe secundă este 0. Este în regulă, dar nu uita `actualizeaza`.

## Recapitulare pe scurt
1. O listă de obiecte descrie îmbunătățirile.  
2. Prețul crește cu `Math.pow`.  
3. Clicul și secunda se calculează din listă.  
4. `JSON.stringify` și `JSON.parse` salvează și citesc.  
5. Datele citite se verifică înainte de folosire.

## Quiz scurt
1. Ce dă `Math.pow(1.5, 0)`?  
2. De ce folosim `JSON.stringify`?  
3. Ce se salvează în `clickerSalvare`?  
4. Ce se întâmplă dacă încerci să cumperi fără destule monede?

## Temă
Joacă cinci minute, închide pagina și deschide-o din nou. Notează într-un comentariu ce a rămas salvat și ce nu. Adaugă o îmbunătățire cu numele tău de joc, nu cu numele tău real.

## Ce urmează — Lecția 3
**Simon spune**: calculatorul arată o ordine de culori, iar tu o repeți. Ordinea se lungește cu câte un pas.

---

## Răspunsuri
- **Quiz scurt:** (1) 1; (2) ca să transformăm obiectul în text, singurul fel pe care îl poate ține `localStorage`; (3) numărul de monede și câte exemplare are fiecare îmbunătățire; (4) nu se scade nimic și apare un mesaj.  
- **Exercițiul C:** (1) prețul se înmulțește cu `Math.pow(crestere, cumparate)`, nu cu `cumparate`; (2) condiția este pe dos: cumperi când `monede >= pret`, apoi scazi; (3) obiectul trebuie trecut prin `JSON.stringify`.  
- **Exercițiul D:** lista lasă pagina să deseneze singură butoanele; `stringify` face text; verificarea oprește o salvare stricată.  
- **Bonus:** în `actualizeaza` pui `buton.disabled = monede < pret`; un text cu `cumparate`; un obiect poate avea un singur `tip`, deci pentru ambele efecte adaugi două obiecte sau verifici un al treilea tip în ambele funcții de calcul.
