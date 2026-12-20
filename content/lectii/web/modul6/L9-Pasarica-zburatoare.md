# LECȚIA 9 — Păsărica zburătoare
### Un cerc și două dreptunghiuri
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Păsărica cade mereu. O **bătaie de aripi** o urcă. Prin dreptul ei vin perechi de țevi, cu un spațiu prin care poate trece. Atinge țeava, cerul sau iarba și jocul se oprește. Fiecare spațiu trecut adaugă un punct.  
> Proiect: **„Păsărica zburătoare”** · folder: `Prenume_Nume_W6_L9` (ex. `Ana_Pop_W6_L9`)

---

## Ce facem azi
La finalul orei păsărica se mișcă, țevile vin din dreapta, scorul crește când treci un spațiu, iar recordul rămâne salvat cu cheia `recordPasare`.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Păsărica nu se rănește. Se oprește și poți relua.  
- Spațiul dintre țevi este larg, de 160 px, ca jocul să fie cinstit.  
- Mișcarea redusă pornește jocul oprit.  
- Desenul este din forme. Fără imagini de pe internet.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Păsărica și cerul (**Exemplul 1**) |
| 20–45 | Bătaia de aripi (**Exemplul 2**) |
| 45–75 | Țevile (**Exemplul 3**) |
| 75–100 | Cercul și dreptunghiul (**Exemplul 4**) |
| 100–120 | Scorul și recap |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `VITEZA_BATAIE` | Viteza în sus la o apăsare | număr negativ |
| `spatiu` | Gaura dintre țeava de sus și cea de jos | 160 px |
| punctul cel mai apropiat | Verifică un cerc față de un dreptunghi | distanța până la punct |
| `trecut` | Țeava a fost deja numărată | scorul crește o dată |

---

## 1. Păsărica

### Exemplul 1 — Un cerc care cade

```javascript
const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const SOL = INALTIME - 50;
const GRAVITATIE = 1500;
const VITEZA_BATAIE = 420;

const pasare = { x: 80, y: 180, raza: 14, vy: 0 };
let stare = "asteptare";
let timpAnterior = null;

function deseneazaPasare() {
  ctx.fillStyle = "#f4a261";
  ctx.beginPath();
  ctx.arc(pasare.x, pasare.y, pasare.raza, 0, Math.PI * 2);
  ctx.fill();
}
```

Pânza are 480×360. Poți schimba culoarea păsării.

**Încearcă tu (15 min)**  
- [ ] Se văd cerul, iarba și păsărica

---

## 2. Zborul

### Exemplul 2 — Cade, iar apăsarea o urcă

```javascript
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
```

Spre deosebire de dinozaur, aici poți „sări” și din aer. Asta este regula acestui joc: fiecare apăsare pune aceeași viteză în sus.

**Încearcă tu (15 min)**  
- [ ] Fără apăsare, păsărica ajunge pe iarbă și jocul se oprește  
- [ ] Apăsările o țin sus

---

## 3. Țevile

### Exemplul 3 — Aceeași gaură, alt loc

```javascript
const VITEZA_TEVI = 160;
const LATIME_TEAVA = 60;
const SPATIU = 160;
let tevi = [];
let distantaPanaLaTeava = 0;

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
```

Țeava de sus merge de la 0 până la `centru - SPATIU / 2`. Țeava de jos merge de la `centru + SPATIU / 2` până la `SOL`. Desenează-le cu `fillRect`.

**Încearcă tu (20 min)**  
- [ ] Gaura are mereu aceeași înălțime  
- [ ] Gaura nu iese din cer și nu intră în iarbă

---

## 4. Ciocnirea și scorul

### Exemplul 4 — Cercul nu are colțuri

```javascript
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
```

Punctul `(px, py)` este locul de pe dreptunghi cel mai apropiat de centrul cercului. Dacă distanța este mai mică decât raza, se ating. Comparăm pătratele, ca să nu extragem rădăcina.

```javascript
let scor = 0;
let record = Number(localStorage.getItem("recordPasare")) || 0;

function numaraScor() {
  for (const teava of tevi) {
    if (!teava.trecut && teava.x + LATIME_TEAVA < pasare.x) {
      teava.trecut = true;
      scor = scor + 1;
    }
  }
}

function terminaJocul() {
  if (stare === "gata") { return; }
  stare = "gata";
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordPasare", String(record));
  }
  document.querySelector("#mesaj").textContent = "Scor " + scor + ". Record " + record + ".";
}
```

Cadrul este același ca la minge. `miscaPasare` și `miscaTevi` intră în `actualizeaza`.

