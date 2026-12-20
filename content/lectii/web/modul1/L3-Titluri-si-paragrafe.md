# LECȚIA 3 — Povestea mea într-o pagină
### Titluri și paragrafe
**Modulul 1 · HTML I: Prima mea pagină · 2 ore**  
**Code Maker Club · HTML Starter**

> Azi înveți să scrii **titluri mari și mici** și să împarți textul în **paragrafe**, ca într-o carte sau într-un articol. Paginile tale încep să arate ca niște pagini adevărate!  
> Proiect: **„Povestea mea într-o pagină”** · folder: `Prenume_Nume_W1_L3` (ex. `Ana_Pop_W1_L3`)

---

## Ce facem azi
La final ai o **poveste într-o pagină**, cu un titlu mare, capitole cu titluri mai mici, paragrafe, o linie despărțitoare și o poezie. Știi cele șase titluri (`h1` … `h6`), de ce o pagină are un singur `h1`, cum scrii paragrafe și cum rupi un rând cu `<br>`. Titlurile sunt ca **etichetele de pe sertarele unui dulap**: îți spun repede ce găsești în fiecare, iar un text împărțit în titluri și paragrafe se citește mult mai ușor.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare · scheletul scris singur · articolul de pe Wikipedia |
| 15–45 | Cele șase titluri · un singur `h1` · ordinea titlurilor (**Exemplele 1–3**) |
| 45–65 | Paragrafe și rânduri noi (**Exemplele 4–5**) |
| 65–85 | Linia `<hr>` · titluri și paragrafe împreună (**Exemplele 6–7**) |
| 85–110 | Mini-proiect: povestea mea, plus articolul tău de pe Wikipedia (**Exemplul 8**) |
| 110–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `<h1>` … `<h6>` | Titluri, de la cel mai important la cel mai puțin | `<h2>Capitolul 1</h2>` |
| `<p>` | Un paragraf de text | `<p>A fost odată...</p>` |
| `<br>` | Rupe rândul (fără tag de închidere) | versuri într-un singur `<p>` |
| `<hr>` | Linie despărțitoare între două părți | `<hr>` |

---

## 1. Recapitulare rapidă

Din lecția trecută ții minte că:
- scheletul are `DOCTYPE`, `html`, `head` (informații) și `body` (ce se vede);
- `<title>` apare în fila browserului;
- ultimul tag deschis se închide primul;
- tot ce vrei să se vadă scrii în `<body>`.

**Încearcă tu (8 min)**  
- [ ] Creează folderul `Prenume_Nume_W1_L3` și fișierul `index.html`  
- [ ] Scrie scheletul complet **singur**, cu un `<title>` și un `<p>` în `<body>`, apoi pornește Live Server  
- [ ] Deschide din nou articolul ales pe Wikipedia în lecția trecută și uită-te la **cuprinsul** lui: ce capitole are?  
- [ ] Alege **trei capitole** din articol, cu titlurile lor, pe care le vei scrie azi  

> De aici înainte, exemplele arată doar ce scrii **în interiorul `<body>`**, dacă nu spunem altfel.

---

## 2. Titlurile

HTML are **șase titluri**, de la cel mai mare la cel mai mic: `h1`, `h2`, `h3`, `h4`, `h5`, `h6` („h” vine de la „heading”, adică „titlu”).

### Exemplul 1 — Cele șase titluri

```html
<h1>Titlu 1</h1>
<h2>Titlu 2</h2>
<h3>Titlu 3</h3>
<h4>Titlu 4</h4>
<h5>Titlu 5</h5>
<h6>Titlu 6</h6>
```

În browser, `h1` este cel mai mare, iar `h6` cel mai mic. Pe măsură ce numărul crește, titlul devine mai mic.

> Titlurile se scriu **întotdeauna cu tag de deschidere și de închidere**: `<h2>` … `</h2>`. Numărul din tagul de deschidere trebuie să fie **același** cu cel din închidere.

**Gata când:**  
- [ ] Ai scris toate cele șase titluri și vezi cum se micșorează  
- [ ] Ai verificat că fiecare are și închidere  

### Exemplul 2 — Un singur `h1`

