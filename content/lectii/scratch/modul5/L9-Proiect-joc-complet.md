# Lecția 9 — Proiectul mare: joc complet
### Adaugi cristale, scor, meniu și ecran de final, apoi testezi jocul de la început până la sfârșit
**Modulul 5 · Reguli de joc · Block 3 · Fir L7→L10**  
**Code Maker Club · Maestru de jocuri**

> Continui proiectul din L8. Azi „Peștera Cristalelor” devine **un joc întreg**: cu **meniu de start**, **cristale și scor**, **medalii** la final și un **ecran de final** pentru câștig, pierdere și timp expirat.  
> Fișier: `Prenume_Nume_M5_Proiect` (**același** ca la L7 și L8)  
> Ai nevoie de **foaia de design** și de cele `3` lucruri scrise pentru L9.

---

## Obiectiv
La finalul orei joci **de la meniu la ecranul de final**, fără să atingi nimic în afara jocului: apeși **Joacă**, strângi cristale în fiecare nivel (țelul apare doar după `3`), treci cele trei nivele și primești o **medalie** după scor. Poți și pierde: fără vieți sau cu timpul expirat, ecranul de final spune ce s-a întâmplat. Cu steagul verde, totul pornește mereu de la zero.  
**Minim:** Cristal (clone, din listă), Start (meniul), Final (ecranul cu medalii), plus **două blocuri proprii** pe Arbitru: `încarcă (n)` (din L8) și `încheie (r)`. Arbitrul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul **Perdea**, o tranziție care „stinge” și „aprinde” ecranul între nivele, scrisă **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi cât de repede se stinge.

## De ce contează
Un joc **terminat** nu e doar mecanica. Are un început clar (meniu), reguli vizibile (scor, vieți, timp), **finaluri diferite** (câștig, pierdere, timp expirat) și un **răspuns** pentru jucător (medalie). Aici contează ordinea: **un singur bloc** (`încheie`) se ocupă de **orice** final, iar restul scripturilor îl cheamă. Așa nu ai trei finaluri scrise de trei ori, care se contrazic.

**În clasă:** variabilele pentru toate personajele sunt `scor`, `timp`, `vieți`, `nivel`, `nivel_gata`, `cristale` și `medalie`. Pe Cristal, `i` e **doar pentru acest personaj**. Lista `c_rand` este **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: de la meniu la medalie |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Peștera Cristalelor”, jocul complet (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare, notele pentru L10 |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4 și în L1–L8.)*

