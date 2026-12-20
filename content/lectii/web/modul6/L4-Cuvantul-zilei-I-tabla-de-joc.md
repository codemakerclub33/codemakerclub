# LECȚIA 4 — Cuvântul zilei I: tabla de joc
### O grilă și o tastatură făcute din cod
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Azi faci **tabla** jocului de cuvinte: 6 rânduri a câte 5 căsuțe și o tastatură. Scrii litere, ștergi și treci la rândul următor. Mâine colorăm literele. Azi tabla doar **ține minte** ce ai scris.  
> Proiect: **„Cuvântul zilei”** · folder: `Prenume_Nume_W6_L4` (ex. `Ana_Pop_W6_L4`)

---

## Ce facem azi
La finalul orei poți scrie un cuvânt de 5 litere, să îl ștergi și să treci la rândul următor, cu mouse-ul sau cu tastatura calculatorului.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Cuvintele sunt din lista ta, de mâine: lucruri, animale, natură. **Fără nume de persoane**, fără porecle, fără cuvinte urâte.  
- Nu trimitem cuvântul nicăieri. Rămâne în pagină.  
- Tastatura de pe ecran are butoane mari, ca să meargă și pe tabletă.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Regulile (**Exemplul 1**) |
| 15–40 | Tabla din JavaScript (**Exemplul 2**) |
| 40–65 | Tastatura (**Exemplul 3**) |
| 65–95 | Scriem și ștergem (**Exemplul 4**) |
| 95–120 | Tasta Enter și recap |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `document.createElement("div")` | Face un element nou | o căsuță |
| `element.dataset.numar` | Citește `data-numar` | numărul butonului |
| `textContent` | Pune sau citește textul, în siguranță | o literă |
| `keydown` | Află ce tastă ai apăsat pe calculator | litere, Backspace, Enter |

---

## 1. Regulile

### Exemplul 1 — Șase încercări

```text
Cuvântul are 5 litere, fără diacritice.
Ai 6 rânduri.
Scrii o literă, o ștergi sau trimiți rândul când este plin.
Azi rândul doar se mută mai jos. Mâine afli dacă litera este bună.
```

**Încearcă tu (8 min)**  
- [ ] Creează folderul `Prenume_Nume_W6_L4`  
- [ ] Alege titlul jocului tău

---

## 2. Tabla

### Exemplul 2 — 6 rânduri × 5 căsuțe

```javascript
const LUNGIME = 5;
const INCERCARI = 6;
const tabla = document.querySelector("#tabla");
const casute = [];
let rand = 0;
let coloana = 0;
let joculSaTerminat = false;

for (let r = 0; r < INCERCARI; r++) {
  const linie = document.createElement("div");
  linie.className = "rand";
  const casuteRand = [];
  for (let c = 0; c < LUNGIME; c++) {
    const casuta = document.createElement("div");
    casuta.className = "casuta";
    linie.appendChild(casuta);
    casuteRand.push(casuta);
  }
  tabla.appendChild(linie);
  casute.push(casuteRand);
}
```

`casute[rand][coloana]` este căsuța în care scrii. În CSS, `.rand` este un rând flex, iar `.casuta` este un pătrat cu chenar.

**Încearcă tu (20 min)**  
- [ ] Pe pagină sunt 30 de căsuțe  
- [ ] Titlul paginii este un singur `h1`

---

## 3. Tastatura

### Exemplul 3 — Butoane, nu poze

```javascript
const randuriTaste = ["ABCDEFGHIJ", "KLMNOPQRS", "TUVWXYZ"];
const tastatura = document.querySelector("#tastatura");
const taste = {};

function creazaTasta(valoare, eticheta) {
  const buton = document.createElement("button");
  buton.type = "button";
  buton.textContent = eticheta;
  buton.addEventListener("click", function () { apasaTasta(valoare); });
  tastatura.appendChild(buton);
  return buton;
}

for (const litere of randuriTaste) {
  for (const litera of litere) {
    taste[litera] = creazaTasta(litera, litera);
  }
}
creazaTasta("STERGE", "Șterge");
creazaTasta("GATA", "Gata");
```

Păstrăm butonul fiecărei litere în `taste`, ca mâine să îl putem colora.

**Încearcă tu (15 min)**  
- [ ] Ai literele A–Z, Șterge și Gata

---

## 4. Literele

### Exemplul 4 — Scriem în căsuța curentă