```html
<h1>Animalele mele</h1>
<p>Aici vorbesc despre animalele pe care le iubesc.</p>
```

`h1` este **titlul întregii pagini**, ca titlul unei cărți. De obicei se folosește **o singură dată** pe pagină. Pentru restul titlurilor folosim `h2`, `h3` și așa mai departe.

> Titlurile nu se aleg după cât de **mari** vrei să arate, ci după cât de **importante** sunt. Mărimea o vei schimba mai târziu, cu CSS.

### Exemplul 3 — Titlurile ca un cuprins

Titlurile se așază ca un **cuprins**: `h2` sunt capitolele, iar `h3` sunt părțile din capitole.

```html
<h1>Animalele mele</h1>

<h2>Pisica</h2>
<h3>Cum arată</h3>
<p>Mițu are blană gri și ochi verzi.</p>
<h3>Ce îi place</h3>
<p>Mițu iubește să doarmă la soare.</p>

<h2>Câinele</h2>
<p>Rex aleargă prin parc în fiecare zi.</p>
```

Ordinea corectă merge **pe rând**: după `h1` vine `h2`, după `h2` vine `h3`. Nu sări de la `h2` direct la `h5`.

**Încearcă tu (10 min)**  
- [ ] Scrie Exemplul 3 și schimbă animalele cu ale tale  
- [ ] Scrie într-un comentariu „cuprinsul” paginii tale (lista titlurilor), ca să vezi ce titluri ai  
- [ ] Pune ca `<h1>` **titlul articolului** tău de pe Wikipedia  
- [ ] Pune ca `<h2>` cele **trei capitole** alese, în ordinea din articol  
- [ ] Sub un capitol adaugă un `<h3>` cu o parte mai mică din el  
- [ ] Deschide DevTools cu **F12** (pe Mac **Cmd + Option + I**), fila **Elements**, și verifică dacă titlurile sunt în ordine  

---

## 3. Paragrafele

### Exemplul 4 — Paragrafe

```html
<p>Mă cheamă Ana și am zece ani. Locuiesc într-un oraș mare, lângă un parc cu multe flori.</p>
<p>Îmi place să desenez, să citesc și să mă joc cu pisica.</p>
```

Fiecare `<p>` începe pe un rând nou și are **puțin spațiu** deasupra și dedesubt. Dacă textul este lung, browserul îl rupe singur la marginea ferestrei. Schimbă mărimea ferestrei și vei vedea cum se mută cuvintele.

### Exemplul 5 — Rând nou cu `<br>`

```html
<p>
  Roșu e trandafirul,<br>
  Albastră e violeta,<br>
  Eu învăț HTML,<br>
  Și fac singur pagina.
</p>
```

`<br>` rupe rândul, dar rămâi în **același paragraf**. Nu are tag de închidere.

> Folosește `<br>` doar pentru versuri sau adrese. Pentru un text nou, pune un **paragraf nou**.

**Încearcă tu (12 min)**  
- [ ] Scrie 2 paragrafe despre tine și schimbă lățimea ferestrei browserului  
- [ ] Scrie Exemplul 5 și compară cu o variantă fără `<br>`  
- [ ] Sub **fiecare** capitol `<h2>` din pagina ta, pune **trei paragrafe** `<p>` din articolul de pe Wikipedia, câte 2–3 propoziții  
- [ ] Verifică dacă fiecare paragraf are `</p>` și dacă diacriticele se văd corect  
- [ ] Mută un paragraf în alt capitol și vezi cum se schimbă povestea  

---

## 4. Linia despărțitoare și titlurile împreună

### Exemplul 6 — O linie despărțitoare: `<hr>`

```html
<h2>Capitolul 1</h2>
<p>A fost odată o pisică.</p>
<hr>
<h2>Capitolul 2</h2>
<p>Pisica a găsit o comoară.</p>
```

`<hr>` trasează o **linie orizontală** între două părți ale paginii („hr” vine de la „horizontal rule”). Nu are tag de închidere.

### Exemplul 7 — Titluri și paragrafe împreună

```html
<h1>Excursia mea</h1>

<h2>Ziua 1</h2>
<p>Am plecat dimineața cu trenul.</p>

<h2>Ziua 2</h2>
<p>Am urcat pe munte și am văzut norii de aproape.</p>
```