**Blocuri noi azi:** niciunul. Singura noutate este o **opțiune** a unui bloc cunoscut: `stop [acest script]` (ai întâlnit-o doar în Complet, la L2). Restul reia liste, clone, blocuri proprii și mesaje.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `difuzează … și așteaptă`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]`, `stop [celelalte scripturi din personaj]`, `stop [acest script]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `element ( ) din`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) < ( )`, `( ) > ( )`, `( ) = ( )`, `( ) + ( )`, `( ) − ( )`, `( ) * ( )`, `<sau>`, `alătură ( ) ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `schimbă costumul la`, `spune`, `mergi la stratul [în față]`, `setează efectul [fantomă] la`, `modifică efectul [fantomă] cu` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul` |

### 1) Cristalele din liste
1. Pe fiecare nivel sunt **`3` cristale**, pe platforme. În loc de coordonate noi, o listă `c_rand` ține **numărul rândului** din `plat_x` și `plat_y` unde stă fiecare cristal: `2`, `3`, `4` · `7`, `8`, `9` · `12`, `13`, `14`. Nivelul `n` folosește rândurile `(n * 3) − 2` până la `(n * 3)` din `c_rand`
2. Cristalul stă la `x = element ((element i din c_rand)) din plat_x` și `y = element ((element i din c_rand)) din plat_y`, **plus `25`** (deasupra platformei)
3. La atingere: `scor` crește cu `10`, `cristale` crește cu `1`, sunetul `Pop`, clona dispare. Variabila `cristale` se pune pe `0` **la începutul fiecărui nivel**, în `încarcă`
4. **Țelul** nu mai apare de la început: se arată abia când `cristale = 3`

**Încearcă tu — cristalele (5 min)**  
- [ ] `c_rand` are `9` rânduri: `2`, `3`, `4`, `7`, `8`, `9`, `12`, `13`, `14`  
- [ ] În nivelul `1` apar `3` cristale pe platforme; atinse, dispar, `scor` crește cu `10` și `cristale` cu `1`  
- [ ] Țelul apare doar după al treilea cristal; în nivelul următor `cristale` e iar `0`  

### 2) Scor, medalie și un final pentru orice situație
1. Blocul tău, `încheie (r)`, se ocupă de **toate finalurile**: `r = 1` câștig, `r = 2` fără vieți, `r = 3` timp expirat
2. Mai întâi oprește celelalte scripturi ale Arbitrului (cronometrul sau jocul, **oricare nu l-a chemat**) și curăță nivelul (`difuzează curăță și așteaptă`)
3. La câștig: bonus de **`20` de puncte pe viață rămasă**. Apoi medalia: `scor > 129` → `1` (**aur**), `scor > 99` → `2` (**argint**), altfel `3` (**bronz**). La pierdere sau timp expirat, `medalie` ia `r + 2` (adică `4` sau `5`)
4. La final difuzează `final`. Maximul posibil: `9 * 10 + 3 * 20 = 150`

**Încearcă tu — medalia (4–5 min)**  
- [ ] Setezi temporar `scor` pe `130` și `vieți` pe `0` (bonus `0`), apoi chemi `încheie (1)`: `medalie` e `1`  
- [ ] Cu `scor` `100`: `medalie` e `2`; cu `scor` `50`: `medalie` e `3`  
- [ ] `încheie (2)` pune `medalie` pe `4`, iar `încheie (3)` pe `5`  

### 3) Meniul și ecranul de final
1. **Start** (meniul) se vede la steag, în față, cu titlul. La click dispare și difuzează `start`. Arbitrul **nu** mai difuzează `start` din scriptul de la steag
2. **Final** stă ascuns. La mesajul `final` schimbă costumul la `(medalie)`, se așază în mijloc, în față, și spune scorul: „Scor: …”. Are `5` costume, în ordine: **aur**, **argint**, **bronz**, **fără vieți**, **timp**
3. Arbitrul cheamă `încheie`: din jocul principal (dacă `vieți < 1`: `încheie (2)`, apoi `stop [acest script]`; după al treilea nivel: `încheie (1)`) și din cronometru (`încheie (3)`)
4. Se **repornește** cu steagul verde: meniul apare iar, ecranul de final dispare, iar `scor`, `vieți`, `nivel` și `cristale` sunt curate

**Încearcă tu — meniul și finalul (4–5 min)**  
- [ ] La steag apare meniul cu titlul; la click începe nivelul `1`  
- [ ] Pierzi toate viețile: apare costumul `fără vieți` și „Scor: …”  
- [ ] Setezi temporar `timp` pe `1`: apare costumul `timp`. Steag din nou și meniul revine  

### 4) Testul cu un coleg
1. Un joc complet se **testează**, nu se presupune că merge. Dai jocul unui coleg, **fără să-i spui nimic**, și te uiți **trei minute**
2. Notezi pe foaie unde **a greșit** el (nu tu): n-a înțeles ce să facă? A murit pe loc? N-a găsit țelul?
3. Testezi tu **fiecare final** o dată: câștig, fără vieți, timp expirat. Și testezi **restartul** de la steag, în mijlocul jocului
4. Ce notezi azi devine **lista de reparat** pentru L10

**Încearcă tu — testul (5 min)**  
- [ ] Un coleg a jucat `3` minute fără ajutor; pe foaie ai scris `3` lucruri care l-au încurcat  
- [ ] Ai văzut fiecare final: câștig, fără vieți, timp expirat  
- [ ] Ai apăsat steagul verde în mijlocul jocului: totul a pornit curat, cu meniul  

---

## Greșeli frecvente
1. **Cristalele apar în alt loc** — `c_rand` are alte numere, sau lipsește `+ 25` la `y`.  
2. **Cristalele nivelului vechi rămân** — clonele n-au `când primesc curăță`.  
3. **Țelul apare de la început** — `nivel` îl arată, în loc să-l ascundă; la `joacă` așteaptă `cristale = 3`.  
4. **Țelul nu apare niciodată** — `cristale` nu e pus pe `0` în `încarcă`, sau cristalul nu crește `cristale`.  
5. **Ecranul de final nu apare** — lipsește `difuzează final` în `încheie`, sau `Final` nu răspunde la `final`.  
6. **Jocul continuă după final** — `încheie` nu oprește celelalte scripturi ale Arbitrului.  
7. **Final dublu (ex. „fără vieți” și apoi „timp”)** — după `încheie (2)` lipsește `stop [acest script]`.  
8. **Medalia e greșită** — verifici ordinea costumelor din `Final`: aur, argint, bronz, fără vieți, timp.  
9. **Meniul nu dispare** — Start nu se ascunde la click, sau nu difuzează `start`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_Proiect`, același ca la L7 și L8.  

