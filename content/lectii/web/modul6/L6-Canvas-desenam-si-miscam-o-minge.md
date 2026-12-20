# LECȚIA 6 — Canvas: desenăm și mișcăm o minge
### Pânza, gravitația și cadrul următor
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Până acum ai mișcat elemente HTML. Azi desenezi pe o **pânză**: un dreptunghi și un cerc. Mingea cade, sare și pierde puțină viteză. Tu o poți opri, împinge în sus și îi schimbi culoarea.  
> Proiect: **„Mingea care sare”** · folder: `Prenume_Nume_W6_L6` (ex. `Ana_Pop_W6_L6`)

---

## Ce facem azi
La finalul orei mingea se mișcă singură, se oprește când îi ceri și nu pornește singură dacă ai cerut mișcare redusă în sistem.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Dacă sistemul are **mișcare redusă**, jocul pornește oprit. Butonul „Pornește” este la vedere.  
- Nu folosim culori care clipesc. Mingea are o singură culoare la un moment dat.  
- Pauză la 20–30 de minute.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Pânza (**Exemplul 1**) |
| 20–45 | Desenul (**Exemplul 2**) |
| 45–75 | Gravitația (**Exemplul 3**) |
| 75–100 | Cadrul și butoanele (**Exemplul 4**) |
| 100–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `<canvas>` | Dreptunghiul pe care desenăm | lățime și înălțime în pixeli |
| `getContext("2d")` | Creionul pânzei | cercuri și dreptunghiuri |
| `requestAnimationFrame` | Cere cadrul următor | de multe ori pe secundă |
| `dt` | Câte secunde au trecut | înmulțești viteza cu `dt` |

---

## 1. Pânza

### Exemplul 1 — Un element, un creion

```html
<canvas id="panza" width="480" height="320" aria-label="O minge care sare pe iarbă"></canvas>
<button id="pauza" type="button">Oprește</button>
<button id="sus" type="button">În sus</button>
<button id="culoare" type="button">Culoare</button>
```

```javascript
const panza = document.querySelector("#panza");
const ctx = panza.getContext("2d");
const LATIME = panza.width;
const INALTIME = panza.height;
const PODEA = INALTIME - 40;
```

`width` și `height` de pe element sunt pixeli de desen. Nu le pune doar în CSS, altfel desenul se întinde și se vede încețoșat.

**Încearcă tu (12 min)**  
- [ ] Pagina arată un dreptunghi gol de 480×320

---

## 2. Desenul

### Exemplul 2 — Fundal, iarbă, cerc

```javascript
const minge = { x: 80, y: 40, raza: 18, vx: 80, vy: 0 };
const culori = ["#e63946", "#1d78d8", "#f9a825", "#2a9d8f"];
let numarCuloare = 0;

function deseneaza() {
  ctx.fillStyle = "#d8f3dc";
  ctx.fillRect(0, 0, LATIME, INALTIME);
  ctx.fillStyle = "#2d6a4f";
  ctx.fillRect(0, PODEA, LATIME, INALTIME - PODEA);
  ctx.fillStyle = culori[numarCuloare];
  ctx.beginPath();
  ctx.arc(minge.x, minge.y, minge.raza, 0, Math.PI * 2);
  ctx.fill();
}
deseneaza();
```

`arc` are centrul, raza, unghiul de start și unghiul de final. `Math.PI * 2` este cercul întreg.

**Încearcă tu (15 min)**  
- [ ] Se văd cerul, iarba și mingea  
- [ ] Schimbă `culori` cu patru culori ale tale

---

## 3. Căderea

### Exemplul 3 — Viteza se schimbă, apoi poziția

```javascript
const GRAVITATIE = 900;
const PIERDERE = 0.8;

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
```

`dt` este în secunde. Dacă tabul a stat ascuns, `dt` poate fi mare, deci îl limităm la 0,05 secunde. La podea, viteza pe verticală își schimbă semnul și păstrează 80%.

