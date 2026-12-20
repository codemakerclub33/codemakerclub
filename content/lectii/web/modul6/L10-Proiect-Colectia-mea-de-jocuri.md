# LECȚIA 10 — Proiect: Colecția mea de jocuri
### Șapte jocuri, o pagină, recordurile tale
**Modulul 6 · Jocuri web · 2 ore**  
**Code Maker Club · Web Game Maker**

> Ai făcut șapte jocuri. Azi le pui într-o **colecție**: un cartonaș pentru fiecare, un buton „Joacă” și recordul citit din browser. La final verifici colecția singur, pe ecran.  
> Proiect: **„Colecția mea de jocuri”** · folder: `Prenume_Nume_W6_L10` (ex. `Ana_Pop_W6_L10`)

---

## Ce facem azi
La finalul orei ai o pagină cu cartonașe făcute dintr-o listă. Din fiecare joc te poți întoarce la colecție. Recordurile sunt numerele salvate în lecțiile trecute.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Siguranță înainte de toate
- Colecția stă pe calculatorul tău. Nu o publicăm azi.  
- Recordurile sunt numere. Nu adăugăm nume, vârstă sau școală.  
- Dacă un joc nu este gata, cartonașul poate spune „în lucru”. Nu lăsăm un link stricat.  
- Verificarea o faci singur, pe ecran.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Adunăm folderele (**Exemplul 1**) |
| 20–40 | Pagina (**Exemplul 2**) |
| 40–70 | Lista și recordurile (**Exemplul 3**) |
| 70–95 | Cartonașele și întoarcerea (**Exemplul 4**) |
| 95–120 | Verificarea finală |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| o listă de obiecte | Descrie jocurile | nume, folder, cheie |
| `getItem(cheie)` | Citește un record | doar dacă cheia există |
| `Number` și `Number.isNaN` | Refuză un text stricat | „abc” devine 0 |
| `createElement` | Face cartonașul | din listă, nu copiat de șapte ori |

---

## 1. Folderele

### Exemplul 1 — Lângă pagina mare

În `Prenume_Nume_W6_L10` copiezi fiecare joc într-un subfolder:

```text
index.html
stil.css
script.js
monstri/     lecția 1
clicker/     lecția 2
simon/       lecția 3
cuvant/      lecția 5, tabla cu culori
minge/       lecția 6
dino/        lecția 8
pasare/      lecția 9
```

Lecțiile 4 și 7 sunt pașii dinainte. În colecție intră jocul **gata**: cuvântul colorat și dinozaurul cu cactuși.

**Încearcă tu (15 min)**  
- [ ] Deschizi fiecare `index.html` din subfolder și jocul pornește  
- [ ] Numele folderelor sunt cu litere mici, fără spații

---

## 2. Pagina

### Exemplul 2 — Locul pentru cartonașe

```html
<main>
  <h1>Colecția mea de jocuri</h1>
  <p id="rezumat">Șapte jocuri făcute în acest modul.</p>
  <div id="lista"></div>
</main>
```

`.card` are titlu, descriere, record și un link „Joacă”. Grila poate fi cea din Modulul 5: `repeat(auto-fit, minmax(240px, 1fr))`.

**Încearcă tu (10 min)**  
- [ ] Pagina are un singur `h1` și un loc gol `#lista`

---

## 3. Lista

### Exemplul 3 — Citim recordul cu grijă

```javascript
const jocuri = [
  { nume: "Vânătoare de monștri", descriere: "Prinde creatura prietenoasă în 30 de secunde.", folder: "monstri", cheieRecord: "recordMonstri" },
  { nume: "Clicker", descriere: "Strânge puncte și cumpără ajutoare.", folder: "clicker", cheieRecord: "clickerSalvare" },
  { nume: "Simon spune", descriere: "Repetă ordinea culorilor.", folder: "simon", cheieRecord: "recordSimon" },
  { nume: "Cuvântul zilei", descriere: "Găsește cuvântul de 5 litere.", folder: "cuvant", cheieRecord: null },
  { nume: "Mingea care sare", descriere: "O minge și gravitația.", folder: "minge", cheieRecord: null },
  { nume: "Dino în deșert", descriere: "Sari peste cactuși.", folder: "dino", cheieRecord: "recordDino" },
  { nume: "Păsărica zburătoare", descriere: "Treci prin spațiile dintre țevi.", folder: "pasare", cheieRecord: "recordPasare" }
];

function citesteRecord(cheie) {
  const text = localStorage.getItem(cheie);
  const valoare = Number(text);
  if (text === null || Number.isNaN(valoare)) { return 0; }
  return valoare;
}

function citesteMonede() {
  const text = localStorage.getItem("clickerSalvare");
  if (text === null) { return 0; }
  try {
    const date = JSON.parse(text);
    return typeof date.monede === "number" ? date.monede : 0;
  } catch (eroare) {
    return 0;
  }
}
```

Cheile sunt **aceleași** ca în jocuri. Clickerul nu are un record simplu: are un obiect salvat, deci citim monedele separat.

