# Lecția 1 — Gravitație și săritură
### Un erou care cade, sare pe platforme, strânge monede și ajunge la trofeu
**Modulul 5 · Reguli de joc · Block 1**  
**Code Maker Club · Maestru de jocuri**

> Azi faci un joc de **platforme**: un erou cade, sare, aterizează pe platforme, strânge 5 monede și atinge trofeul înainte să treacă timpul. Săritura e făcută cu o **viteză verticală** (`viteza_y`) și o gravitație, fără săritură infinită și fără să treci prin podea.  
> Proiect: **„Sărituri pe platforme”** · fișier: `Prenume_Nume_M5_L1` (ex. `Ana_Pop_M5_L1`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o rundă întreagă: eroul cade pe platforme, sare doar când stă pe ceva, strânge monedele și, după a cincea, apare trofeul. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Erou, Teren, Platformă (cu **clone** puse după două **liste**), Monedă (clone), Trofeu și Arbitrul, plus un **bloc propriu** pentru aterizare. Eroul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 7 și 8 (Platforma mobilă și Spinii din liste), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Platforma mobilă. Tu alegi viteza platformei și unde pui spinii.

## De ce contează
Fără `viteza_y`, săritura e „teleport în sus” sau rămâi în aer. Cu o **viteză** și o **gravitație** care o schimbă la fiecare repetare, săritura arată ca în jocurile adevărate. Aceeași idee stă în spatele oricărui platformer: o variabilă de viteză, o regulă pentru „am atins ceva solid” și o variabilă care spune dacă ai voie să sari (`pe_sol`).

**În clasă:** variabilele pentru toate personajele sunt `scor` și `timp`. Variabilele `viteza_y` și `pe_sol` sunt **doar pentru Erou**. Variabila `i` este **doar pentru Platformă** și, separat, **doar pentru Monedă**. Listele `plat_x` și `plat_y` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: săritură bună vs. săritură infinită |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Sărituri pe platforme” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4.)*

**Blocuri noi azi:** niciunul. Reluăm clonele, listele și blocul propriu din M4. Ce e nou e **ideea**: o viteză care se schimbă și o regulă de aterizare.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [celelalte scripturi din personaj]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `modifică y cu`, `modifică x cu`, `mergi la x: y:` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `sau`, `nu`, `( ) < ( )`, `( ) = ( )`, `( ) + ( )`, `( ) * ( )`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |

### 1) Eroul cade
1. Eroul are un număr secret, `viteza_y`: cât urcă (sau coboară) la fiecare repetare. Cu `viteza_y` pozitivă urcă, cu negativă cade
2. La fiecare repetare faci **două lucruri, în această ordine**: gravitația scade `1` din viteză (`modifică viteza_y cu -1`), apoi eroul se mută cu viteza (`modifică y cu (viteza_y)`)
3. Dacă eroul **cade** (`viteza_y < 0`) și **atinge Teren sau o Platformă**, a ajuns pe ceva solid. Atunci cheamă blocul tău, `aterizează`: urcă eroul câte `1` pas până nu mai atinge nimic, apoi pune `viteza_y` pe `0` și `pe_sol` pe `1`
4. Ambele scripturi ale eroului pornesc la mesajul `platforme`, ca eroul să nu cadă înainte să existe platformele

**Încearcă tu — căderea (4–5 min)**  
- [ ] Eroul pornește în aer și cade pe o platformă sau pe podea, fără să treacă prin ea  
- [ ] Pe platformă nu tremură, stă liniștit  
- [ ] Când stă pe ceva, variabila `pe_sol` arată `1`  