Observă: după fiecare titlu urmează text (un paragraf) sau un titlu mai mic. Un titlu fără nimic sub el rămâne gol și nu ajută pe nimeni.

**Încearcă tu (10 min)**  
- [ ] Pune o linie `<hr>` între două părți ale paginii tale  
- [ ] Scrie Exemplul 7 și schimbă titlurile și paragrafele cu ale tale  
- [ ] Pune `<hr>` între capitolele paginii tale de pe Wikipedia  
- [ ] Adaugă la sfârșit un capitol „Curiozități”, cu 3–4 fapte scrise pe rânduri separate, cu `<br>`  
- [ ] Verifică în pagină că fiecare titlu are sub el text sau un titlu mai mic  

---

## 5. Mini-proiect

### Exemplul 8 — „Povestea mea într-o pagină”

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Povestea mea</title>
</head>
<body>
  <h1>Povestea mea</h1>

  <h2>Cine sunt</h2>
  <p>Mă cheamă Ana și am zece ani. Locuiesc în Cluj.</p>

  <h2>Ce îmi place</h2>
  <h3>La școală</h3>
  <p>Îmi place ora de desen și ora de informatică.</p>
  <h3>După școală</h3>
  <p>Mă joc cu pisica și citesc povești cu dragoni.</p>

  <hr>

  <h2>Poezia mea</h2>
  <p>
    Plouă mărunt peste sat,<br>
    Eu scriu cod și sunt încântat.
  </p>
</body>
</html>
```

Povestea ta trebuie să fie despre **tine**: schimbă toate textele cu ale tale.

**Gata când:**  
- [ ] Pagina are un singur `<h1>`, mai multe `<h2>` și cel puțin un `<h3>`  
- [ ] Sub fiecare titlu urmează text sau un titlu mai mic  

---

## De făcut azi — „Povestea mea într-o pagină”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O pagină cu un `<h1>`, două titluri `<h2>` și câte un paragraf sub fiecare |
| **Complet** | Minim + un titlu `<h3>`, o linie `<hr>`, o poezie cu `<br>` |

### Pasul 1 — Minim
Pe scheletul complet, scrie în `<body>` un `<h1>` cu titlul povestirii, două titluri `<h2>` și câte un paragraf sub fiecare.

- [ ] Folderul `Prenume_Nume_W1_L3` are `index.html` cu scheletul complet  
- [ ] Titlurile merg în ordine: `h1`, apoi `h2`  
- [ ] Pagina se vede în browser, cu Live Server pornit  

### Pasul 2 — Complet
Îmbunătățești povestea:

- [ ] Are un titlu `<h3>`, cu paragraful lui  
- [ ] Are o linie `<hr>` între două părți  
- [ ] Are o poezie scurtă, cu fiecare vers pe rând nou (`<br>`)  
- [ ] Nu sari peste niveluri (de la `h1` la `h2`, apoi la `h3`)  

---

## Bonus ★★★ — Provocare: Regulile jocului meu
*Doar dacă ai terminat Complet.*

Scrii o pagină care arată ca o carte.

- [ ] Scrie o pagină cu **regulile jocului tău preferat**, cu titluri și paragrafe  
- [ ] Adaugă la pagina ta un capitol din articolul de pe Wikipedia: un `<h2>` cu **trei paragrafe** copiate de acolo și un comentariu cu sursa  
- [ ] Încearcă și `<h5>` și `<h6>` într-o pagină cu cuprins de 4 niveluri  
- [ ] Deschide DevTools cu **F12** (pe Mac **Cmd + Option + I**), fila **Elements**, și caută titlurile paginii tale  

---

## Greșeli frecvente
1. **`<h2>` se închide cu `</h3>`** — numărul trebuie să fie același.  
2. **Mai multe `<h1>` pe aceeași pagină** — folosește un singur `h1`, apoi `h2`.  
3. **Sari de la `h2` la `h5`** — merge pe rând: `h1`, `h2`, `h3`.  
4. **Ai folosit titlul doar ca să arate mare** — alege titlul după importanță, nu după mărime.  
5. **Ai crezut că Enter face rând nou** — folosește `<br>` sau un `<p>` nou.  
6. **Ai uitat `</p>`** — paragraful rămâne deschis și poate încurca ce urmează.  

---

## Recapitulare pe scurt
1. Titlurile merg de la `h1` (cel mai important) la `h6`.  
2. O pagină are, de obicei, **un singur `h1`**.  
3. Titlurile se așază ca un **cuprins**, în ordine, fără sărituri.  
4. `<p>` face paragrafe.  
5. `<br>` rupe rândul; `<hr>` trasează o linie.  

## Quiz scurt
- Care titlu este cel mai mare?  
- Câte `h1` pui de obicei într-o pagină?  
- Ce face `<br>`?  
- Unde pui mai multe idei diferite: în același paragraf sau în paragrafe noi?

## Temă
1. Fă o pagină `index.html` despre **un loc unde ai fost în vacanță** (sau pe care ai vrea să îl vezi): un `<h1>`, cel puțin trei titluri `<h2>`, paragrafe sub ele și o linie `<hr>`. Pune pagina în folderul `Prenume_Nume_W1_L3`.  
2. Refă **4 exemple la alegere** din cele 8, scrise de tine, în VS Code (nu copiate).  
3. **Exemplu pentru acasă — Spațiile în plus se ignoră.** Încearcă-l:

```html
<p>Salut,           lume!</p>
<p>Prima propoziție.
   A doua propoziție.</p>