---

## De făcut azi — „Peștera Cristalelor”, jocul complet
Salvat: `Prenume_Nume_M5_Proiect`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — cristale din `c_rand` · țel cu `3` cristale · `încheie (r)` · medalii · meniu Start · ecran Final · restart la steag |
| **Complet (ținta orei)** | Minim + **Perdea** (≥ 12 blocuri diferite), scrisă **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Ce schimbi din L8 *(Minim)*
Pornești de la `Prenume_Nume_M5_Proiect`.
- La **Arbitru**, în blocul `încarcă (n)` adaugi `setează cristale la 0`; scriptul de la steag **nu mai difuzează** `start` (acum o face Start); jocul principal și cronometrul se **înlocuiesc** cu cele de azi
- La **Țel**, scriptul de la `nivel` **ascunde** țelul (în loc să-l arate), iar cel de la `joacă` așteaptă cristalele
- **Cristal** (dacă ai făcut din L7, **îl ștergi și faci unul nou**, cu cele `4` scripturi de azi)

**Personaje noi:** `Cristal` (un romb albastru, mic, desenat de tine; adaugi sunetul `Pop`), `Start` (un dreptunghi verde, desenat de tine, cu textul `Joacă`) și `Final` (`5` costume desenate de tine, în ordine: `aur`, `argint`, `bronz`, `fără vieți`, `timp`; câte un cerc colorat cu un text).  
**Variabile noi:** `cristale` și `medalie`, **pentru toate personajele**; bifezi `scor`, `vieți`, `nivel` și `cristale`. Pe Cristal adaugi `i`, **doar pentru acest personaj**.  
**Listă nouă:** `c_rand`, **pentru toate personajele**, cu cele `9` rânduri: `2`, `3`, `4`, `7`, `8`, `9`, `12`, `13`, `14`.

- [ ] Personajele `Cristal` (cu `Pop`), `Start` și `Final` (cu `5` costume în ordine)  
- [ ] Variabilele `cristale` și `medalie` (pentru toate), `i` pe Cristal (privată)  
- [ ] Lista `c_rand` cu cele `9` rânduri  

### Pasul 2 — Arbitrul, Cristalul și Țelul *(Minim)*
Ordinea e un **model**: poți schimba numerele și textele.

**Arbitrul** are 5 scripturi. Blocul `încarcă (n)` de la L8, cu **un rând nou**:

<span style="color:#FF6680;font-weight:700">definește încarcă (n)</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> <span style="color:#FF8C1A;font-weight:700">(n)</span>  
<span style="color:#FF8C1A;font-weight:700">setează cristale la</span> `0`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `curăță` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `nivel` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `0`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `joacă`  

Blocul nou, `încheie (r)`:

<span style="color:#FF6680;font-weight:700">definește încheie (r)</span>  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `curăță` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(r)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `((vieți) * 20)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `129` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `2`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `3`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `((r) + 2)`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  

Pregătirea (**fără** `difuzează start`):

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează cristale la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `120`  

Jocul principal:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF6680;font-weight:700">încarcă</span> `((nivel) + 1)`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(nivel_gata)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">sau</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">încheie</span> `2`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">stop [acest script]</span>  
<span style="color:#FF6680;font-weight:700">încheie</span> `1`  

Cronometrul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `-1`  
<span style="color:#FF6680;font-weight:700">încheie</span> `3`  

**Cristal** are 4 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `(((nivel) * 3) - 2)`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (element (i) din [c_rand]) din [plat_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `((element (element (i) din [c_rand]) din [plat_y]) + 25)`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  

Clona se arată și așteaptă să fie atinsă:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `10`  
<span style="color:#FF8C1A;font-weight:700">modifică cristale cu</span> `1`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Țel** are 4 scripturi. Primul și al patrulea rămân ca la L8 (la steag se ascunde; la `curăță` își oprește scripturile și se ascunde). Cele două din mijloc se schimbă:

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (nivel) din [tel_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (nivel) din [tel_y])`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `joacă`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(cristale)</span> <span style="color:#59C059;font-weight:700">=</span> `3` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `1`  

- [ ] Arbitrul are blocurile `încarcă (n)` și `încheie (r)`  
- [ ] În fiecare nivel apar `3` cristale, iar țelul apare doar după ele  
- [ ] `scor` crește cu `10` la fiecare cristal; `cristale` se resetează la fiecare nivel  
- [ ] `încheie` oprește celelalte scripturi și difuzează `final`  

### Pasul 3 — Meniul și ecranul de final *(Minim)*
**Start** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">mergi la stratul [în față]</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Peștera Cristalelor`  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `start`  

**Final** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> <span style="color:#FF8C1A;font-weight:700">(medalie)</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">mergi la stratul [în față]</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Scor: ] (scor))`  

- [ ] La steag apare meniul cu titlul; la click începe nivelul `1`  
- [ ] Câștigi: costumul `aur`, `argint` sau `bronz`, după scor  
- [ ] Pierzi toate viețile: costumul `fără vieți`; timp expirat: costumul `timp`  
- [ ] Steag din nou → meniul revine, ecranul de final dispare  
- [ ] Salvat: `Prenume_Nume_M5_Proiect`  

**→ Minim când:** joci de la meniu până la un ecran de final (oricare), iar steagul verde pornește mereu cu meniul.

### Pasul 4 — Perdea *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu. Scripturile din Pașii 1–3 rămân, doar adaugi.

**Perdea** (≥ 12 blocuri diferite): un dreptunghi **negru**, desenat de tine, cât toată scena. Între nivele, ecranul **se stinge** (devine negru) și **se aprinde** la loc. La `curăță` se stinge (**`difuzează … și așteaptă`** o așteaptă, deci scriptul e **scurt**); la `joacă` se aprinde.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascunsă, pe mijloc, în față | `ascunde`, `mergi la x: 0 y: 0`, `mergi la stratul [în față]` |
| La `curăță` apare treptat din transparent, în `10` pași | `când primesc curăță`, `setează efectul [fantomă] la 100`, `arată`, `repetă 10`, `modifică efectul [fantomă] cu -10`, `așteaptă 0,05` |
| La `joacă` dispare treptat, în `10` pași, apoi se ascunde | `când primesc joacă`, `repetă 10`, `modifică efectul [fantomă] cu 10`, `așteaptă 0,05`, `ascunde` |
| La `final` se ascunde (altfel acoperă ecranul de final) | `când primesc final`, `ascunde` |