### 2) Mersul și săritura
1. Mersul stă într-un `la infinit`, cu `dacă tasta [săgeată dreapta] apăsată?`: mișcarea e **fluidă**, nu se oprește după prima apăsare
2. Săritura: dacă **spațiu e apăsat** **și** `pe_sol = 1`, eroul primește o împingere (`viteza_y` devine `13`) și `pe_sol` devine `0`. Cât timp e în aer, spațiu nu mai face nimic
3. Cu `13` și gravitația `-1`, eroul urcă cel mult `78` de pași (`12 + 11 + … + 1`). De aceea platformele sunt la numai `45` de pași una peste alta
4. Platformele nu te opresc **când urci** prin ele (`viteza_y > 0`), doar când **cazi** pe ele. Poți deci sări „de pe sub” o platformă

**Încearcă tu — săritura (4–5 min)**  
- [ ] Săgețile mută eroul fluid, stânga și dreapta  
- [ ] Spațiu face eroul să sară doar de pe sol sau de pe o platformă, nu din aer  
- [ ] Urci pe o platformă și mergi pe ea  

### 3) Platformele din liste
1. Listele `plat_x` și `plat_y` țin **coordonatele** celor 5 platforme. La steag, Platformă le golește, apoi, într-un `repetă 5`, adaugă la fiecare pas `(i * 100) - 200` în `plat_x` și `(i * 45) - 80` în `plat_y`, iar `i` crește cu `1` (începe de la `0`)
2. Al doilea `repetă (lungimea lui [plat_x])` pune `i` pe `1`, apoi, pentru fiecare pereche, merge la `(element i din [plat_x])` și `(element i din [plat_y])` și **face o clonă**
3. Clona doar **se arată**. Modelul se ascunde. La final, Platformă difuzează `platforme`: de aici pornesc eroul, monedele și trofeul
4. De ce liste și nu 5 sprite-uri? Monedele folosesc **aceleași coordonate**: le pui pe platforme fără să le ghicești

**Încearcă tu — platformele (4–5 min)**  
- [ ] Apar 5 platforme, în scară, de la stânga jos spre dreapta sus  
- [ ] Listele `plat_x` și `plat_y` au câte 5 numere (le bifezi, ca să le vezi)  
- [ ] Eroul poate urca pe toate cele 5 platforme  

### 4) Monede, trofeu și timp
1. **Moneda**: la mesajul `platforme`, repetă de `5` ori: alege un `i` la întâmplare între `1` și lungimea listei, merge pe platforma `i`, **`25` de pași mai sus**, și face o clonă. Clona se arată, **așteaptă până când atinge Erou**, crește `scor` cu `1`, pornește sunetul și dispare
2. **Trofeul** stă ascuns. La `platforme` **așteaptă până când `scor = 5`**, apoi se arată, așteaptă până când atinge Erou și difuzează `câștigat`
3. **Arbitrul** pune `scor` pe `0` și `timp` pe `45`, apoi, cât `timp` nu e sub `1`, așteaptă o secundă și scade `timp` cu `1`
4. La `câștigat`, Arbitrul își oprește cronometrul și anunță câștigul. Dacă timpul se termină, spune „Timpul a expirat!” și oprește totul

**Încearcă tu — finalul (4–5 min)**  
- [ ] Atingi o monedă: `scor` crește și moneda dispare  
- [ ] Setezi temporar `scor` pe `5` și apare trofeul  
- [ ] Atingi trofeul și apare „Ai câștigat!”  
- [ ] Setezi temporar `timp` pe `1` și apare „Timpul a expirat!”  

---

