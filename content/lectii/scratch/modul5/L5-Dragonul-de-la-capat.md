# Lecția 5 — Dragonul de la capăt
### Un șef cu bară de viață, trei faze de atac, foc care se împrăștie și un erou care trage în el
**Modulul 5 · Reguli de joc · Block 2**  
**Code Maker Club · Maestru de jocuri**

> Azi faci **bătălia cu șeful**: un dragon cu **40 de puncte de viață**, afișate pe o **bară**. Cu cât îl lovești mai mult, cu atât trece prin **3 faze**: aruncă tot mai multe bile de foc, tot mai repede. Tu tragi cu săgeți (clone), eviți focul și ai 3 vieți.  
> Proiect: **„Dragonul de la capăt”** · fișier: `Prenume_Nume_M5_L5` (ex. `Ana_Pop_M5_L5`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o luptă întreagă: tragi în dragon, bara lui scade, el își schimbă fața și atacul la fiecare fază, iar tu eviți focul. Dacă bara ajunge la zero, câștigi; dacă pierzi cele 3 vieți, pierzi. Cu steagul verde, lupta pornește mereu curat.  
**Minim:** Erou, Săgeată (clone), Dragon, Foc (clone), Viața (bara, cu **Stilou**) și Arbitrul, cu un **bloc propriu cu intrare** pentru aruncarea focului și **două liste** care spun ce face dragonul în fiecare fază. Dragonul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 7 și 8 (Poțiunea și Meteorul), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Meteor. Tu alegi cât de des cade meteorul și cât vindecă poțiunea.

## De ce contează
Un șef bun nu face același lucru de la început până la sfârșit. El are **faze**: după câte lovituri a primit, **își schimbă comportamentul**. Aici faza vine dintr-o singură variabilă (`faza`), calculată din viața dragonului (`hp`), iar **datele fazelor** (câte bile de foc, cât de des) stau în **liste**: `element (faza) din [foc_faza]`. Ca să schimbi dificultatea, schimbi o listă, nu un script.

**În clasă:** variabilele pentru toate personajele sunt `hp`, `faza`, `vieți`, `protejat`, `erou_x` și `foc_n`. Variabila `gata` este **doar pentru Săgeată**. Variabila `dir` este **doar pentru Dragon**. Variabilele `viteza`, `k` și `clona` sunt **doar pentru Foc**. Listele `foc_faza` și `pauza_faza` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: un dragon care își schimbă atacul |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Dragonul de la capăt” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (10):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span> · <span style="color:#0FBD8C;font-weight:700">Stilou</span>  
*(Folosești ce ai învățat în M1–M4. Extensia **Stilou** o adaugi din colțul din stânga jos.)*

**Blocuri noi azi:** niciunul. Reluăm clonele, listele, blocul propriu cu intrare și Stilou (din M4). Ce e nou e **ideea de fază**: un număr calculat din viață, care alege ce face șeful.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `difuzează … și așteaptă`, `când tasta [ ] este apăsată` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `mergi ( ) pași`, `orientează-te în direcția`, `poziția x`, `poziția y` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `sau`, `și`, `( ) < ( )`, `( ) > ( )`, `( ) + ( )`, `( ) − ( )`, `( ) * ( )`, `( ) / ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |
| <span style="color:#0FBD8C;font-weight:700">Stilou</span> | `șterge tot`, `stilou jos`, `stilou sus`, `setează grosimea stiloului la`, `setează [culoarea] stiloului la` |

### 1) Eroul și săgețile
1. Eroul stă jos, la `y: -140`, și merge stânga–dreapta cu `6` pași, cu săgețile. Își scrie mereu poziția în variabila `erou_x` (o folosește Complet)
2. Săgeata-model stă ascunsă. Când apeși `spațiu`, dacă `gata = 1`, pune `gata` pe `0`, merge la Erou, **20 de pași mai sus**, face o clonă, așteaptă `0,4` secunde și pune `gata` pe `1`: o săgeată la fiecare `0,4` secunde, nu `100`
3. Clona se **orientează în direcția `0`** (în sus), se arată și repetă până când `poziția y > 170`: merge `10` pași. Dacă **atinge Dragon**, scade `hp` cu `1`, pornește un sunet și dispare
4. La sfârșit, dacă n-a lovit nimic, clona **dispare** (altfel rămân sute de clone pe scenă)

**Încearcă tu — săgețile (4–5 min)**  
- [ ] Eroul merge stânga–dreapta cu săgețile și stă jos  
- [ ] `spațiu` trage o săgeată în sus, cel mult una la `0,4` secunde  
- [ ] Dacă ții `spațiu` apăsat, trag săgeți la intervale egale, fără să se adune pe scenă  

### 2) Dragonul și bara de viață
1. **Dragonul** stă sus, la `y: 110`, și merge stânga–dreapta: `modifică x cu ((dir) * ((faza) + 1))`. Cu cât faza e mai mare, cu atât merge mai repede. La `x > 200` sau `x < -200` își întoarce direcția (`dir * -1`)
2. `hp` pornește de la `40`. Fiecare săgeată care îl atinge scade `hp` cu `1`
3. **Bara de viață** e personajul `Viața`, desenat cu **Stilou**: într-un `la infinit`, șterge tot, merge la `x: -100`, `y: 165`, coboară stiloul și merge la `x = -100 + (hp * 2,5)`. Linia are `100` de pași la `hp = 40`, apoi scade
4. Dragonul are **3 costume**, `verde`, `portocaliu` și `roșu`, în această ordine: își schimbă costumul la numărul fazei (`schimbă costumul la (faza)`)

**Încearcă tu — dragonul (4–5 min)**  
- [ ] Dragonul merge stânga–dreapta sus și se întoarce la capete  
- [ ] Fiecare săgeată care îl atinge scade `hp` cu `1`  
- [ ] Bara de sus scade când scade `hp`; dacă setezi temporar `hp` pe `20`, bara e la jumătate  

### 3) Fazele și focul
1. **Faza** se calculează din `hp`: `1` dacă `hp > 26`, `2` dacă `hp > 13`, altfel `3`. Dragonul o recalculează la infinit și își schimbă costumul
2. Listele `foc_faza` (câte bile aruncă) și `pauza_faza` (cât așteaptă între atacuri) au **3 numere**, câte unul pe fază: `1`, `3`, `5` bile și `1,5`, `1,2`, `0,9` secunde
3. Blocul tău, `aruncă (câte)`, pune `câte` în variabila `foc_n` și difuzează `aruncă_foc` **și așteaptă**. Dragonul, în `la infinit`, cheamă `aruncă (element (faza) din [foc_faza])`, apoi așteaptă `(element (faza) din [pauza_faza])`
4. **Focul** (modelul) merge la Dragon, pune `viteza` pe `faza + 2` și repetă `foc_n` ori: se **orientează în direcția** `180 + ((k − ((foc_n + 1) / 2)) * 25)` (în jos, în evantai), face o clonă și crește `k`. Clona merge `viteza` pași până când `poziția y < -160`. **Atenție:** și clonele primesc mesajul `aruncă_foc`, așa că modelul are variabila privată `clona` pe `0`, iar fiecare clonă își pune `1`: doar cine are `clona = 0` aruncă focul

**Încearcă tu — fazele (4–5 min)**  
- [ ] Cu `hp = 40` dragonul aruncă **1 bilă** o dată la `1,5` secunde  
- [ ] Setezi temporar `hp` pe `20`: aruncă **3 bile** în evantai, mai des, iar costumul se schimbă  
- [ ] Setezi temporar `hp` pe `10`: aruncă **5 bile**, încă și mai des  

### 4) Lovit, final și restart
1. **Eroul**: în `la infinit`, dacă **atinge Foc** și `protejat = 0`, scade `vieți` cu `1`, pune `protejat` pe `1`, devine transparent, așteaptă `1,5` secunde, își anulează efectele și pune `protejat` pe `0`. Verificarea e **în Erou**: așa o bilă nu scade două vieți
2. **Arbitrul**, la steag: pune `hp` pe `40`, `vieți` pe `3`, `faza` pe `1`, `protejat` pe `0`, **umple listele**, difuzează `lume` și **așteaptă până când `hp < 1` sau `vieți < 1`**. Dacă `hp < 1`, difuzează `câștigat`; altfel `pierdut`
3. La `câștigat`, spune „Ai învins dragonul!” și oprește totul. La `pierdut`, spune „Dragonul a câștigat!” și oprește totul
4. Steagul verde reface totul: clonele vechi se șterg, listele se golesc și se umplu din nou

**Încearcă tu — finalul (3–4 min)**  
- [ ] Un foc te atinge: pierzi **o singură** viață și clipești 1,5 secunde  
- [ ] Setezi temporar `hp` pe `0`: „Ai învins dragonul!”; setezi `vieți` pe `0`: „Dragonul a câștigat!”  
- [ ] Steag din nou → `hp` e `40`, ai `3` vieți, dragonul e în faza `1`  

---

## Greșeli frecvente
1. **Săgeata nu pleacă** — modelul e ascuns și clona nu are `arată`, sau `gata` nu e pus pe `1` la început.  
2. **Tragi `100` de săgeți pe secundă** — lipsește `gata` sau `așteaptă 0,4`.  
3. **Săgeata trece prin dragon** — lipsește `dacă atinge [Dragon]?` în clonă, sau `hp` nu scade.  
4. **Bara de viață nu scade** — lipsește `șterge tot` din `la infinit`, sau linia nu folosește `hp`.  
5. **Faza nu se schimbă** — comparațiile cu `hp` sunt inversate (`>` în loc de `<`), sau numerele `26` și `13` sunt greșite.  
6. **Focul nu pleacă din dragon** — modelul Foc nu merge la Dragon, sau `foc_n` nu e pus înainte de `difuzează aruncă_foc`.  
7. **Toate bilele merg în aceeași direcție** — lipsește formula unghiului cu `k`: `180 + ((k − ((foc_n + 1) / 2)) * 25)`.  
8. **Pierzi 3 vieți dintr-o lovitură** — lipsește `protejat`, sau verificarea e în bile, nu în Erou.  
9. **Lupta nu se termină** — Arbitrul nu așteaptă `hp < 1` **sau** `vieți < 1`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L5`, nu un fișier vechi.  

---

## De făcut azi — „Dragonul de la capăt”
Salvat: `Prenume_Nume_M5_L5`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 6 personaje · săgeți cu clone și `gata` · dragon cu bară de viață · 3 faze după `hp` · bloc `aruncă (câte)` și listele fazelor · lovit cu `protejat` · câștig și pierdere · restart la steag |
| **Complet (ținta orei)** | Minim + **Poțiunea** + **Meteorul** (≥ 12 blocuri diferite), scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
Adaugi extensia **Stilou** (butonul din stânga jos).  
**Decorul:** unul de peșteră sau de cer întunecat, de exemplu `Castle 4`, redenumit `Arena`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `35` %. La **Direcție**, alegi **„nu se rotește”**
- `Săgeată`: un dreptunghi mic, galben, desenat de tine, **orientat spre dreapta** (direcția implicită), ca să se rotească corect în sus când îi pui direcția `0`. Adaugi sunetul `Pop`
- `Dragon`: un dragon desenat de tine (sau un personaj din bibliotecă, de exemplu `Dragon`), cu **3 costume**: `verde`, `portocaliu` și `roșu`, în această ordine
- `Foc`: o bilă portocalie mică, desenată de tine
- `Viața`: un personaj mic, orice formă (nu se vede, doar desenează cu stilul)
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de jos

La Complet adaugi `Poțiune` (o sticluță verde, desenată de tine) și `Meteor` (**2 costume**: `avertisment`, un triunghi roșu, și `meteor`, o stâncă mare, în această ordine).  
**Variabilele:** `hp`, `faza`, `vieți`, `protejat`, `erou_x` și `foc_n`, **pentru toate personajele**; bifezi `hp` și `vieți`. Pe Săgeată adaugi `gata`, **doar pentru acest personaj**. Pe Dragon adaugi `dir`, **doar pentru acest personaj**. Pe Foc adaugi `viteza`, `k` și `clona`, **doar pentru acest personaj**. **Listele:** `foc_faza` și `pauza_faza`, **pentru toate personajele**.

- [ ] Extensia Stilou și decorul `Arena`  
- [ ] Personajele `Erou`, `Săgeată` (cu `Pop`), `Dragon` (3 costume în ordine), `Foc`, `Viața` și `Arbitrul`  
- [ ] Variabilele `hp`, `faza`, `vieți`, `protejat`, `erou_x`, `foc_n` (pentru toate) și `gata`, `dir`, `viteza`, `k`, `clona` (private), listele `foc_faza` și `pauza_faza`  

### Pasul 2 — Arbitrul, Eroul și Săgeata *(Minim)*
Ordinea e un **model**: poți schimba pozițiile, numerele și textele.

**Arbitrul** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează hp la</span> `40`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează faza la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [foc_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [pauza_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `1` <span style="color:#FF8C1A;font-weight:700">la [foc_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `3` <span style="color:#FF8C1A;font-weight:700">la [foc_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `5` <span style="color:#FF8C1A;font-weight:700">la [foc_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `1,5` <span style="color:#FF8C1A;font-weight:700">la [pauza_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `1,2` <span style="color:#FF8C1A;font-weight:700">la [pauza_faza]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `0,9` <span style="color:#FF8C1A;font-weight:700">la [pauza_faza]</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-200` <span style="color:#4C97FF;font-weight:700">y:</span> `-150`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(hp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(hp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `pierdut`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai învins dragonul!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Dragonul a câștigat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

**Erou** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `35` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-140`  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `6`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-6`  
↳ <span style="color:#FF8C1A;font-weight:700">setează erou_x la</span> <span style="color:#4C97FF;font-weight:700">(poziția x)</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Foc]?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(protejat)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică vieți cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [fantomă] la</span> `60`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1,5` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `0`  

**Săgeată** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">setează gata la</span> `1`  

<span style="color:#E6A800;font-weight:700">când tasta [spațiu] este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(gata)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează gata la</span> `0`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la</span> `[Erou]`  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `20`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,4` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">setează gata la</span> `1`  

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `170` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi</span> `10` pași  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Dragon]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică hp cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

- [ ] Arbitrul pune `hp` `40`, `vieți` `3`, umple listele și difuzează `lume`  
- [ ] Eroul merge stânga–dreapta, jos  
- [ ] `spațiu` trage o săgeată la `0,4` secunde  
- [ ] Săgeata lovește dragonul și `hp` scade  

### Pasul 3 — Dragonul, Focul și Viața *(Minim)*
**Dragon** are 5 scripturi. Mai întâi **blocul tău**, cu o intrare:

<span style="color:#FF6680;font-weight:700">definește aruncă (câte)</span>  
<span style="color:#FF8C1A;font-weight:700">setează foc_n la</span> `(câte)`  
<span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `aruncă_foc`  

Apoi pornirea, mersul, fazele și atacul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `60` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `110`  
<span style="color:#FF8C1A;font-weight:700">setează dir la</span> `1`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `((dir) * ((faza) + 1))`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `200` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `-200` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează dir la</span> `((dir) * -1)`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează faza la</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(hp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `27` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează faza la</span> `2`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(hp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `14` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează faza la</span> `3`  
↳ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> <span style="color:#FF8C1A;font-weight:700">(faza)</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF6680;font-weight:700">aruncă</span> `(element (faza) din [foc_faza])`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `(element (faza) din [pauza_faza])` secunde  

**Foc** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `aruncă_foc`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(clona)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la</span> `[Dragon]`  
↳ <span style="color:#FF8C1A;font-weight:700">setează viteza la</span> `((faza) + 2)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează k la</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(foc_n)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `(180 + (((k) - (((foc_n) + 1) / 2)) * 25))`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică k cu</span> `1`  

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FF8C1A;font-weight:700">setează clona la</span> `1`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `-160` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi</span> <span style="color:#FF8C1A;font-weight:700">(viteza)</span> pași  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Viața** are un script, cu Stilou:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#0FBD8C;font-weight:700">setează [culoarea] stiloului la</span> `0`  
<span style="color:#0FBD8C;font-weight:700">setează grosimea stiloului la</span> `10`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#0FBD8C;font-weight:700">șterge tot</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-100` <span style="color:#4C97FF;font-weight:700">y:</span> `165`  
↳ <span style="color:#0FBD8C;font-weight:700">stilou jos</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(-100 + ((hp) * 2,5))` <span style="color:#4C97FF;font-weight:700">y:</span> `165`  
↳ <span style="color:#0FBD8C;font-weight:700">stilou sus</span>  

- [ ] Dragonul merge sus, stânga–dreapta, și își schimbă costumul când trece de la o fază la alta  
- [ ] Faza `1`: o bilă la `1,5` secunde; faza `2`: `3` bile în evantai; faza `3`: `5` bile, tot mai des  
- [ ] Bara de sus scade când lovești dragonul  
- [ ] Te lovește o bilă: pierzi o viață, clipești `1,5` secunde  
- [ ] La `hp = 0` sau `vieți = 0` lupta se termină  
- [ ] Steag din nou → totul pornește curat  
- [ ] Salvat: `Prenume_Nume_M5_L5`  

**→ Minim când:** joci o luptă întreagă, de la start până câștigi sau pierzi, iar steagul verde pornește mereu o luptă nouă.

### Pasul 4 — Poțiunea și Meteorul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Poțiunea** *(un vindecător care cade din cer)*:

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La `lume` stă ascunsă. Din 10 în 12 secunde cade de sus, într-un loc aleatoriu | `ascunde`, `la infinit`, `așteaptă (alege aleator între 10 și 12)`, `mergi la x: (alege aleator între -200 și 200) y: 170`, `arată` |
| Cade încet până jos | `repetă până când (poziția y < -150)`, `modifică y cu -3` |
| Dacă o atinge Eroul, primești o viață (cel mult `5`) și poțiunea dispare | `dacă (atinge [Erou]?) și (vieți < 5)`, `modifică vieți cu 1`, `pornește sunetul`, `ascunde` |

**Meteorul** *(≥ 12 blocuri diferite)*: un atac cu **avertisment**, în faza `3`. Eroul trebuie să **vadă** de unde vine.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La `lume` stă ascuns, mic | `ascunde`, `setează mărimea la` |
| La fiecare `6` secunde, dar **doar în faza `3`**, începe un atac | `la infinit`, `așteaptă 6`, `dacă (faza = 3)` |
| **Avertisment:** un triunghi roșu apare sus, **deasupra Eroului**, o secundă | `schimbă costumul la [avertisment]`, `mergi la x: (erou_x) y: 160`, `arată`, `așteaptă 1` |
| Apoi meteorul **cade** pe aceeași verticală | `schimbă costumul la [meteor]`, `repetă până când (poziția y < -150)`, `modifică y cu -12`, `ascunde` |
| **Erou**: meteorul îl rănește la fel ca focul | în condiția din Erou, `atinge [Foc]?` devine `(atinge [Foc]?) sau (atinge [Meteor]?)` |

**Tu alegi:** cât de des cade meteorul, cât de repede și cât vindecă poțiunea.

- [ ] Poțiunea cade din când în când și, prinsă, îți dă o viață (maximum `5`)  
- [ ] În faza `3`, apare un triunghi roșu sus și, după o secundă, cade un meteor chiar acolo  
- [ ] Meteorul te rănește ca și focul, o singură dată (cu `protejat`)  
- [ ] Steag din nou → poțiunea și meteorul sunt ascunse  
- [ ] Salvat din nou: `Prenume_Nume_M5_L5`  

**Gata Complet când:** joci o luptă în care ai prins o poțiune și ai evitat un meteor.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet pe fază:** la fiecare schimbare de fază, dragonul scoate un sunet (de exemplu `Pop`) și spune „Mă înfurii!”.  
- [ ] ★★★ **Provocare:** **fază 4.** Când `hp < 7`, dragonul se **împarte în două**: apare un al doilea dragon (clonă) care merge în sens invers. Trebuie să scazi `hp` o singură dată pe săgeată, nu de două ori. Scrii singur scripturile.

## Recapitulare rapidă
1. **Faza** se calculează din `hp` (`1`, `2` sau `3`) și alege ce face șeful  
2. **Datele fazelor** stau în liste: `element (faza) din [foc_faza]`  
3. `aruncă (câte)` pune `foc_n` și difuzează `aruncă_foc` **și așteaptă**  
4. Focul în evantai: unghi `180 + ((k − ((foc_n + 1) / 2)) * 25)`  
5. Lovitura se verifică **în Erou**, cu `protejat`  
6. Nume: **`Prenume_Nume_M5_L5`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(3 scripturi)*  
la steag → `hp 40` → `vieți 3` → `faza 1` → `protejat 0` → golește și umple listele → `lume` → `așteaptă până când hp < 1 sau vieți < 1` → `câștigat` / `pierdut`  
câștigat → `spune` → `stop` · pierdut → `spune` → `stop`

**Erou** *(3 scripturi)*: lume → `mărimea` → `mergi la` → `arată` · lume → `la infinit`: săgeți → `x ± 6` → `erou_x` · lume → `la infinit` → `dacă atinge Foc și protejat = 0` → `vieți − 1` → `protejat 1` → `fantomă` → `așteaptă 1,5` → `protejat 0`

**Săgeată** *(3 scripturi)*: lume → `ascunde` → `gata 1` · spațiu → `dacă gata = 1` → `gata 0` → `mergi la Erou` → `y + 20` → `clonă` → `așteaptă 0,4` → `gata 1` · clonă → `direcția 0` → `arată` → `repetă până y > 170`: `mergi 10` → `dacă atinge Dragon` → `hp − 1` → sunet → `șterge`

**Dragon** *(5 scripturi)*  
definește aruncă (câte) → `foc_n câte` → `aruncă_foc` (așteaptă)  
lume → `mărimea` → `mergi la` → `dir 1` → `arată`  
lume → `la infinit`: `x + dir * (faza + 1)` → capete → `dir * −1`  
lume → `la infinit`: `faza 1` → `hp < 27` → `faza 2` → `hp < 14` → `faza 3` → `costumul faza`  
lume → `la infinit`: `aruncă (element faza din foc_faza)` → `așteaptă (element faza din pauza_faza)`

**Foc** *(3 scripturi)*: lume → `ascunde` · aruncă_foc → `dacă clona = 0` → `mergi la Dragon` → `viteza faza + 2` → `repetă foc_n`: `direcția` → `clonă` → `k + 1` · clonă → `clona 1` → `arată` → `repetă până y < −160`: `mergi viteza` → `șterge`  
**Viața** *(1 script)*: lume → `culoare` → `grosime` → `la infinit`: `șterge tot` → `mergi la x −100` → `stilou jos` → `mergi la x −100 + hp * 2,5` → `stilou sus`

**Poțiune** *(Complet)*: cade din cer → `dacă atinge Erou și vieți < 5` → `vieți + 1`  
**Meteor** *(Complet)*: în faza `3`, la 6 s: avertisment sus la `erou_x` → 1 s → cade

**Quiz scurt (cu profesorul):**  
- Cum află dragonul în ce fază e?  
- De ce numărul de bile stă într-o listă, nu în script?  
- De ce verifici lovitura în Erou și nu în Foc?  
- La ce folosește avertismentul meteorului?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Poțiunea sau Meteorul, în același `Prenume_Nume_M5_L5`.  
- Dacă ai Complet: faci Bonusul cu sunetul pe fază.  
- Dacă ai terminat Bonusul: schimbi cele două liste (de exemplu `2`, `4`, `6` bile) și vezi cât de greu devine jocul.
