# Lecția 5 — Ferma de legume
### Plantezi, aștepți să crească, recoltezi și te aperi de corb
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci un joc de fermă: apeși **spațiu** și plantezi o legumă, aștepți să crească, o atingi când e coaptă și primești monede. Dar un **corb** vrea să-ți mănânce recolta. Câștigi când umpli hambarul cu **100 de monede**, pierzi dacă corbul mănâncă **3 legume**.  
> Proiect: **„Ferma de legume”** · fișier: `Prenume_Nume_M4_L5` (ex. `Ana_Pop_M4_L5`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o fermă care merge: plantezi până la **6 legume** deodată, fiecare crește singură în **3 etape**, tu le recoltezi, iar corbul te obligă să te miști repede. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Fermierul, Legumă, Corbul și Hambarul, cu **clone** pentru legume. Legumă are cel puțin **10 blocuri diferite** și o variabilă care ține minte etapa fiecărei clone în parte.  
**Ținta orei (Complet):** personajele 5 și 6 (Norul cu ploaie și Sperietoarea), plus **limită de timp**, scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Nor. Tu hotărăști unde pui sperietoarea și când plouă.

## De ce contează
Un joc cu multe obiecte de același fel (legume, gloanțe, monede) folosește **clone**: un singur personaj-model, din care apar câte vrei. Fiecare clonă își ține **propria variabilă** (etapa ei), așa că una poate fi sămânță, iar alta coaptă. Jocul mai are și **decizii**: cumperi ploaie sau sperietoare? Plantezi aproape sau departe de corb? Asta face un joc să fie al tău.

**În clasă:** variabilele pentru toate personajele sunt `monede`, `plante` și `mâncate`. Variabila `etapa` e **doar pentru Legumă** („pentru acest personaj”).

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + ce e o clonă și ce înseamnă „variabilă privată” |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Ferma de legume” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M3. Clonele le știi din M3.)*

