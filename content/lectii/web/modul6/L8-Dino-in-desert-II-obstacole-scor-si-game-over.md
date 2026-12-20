# LECȚIA 8 — Dino în deșert II: obstacole, scor și game over
### Două dreptunghiuri se ating
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Continuăm alergătorul. Azi vin **cactuși**. Dacă dreptunghiul personajului atinge un cactus, jocul se oprește. Scorul este distanța. Recordul se salvează.  
> Proiect: **„Dino în deșert”** · folder: `Prenume_Nume_W6_L8`, copie a lui `Prenume_Nume_W6_L7`

---

## Ce facem azi
La finalul orei sari peste cactuși. La atingere apare mesajul de sfârșit și, dacă e cazul, un record nou. Poți începe din nou.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Cactușii sunt obstacole, nu dușmani. Personajul nu se rănește: doar se oprește.  
- Viteza crește încet. Nu ajunge la valori care fac jocul o licărire.  
- Recordul este un număr, cheia `recordDino`.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Copiem jocul de ieri |
| 15–40 | Cactușii (**Exemplul 1**) |
| 40–70 | Ciocnirea (**Exemplul 2**) |
| 70–100 | Scorul și sfârșitul (**Exemplul 3**) |
| 100–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `cactusi.push` | Adaugă un obstacol | la o anumită distanță |
| patru comparații cu `&&` | Dreptunghiurile se ating | toate trebuie adevărate |
| `Math.floor(distantaParcursa / 20)` | Scorul din distanță | un număr întreg |
| `stare = "gata"` | Oprește actualizarea | game over |

---

## 1. Cactușii

### Exemplul 1 — O listă care vine din dreapta

```javascript
let cactusi = [];
let distantaPanaLaCactus = 400;
let viteza = 300;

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

function deseneazaCactus(cactus) {
  ctx.fillStyle = "#2d6a4f";
  ctx.fillRect(cactus.x, SOL - cactus.inaltime, cactus.latime, cactus.inaltime);
}
```

Înlocuiești `const VITEZA` cu `let viteza`. În `deseneaza`, după sol, desenezi fiecare cactus. `filter` aruncă cactușii ieșiți din ecran, ca lista să nu crească la nesfârșit. Funcția `actualizeaza` de mai jos o înlocuiește pe cea de ieri.

**Încearcă tu (20 min)**  
- [ ] Cactușii intră din dreapta și ies prin stânga  
- [ ] Între ei rămâne loc destul pentru un salt

---

## 2. Atingerea

### Exemplul 2 — Patru condiții deodată

Două dreptunghiuri se ating doar dacă se suprapun și pe orizontală, și pe verticală.

```javascript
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
```

Marginea iartă câțiva pixeli, ca o atingere de colț să nu oprească jocul. Dacă sari deasupra, `josDino > susCactus` este fals.

**Încearcă tu (20 min)**  
- [ ] `seCiocnesc({ x: 50, latime: 22, inaltime: 40 })` este `true` când personajul stă pe sol  
- [ ] Același cactus la `x: 400` este `false`

---

## 3. Scorul și sfârșitul

### Exemplul 3 — Te oprești și poți relua

```javascript
let scor = 0;
let record = Number(localStorage.getItem("recordDino")) || 0;

function terminaJocul() {
  stare = "gata";
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordDino", String(record));
  }
  document.querySelector("#mesaj").textContent = "Scor " + scor + ". Record " + record + ". Apasă ca să reiei.";
}

function pornesteDinNou() {
  cactusi = [];
  distantaPanaLaCactus = 400;
  distantaParcursa = 0;
  viteza = 300;
  scor = 0;
  dino.y = SOL - dino.inaltime;
  dino.vy = 0;
  dino.peSol = true;
  stare = "alearga";
  timpAnterior = null;
}

function actualizeaza(dt) {
  if (dt > 0.05) { dt = 0.05; }
  viteza = Math.min(520, viteza + 8 * dt);
  distantaParcursa = distantaParcursa + viteza * dt;
  scor = Math.floor(distantaParcursa / 20);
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
```

