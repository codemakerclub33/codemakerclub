# LECȚIA 5 — Cuvântul zilei II: verificarea literelor
### Două treceri: verde, apoi galben
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Continuăm tabla de ieri. Azi cuvântul **se alege din lista ta**, după dată, iar fiecare literă primește o culoare: **verde** la locul bun, **galben** dacă este în cuvânt, **gri** dacă lipsește.  
> Proiect: **„Cuvântul zilei”** · folder: `Prenume_Nume_W6_L5`, copie a lui `Prenume_Nume_W6_L4`

---

## Ce facem azi
La finalul orei același cuvânt rămâne toată ziua. Un cuvânt ghicit se anunță. După șase greșeli, pagina spune cuvântul.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Lista are cuvinte alese de tine: SOARE, MIERE, LACUL. **Fără nume**, fără porecle, fără insulte.  
- Toate au **5 litere**, fără diacritice, ca tastatura de ieri.  
- Nu căutăm cuvântul pe internet în timpul jocului.  
- Nu salvăm ce a scris copilul. Nu există cont.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Lista și cuvântul zilei (**Exemplul 1**) |
| 15–55 | Două treceri (**Exemplul 2**) |
| 55–85 | Colorăm căsuțele și tastele (**Exemplul 3**) |
| 85–110 | Câștig și pierdere (**Exemplul 4**) |
| 110–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `indexOf(litera)` | Poziția literei sau −1 | în literele rămase |
| `split("")` | Taie cuvântul în litere | `"SOARE"` devine o listă |
| `classList.add("corect")` | Pune clasa de culoare | verde, galben sau gri |
| `%` | Restul împărțirii | alege cuvântul după dată |

---

## 1. Cuvântul zilei

### Exemplul 1 — Aceeași zi, același cuvânt

```javascript
const CUVINTE = ["SOARE", "MIERE", "LACUL", "URSUL", "NORUL", "BARCA", "LEMNE", "FRUNZ"];
const azi = new Date();
const numarZi = azi.getFullYear() * 372 + azi.getMonth() * 31 + azi.getDate();
const secret = CUVINTE[numarZi % CUVINTE.length];
```

`%` dă restul. Orice zi alege o poziție din listă, iar mâine poziția se schimbă. Pune cuvintele tale în locul exemplelor. Verifică lungimea:

```javascript
for (const cuvant of CUVINTE) {
  if (cuvant.length !== 5) {
    console.log("Nu are 5 litere:", cuvant);
  }
}
```

**Încearcă tu (12 min)**  
- [ ] Lista ta are cel puțin 8 cuvinte de 5 litere  
- [ ] `secret` este unul dintre ele

---

## 2. Două treceri

### Exemplul 2 — Întâi locul bun

Dacă marchezi galben înainte de verde, o literă dublă se colorează greșit. De aceea sunt **două treceri**.

```javascript
function evalueaza(incercare) {
  const rezultat = Array(LUNGIME).fill("lipsa");
  const ramase = secret.split("");

  for (let i = 0; i < LUNGIME; i++) {
    if (incercare[i] === secret[i]) {
      rezultat[i] = "corect";
      ramase[i] = null;
    }
  }

  for (let i = 0; i < LUNGIME; i++) {
    if (rezultat[i] !== "corect") {
      const pozitie = ramase.indexOf(incercare[i]);
      if (pozitie !== -1) {
        rezultat[i] = "prezent";
        ramase[pozitie] = null;
      }
    }
  }
  return rezultat;
}
```

`null` înseamnă „litera aceasta a fost deja folosită”. Așa un singur R din cuvânt nu îngălbenește două R-uri din încercare.

**Încearcă tu (25 min)**  
- [ ] `evalueaza(secret)` dă cinci `"corect"`  
- [ ] Pentru secretul `SOARE`, `evalueaza("ROSUE")` are R și E galbene sau verzi după loc, nu cinci verzi

---

## 3. Culorile

### Exemplul 3 — Căsuță și tastă

```javascript
function coloreazaTasta(litera, stare) {
  const tasta = taste[litera];
  if (tasta === undefined) { return; }
  if (tasta.classList.contains("corect")) { return; }
  if (tasta.classList.contains("prezent") && stare === "lipsa") { return; }
  tasta.classList.remove("prezent", "lipsa");
  tasta.classList.add(stare);
}
```

Verde rămâne verde. Galben nu devine gri. În CSS: `.corect` verde închis cu text deschis, `.prezent` galben închis, `.lipsa` gri. Verifică contrastul.

În `trimiteIncercarea`, în locul saltului la rândul următor. Funcția întreagă, cu sfârșitul de joc, este în exemplul 4. Nu păstra și varianta din lecția 4.

```javascript
let incercare = "";
for (const casuta of casute[rand]) {
  incercare = incercare + casuta.textContent;
}
const rezultat = evalueaza(incercare);
for (let i = 0; i < LUNGIME; i++) {
  casute[rand][i].classList.add(rezultat[i]);
  coloreazaTasta(incercare[i], rezultat[i]);
}
```

**Încearcă tu (20 min)**  
- [ ] O literă bună la locul ei este verde și pe tablă, și pe tastă  
- [ ] O literă lipsă este gri