**Încearcă tu (20 min)**  
- [ ] `citesteRecord("recordDino")` dă un număr, nu `NaN`  
- [ ] O cheie lipsă dă 0

---

## 4. Cartonașele

### Exemplul 4 — O funcție pentru toate cartonașele

```javascript
function textRecord(joc) {
  if (joc.folder === "clicker") { return "Monede: " + citesteMonede(); }
  if (joc.cheieRecord === null) { return "Fără record"; }
  return "Record: " + citesteRecord(joc.cheieRecord);
}

function creeazaCard(joc) {
  const card = document.createElement("article");
  card.className = "card";
  const titlu = document.createElement("h2");
  titlu.textContent = joc.nume;
  const text = document.createElement("p");
  text.textContent = joc.descriere;
  const record = document.createElement("p");
  record.textContent = textRecord(joc);
  const link = document.createElement("a");
  link.href = joc.folder + "/index.html";
  link.textContent = "Joacă";
  card.append(titlu, text, record, link);
  return card;
}

const lista = document.querySelector("#lista");
for (const joc of jocuri) {
  lista.appendChild(creeazaCard(joc));
}
```

În fiecare joc, adaugă un link „Înapoi” către `../index.html`. Altfel rămâi în subfolder.

**Încearcă tu (20 min)**  
- [ ] Sunt 7 cartonașe  
- [ ] „Joacă” deschide jocul potrivit  
- [ ] „Înapoi” revine la colecție  
- [ ] Recordul din vânătoare este același număr ca în joc

---

## De făcut azi — „Colecția mea de jocuri”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O pagină cu cel puțin 3 jocuri care pornesc, fiecare cu buton „Joacă”. |
| **Complet** | Șapte cartonașe din listă, recordurile citite în siguranță, link de întoarcere în fiecare joc și o verificare de două minute, în comentarii. |

### Exercițiul A — Colecția (obligatoriu)
`Prenume_Nume_W6_L10` deschide jocurile tale.

### Exercițiul B — Îl faci al tău
Schimbă descrierile, ca să spună ce ai schimbat tu la fiecare joc. Nu pune numele tău real.

### Exercițiul C — Găsește greșelile
Găsește **3 greșeli**:

```javascript
link.href = joc.nume;
record.textContent = localStorage.getItem(joc.cheieRecord);
const date = JSON.parse(localStorage.getItem("clickerSalvare"));
```

### Exercițiul D — Explică cu cuvintele tale
De ce facem cartonașele dintr-o listă? De ce `Number`? De ce clickerul nu folosește `citesteRecord`?

**Gata când:**  
- [ ] Poți juca și te poți întoarce  
- [ ] Ai scris într-un comentariu ce joc îți place și de ce

---

## Bonus ★★★ — Provocare
- [ ] Un al optulea cartonaș, „Jocul meu”, dacă ai făcut ceva în plus în teme  
- [ ] Sortează cartonașele, cele cu record mai mare întâi  
- [ ] Arată câte jocuri au record mai mare decât 0

---

## Greșeli frecvente
1. **Link către nume**, nu către folder.  
2. **Cheie scrisă altfel** decât în joc, deci recordul pare 0.  
3. **`JSON.parse` pe `null`** crapă pagina.  
4. **Lipsește „Înapoi”.**  
5. **Date personale** în descriere.

## Recapitulare pe scurt
1. Cele șapte jocuri stau în subfoldere.  
2. O listă descrie colecția.  
3. Cartonașele se fac din listă.  
4. Recordul se citește ca număr, iar textul stricat devine 0.  
5. Verifici ce ai construit tu, pe ecran.

## Quiz scurt
1. De ce nu punem în colecție și lecția 4, și lecția 5?  
2. Ce face `Number.isNaN`?  
3. Unde duce linkul „Înapoi”?  
4. Ce fel de date avem voie să salvăm?

## Temă
Deschide colecția pe ecran. Alege un joc și scrie într-un comentariu o regulă pe care ai scris-o tu, nu una copiată. Păstrează folderul `Prenume_Nume_W6_L10`.

## Ce urmează
Ai încheiat **Jocuri web**. Poți relua orice modul și îți poți îmbunătăți un joc, păstrând aceleași reguli de siguranță: fără date personale, fără licăriri, fără imagini luate de pe internet.

---

## Răspunsuri
- **Quiz scurt:** (1) lecția 4 este tabla, lecția 5 este același joc, gata; (2) spune dacă `Number` nu a putut citi un număr; (3) la `index.html` din folderul colecției, adică `../index.html` dintr-un joc; (4) doar numere de joc, nu date personale.  
- **Exercițiul C:** (1) `href` este `folder + "/index.html"`; (2) treci valoarea prin `citesteRecord`, nu pui `null` direct în pagină; (3) verifici că textul nu este `null` și că `monede` este număr, într-un `try`.  
- **Exercițiul D:** lista se schimbă într-un loc, iar pagina se construiește singură; `Number` transformă textul salvat; clickerul a salvat un obiect, nu un singur număr.  
- **Bonus:** sortezi o copie a listei cu `slice().sort`, comparând recordurile; nu schimbi lista originală dacă vrei să păstrezi ordinea lecțiilor.