**Blocuri noi azi:** niciunul. Reluăm clonele din M3, variabila „pentru acest personaj” și blocul propriu cu intrări din M2.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#FFAB19;font-weight:700">Control</span> | `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `repetă până când`, `la infinit`, `dacă … atunci`, `așteaptă` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, variabilă „pentru acest personaj” |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `cronometru`, `resetează cronometru` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `schimbă costumul la`, `arată`, `ascunde`, `spune … pentru … secunde` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la [personaj]`, `orientează-te spre`, `mergi … pași`, `poziția y` |
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când tasta [ ] este apăsată`, `când primesc`, `difuzează`, `difuzează … și așteaptă` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `sau`, `( ) > ( )`, `( ) < ( )`, `( ) = ( )`, `alege aleator între ( ) și ( )` |

### 1) O legumă apare: clonele
1. Legumă e un personaj-**model**, ascuns. Când apeși **spațiu**, Fermierul trimite mesajul `plantează`
2. Legumă primește mesajul, **merge la Fermier** și creează **o clonă** a ei: `creează o clonă a [mea]`. Clona apare exact acolo
3. Clona pornește cu `când încep ca și clonă`. Modelul e ascuns, deci clona trebuie să se **arate**
4. Variabila `plante` numără legumele de pe câmp. Fermierul plantează doar dacă `plante` e **mai mic decât 6**

**Încearcă tu — plantarea (4–5 min)**  
- [ ] Spațiu creează o legumă sub Fermier  
- [ ] Mergi în alt loc și apeși din nou: apare a doua legumă  
- [ ] `plante` crește cu 1 la fiecare plantare și, după a șasea, nu mai apar legume  

### 2) Crește în 3 etape
1. Fiecare clonă are variabila `etapa` (privată!): `1` sămânță, `2` răsad, `3` legumă coaptă. Costumele din tab-ul **Costume** sunt în această ordine: `sămânță`, `răsad`, `legumă`
2. Clona repetă **până când** `etapa` e mai mare decât 2: așteaptă 6 secunde, apoi crește etapa cu 1 și **schimbă costumul** la numărul etapei
3. Dacă `etapa` ar fi „pentru toate personajele”, toate legumele ar crește deodată. De aceea o faci **doar pentru acest personaj**
4. Legumele plantate la momente diferite ajung la momente diferite în etapa 3

**Încearcă tu — creșterea (4–5 min)**  
- [ ] Planta nouă pornește ca sămânță  
- [ ] După 6 secunde devine răsad, după alte 6 legumă coaptă  
- [ ] A doua legumă, plantată mai târziu, e încă sămânță când prima e coaptă  

### 3) Recoltarea
1. O legumă coaptă are `etapa = 3`. Când Fermierul **o atinge** și etapa e 3, o recoltezi: `modifică monede cu 10`
2. Mai faci și: `modifică plante cu -1` (a liberat un loc) și un sunet scurt. La final `șterge această clonă`
3. Condiția are **două părți legate cu `și`**: atinge Fermierul **și** etapa 3. Fără a doua parte ai recolta semințele
4. Scriptul stă într-o buclă `la infinit`, ca să verifice tot timpul

**Încearcă tu — recolta (4–5 min)**  
- [ ] Dacă atingi o sămânță, nu se întâmplă nimic  
- [ ] Dacă atingi o legumă coaptă, `monede` crește cu 10 și legumă dispare  
- [ ] `plante` scade cu 1, deci poți planta din nou  

### 4) Corbul și finalul
1. Corbul se întoarce spre ultimul loc în care ai plantat (se **îndreaptă spre Legumă**) și zboară încet: `mergi 3 pași`
2. Dacă o clonă **atinge Corbul**, `mâncate` crește cu 1, `plante` scade cu 1, clona dispare, iar Corbul **fuge** (mesajul `fuge`)
3. Dacă îl **atingi tu** pe Corb, fuge și el
4. Hambarul urmărește jocul: **repetă până când** `monede > 99` **sau** `mâncate > 2`. La final spune dacă ai câștigat sau ai pierdut și oprește totul

**Încearcă tu — finalul (3–4 min)**  
- [ ] Setezi `monede` pe `100` din bloc și apare „Ai umplut hambarul!”  
- [ ] Setezi `mâncate` pe `3` și apare „Corbul a mâncat recolta!”  
- [ ] Steag din nou → `monede`, `plante` și `mâncate` sunt `0`  

---

## Greșeli frecvente
1. **Clona nu se vede** — modelul e ascuns, iar clona nu are `arată`.  
2. **Toate legumele cresc deodată** — `etapa` e „pentru toate personajele”. Fă-o „doar pentru acest personaj”.  
3. **Recoltezi semințele** — lipsește a doua parte din condiție: `etapa = 3`.  
4. **Legumele apar în alt loc** — modelul nu a ajuns la Fermier înainte de `creează o clonă`.  
5. **După a șasea legumă nu mai poți planta niciodată** — recolta și corbul nu scad `plante`.  
6. **Costumul nu se schimbă** — costumele nu sunt în ordinea `sămânță`, `răsad`, `legumă`.  
7. **Corbul stă pe loc** — lipsește `mergi 3 pași` în buclă sau `la infinit`.  
8. **Jocul nu se oprește** — Hambarul nu are `stop [totul]` după mesaj.  
9. **Variabilele `monede`, `plante`, `mâncate` nu se văd la alte personaje** — le-ai făcut „doar pentru acest personaj”.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L5`, nu un fișier vechi.  

---