## Greșeli frecvente
1. **Eroul trece prin podea** — lipsește `dacă viteza_y < 0 și (atinge Teren sau atinge Platformă)`, sau `aterizează` nu e chemat.  
2. **Eroul tremură pe platformă** — ai pus `modifică y` înainte de `modifică viteza_y`. Ordinea corectă: întâi gravitația, apoi y.  
3. **Săritură infinită** — spațiu pune `viteza_y` fără să verifice `pe_sol = 1`, sau uiți să pui `pe_sol` pe `0`.  
4. **Nu sare deloc** — `pe_sol` nu devine `1`: blocul `aterizează` nu pune `pe_sol` pe `1`, sau nu e chemat.  
5. **Eroul „urcă singur” pe platformă când sari de dedesubt** — e normal pentru regula noastră: la urcare nu te oprește nimic, iar la cădere te așază sus. Nu e greșeală.  
6. **Eroul cade înainte să apară platformele** — scripturile lui nu pornesc cu `când primesc platforme`.  
7. **Platformele apar toate în același loc** — lipsește `modifică i cu 1` în `repetă`.  
8. **Monedele plutesc sub platforme sau în ele** — lipsește `+ 25` la `y` când mergi la platformă.  
9. **Trofeul apare de la început** — `scor` nu e pus pe `0` la steag.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L1`, nu un fișier vechi.  

---

## De făcut azi — „Sărituri pe platforme”
Salvat: `Prenume_Nume_M5_L1`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 6 personaje · cădere, aterizare cu blocul `aterizează`, săritură doar de pe sol · 5 platforme din liste · 5 monede · trofeu · timp · câștig și expirare · restart la steag |
| **Complet (ținta orei)** | Minim + **Platforma mobilă** (≥ 12 blocuri diferite) + **Spinii din liste**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** unul deschis, de exemplu `Blue Sky`, redenumit `Cer`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `40` %
- `Teren`: un dreptunghi verde desenat de tine, **cât lățimea scenei** și înalt de circa `40` de pași, la baza scenei
- `Platformă`: un dreptunghi maro, lat de circa `60` și **înalt de circa `14`** de pași
- `Monedă`: un cerc galben mic, desenat de tine. Adaugi sunetul `Pop`
- `Trofeu`: un obiect desenat de tine (de exemplu o cupă galbenă)
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de sus

La Complet adaugi `Platforma mobilă` (un dreptunghi albastru, lat de circa `80`) și `Spin` (un spin mic, desenat de tine).  
**Variabilele:** `scor` și `timp`, **pentru toate personajele**, bifate. Pe Erou adaugi `viteza_y` și `pe_sol`, **doar pentru acest personaj**. Pe Platformă adaugi `i`, **doar pentru acest personaj**. Pe Monedă adaugi tot `i`, **doar pentru acest personaj**. **Listele:** `plat_x` și `plat_y`, **pentru toate personajele**.

- [ ] Decorul `Cer`  
- [ ] Personajele `Erou`, `Teren`, `Platformă`, `Monedă` (cu sunetul `Pop`), `Trofeu` și `Arbitrul`  
- [ ] Variabilele `scor` și `timp` (pentru toate), `viteza_y`, `pe_sol` și cele două `i` (private), listele `plat_x` și `plat_y`  

### Pasul 2 — Eroul și Terenul *(Minim)*
Ordinea e un **model**: poți schimba pozițiile și numerele.

**Teren** are un singur script:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-160`  
<span style="color:#9966FF;font-weight:700">arată</span>  

**Erou** are 4 scripturi. Primul îl pune la start:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-220` <span style="color:#4C97FF;font-weight:700">y:</span> `-60`  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  

Al doilea e **blocul tău**, fără intrări:

<span style="color:#FF6680;font-weight:700">definește aterizează</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;nu</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Teren]?</span> <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Platformă]?</span> <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `1`  

Al treilea e gravitația:

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică viteza_y cu</span> `-1`  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza_y)</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(viteza_y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `0` <span style="color:#59C059;font-weight:700">&gt; și &lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Teren]?</span> <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Platformă]?</span> <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">aterizează</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

Al patrulea e mersul și săritura:

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [spațiu] apăsată?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(pe_sol)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `13`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

- [ ] Terenul stă jos, cât scena  
- [ ] Eroul pornește sus-stânga și aterizează  
- [ ] Mersul și săritura merg cu săgețile și cu spațiu  
- [ ] Spațiu nu mai face nimic cât eroul e în aer  

### Pasul 3 — Platformele, monedele, trofeul și Arbitrul *(Minim)*
**Platformă** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [plat_x]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [plat_y]</span>  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `0`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `5`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(((i) * 100) - 200)` <span style="color:#FF8C1A;font-weight:700">la [plat_x]</span>  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(((i) * 45) - 80)` <span style="color:#FF8C1A;font-weight:700">la [plat_y]</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [plat_x])</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [plat_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (i) din [plat_y])`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `platforme`  

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