```

Oricâte spații sau Enter-uri pui între cuvinte, browserul le arată ca **un singur spațiu**. Dacă vrei un rând nou, ai nevoie de un tag.

4. **Încă patru exerciții (B–E):**

**B — Ordinea titlurilor.** Pune titlurile în ordinea corectă, de la cel mai important la cel mai puțin important, pentru o pagină despre sporturi:

```text
Fotbal în echipă (h3)
Sporturile mele (h1)
Antrenamentul de luni (h4)
Sporturi de echipă (h2)
```

**C — Rând nou sau paragraf nou?** Pentru fiecare, alege `<br>` sau `<p>`: (1) un vers de poezie; (2) două idei diferite într-un text; (3) o adresă pe două rânduri.

**D — Găsește greșelile.** Găsește **3 greșeli** în codul de mai jos și repară greșelile:

```text
<h1>Animalele mele</h1>
<h4>Pisica</h4>
<p>Pisica mea doarme mult.
<h2>Câinele</h2>
<p>Câinele meu aleargă.</p>
<h1>Sfârșit</h1>
```

**E — Explică cu cuvintele tale.** Într-un comentariu din cod: de ce nu folosim `h1` pentru orice text care trebuie să arate mare?

## Ce urmează — Lecția 4
Învățăm să facem textul **îngroșat** și **înclinat** și să scriem **liste** cu buline și cu numere, ca într-o rețetă sau într-un top 5.

---

## Răspunsuri
- **Quiz scurt:** (1) `h1`; (2) de obicei unul singur; (3) rupe rândul, dar rămâi în același paragraf (nu are tag de închidere); (4) în paragrafe noi, câte un `<p>` pentru fiecare idee.  
- **Dacă ritmul clasei este lent:** puteți sări peste Exemplul 6 (titluri și paragrafe împreună), ca să rămână timp pentru mini-proiect.  
- **Tema, exercițiul B:** `Sporturile mele (h1)`, `Sporturi de echipă (h2)`, `Fotbal în echipă (h3)`, `Antrenamentul de luni (h4)`.  
- **Tema, exercițiul C:** (1) `<br>`; (2) `<p>` nou; (3) `<br>`.  
- **Tema, exercițiul D:** (1) `h4` ar trebui să fie `h2` (nu se sare peste niveluri); (2) lipsește `</p>` după „doarme mult.”; (3) al doilea `<h1>` — pagina are un singur `h1` (se poate înlocui cu `<h2>`).  
- **Tema, exercițiul E:** titlul se alege după importanță, nu după mărime; programele care citesc pagina cu voce tare și cei care o parcurg repede se orientează după titluri; mărimea se schimbă cu CSS.
