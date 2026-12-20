# LECȚIA 7 — Dino în deșert I: personaj și salt
### Același salt, pe orice calculator
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Personajul tău stă pe nisip. La apăsare **sare** și revine jos. Solul se deplasează, ca și cum ar alerga. Azi nu există obstacole: învățăm saltul. Mâine vin cactușii.  
> Proiect: **„Dino în deșert”** · folder: `Prenume_Nume_W6_L7` (ex. `Ana_Pop_W6_L7`)

---

## Ce facem azi
La finalul orei personajul sare o dată la fiecare apăsare, nu poate sări din aer și solul se mișcă doar cât timp jocul este pornit.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Personajul este un alergător prietenos. Nu lovește pe nimeni.  
- Poți alege un dinozaur, un cangur sau un robot. Desenul este din forme simple.  
- Mișcarea redusă pornește jocul oprit, ca la minge.  
- Spațiul și un buton fac același salt.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Pânza și starea (**Exemplul 1**) |
| 15–40 | Personajul și solul (**Exemplul 2**) |
| 40–70 | Saltul (**Exemplul 3**) |
| 70–100 | Cadrul și tastele (**Exemplul 4**) |
| 100–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `dino.peSol` | Adevărat doar când stă jos | fără salt dublu |
| `VITEZA_SALT` | Viteza în sus, număr negativ pe pânză | `-750` înseamnă în sus |
| `GRAVITATIE` | Trage înapoi spre sol | 2400 pixeli pe secundă² |
| `distantaParcursa % 40` | Repetă dungile nisipului | solul pare că fuge |

---

## 1. Starea

### Exemplul 1 — Unde este personajul

```javascript
const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const SOL = 180;
const GRAVITATIE = 2400;
const VITEZA_SALT = 750;
const VITEZA = 300;

const dino = { x: 40, y: SOL - 48, latime: 36, inaltime: 48, vy: 0, peSol: true };
let stare = "asteptare";
let distantaParcursa = 0;
let timpAnterior = null;
```

`y` crește în jos. Solul este linia `SOL`. Personajul stă cu picioarele pe ea: `y + inaltime === SOL`.

**Încearcă tu (10 min)**  
- [ ] Pânză 640×240, un buton „Sari” și un paragraf pentru mesaj

---

## 2. Desenul

### Exemplul 2 — Forme, nu o poză luată de pe internet

```javascript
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

function deseneazaDino() {
  ctx.fillStyle = "#2a9d8f";
  ctx.fillRect(dino.x, dino.y, dino.latime, dino.inaltime);
}

function deseneaza() {
  ctx.fillStyle = "#f4e1c1";
  ctx.fillRect(0, 0, LATIME, INALTIME);
  deseneazaSol();
  deseneazaDino();
}
```

Poți schimba dreptunghiul într-un corp cu cap, tot din `fillRect`. Nu descărca imagini.

**Încearcă tu (20 min)**  
- [ ] Se văd cerul, nisipul și personajul  
- [ ] Personajul are o culoare aleasă de tine

---

## 3. Saltul

### Exemplul 3 — Doar de pe sol

```javascript
function sari() {
  if (stare !== "alearga" || !dino.peSol) { return; }
  dino.vy = -VITEZA_SALT;
  dino.peSol = false;
}

function actualizeaza(dt) {
  if (dt > 0.05) { dt = 0.05; }
  distantaParcursa = distantaParcursa + VITEZA * dt;
  dino.vy = dino.vy + GRAVITATIE * dt;
  dino.y = dino.y + dino.vy * dt;
  if (dino.y + dino.inaltime >= SOL) {
    dino.y = SOL - dino.inaltime;
    dino.vy = 0;
    dino.peSol = true;
  }
}
```

Dacă lași saltul și din aer, personajul zboară. `peSol` oprește asta.

**Încearcă tu (20 min)**  
- [ ] Din consolă, `stare = "alearga"; sari();` pregătește saltul  
- [ ] Un al doilea `sari()` imediat nu schimbă nimic, pentru că nu mai este pe sol

---

## 4. Pornirea

### Exemplul 4 — Spațiu sau buton