**Monedă** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `30` %  

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `5`  
↳ <span style="color:#FF8C1A;font-weight:700">setează i la</span> `(alege aleator între 1 și (lungimea lui [plat_x]))`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [plat_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `((element (i) din [plat_y]) + 25)`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  

Clona strânge moneda:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `1`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Trofeu** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `30` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `200` <span style="color:#4C97FF;font-weight:700">y:</span> `122`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">=</span> `5` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  

**Arbitrul** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `45`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-190` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#9966FF;font-weight:700">spune</span> `Săgeți: mergi · Spațiu: sari · 5 monede, apoi trofeul!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `-1`  
<span style="color:#9966FF;font-weight:700">spune</span> `Timpul a expirat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai câștigat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

- [ ] Apar 5 platforme, în scară, iar eroul urcă pe ele  
- [ ] Apar 5 monede pe platforme; atinse, dispar și `scor` crește  
- [ ] La `scor = 5` apare Trofeul; atins, spune „Ai câștigat!”  
- [ ] `timp` scade; la `0` apare „Timpul a expirat!” și jocul se oprește  
- [ ] Steag din nou → totul pornește curat  
- [ ] Salvat: `Prenume_Nume_M5_L1`  

**→ Minim când:** joci o rundă întreagă, de la start până la câștig sau expirare, iar steagul verde pornește mereu o rundă nouă.

### Pasul 4 — Platforma mobilă și Spinii din liste *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Platforma mobilă** (≥ 12 blocuri diferite). Creezi variabila `viteza_pm`, **pentru toate personajele**.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se pune sus, la `x: -60`, `y: 150`, cu viteza `2` | `mergi la x: y:`, `setează viteza_pm la`, `arată` |
| Merge stânga–dreapta între `x = -60` și `x = 140` | `la infinit`, `modifică x cu (viteza_pm)`, `dacă (x position > 140) sau (x position < -60)`, `setează viteza_pm la (viteza_pm * -1)` |
| Eroul poate ateriza pe ea | în blocul `aterizează` **și** în condiția de aterizare, adaugi `sau atinge [Platforma mobilă]?` |
| Eroul **e dus de ea** cât stă pe ea | în scriptul de mers: `dacă (pe_sol = 1) și atinge [Platforma mobilă]?` → `modifică x cu (viteza_pm)` |

**Spinii din liste:** listele `spin_x` (și `i`, **doar pe Spin**) țin coordonatele spinilor, pe care **le alegi tu**: de exemplu 3 spini pe podea (la `y: -127`).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Modelul Spin se ascunde, apoi pune un spin la fiecare `x` din listă | `ascunde`, `setează i la 1`, `repetă (lungimea lui [spin_x])`, `mergi la x: (element i din [spin_x]) y: -127`, `creează o clonă a [mea]`, `modifică i cu 1` |
| Clonele se arată și rămân | `când încep ca și clonă`, `arată` |
| Eroul pierde o viață dacă atinge un spin, apoi e **imun o secundă** și sare puțin | variabila privată `imun` pe Erou, `dacă (atinge [Spin]?) și (imun = 0)`, `setează imun la 1`, `modifică vieți cu -1`, `setează viteza_y la 9`, `setează efectul [culoare] la 100`, `așteaptă 1`, `anulează efectele grafice`, `setează imun la 0` |
| Arbitrul pune `vieți` pe `3` la steag. Dacă rămâi fără vieți, jocul se oprește cu „Ai rămas fără vieți!” | variabila `vieți` (pentru toate), `repetă până când (timp < 1) sau (vieți < 1)`, `dacă (vieți < 1)` |

**Tu alegi:** viteza platformei, unde pui spinii și ce pui pe platforma mobilă (de exemplu o monedă în plus, făcută de tine).

- [ ] Platforma mobilă merge și te duce cu ea  
- [ ] Spinii apar la coordonatele din listă  
- [ ] Atins un spin: pierzi o viață, ești imun o secundă  
- [ ] La `vieți = 0` jocul se oprește cu „Ai rămas fără vieți!”  
- [ ] Salvat din nou: `Prenume_Nume_M5_L1`  

**Gata Complet când:** joci o rundă în care ai urcat pe platforma mobilă și ai pățit cel puțin un spin.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Timp de grație:** cât ai plecat de pe o platformă, mai ai `0,1` secunde în care poți sări.  
- [ ] ★★★ **Provocare:** **săritură dublă.** A doua apăsare de spațiu, în aer, te mai împinge o dată (o singură dată pe săritură, până aterizezi). Scrii singur scripturile.

## Recapitulare rapidă
1. `viteza_y` urcă sau coboară eroul; gravitația scade `1` din ea la fiecare repetare  
2. Ordinea: întâi `viteza_y`, apoi `y`  
3. `aterizează` urcă eroul din platformă, pune viteza `0` și `pe_sol` `1`  
4. Sari doar când `pe_sol = 1`  
5. Platformele vin din listele `plat_x` și `plat_y`; monedele folosesc aceleași liste  
6. Nume: **`Prenume_Nume_M5_L1`**  

## Schema pe scurt *(pe foaie)*

**Erou** *(4 scripturi)*  
la steag → `mărimea` → `mergi la` → `viteza_y 0` → `pe_sol 0` → `arată`  
definește aterizează → `repetă până când nu (atinge Teren sau Platformă)`: `y + 1` → `viteza_y 0` → `pe_sol 1`  
platforme → `la infinit`: `viteza_y − 1` → `y + viteza_y` → `dacă viteza_y < 0 și atinge Teren sau Platformă` → `aterizează` `altfel` `pe_sol 0`  
platforme → `la infinit`: săgeți → `x ± 5` · `dacă spațiu și pe_sol = 1` → `viteza_y 13` → `pe_sol 0`

**Platformă** *(2 scripturi)*  
la steag → `ascunde` → golește listele → `repetă 5`: `plat_x`, `plat_y`, `i + 1` → `repetă lungimea`: `mergi la` → `clonă` → `platforme`  
clonă → `arată`

**Monedă** *(3 scripturi)*  
la steag → `ascunde`  
platforme → `repetă 5`: `i la întâmplare` → `mergi la platformă + 25` → `clonă`  
clonă → `arată` → `așteaptă până atinge Erou` → `scor + 1` → sunet → `șterge`

**Trofeu** *(2 scripturi)*: la steag → `ascunde` · platforme → `așteaptă scor = 5` → `arată` → `atinge Erou` → `câștigat`

**Arbitru** *(2 scripturi)*  
la steag → `scor 0` → `timp 45` → `spune` → `repetă până când timp < 1`: `așteaptă 1`, `timp − 1` → `spune` → `stop`  
câștigat → `stop celelalte scripturi` → `spune`

**Platforma mobilă** *(Complet)*: `x ± viteza_pm`, schimbă sensul la capete; eroul pe ea: `x + viteza_pm`  
**Spin** *(Complet)*: `repetă lungimea lui spin_x` → `mergi la` → `clonă` · eroul: `atinge Spin și imun = 0` → `vieți − 1`

**Quiz scurt (cu profesorul):**  
- De ce schimbi `viteza_y` înainte de `y`?  
- Ce oprește săritura infinită?  
- De ce monedele și platformele folosesc aceleași liste?  
- Când apare trofeul?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Platforma mobilă sau Spinii din liste, în același `Prenume_Nume_M5_L1`.  
- Dacă ai Complet: faci Bonusul cu timpul de grație.  
- Dacă ai terminat Bonusul: mărești scena cu o a șasea și a șaptea platformă, mai sus, și muți trofeul acolo (la L2 vei vedea cum se mișcă și lumea).
