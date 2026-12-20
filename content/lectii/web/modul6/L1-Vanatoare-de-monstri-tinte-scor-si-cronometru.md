# LECȚIA 1 — Vânătoare de monștri: ținte, scor și cronometru
### Stare, timp și întâmplare
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Începem jocurile din browser. Azi faci **Vânătoare de monștri**: nouă vizuini, o creatură prietenoasă care iese dintr-una, tu apeși pe ea, iar timpul numără 30 de secunde. Înveți cele trei piese ale unui joc: **starea**, **ceasul** și **regulile**.  
> Proiect: **„Vânătoare de monștri”** · folder: `Prenume_Nume_W6_L1` (ex. `Ana_Pop_W6_L1`)

---

## Ce facem azi
La finalul orei ai un joc care pornește, mută creatura, crește scorul când o nimerești și se oprește la 0. Creatura, culorile și textele sunt ale tale.

Un joc ține minte câteva lucruri (scorul, timpul), repetă o acțiune la intervale și hotărăște ce se întâmplă când apeși. Dacă înțelegi jocul acesta, poți face multe altele.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Creaturile sunt **prietenoase**. Le prinzi, nu le rănești. Alegi o emoticoană veselă.  
- Creatura se mută la 0,8 secunde. Fără licăriri rapide și fără sunet.  
- După 20–30 de minute la ecran, te ridici, privești pe fereastră și te miști puțin.  
- Recordul este **doar un număr** în browserul tău. Fără date personale.  
- Te joci singur, pe calculatorul tău.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Regulile și starea (**Exemplul 1**) |
| 10–30 | Pagina și stilul (**Exemplul 2**) |
| 30–55 | Vizuini făcute din JavaScript (**Exemplul 3**) |
| 55–80 | Creatura și scorul (**Exemplul 4**) |
| 80–105 | Cronometrul și recordul (**Exemplul 5**) |
| 105–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `setInterval(functie, 800)` | Repetă funcția la fiecare 800 ms | fără paranteze după nume |
| `clearInterval(ceas)` | Oprește repetarea | la sfârșitul jocului |
| `Math.floor(Math.random() * 9)` | Un întreg de la 0 la 8 | poziția vizuinii |
| `localStorage` | Ține minte un text în browser | doar recordul, un număr |

---

## 1. Regulile

### Exemplul 1 — Starea jocului

```text
Ce vezi:        9 vizuini, scor, timp, record
Ce se întâmplă: la 0,8 secunde creatura iese dintr-o vizuină
Ce faci tu:     apeși pe ea
Punctele:       +1
Cât durează:    30 de secunde
```

```text
scor              câți ai prins
timpRamas         câte secunde au mai rămas
joculMerge        este jocul pornit?
pozitieMonstru    în ce vizuină este creatura, sau -1
record            cel mai mare scor
```

**Încearcă tu (8 min)**  
- [ ] Alege emoticoana (👾, 🐸, 🦊, 🐙) și un titlu al tău  
- [ ] Creează folderul cu `index.html`, `stil.css` și `script.js`

---

## 2. Pagina

### Exemplul 2 — HTML și puțin CSS

În `head` leagă stilul: `<link rel="stylesheet" href="stil.css">`. Apoi:

```html
<main class="joc">
  <h1>Vânătoare de monștri</h1>
  <p>Apasă pe creatura prietenoasă. Ai 30 de secunde.</p>
  <div class="panou">
    <p>Scor: <strong id="scor">0</strong></p>
    <p>Timp: <strong id="timp">30</strong> s</p>
    <p>Record: <strong id="record">0</strong></p>
  </div>
  <div class="grila" id="grila"></div>
  <button class="buton" id="start" type="button">Începe jocul</button>
  <p class="mesaj" id="mesaj" role="status"></p>
</main>
<script src="script.js"></script>
```

Grila este **goală**. Vizuiniile le face JavaScript. `role="status"` anunță mesajul final cititorului de ecran.

```css
.grila {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.vizuina {
  aspect-ratio: 1;
  font-size: 2.5rem;
  border-radius: 50%;
  cursor: pointer;
}
.buton:disabled { opacity: 0.5; }
```

**Încearcă tu (15 min)**  
- [ ] Scrie pagina și stilul, cu culorile tale în `:root`  
- [ ] Deschide cu Live Server: vezi titlul, panoul și butonul