## De făcut azi — „Ferma de legume”
Salvat: `Prenume_Nume_M4_L5`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, Fermierul, Legumă cu clone, Corbul și Hambarul · plantare până la 6 · creștere în 3 etape · recoltare · corbul mănâncă · final câștigat sau pierdut · restart la steag |
| **Complet (ținta orei)** | Minim + **Norul** (ploaia, cu ≥ 12 blocuri diferite) + **Sperietoarea** + **limită de timp**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** alegi din bibliotecă un decor de fermă (de exemplu `Farm`) sau un decor verde, și îl redenumești `Fermă`.  
**Personajele:** `Fermierul` (un personaj-om din bibliotecă, de exemplu `Casey`), `Legumă` (desenezi chiar tu, cu **Cerc**, **3 costume** în ordinea: `sămânță` — un cerc mic, maro; `răsad` — un cerc mic, verde; `legumă` — un cerc mai mare, portocaliu), `Corbul` (o pasăre din bibliotecă, de exemplu `Parrot`, redenumită) și `Hambarul` (un dreptunghi roșu, desenat de tine, cu **Dreptunghi**). La Complet adaugi `Norul` (un nor desenat cu **Cerc**, gri-albastru) și `Sperietoarea` (desenată de tine sau din bibliotecă). Pe Legumă adaugi în tab-ul **Sunete** un sunet scurt (de exemplu `Pop`).  
**Variabilele:** `monede`, `plante` și `mâncate`, toate **pentru toate personajele**; le bifezi. Pe Legumă adaugi `etapa`, **doar pentru acest personaj**.

- [ ] Decorul `Fermă`  
- [ ] Personajele `Fermierul`, `Legumă` (cu 3 costume în ordine), `Corbul` și `Hambarul`  
- [ ] Variabilele `monede`, `plante` și `mâncate` (pentru toate) și `etapa` (doar pe Legumă)  

### Pasul 2 — Fermierul și Hambarul *(Minim)*
Ordinea e un **model**: poți schimba textele, numerele și poziția de start.

**Fermierul** are 7 scripturi. Primul e **blocul tău**, cu două intrări:

<span style="color:#FF6680;font-weight:700">definește umblă (dx) (dy)</span>  
<span style="color:#4C97FF;font-weight:700">modifică x cu</span> <span style="color:#FF6680;font-weight:700">(dx)</span>  
<span style="color:#4C97FF;font-weight:700">modifică y cu</span> <span style="color:#FF6680;font-weight:700">(dy)</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `40` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">setează y la</span> `40`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `-150` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">setează y la</span> `-150`  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-80`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Plantează cu spațiu!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

Patru scripturi pentru taste:

<span style="color:#E6A800;font-weight:700">când tasta [săgeată dreapta] este apăsată</span>  
<span style="color:#FF6680;font-weight:700">umblă</span> `10` `0`  

<span style="color:#E6A800;font-weight:700">când tasta [săgeată stânga] este apăsată</span>  
<span style="color:#FF6680;font-weight:700">umblă</span> `-10` `0`  

<span style="color:#E6A800;font-weight:700">când tasta [săgeată sus] este apăsată</span>  
<span style="color:#FF6680;font-weight:700">umblă</span> `0` `10`  

<span style="color:#E6A800;font-weight:700">când tasta [săgeată jos] este apăsată</span>  
<span style="color:#FF6680;font-weight:700">umblă</span> `0` `-10`  

Iar al șaptelea plantează:

<span style="color:#E6A800;font-weight:700">când tasta [spațiu] este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(plante)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `6` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `plantează`  

**Hambarul** conduce jocul:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează monede la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează plante la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează mâncate la</span> `0`  
<span style="color:#5CB1D1;font-weight:700">resetează cronometru</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `170` <span style="color:#4C97FF;font-weight:700">y:</span> `100`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Umple hambarul: 100 monede!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(monede)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(mâncate)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,2` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(monede)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `pierdut`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai umplut hambarul!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Corbul a mâncat recolta!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

- [ ] Săgețile mută Fermierul și nu iese din câmp  
- [ ] Spațiu trimite mesajul `plantează` (încă nu apare nimic)  
- [ ] Hambarul spune „Umple hambarul: 100 monede!” la start  
- [ ] Setezi `monede` pe `100` din bloc și apare „Ai umplut hambarul!”  

### Pasul 3 — Legumă și Corbul *(Minim)*
**Legumă** are 5 scripturi. Primul ascunde modelul. Al doilea face clonele:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `30` %  