**Tu alegi:** cât durează tranziția (numărul de pași și așteptarea) și culoarea perdelei (negru, albastru închis).

- [ ] Între nivele ecranul se stinge, apoi se aprinde  
- [ ] La ecranul de final perdeaua nu mai acoperă nimic  
- [ ] Salvat din nou: `Prenume_Nume_M5_Proiect`  

**Gata Complet când:** treci printr-un nivel și vezi stingerea și aprinderea ecranului, apoi ajungi la ecranul de final.

### După joc — notele pentru L10 *(5 minute)*
Pe foaie, sub lista de reparat din testul cu colegul, scrii **3 lucruri** de finisat la L10: de exemplu **sunete și muzică**, **costume mai frumoase**, **un text de ajutor**. L10 este **ultima lecție** a proiectului: finisări și **prezentare**.

- [ ] Pe foaie sunt scrise `3` lucruri de finisat pentru L10  

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Ecran de ajutor:** un al doilea buton pe meniu, `Cum se joacă`, care arată un text cu comenzile.  
- [ ] ★★★ **Provocare:** **recordul.** O listă `record`, care ține cel mai mare scor. La final, dacă `scor` e mai mare decât `element 1 din record`, îl înlocuiești și spui „Record nou!”. Scrii singur scripturile.

## Recapitulare rapidă
1. **Cristalele** vin din `c_rand`: rândul din `plat_x` și `plat_y`, plus `25`  
2. **Țelul** apare abia la `cristale = 3`  
3. **`încheie (r)`** ține toate finalurile: câștig, fără vieți, timp  
4. **Meniul** (Start) și **ecranul** (Final) încadrează jocul  
5. Un joc se **testează** cu altcineva, nu doar de către autor  
6. Nume: **`Prenume_Nume_M5_Proiect`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(5 scripturi)*: încarcă (n) → `nivel` → `cristale 0` → `curăță` → `nivel` → `nivel_gata 0` → `joacă` · încheie (r) → `stop` celelalte → `curăță` → `dacă r = 1`: `scor + vieți * 20` → medalie după scor `altfel` `r + 2` → `final` · steag → variabile (fără `start`) · start → `repetă 3`: `încarcă` → `așteaptă` → `dacă vieți < 1` → `încheie 2` → `stop acest script`; apoi `încheie 1` · start → cronometru → `încheie 3`  
**Cristal** *(4 scripturi)*: steag · nivel → `i` → `repetă 3`: `mergi la` din `c_rand` → `clonă` · clonă → `atinge Erou` → `scor + 10` → `cristale + 1` → `Pop` → `șterge` · curăță → `șterge`  
**Țel** *(4 scripturi)*: nivel → `mergi la` → `ascunde` · joacă → `cristale = 3` → `arată` → `atinge Erou` → `nivel_gata 1`  
**Start** *(2 scripturi)*: steag → `arată` → `spune` · click → `ascunde` → `difuzează start`  
**Final** *(2 scripturi)*: steag → `ascunde` · final → `costum (medalie)` → `arată` → `spune scor`  
**Perdea** *(Complet)*: curăță → `fantomă 100` → `arată` → `repetă 10` · joacă → `repetă 10` → `ascunde` · final → `ascunde`

**Quiz scurt (cu profesorul):**  
- De ce un singur bloc, `încheie`, pentru toate finalurile?  
- Ce face `stop [acest script]` și de ce îl pui după `încheie (2)`?  
- De ce testezi jocul cu un coleg?  
- De unde știe cristalul unde să stea?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Perdea, în același `Prenume_Nume_M5_Proiect`.  
- Dacă ai Complet: faci Bonusul cu ecranul de ajutor.  
- Urmează **L10**, **ultima lecție** din modul: finisări, prezentare și insigna **Maestru de jocuri**.