```javascript
function scrieLitera(litera) {
  if (joculSaTerminat || coloana >= LUNGIME) { return; }
  casute[rand][coloana].textContent = litera;
  coloana = coloana + 1;
}

function stergeLitera() {
  if (joculSaTerminat || coloana === 0) { return; }
  coloana = coloana - 1;
  casute[rand][coloana].textContent = "";
}

function trimiteIncercarea() {
  if (joculSaTerminat) { return; }
  if (coloana < LUNGIME) {
    document.querySelector("#mesaj").textContent = "Cuvântul are 5 litere.";
    return;
  }
  rand = rand + 1;
  coloana = 0;
  if (rand === INCERCARI) {
    joculSaTerminat = true;
    document.querySelector("#mesaj").textContent = "Gata rândurile. Mâine colorăm literele.";
  }
}

function apasaTasta(tasta) {
  if (tasta === "STERGE") { stergeLitera(); return; }
  if (tasta === "GATA") { trimiteIncercarea(); return; }
  scrieLitera(tasta);
}

document.addEventListener("keydown", function (eveniment) {
  const tasta = eveniment.key.toUpperCase();
  if (tasta === "BACKSPACE") { stergeLitera(); return; }
  if (tasta === "ENTER") { trimiteIncercarea(); return; }
  if (tasta.length === 1 && tasta >= "A" && tasta <= "Z") {
    scrieLitera(tasta);
  }
});
```

Folosim `textContent`, nu `innerHTML`. O literă este text, nu cod.

**Încearcă tu (20 min)**  
- [ ] Nu poți scrie a șasea literă pe același rând  
- [ ] Șterge nu trece pe rândul de deasupra  
- [ ] Enter pe un rând incomplet arată mesajul

---

## De făcut azi — „Tabla de joc”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | 6 rânduri a câte 5 căsuțe. Poți scrie și șterge litere cu butoane. |
| **Complet** | Minim + tastatura calculatorului, mesaj când rândul nu este plin, oprire după 6 rânduri și butoanele ținute în obiectul `taste`. |

### Exercițiul A — Tabla (obligatoriu)
`Prenume_Nume_W6_L4` primește litere și de la mouse, și de la tastatură.

### Exercițiul B — Îl faci al tău
Schimbă chenarul căsuței și titlul. Nu schimba 5 și 6: lecția de mâine se bazează pe ele.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
function scrieLitera(litera) {
  casute[coloana][rand].innerHTML = litera;
  coloana = coloana + 1;
}
function stergeLitera() {
  casute[rand][coloana].textContent = "";
  coloana = coloana - 1;
}
```

### Exercițiul D — Explică cu cuvintele tale
Ce înseamnă `casute[rand][coloana]`? De ce `textContent` și nu `innerHTML`? Ce face `keydown`?

**Gata când:**  
- [ ] Poți umple două rânduri și să te oprești la al șaselea  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Căsuța în care urmează să scrii are o clasă `curenta`  
- [ ] Tasta Gata este dezactivată până rândul are 5 litere  
- [ ] Ignoră literele cu diacritice și arată „Scrie fără diacritice”

---

## Greșeli frecvente
1. **`casute[coloana][rand]`** inversează rândul cu coloana.  
2. **Ștergi înainte să micșorezi `coloana`**, deci golești căsuța greșită.  
3. **`innerHTML`** pentru o literă. Folosește `textContent`.  
4. **Uiți `toUpperCase`**, iar `a` nu este `A`.

## Recapitulare pe scurt
1. Tabla este o listă de rânduri, iar fiecare rând este o listă de căsuțe.  
2. `coloana` spune unde scrii.  
3. Ștergerea dă înapoi cu un pas, apoi golește.  
4. Enter trimite doar un rând plin.  
5. Mâine colorăm literele.

## Quiz scurt
1. Câte căsuțe are tabla?  
2. Ce se întâmplă dacă apeși Enter cu 3 litere?  
3. De ce păstrăm butoanele în `taste`?  
4. De ce folosim `textContent`?

## Temă
Scrie într-un comentariu, în VS Code, 8 cuvinte românești de **5 litere**, fără diacritice și fără nume de persoane. Le folosim mâine. Exemple: SOARE, MIERE, LACUL.

## Ce urmează — Lecția 5
Colorăm literele: verde la locul bun, galben dacă este în cuvânt, gri dacă lipsește. Cuvântul se alege din lista ta, după dată.

---

## Răspunsuri
- **Quiz scurt:** (1) 30; (2) apare mesajul și rândul nu se schimbă; (3) ca mâine să le colorăm; (4) litera este text, nu cod HTML.  
- **Exercițiul C:** (1) ordinea este `casute[rand][coloana]`; (2) `innerHTML` trebuie `textContent`; (3) la ștergere micșorezi `coloana` înainte să golești căsuța, și te oprești dacă `coloana` este 0.  
- **Bonus:** clasa `curenta` se pune pe căsuța de la `coloana` și se scoate de pe celelalte; butonul Gata are `disabled` când `coloana < 5`.