```javascript
function cadru(timp) {
  if (timpAnterior === null) { timpAnterior = timp; }
  const dt = (timp - timpAnterior) / 1000;
  timpAnterior = timp;
  if (stare === "alearga") { actualizeaza(dt); }
  deseneaza();
  requestAnimationFrame(cadru);
}

function porneste() {
  if (stare === "alearga") { return; }
  stare = "alearga";
  timpAnterior = null;
  document.querySelector("#mesaj").textContent = "Spațiu sau butonul Sari.";
}

document.querySelector("#sari").addEventListener("click", function () {
  if (stare === "asteptare") { porneste(); }
  sari();
});

document.addEventListener("keydown", function (eveniment) {
  if (eveniment.code === "Space") {
    eveniment.preventDefault();
    if (stare === "asteptare") { porneste(); }
    sari();
  }
});

const preferaFaraMiscare = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!preferaFaraMiscare) { porneste(); }
requestAnimationFrame(cadru);
deseneaza();
```

`preventDefault` pe Spațiu oprește pagina să sară în jos.

**Încearcă tu (20 min)**  
- [ ] Personajul sare și aterizează pe aceeași linie  
- [ ] Ținutul tastei nu îl ține în aer: fiecare salt nou așteaptă solul  
- [ ] Cu mișcare redusă, jocul așteaptă primul clic

---

## De făcut azi — „Personaj și salt”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un personaj desenat de tine sare și revine pe sol. |
| **Complet** | Minim + fără salt dublu, sol care se deplasează, Spațiu și buton, `dt`, și respect pentru mișcarea redusă. |

### Exercițiul A — Saltul (obligatoriu)
`Prenume_Nume_W6_L7` arată saltul. Păstrează folderul: mâine adăugăm cactușii în el.

### Exercițiul B — Îl faci al tău
Schimbă forma personajului cu încă două `fillRect`. Nu îi schimba `latime` și `inaltime` folosite la sol: mâine ele intră în ciocnire.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function sari() {
  dino.vy = VITEZA_SALT;
  dino.peSol = true;
}
dino.y = dino.y + dino.vy;
```

### Exercițiul D — Explică cu cuvintele tale
De ce viteza de salt este negativă? La ce folosește `peSol`? De ce folosim `dt`?

**Gata când:**  
- [ ] Personajul nu trece prin sol  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] O tasta săgeată jos, ținută pe sol, micșorează `inaltime` la jumătate. La eliberare revine  
- [ ] Desenează un soare care nu se mișcă odată cu nisipul  
- [ ] Schimbă `VITEZA_SALT` și notează dacă saltul este mai înalt

---

## Greșeli frecvente
1. **Viteză pozitivă la salt**: personajul intră în pământ.  
2. **Lipsește `peSol`**, deci salturile se adună.  
3. **`y` nu este pus înapoi pe sol**, iar personajul se scufundă.  
4. **Spațiul derulează pagina.**

## Recapitulare pe scurt
1. Pe pânză, în sus înseamnă viteză negativă.  
2. Gravitația adaugă viteză pozitivă.  
3. Solul oprește căderea și permite un salt nou.  
4. `dt` păstrează același salt pe calculatoare diferite.  
5. Mâine dreptunghiul personajului se lovește de cactuși.

## Quiz scurt
1. De ce `VITEZA_SALT` se pune cu minus?  
2. Ce oprește saltul din aer?  
3. Ce face `distantaParcursa % 40`?  
4. De ce `preventDefault` la Spațiu?

## Temă
Măsoară, numărând cu vocea, cât stă personajul în aer. Schimbă `VITEZA_SALT` la 600 și apoi la 900. Notează care salt ține mai mult. Păstrează la final 750, ca lecția de mâine să se potrivească.

## Ce urmează — Lecția 8
Cactuși, ciocnire și sfârșit de joc. Folderul de azi se copiază.

---

## Răspunsuri
- **Quiz scurt:** (1) pe pânză, y crește în jos, deci în sus este minus; (2) `peSol` este fals în aer, iar `sari` se oprește; (3) repetă dungile la fiecare 40 de pixeli; (4) ca pagina să nu coboare când sari.  
- **Exercițiul C:** (1) viteza trebuie negativă; (2) `peSol` devine `false` la salt, nu `true`; (3) lipsește `* dt`.  
- **Bonus:** la `keydown` cu `ArrowDown` schimbi înălțimea doar dacă `peSol` este adevărat și ții minte înălțimea veche.