**Încearcă tu (20 min)**  
- [ ] În consolă, `actualizeaza(0.016); deseneaza();` mută mingea puțin

---

## 4. Cadrul

### Exemplul 4 — Se redesenează singură

```javascript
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
```

Când mișcarea redusă este pornită, `ruleaza` începe `false`, iar butonul trebuie să scrie „Pornește”. Pune textul potrivit la încărcare.

**Încearcă tu (20 min)**  
- [ ] Mingea cade, sare și se liniștește  
- [ ] Oprește și Pornește nu o aruncă brusc  
- [ ] Culoarea se schimbă doar când apeși

---

## De făcut azi — „Mingea care sare”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O pânză cu o minge desenată, care cade și sare pe iarbă. |
| **Complet** | Minim + `dt`, pierdere de viteză, margini, butoane Oprește, În sus și Culoare, și pornire oprită când este cerută mișcare redusă. |

### Exercițiul A — Mingea (obligatoriu)
`Prenume_Nume_W6_L6` arată mingea în mișcare.

### Exercițiul B — Îl faci al tău
Schimbă raza, culorile și înălțimea ierbii. Mingea trebuie să rămână în dreptunghi.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
minge.y = minge.y + minge.vy;
if (minge.y > PODEA) {
  minge.vy = minge.vy * 0.8;
}
requestAnimationFrame(cadru());
```

### Exercițiul D — Explică cu cuvintele tale
Ce este `dt`? De ce îl limităm? Ce face `requestAnimationFrame`?

**Gata când:**  
- [ ] Mingea nu trece prin podea  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Un clic pe pânză pune mingea în punctul acela, cu viteză zero  
- [ ] Când viteza pe verticală este foarte mică, o pui pe 0, ca să nu tremure  
- [ ] Desenează o a doua minge, cu altă gravitație

---

## Greșeli frecvente
1. **Aduni viteza fără `dt`**, iar mingea merge altfel pe calculatoare diferite.  
2. **`requestAnimationFrame(cadru())`** apelează funcția imediat.  
3. **Uiți `timpAnterior = null`** la pornire, iar primul `dt` este uriaș.  
4. **Pânza are mărimea doar în CSS.**

## Recapitulare pe scurt
1. `canvas` și `getContext("2d")` desenează.  
2. Gravitația schimbă viteza, viteza schimbă locul.  
3. `dt` face mișcarea la fel de rapidă pe orice calculator.  
4. La podea, viteza se întoarce și scade.  
5. Mișcarea redusă pornește jocul oprit.

## Quiz scurt
1. În ce unitate este `dt`?  
2. De ce înmulțim viteza cu `dt`?  
3. Ce se întâmplă cu viteza la fiecare săritură?  
4. Când pornește jocul oprit?

## Temă
Într-un comentariu, în VS Code, notează trei cadre: mingea sus, mingea la mijloc, mingea pe iarbă. Scrie lângă fiecare dacă viteza pe verticală este negativă sau pozitivă. Sus înseamnă spre vârful pânzei, deci viteză negativă.

## Ce urmează — Lecția 7
Un personaj stă pe sol și **sare**. Încă nu are obstacole.

---

## Răspunsuri
- **Quiz scurt:** (1) secunde; (2) ca distanța să depindă de timp, nu de numărul de cadre; (3) își schimbă sensul și păstrează 80%; (4) când sistemul cere mișcare redusă.  
- **Exercițiul C:** (1) lipsește `* dt`; (2) mingea trece de podea dacă nu o așezi înapoi la `PODEA - raza`, iar viteza trebuie și schimbată de semn; (3) `requestAnimationFrame(cadru)`, fără paranteze.  
- **Bonus:** `click` pe pânză folosește `offsetX` și `offsetY`; tremurul dispare dacă `Math.abs(minge.vy) < 20` după o săritură.