---

## 3. Vizuiniile

### Exemplul 3 — O buclă creează butoane

```javascript
const NR_VIZUINI = 9;
const grila = document.querySelector("#grila");
const vizuini = [];

for (let i = 0; i < NR_VIZUINI; i++) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.className = "vizuina";
  buton.setAttribute("aria-label", "Vizuină " + (i + 1));
  buton.addEventListener("click", function () {
    apasaVizuina(i);
  });
  grila.appendChild(buton);
  vizuini.push(buton);
}
```

`let i` din buclă este nou la fiecare rundă, deci fiecare buton își ține minte numărul lui.

**Încearcă tu (15 min)**  
- [ ] La reîncărcare apar 9 cercuri  
- [ ] Fiecare buton se poate folosi și cu Tab și Enter

---

## 4. Creatura și scorul

### Exemplul 4 — Apare, dispare, se prinde

```javascript
let scor = 0;
let joculMerge = false;
let pozitieMonstru = -1;
const elScor = document.querySelector("#scor");

function ascundeMonstru() {
  if (pozitieMonstru !== -1) {
    vizuini[pozitieMonstru].textContent = "";
    vizuini[pozitieMonstru].classList.remove("monstru");
    pozitieMonstru = -1;
  }
}

function arataMonstru() {
  ascundeMonstru();
  pozitieMonstru = Math.floor(Math.random() * NR_VIZUINI);
  vizuini[pozitieMonstru].textContent = "👾";
  vizuini[pozitieMonstru].classList.add("monstru");
}

function apasaVizuina(numar) {
  if (joculMerge && numar === pozitieMonstru) {
    scor = scor + 1;
    elScor.textContent = scor;
    ascundeMonstru();
  }
}
```

`Math.random()` dă un număr cu zecimale între 0 și 1. Înmulțit cu 9 și tăiat cu `Math.floor` dă 0, 1, 2 … 8. Pune emoticoana **ta** în locul lui 👾.

**Încearcă tu (15 min)**  
- [ ] În consolă, `arataMonstru()` mută creatura  
- [ ] O vizuină goală nu crește scorul

---

## 5. Timpul și recordul

### Exemplul 5 — Două ceasuri, oprite la final

```javascript
const DURATA = 30;
let timpRamas = DURATA;
let ceasTimp = null;
let ceasMonstru = null;
let record = Number(localStorage.getItem("recordMonstri")) || 0;
document.querySelector("#record").textContent = record;

function pornesteJocul() {
  if (joculMerge) { return; }
  scor = 0;
  timpRamas = DURATA;
  joculMerge = true;
  elScor.textContent = "0";
  document.querySelector("#timp").textContent = String(DURATA);
  document.querySelector("#start").disabled = true;
  arataMonstru();
  ceasMonstru = setInterval(arataMonstru, 800);
  ceasTimp = setInterval(trecePeSecunda, 1000);
}

function trecePeSecunda() {
  timpRamas = timpRamas - 1;
  document.querySelector("#timp").textContent = timpRamas;
  if (timpRamas <= 0) { terminaJocul(); }
}

function terminaJocul() {
  joculMerge = false;
  clearInterval(ceasMonstru);
  clearInterval(ceasTimp);
  ascundeMonstru();
  document.querySelector("#start").disabled = false;
  const mesaj = document.querySelector("#mesaj");
  if (scor > record) {
    record = scor;
    localStorage.setItem("recordMonstri", String(record));
    document.querySelector("#record").textContent = record;
    mesaj.textContent = "Record nou: " + scor;
  } else {
    mesaj.textContent = "Scor: " + scor;
  }
}

document.querySelector("#start").addEventListener("click", pornesteJocul);
```

`setInterval(arataMonstru, 800)` dă ceasului **funcția**. Cu paranteze, `arataMonstru()`, funcția ar rula o dată, imediat. Butonul dezactivat oprește un al doilea ceas dacă apeși „Începe” de mai multe ori.

**Încearcă tu (20 min)**  
- [ ] Jocul se oprește la 0 și creatura dispare  
- [ ] Un scor mai mare rămâne după reîncărcare  
- [ ] Cheia din browser este `recordMonstri`, doar un număr

---