---

## 4. Sfârșitul

### Exemplul 4 — Ai nimerit sau s-au terminat rândurile

Înlocuiește **toată** funcția `trimiteIncercarea` din lecția 4. Altfel rândul crește de două ori.

```javascript
function trimiteIncercarea() {
  if (joculSaTerminat) { return; }
  if (coloana < LUNGIME) {
    document.querySelector("#mesaj").textContent = "Cuvântul are 5 litere.";
    return;
  }
  let incercare = "";
  for (const casuta of casute[rand]) {
    incercare = incercare + casuta.textContent;
  }
  const rezultat = evalueaza(incercare);
  for (let i = 0; i < LUNGIME; i++) {
    casute[rand][i].classList.add(rezultat[i]);
    coloreazaTasta(incercare[i], rezultat[i]);
  }
  const aCastigat = rezultat.every(function (stare) { return stare === "corect"; });
  rand = rand + 1;
  coloana = 0;
  if (aCastigat) {
    joculSaTerminat = true;
    document.querySelector("#mesaj").textContent = "Ai găsit cuvântul.";
  } else if (rand === INCERCARI) {
    joculSaTerminat = true;
    document.querySelector("#mesaj").textContent = "Cuvântul era " + secret + ".";
  }
}
```

Mesajul final stă într-un element cu `role="status"`, ca să fie anunțat.

**Încearcă tu (15 min)**  
- [ ] Cuvântul secret, scris corect, oprește jocul  
- [ ] Nu poți scrie după câștig

---

## De făcut azi — „Verificarea literelor”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O încercare se colorează: verde la locul bun, gri dacă litera lipsește. |
| **Complet** | Minim + galben doar pentru literele rămase, cuvântul zilei din lista ta, taste colorate fără să coboare de la verde la gri, mesaj de câștig și de final. |

### Exercițiul A — Jocul (obligatoriu)
`Prenume_Nume_W6_L5` alege un cuvânt din lista ta și colorează un rând.

### Exercițiul B — Îl faci al tău
Înlocuiește lista cu 8 cuvinte de 5 litere scrise de tine. Rulează verificarea de lungime.

### Exercițiul C — Găsește greșelile
Secretul este `SOARE`. Funcția marchează galben **înainte** de verde, de la stânga la dreapta. Ce culoare greșită primește primul R din `ROARE`, și ce se întâmplă cu R-ul de pe poziția 4?

### Exercițiul D — Explică cu cuvintele tale
De ce sunt două treceri? Ce face `null` în lista `ramase`? De ce nu lăsăm o tastă verde să devină gri?

**Gata când:**  
- [ ] Același cuvânt apare dacă reîncarci pagina în aceeași zi  
- [ ] Ai răspuns la B–D

---

## Bonus ★★★ — Provocare
- [ ] Un cuvânt care nu este în listă primește mesajul „Nu este în lista mea”, iar rândul nu se consumă  
- [ ] Animația de culoare durează cel puțin 0,3 secunde pe căsuță, fără licărire  
- [ ] Arată câte cuvinte ai în listă, nu cuvântul secret

---

## Greșeli frecvente
1. **O singură trecere**, de la stânga la dreapta, colorează greșit literele duble.  
2. **Uiți `null`**, iar aceeași literă din secret se folosește de două ori.  
3. **Cuvinte cu diacritice sau cu lungime diferită.**  
4. **Tasta verde este acoperită** de gri la o încercare ulterioară.

## Recapitulare pe scurt
1. Ziua alege un cuvânt cu `%`.  
2. Trecerea 1 marchează verde și consumă litera.  
3. Trecerea 2 marchează galben doar în literele rămase.  
4. Restul este gri.  
5. Verdele de pe tastă nu mai coboară.

## Quiz scurt
1. De ce înmulțim anul, luna și ziua înainte de `%`?  
2. Ce întoarce `indexOf` dacă litera nu este în listă?  
3. De ce verdele se marchează primul?  
4. Ce mesaj apare după șase încercări greșite?

## Temă
Alege tu un cuvânt de 5 litere din listă. Spune, fără să te uiți în cod, care litere ar fi verzi, galbene sau gri pentru secretul de azi. Apoi verifici în joc.

## Ce urmează — Lecția 6
Ieșim din căsuțe. Desenăm pe o **pânză** și mișcăm o minge cu gravitație.

---

## Răspunsuri
- **Quiz scurt:** (1) ca fiecare zi să dea un număr diferit, apoi restul îl încadrează în listă; (2) −1; (3) ca o literă deja așezată bine să nu mai fie oferită și ca galben; (4) „Cuvântul era …” urmat de secret.  
- **Exercițiul C:** primul R din `ROARE` este marcat galben, pentru că fură singurul R din `SOARE`, cel de pe poziția 4. R-ul de pe poziția 4 rămâne gri. Cu verdele întâi, poziția 4 este verde, iar primul R nu mai are un R rămas, deci este gri.  
- **Exercițiul D:** două treceri separă „la locul ei” de „este undeva”; `null` consumă litera; o informație mai bună nu este înlocuită de una mai slabă.  
- **Bonus:** compari încercarea cu `CUVINTE` înainte să crești `rand`.