```javascript
function deseneazaTeava(teava) {
  const sus = teava.centru - SPATIU / 2;
  const jos = teava.centru + SPATIU / 2;
  ctx.fillStyle = "#2d6a4f";
  ctx.fillRect(teava.x, 0, LATIME_TEAVA, sus);
  ctx.fillRect(teava.x, jos, LATIME_TEAVA, SOL - jos);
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
  pasare.y = 180;
  pasare.vy = 0;
  stare = "zboara";
  timpAnterior = null;
}

function cadru(timp) {
  if (timpAnterior === null) { timpAnterior = timp; }
  const dt = (timp - timpAnterior) / 1000;
  timpAnterior = timp;
  if (stare === "zboara") { actualizeaza(dt); }
  deseneaza();
  requestAnimationFrame(cadru);
}

document.querySelector("#zboara").addEventListener("click", function () {
  if (stare !== "zboara") { pornesteDinNou(); }
  bateAripile();
});
```

`deseneaza` desenează cerul, iarba, țevile și păsărica. Butonul are `id="zboara"`. Același clic poate fi legat și de pânză. Dacă sistemul cere mișcare redusă, nu apela `pornesteDinNou` singur la încărcare.

**Încearcă tu (20 min)**  
- [ ] Trecerea prin gaură adaugă un singur punct  
- [ ] Atingerea țevii oprește jocul o singură dată  
- [ ] Recordul rămâne

---

## De făcut azi — „Păsărica zburătoare”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Păsărica cade, o apăsare o urcă, iar o țeavă vine din dreapta. |
| **Complet** | Minim + perechi cu spațiu de 160 px, ciocnire cerc-dreptunghi, scor numărat o dată, record `recordPasare`, reluare și mișcare redusă. |

### Exercițiul A — Jocul (obligatoriu)
`Prenume_Nume_W6_L9` se poate juca și relua.

### Exercițiul B — Îl faci al tău
Schimbă culoarea păsării și a țevilor. Lasă `SPATIU` cel puțin 150.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function bateAripile() {
  pasare.vy = VITEZA_BATAIE;
}
if (dx * dx + dy * dy < pasare.raza) { return true; }
scor = scor + 1;
```

### Exercițiul D — Explică cu cuvintele tale
De ce comparăm pătratele distanțelor? La ce folosește `trecut`? De ce aici saltul din aer este permis?

**Gata când:**  
- [ ] Poți trece două găuri  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Gaura se mută puțin față de gaura dinainte, nu oriunde  
- [ ] O aripă desenată cu o linie, care se ridică când `vy` este negativă  
- [ ] Butonul și clic pe pânză fac aceeași bătaie

---

## Greșeli frecvente
1. **Viteză pozitivă la bătaia de aripi**: păsărica cade și mai tare.  
2. **`raza`, nu `raza * raza`**, în comparație.  
3. **Scorul crește în fiecare cadru** pentru aceeași țeavă.  
4. **`terminaJocul` se apelează de multe ori** și rescrie mesajul. De aceea verifici `stare === "gata"`.

## Recapitulare pe scurt
1. Gravitația trage mereu. Bătaia de aripi pune o viteză în sus.  
2. Țevile sunt două dreptunghiuri cu aceeași gaură.  
3. Cercul atinge dreptunghiul dacă distanța până la cel mai apropiat punct este mai mică decât raza.  
4. `trecut` numără spațiul o singură dată.  
5. `recordPasare` ține minte scorul.

## Quiz scurt
1. De ce viteza de bătaie este negativă?  
2. Ce punct de pe dreptunghi folosim la ciocnire?  
3. De ce `trecut`?  
4. Ce cheie are recordul?

## Temă
Joacă trei runde singur. Dacă nu treci de prima țeavă, mărește `SPATIU` la 180 și scrie într-un comentariu de ce jocul a devenit mai cinstit.

## Ce urmează — Lecția 10
Adunăm cele șapte jocuri într-o **colecție**, cu recordurile citite din browser.

---

## Răspunsuri
- **Quiz scurt:** (1) în sus pe pânză este minus; (2) punctul de pe dreptunghi cel mai apropiat de centrul cercului; (3) ca scorul să crească o dată pe țeavă; (4) `recordPasare`.  
- **Exercițiul C:** (1) viteza trebuie negativă; (2) compari cu `raza * raza`; (3) crești scorul doar când `trecut` este fals, apoi îl pui adevărat.  
- **Exercițiul D:** pătratele păstrează comparația și evită rădăcina; `trecut` oprește numărarea repetată; regula jocului este să poți corecta căderea oricând.  
- **Bonus:** noul centru pleacă de la centrul anterior și se mută cu cel mult 40 px, apoi este adus înapoi în limite.
