# LECȚIA 3 — Simon spune: culori, secvențe și memorie
### O listă pe care o arăți pe rând
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Calculatorul aprinde culorile **pe rând**. Tu le repeți în aceeași ordine. La fiecare rundă se adaugă o culoare. Azi înveți să ții o **listă** și să aștepți între pași, fără să îngheți pagina.  
> Proiect: **„Simon spune”** · folder: `Prenume_Nume_W6_L3` (ex. `Ana_Pop_W6_L3`)

---

## Ce facem azi
La finalul orei ai patru butoane colorate, o ordine care se lungește și un record: cea mai lungă ordine pe care ai repetat-o. Culorile pot fi ale tale.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Fiecare culoare rămâne aprinsă **0,6 secunde**. Fără licăriri rapide.  
- Dacă te doare capul sau obosești, te oprești.  
- Recordul este un număr, cheia `recordSimon`. Fără date personale.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Patru butoane (**Exemplul 1**) |
| 20–40 | Starea și pauza (**Exemplul 2**) |
| 40–70 | Arătăm ordinea (**Exemplul 3**) |
| 70–100 | Apăsările tale (**Exemplul 4**) |
| 100–120 | Recordul și recap |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `async function` | Funcția poate aștepta | `async function arataSecventa()` |
| `await pauza(600)` | Așteaptă 600 ms, pagina rămâne vie | doar în funcție `async` |
| `lista.push(x)` | Adaugă la sfârșitul listei | o culoare nouă |
| `classList.add("aprins")` | Aprinde butonul din CSS | și `remove` îl stinge |

---

## 1. Butoanele

### Exemplul 1 — Patru culori

```html
<p>Runda: <strong id="runda">0</strong> · Record: <strong id="record">0</strong></p>
<div class="culori">
  <button class="culoare" type="button" data-numar="0" aria-label="Roșu"></button>
  <button class="culoare" type="button" data-numar="1" aria-label="Verde"></button>
  <button class="culoare" type="button" data-numar="2" aria-label="Albastru"></button>
  <button class="culoare" type="button" data-numar="3" aria-label="Galben"></button>
</div>
<button id="start" type="button">Începe</button>
<p id="mesaj" role="status"></p>
```

În CSS, fiecare buton are o culoare, iar `.culoare.aprins` este mai deschis. Fără clasa `aprins`, ordinea nu se vede.

```css
.culoare { width: 120px; height: 120px; border: none; border-radius: 12px; }
.culoare:nth-child(1) { background: #9b2226; }
.culoare:nth-child(2) { background: #2d6a4f; }
.culoare:nth-child(3) { background: #1d4e89; }
.culoare:nth-child(4) { background: #b08900; }
.culoare.aprins { filter: brightness(1.8); }
```

Poți schimba cele patru culori, dar păstrează contrastul cu fundalul. Fiecare culoare stă aprinsă 0,6 secunde.

**Încearcă tu (15 min)**  
- [ ] Patru butoane mari, fiecare cu nume pentru cititorul de ecran

---

## 2. Pauza

### Exemplul 2 — Așteptăm fără să blocăm pagina

```javascript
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
```

Nu trebuie să știi promisiunea pe dinăuntru. Reții: `await pauza(600)` se scrie doar într-o funcție `async`.

**Încearcă tu (10 min)**  
- [ ] În consolă, `aprinde(1)` apoi `stinge(1)`

---

## 3. Ordinea

### Exemplul 3 — O culoare în plus, apoi le arătăm

```javascript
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
```

Cât timp `acceptaApasari` este `false`, butoanele nu răspund. Așa nu apeși în timpul demonstrației.

**Încearcă tu (20 min)**  
- [ ] `adaugaPas(); arataSecventa();` aprinde o culoare 0,6 secunde

---

## 4. Răspunsul tău

### Exemplul 4 — Compari cu lista

```javascript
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
```

Recordul este lungimea **dinainte** de culoarea greșită. Dacă ai repetat 3 și ai greșit la a 4-a, recordul crește cu 3.

**Încearcă tu (20 min)**  
- [ ] O culoare greșită oprește jocul  
- [ ] O ordine corectă adaugă încă o culoare  
- [ ] Recordul rămâne după reîncărcare

---

## De făcut azi — „Simon spune”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Patru butoane. Calculatorul aprinde o culoare. Dacă apeși aceeași, runda continuă. |
| **Complet** | Minim + lista se lungește, așteptare cu `async` și `await`, butoanele nu răspund în timpul demonstrației, record `recordSimon`. |

### Exercițiul A — Jocul (obligatoriu)
`Prenume_Nume_W6_L3` se poate juca cel puțin trei runde.

### Exercițiul B — Îl faci al tău
Schimbă două culori și numele lor din `aria-label`. Păstrează 0,6 secunde aprins.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function adaugaPas() {
  secventa.push(Math.random() * 4);
}
async function arataSecventa() {
  for (const numar of secventa) {
    aprinde(numar);
    pauza(600);
    stinge(numar);
  }
}
```

### Exercițiul D — Explică cu cuvintele tale
Ce ține minte lista `secventa`? De ce `await` are nevoie de `async`? De ce blocăm apăsările în timpul demonstrației?

**Gata când:**  
- [ ] O greșeală oprește jocul  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] După runda 5, pauza de aprindere scade la 500 ms, nu mai jos  
- [ ] Arată runda în mesaj, nu doar numărul  
- [ ] Un al cincilea buton. Ce schimbi la `Math.random`?

---

## Greșeli frecvente
1. **`pauza(600)` fără `await`**: funcția nu așteaptă.  
2. **`Math.random() * 4` fără `Math.floor`**: nu este un număr de buton.  
3. **Uiți `acceptaApasari = false`** și jucătorul apasă în timpul demonstrației.  
4. **Recordul salvează runda greșită**, inclusiv pasul la care ai pierdut.

## Recapitulare pe scurt
1. Ordinea este o listă de numere.  
2. `push` adaugă un pas.  
3. `async` și `await` așteaptă între culori.  
4. Compari apăsarea cu `secventa[pozitie]`.  
5. Recordul este un număr în `recordSimon`.

## Quiz scurt
1. Ce face `lista.push`?  
2. De ce folosim `await`?  
3. Când este `acceptaApasari` fals?  
4. Ce număr salvăm ca record?

## Temă
Joacă trei runde singur. Notează care culoare se vede cel mai greu și mărește contrastul acelei culori.

## Ce urmează — Lecția 4
Începem **Cuvântul zilei**: tabla de 6 rânduri și tastatura. Mâine colorăm literele.

---

## Răspunsuri
- **Quiz scurt:** (1) adaugă un element la sfârșit; (2) ca să așteptăm pauza fără să înghețăm pagina; (3) în timp ce se arată ordinea și după ce jocul s-a terminat; (4) câte culori ai repetat corect înainte de greșeală.  
- **Exercițiul C:** (1) lipsește `Math.floor`; (2) lipsește `await` înainte de `pauza(600)`; (3) lipsește stingerea așteptată și pauza dintre culori, altfel se aprind toate deodată.  
- **Bonus:** dacă `secventa.length > 5`, folosești 500 în loc de 600; `* 5` pentru cinci butoane, iar butonul nou are `data-numar="4"`.