## De făcut azi — „Vânătoare de monștri”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | 9 vizuini, creatura apare în locuri diferite, scorul crește la apăsare, buton „Începe jocul”. |
| **Complet** | Minim + cronometru de 30 de secunde, oprire la 0, mesaj final, record în `localStorage` cu cheia `recordMonstri`, butonul de start dezactivat în timpul jocului și vizuini folosibile cu tastatura. |

### Exercițiul A — Jocul (obligatoriu)
Folderul `Prenume_Nume_W6_L1` are `index.html`, `stil.css` și `script.js`, iar jocul merge.

### Exercițiul B — Îl faci al tău
Schimbă emoticoana, culorile, secundele și viteza (800). Notează într-un comentariu dacă jocul a devenit mai ușor sau mai greu.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function apasaVizuina(numar) {
  if (joculMerge = true && numar === pozitieMonstru) {
    scor = scor + 1;
  }
}
const noua = Math.random() * NR_VIZUINI;
ceasMonstru = setInterval(arataMonstru(), 800);
```

### Exercițiul D — Explică cu cuvintele tale
Ce este starea unui joc? Ce face `setInterval` și ce face `clearInterval`? De ce folosim `Math.floor`?

**Gata când:**  
- [ ] Jocul se oprește singur la 0  
- [ ] Ai răspuns la exercițiile B–D

---

## Bonus ★★★ — Provocare
- [ ] După 15 secunde, creatura apare la 600 ms: oprești ceasul vechi și pornești unul nou  
- [ ] O a doua creatură prietenoasă valorează 2 puncte  
- [ ] Trei butoane, „Ușor”, „Mediu”, „Greu”, schimbă intervalul înainte de start

---

## Greșeli frecvente
1. **`=` în loc de `===`** într-un `if`.  
2. **`setInterval(arataMonstru(), 800)`** apelează funcția imediat.  
3. **Lipsește `clearInterval`**, iar jocul continuă după 0.  
4. **Lipsește `Math.floor`**, deci poziția are zecimale.  
5. **Start apăsat de mai multe ori** pornește mai multe ceasuri.  
6. **`Number` uitat** la record: `"12"` este text.

## Recapitulare pe scurt
1. Un joc are stare, ceas și reguli.  
2. `setInterval` repetă, `clearInterval` oprește.  
3. `Math.floor(Math.random() * n)` dă un întreg de la 0 la n − 1.  
4. `localStorage` ține minte recordul, doar un număr.  
5. Butoanele reale merg și cu tastatura.

## Quiz scurt
1. Ce numere poate da `Math.floor(Math.random() * 9)`?  
2. De ce scriem `arataMonstru` fără paranteze în `setInterval`?  
3. Ce face `clearInterval`?  
4. De ce este butonul de start dezactivat în timpul jocului?

## Temă
Joacă trei runde singur. Notează scorurile într-un comentariu și schimbă o singură regulă (mai repede sau mai încet). Salvează în `Prenume_Nume_W6_L1`.

## Ce urmează — Lecția 2
Facem un **clicker**: apeși ca să câștigi, cumperi ajutoare care lucrează în locul tău, iar jocul se salvează singur.

---

## Răspunsuri
- **Quiz scurt:** (1) un întreg de la 0 la 8; (2) dăm ceasului funcția, nu o apelăm acum; (3) oprește repetarea pornită cu `setInterval`; (4) ca să nu pornească mai multe ceasuri.  
- **Exercițiul A:** minimul este grila, creatura, scorul și butonul de start. Completul are și cronometrul și recordul.  
- **Exercițiul B:** nu are un singur răspuns. Jocul trebuie să meargă după schimbări.  
- **Exercițiul C:** (1) `joculMerge = true` trebuie `joculMerge && numar === pozitieMonstru`; (2) lipsește `Math.floor`; (3) `setInterval(arataMonstru, 800)`, fără paranteze.  
- **Exercițiul D:** starea este ce ține minte programul; `setInterval` repetă, `clearInterval` oprește; `Math.floor` taie zecimalele ca să iasă o poziție.  
- **Bonus:** oprești ceasul vechi, apoi `setInterval(arataMonstru, 600)`; a doua creatură are alt `if` și adaugă 2; butoanele schimbă o variabilă `interval` înainte de start.