<span style="color:#E6A800;font-weight:700">când primesc</span> `plantează`  
<span style="color:#4C97FF;font-weight:700">mergi la</span> `[Fermierul]`  
<span style="color:#FF8C1A;font-weight:700">modifică plante cu</span> `1`  
<span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  

Clona crește:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FF8C1A;font-weight:700">setează etapa la</span> `1`  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[sămânță]`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(etapa)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `6` secunde  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(etapa)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `3` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică etapa cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> <span style="color:#FF8C1A;font-weight:700">(etapa)</span>  

Clona se recoltează sau e mâncată:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Fermierul]?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(etapa)</span> <span style="color:#59C059;font-weight:700">=</span> `3` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică monede cu</span> `10`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică plante cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Corbul]?</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică mâncate cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică plante cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `fuge`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

Iar la sfârșitul jocului clonele dispar:

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Corbul** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `200` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `10` secunde  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#4C97FF;font-weight:700">orientează-te spre</span> `[Legumă]`  
↳ <span style="color:#4C97FF;font-weight:700">mergi</span> `3` pași  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Fermierul]?</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `fuge`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `fuge`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(alege aleator între -200 și 200)` <span style="color:#4C97FF;font-weight:700">y:</span> `150`  

- [ ] Spațiu plantează o legumă sub Fermier, până la 6  
- [ ] Fiecare legumă crește singură: sămânță, răsad, legumă coaptă  
- [ ] Atingi o legumă coaptă și primești 10 monede  
- [ ] Corbul apare după 10 secunde, vine spre ultima plantare și fuge când îl atingi  
- [ ] Dacă prinde o legumă, `mâncate` crește; la a treia, jocul se termină  
- [ ] Steag din nou → totul pornește de la zero  
- [ ] Salvat: `Prenume_Nume_M4_L5`  

**→ Minim când:** joci un joc întreg, de la prima plantare până la un final (câștigat sau pierdut), iar steagul verde pornește mereu un joc curat.

### Pasul 4 — Norul, Sperietoarea și timpul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Norul** (≥ 12 blocuri diferite):

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascuns și mic | `ascunde`, `setează mărimea la` |
| Când apeși **p** și ai cel puțin 5 monede, plătești 5 monede | `când tasta [p] este apăsată`, `dacă monede > 4`, `modifică monede cu -5` |
| Norul trece peste câmp, de la stânga la dreapta, cu un sunet de ploaie | `mergi la x: y:`, `arată`, `pornește sunetul`, `glisează în … secunde la x: y:`, `ascunde` |
| Legumele necoapte cresc **cu o etapă** când plouă | Norul `difuzează` mesajul `ploaie`; în **Legumă** adaugi `când primesc ploaie`, `dacă etapa < 3`, `modifică etapa cu 1`, `schimbă costumul la etapa` |

**Sperietoarea** (≥ 10 blocuri):

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascunsă | `ascunde` |
| Când apeși **s** și ai cel puțin 30 de monede, plătești 30 și ea apare **unde ești tu** | `când tasta [s] este apăsată`, `dacă monede > 29`, `modifică monede cu -30`, `mergi la [Fermierul]`, `arată` |
| După 20 de secunde pleacă | `așteaptă`, `ascunde` |
| În bucla Corbului adaugi un `dacă`: dacă atinge sperietoarea, fuge | `dacă atinge [Sperietoarea]?`, `difuzează fuge` |

**Limită de timp** (în Hambar): la `repetă până când` adaugi încă un `sau`: `cronometru > 150`. Dacă ai atins 150 de secunde și nu ai 100 de monede, pierzi.  
**Tu alegi:** unde pui sperietoarea, când chemi ploaia și dacă merită să plătești.

- [ ] Ploaia costă 5 monede și mărește etapa legumelor necoapte  
- [ ] Sperietoarea costă 30 de monede, apare unde ești și alungă corbul  
- [ ] La 150 de secunde fără 100 de monede jocul se termină cu înfrângere  
- [ ] Steag din nou → Norul și Sperietoarea sunt ascunse  
- [ ] Salvat din nou: `Prenume_Nume_M4_L5`  

**Gata Complet când:** joci un joc întreg în care ai folosit ploaia sau sperietoarea cel puțin o dată și jocul s-a terminat cu Câștig, Înfrângere sau cu timpul.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Trei feluri de legume:** tastele `1`, `2` și `3` aleg ce plantezi (de exemplu morcov, roșie, dovleac). Fiecare crește în alt timp și aduce alte monede. Desenezi singur costumele.  
- [ ] ★★★ **Provocare:** **zi și noapte.** La fiecare 60 de secunde decorul trece de la zi la noapte și înapoi. Noaptea legumele cresc mai greu, iar Corbul zboară de două ori mai repede. Scrii singur scripturile.

## Recapitulare rapidă
1. Un personaj-**model** ascuns face **clone**; clona se arată singură și pornește cu `când încep ca și clonă`  
2. `etapa` e **doar pentru acest personaj**: fiecare clonă are etapa ei  
3. Recoltezi când **atingi** clona și `etapa = 3`  
4. Corbul urmărește ultima plantare; clona mâncată face `mâncate` mai mare  
5. Jocul se termină la `monede > 99` **sau** `mâncate > 2`  
6. Nume: **`Prenume_Nume_M4_L5`**  

## Schema pe scurt *(pe foaie)*

**Fermierul** *(7 scripturi)*  
definește umblă (dx)(dy) → `x + dx` → `y + dy` → limitează y  
la steag → `mărimea` → `mergi la` → `arată` → `spune`  
4 taste săgeți → `umblă`  
spațiu → `dacă plante < 6` → `difuzează plantează`

**Legumă** *(5 scripturi)*  
la steag → `ascunde` → `mărimea`  
plantează → `mergi la Fermierul` → `plante + 1` → `clonă`  
clonă (creștere) → `etapa 1` → `costum` → `arată` → (`repetă până când etapa > 2`: `așteaptă 6` → `dacă etapa < 3` → `etapa + 1` → `costum etapa`)  
clonă (verificare) → `la infinit`: `dacă atinge Fermierul și etapa = 3` → `monede + 10`, `plante − 1`, sunet, `șterge` · `dacă atinge Corbul` → `mâncate + 1`, `plante − 1`, `fuge`, `șterge`  
final → `șterge clona`

**Corb** *(2 scripturi)*  
la steag → `ascunde` → `mărimea` → `mergi la` → `așteaptă 10` → `arată` → `la infinit`: `spre Legumă` → `mergi 3` → `dacă atinge Fermierul` → `fuge` + `așteaptă 3`  
fuge → `mergi la x aleator, y 150`

**Hambar** *(3 scripturi)*  
la steag → variabile pe 0 → `cronometru` → `spune` → `repetă până când monede > 99 sau mâncate > 2` → `final` → `dacă` câștigat `altfel` pierdut → `stop`  
câștigat → `spune` · pierdut → `spune`

**Nor** *(Complet)*: tasta p → `monede − 5` → ploaie → `etapa + 1` la legumele necoapte  
**Sperietoare** *(Complet)*: tasta s → `monede − 30` → apare la Fermier 20 s → Corbul fuge  
**Hambar (Complet)**: `sau cronometru > 150`

**Quiz scurt (cu profesorul):**  
- De ce modelul Legumă e ascuns și clona se arată?  
- Ce s-ar întâmpla dacă `etapa` ar fi „pentru toate personajele”?  
- De ce recoltarea are `și etapa = 3`?  
- Când se oprește jocul?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Norul sau Sperietoarea, în același `Prenume_Nume_M4_L5`.  
- Dacă ai Complet: faci Bonusul cu cele trei feluri de legume.  
- Dacă ai terminat Bonusul: schimbi povestea (de exemplu o grădină de flori și o albină) și păstrezi aceleași scripturi.