Înlocuiește ascultătorii din lecția 7. La `stare === "gata"`, Spațiul și butonul cheamă `pornesteDinNou`, nu `sari`.

```javascript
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
```

Arată scorul și recordul și pe pagină, nu doar în mesaj. Scoate ascultătorii vechi, altfel Spațiul pornește de două ori.

**Încearcă tu (20 min)**  
- [ ] O atingere oprește cactușii  
- [ ] Reluarea golește lista de cactuși  
- [ ] Recordul rămâne după reîncărcare

---

## De făcut azi — „Obstacole și scor”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Cactușii se mișcă. Personajul îi poate sări. O atingere oprește jocul. |
| **Complet** | Minim + scor din distanță, record `recordDino`, viteză care crește până la 520, reluare și ciocnire cu cele patru condiții. |

### Exercițiul A — Jocul (obligatoriu)
`Prenume_Nume_W6_L8` se poate juca și relua.

### Exercițiul B — Îl faci al tău
Schimbă înălțimea maximă a cactusului. Lasă loc de salt: dacă toți cactușii sunt mai înalți decât saltul, jocul nu este cinstit.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
return dreaptaDino > stangaCactus ||
  stangaDino < dreaptaCactus ||
  josDino > susCactus ||
  susDino < SOL;
cactusi.push(cactus);
scor = distantaParcursa;
```

### Exercițiul D — Explică cu cuvintele tale
De ce patru condiții cu `&&`? De ce `filter`? Ce salvăm în `recordDino`?

**Gata când:**  
- [ ] Poți sări peste cel puțin trei cactuși  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Doi cactuși apropiați, dar nu lipiți, apar uneori împreună  
- [ ] Un nor desenat din două cercuri, care se mișcă mai încet decât solul  
- [ ] Mesajul de record nou este diferit de mesajul obișnuit

---

## Greșeli frecvente
1. **`||` în loc de `&&`** la ciocnire: aproape mereu „se ating”.  
2. **Uiți să golești `cactusi`** la reluare.  
3. **Viteza crește fără limită.**  
4. **Scorul are zecimale** pentru că uiți `Math.floor`.

## Recapitulare pe scurt
1. Obstacolele sunt o listă de dreptunghiuri.  
2. Se ating doar dacă toate cele patru comparații sunt adevărate.  
3. Scorul vine din distanță.  
4. `recordDino` ține minte cel mai bun scor.  
5. Reluarea pune starea la loc, inclusiv lista goală.

## Quiz scurt
1. Când este falsă condiția de jos, deși cactusul este lângă personaj?  
2. Ce face `filter` aici?  
3. De ce limităm viteza?  
4. Ce cheie are recordul?

## Temă
Joacă trei încercări. Notează scorurile. Spune dacă distanța dintre cactuși este cinstită. Dacă nu, mărește `280` din `distantaPanaLaCactus`.

## Ce urmează — Lecția 9
O păsărică cade mereu. O bătaie de aripi o urcă. Trecem printre țevi.

---

## Răspunsuri
- **Quiz scurt:** (1) când personajul este deasupra cactusului; (2) păstrează doar cactușii încă vizibili; (3) ca jocul să rămână jucabil; (4) `recordDino`.  
- **Exercițiul C:** (1) `||` trebuie `&&`; (2) `push` trebuie făcut în `adaugaCactus`, nu cu o variabilă care nu există încă în acel rând; (3) scorul trebuie `Math.floor(distantaParcursa / 20)`.  
- **Exercițiul D:** una singură falsă înseamnă că nu se suprapun; `filter` uită obstacolele ieșite; salvăm cel mai mare scor, ca text.  
- **Bonus:** uneori apelezi `adaugaCactus` de două ori, iar al doilea are `x` mai mare cu 28.
