# Lecția 2 — Lumea mai mare decât ecranul
### Eroul stă pe loc, iar lumea trece pe lângă el: expediție lungă, cu comori și poartă
**Modulul 5 · Reguli de joc · Block 1**  
**Code Maker Club · Maestru de jocuri**

> Azi faci un joc cu o **lume de aproape 5 ori mai lungă decât ecranul**. Eroul rămâne pe loc, iar **camera** (variabila `camera_x`) mută tot ce e în jur: munți, copaci, comori și poarta. Strângi 6 comori și ajungi la poartă.  
> Proiect: **„Expediția”** · fișier: `Prenume_Nume_M5_L2` (ex. `Ana_Pop_M5_L2`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o expediție întreagă: mergi prin lume, strângi 6 comori ascunse pe drum și ajungi la poartă. Dacă ajungi la poartă fără toate comorile, ea te trimite înapoi. Cu steagul verde, expediția pornește mereu curată.  
**Minim:** Erou, Munți (se mișcă mai încet decât restul), Copac (clone din listă), Comoară (clone din listă), Poartă și Harta, cu un **bloc propriu** `pe ecran`. Eroul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 7 și 8 (Norii și Stânca), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Stâncă. Tu alegi unde pui stânca și câte comori trebuie să ai ca să treacă.

## De ce contează
Scena Scratch are doar **480 de pași** lățime, dar jocurile au lumi mai mari. Soluția: fiecare obiect are o **poziție în lume** (`lume_x`), iar poziția pe ecran e `lume_x − camera_x`. Când eroul „merge”, de fapt crește `camera_x`, iar toate obiectele se mută în sens invers. Obiectele **îndepărtate** (munții, norii) se mută **mai încet** decât cele apropiate: așa apare impresia de adâncime.

**În clasă:** variabilele pentru toate personajele sunt `camera_x` și `scor`. Variabilele `lume_x` și `i` sunt **doar pentru fiecare personaj care le folosește** (Copac, Comoară, Poartă). Listele `copaci_x` și `comori_x` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: de ce eroul stă pe loc și lumea se mișcă |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Expediția” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4.)*

**Blocuri noi azi:** niciunul. Ce e nou e formula `poziția pe ecran = lume_x − camera_x` și **parallax-ul** (obiecte care se mișcă cu viteze diferite).

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `( ) > ( )`, `( ) < ( )`, `( ) = ( )`, `( ) + ( )`, `( ) − ( )`, `( ) * ( )`, `( ) / ( )`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |

### 1) Eroul stă pe loc, camera merge
1. Eroul **nu își schimbă x**. Când apeși `→`, crește variabila `camera_x` cu `4`; când apeși `←`, scade cu `4`. Nu lași `camera_x` să iasă din lume: între `0` și `1800`
2. Eroul își schimbă costumul la fiecare pas (`următorul costum`), ca să pară că merge
3. **Munții** sunt un singur costum, **lat de circa 1000 de pași** (mai lat decât scena). Ei stau la `x = 250 − (camera_x * 0,25)`: se mișcă de **4 ori mai încet** decât lumea
4. Totul pornește la mesajul `lume`, trimis de Erou după ce a pus `camera_x` și `scor` pe `0`

**Încearcă tu — camera (4–5 min)**  
- [ ] `→` și `←` schimbă `camera_x` (o bifezi ca să o vezi), între `0` și `1800`  
- [ ] Munții alunecă încet când mergi  
- [ ] Eroul își schimbă costumul, dar rămâne la același x  

### 2) Copacii din listă și blocul `pe ecran`
1. Lista `copaci_x` ține **pozițiile din lume** ale copacilor: la mesajul `lume`, Copac o golește, apoi, într-un `repetă 9`, adaugă `(i * 200) + 100` și crește `i` (începe de la `0`)
2. Al doilea `repetă (lungimea lui [copaci_x])`: `lume_x` ia `(element i din [copaci_x])`, apoi face o **clonă**. `lume_x` trebuie pusă **înainte** de clonă: clona copiază valoarea
3. Blocul tău, `pe ecran`: dacă `lume_x − camera_x` e între `-230` și `230`, clona **merge la x: (lume_x − camera_x)** și **se arată**. Altfel **se ascunde**. Clona îl cheamă la infinit
4. De ce ascunzi? Un personaj pus la `x = 400` **nu iese** de pe scenă: Scratch îl ține vizibil la margine. Dacă nu-l ascunzi, copacii s-ar „lipi” de marginea ecranului

**Încearcă tu — copacii (4–5 min)**  
- [ ] Lista `copaci_x` are 9 numere: `100`, `300`, `500` …  
- [ ] Copacii trec pe lângă erou când mergi și dispar la marginea ecranului  
- [ ] Un copac nu apare lipit de margine când e departe  

### 3) Comorile și poarta
1. **Comoara**: la `lume`, golește `comori_x`, apoi, într-un `repetă 6`, adaugă `(alege aleator între 200 și 1700)` și face 6 clone, ca la copaci. Clona cheamă la infinit `pe ecran` și, dacă **atinge Erou**, crește `scor` cu `1`, pornește sunetul și dispare
2. Comoara ascunsă **nu poate fi atinsă**: un personaj ascuns nu atinge nimic. Deci o clonă din afara ecranului nu se strânge din greșeală
3. **Poarta** e un singur personaj, cu `lume_x = 1800`, la capătul lumii. Cheamă și ea `pe ecran`
4. Dacă **atinge Erou**: dacă `scor = 6`, spune „Ai ajuns! Expediția s-a încheiat.” și oprește totul. Altfel spune „Mai caută comori!” și te lasă să mergi înapoi

**Încearcă tu — comorile (4–5 min)**  
- [ ] Apar 6 comori împrăștiate prin lume; atinse, dispar și `scor` crește  
- [ ] Poarta apare la capătul lumii, când `camera_x` e mare  
- [ ] La poartă cu `scor` mai mic de `6`: „Mai caută comori!”; cu `scor = 6`: „Ai ajuns!”  

### 4) Harta și restartul
1. **Harta** e un punct roșu mic, sus, pe o linie desenată în decor (de la `x: -100` la `x: 100`). Punctul stă la `x = ((camera_x / 1800) * 200) − 100`: arată cât ai parcurs din lume
2. La steag, Erou pune `camera_x` și `scor` pe `0`, apoi difuzează `lume`: **totul se reface**, deoarece clonele vechi sunt șterse de steagul verde
3. La start, Eroul spune scurt ce trebuie făcut (e în scriptul de la steag), ca să nu se piardă nimeni
4. Verifici capetele lumii: la `camera_x = 0` munții sunt la `250`, la `1800` sunt la `-200`

**Încearcă tu — harta (3–4 min)**  
- [ ] Punctul de pe hartă ajunge de la un capăt la celălalt când mergi prin lume  
- [ ] Setezi temporar `camera_x` pe `1800`: apare poarta, iar punctul e la capăt  
- [ ] Steag din nou → totul e la început, cu comori noi, în alte locuri  

---

## Greșeli frecvente
1. **Eroul „merge” pe ecran, dar lumea stă** — ai schimbat `x` al eroului, nu `camera_x`.  
2. **Copacii nu se mișcă** — pe ecran folosești `lume_x`, nu `lume_x − camera_x`.  
3. **Toți copacii apar în același loc** — lipsește `modifică i cu 1`, sau `lume_x` nu e pus înainte de `creează o clonă`.  
4. **Copacii se lipesc de marginea ecranului** — lipsește `ascunde` pentru `lume_x − camera_x` în afara intervalului.  
5. **Munții se mișcă prea repede** — ai uitat să înmulțești `camera_x` cu `0,25`.  
6. **Munții lasă un gol pe margine** — costumul nu e destul de lat, circa `1000` de pași.  
7. **Comoara dispare, dar `scor` nu crește** — lipsește `modifică scor cu 1`, sau `scor` nu e pentru toate personajele.  
8. **Poarta nu apare niciodată** — `lume_x` nu e pus pe `1800` sau `camera_x` nu ajunge la `1800`.  
9. **Lumea pornește greșit după restart** — Erou nu pune `camera_x` pe `0` înainte de `difuzează lume`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L2`, nu un fișier vechi.  

---

## De făcut azi — „Expediția”
Salvat: `Prenume_Nume_M5_L2`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 6 personaje · mers prin lume cu `camera_x` · munți pe parallax · copaci și comori din liste, cu blocul `pe ecran` · poarta cu regula `scor = 6` · harta · restart la steag |
| **Complet (ținta orei)** | Minim + **Norii** + **Stânca**, scrise **după schemă** (≥ 12 blocuri diferite pe Stâncă) |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** cer albastru deschis sus și **iarbă verde jos** (un dreptunghi verde pe ultimii circa `70` de pași), plus **o linie neagră sus**, de la `x: -100` la `x: 100`, la `y: 160` (harta). Îl redenumești `Câmp`.  
**Personajele** *(le creezi în această ordine: primul stă în spate)*:
- `Munți`: dealuri desenate de tine, **late de circa `1000` de pași**, într-o culoare gri-albastră
- `Copac`: un copac desenat de tine (trunchi maro, coroană verde), la mărimea `50` %
- `Comoară`: un cerc galben mic. Adaugi sunetul `Pop`
- `Poartă`: două dreptunghiuri mari, gri, ca un arc, desenate de tine
- `Harta`: un cerc roșu mic
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `40` % (are 2 costume, bune pentru mers)

La Complet adaugi `Nor` (un nor alb, desenat de tine) și `Stâncă` (o piatră mare, gri).  
**Variabilele:** `camera_x` și `scor`, **pentru toate personajele**, bifate. Pe Copac, Comoară și Poartă adaugi `lume_x`, **doar pentru fiecare dintre ele**. Pe Copac și Comoară adaugi și `i`, **doar pentru fiecare dintre ele**. **Listele:** `copaci_x` și `comori_x`, **pentru toate personajele**.

- [ ] Decorul `Câmp`, cu iarba jos și linia de sus  
- [ ] Personajele `Munți` (lat de circa 1000), `Copac`, `Comoară` (cu sunetul `Pop`), `Poartă`, `Harta` și `Erou`  
- [ ] Variabilele `camera_x` și `scor` (pentru toate), `lume_x` și `i` (private), listele `copaci_x` și `comori_x`  

### Pasul 2 — Eroul, Munții și Harta *(Minim)*
Ordinea e un **model**: poți schimba pozițiile și numerele.

**Erou** are 3 scripturi. Primul pune totul la start:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-85`  
<span style="color:#FF8C1A;font-weight:700">setează camera_x la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  
<span style="color:#9966FF;font-weight:700">spune</span> `← → mergi · strânge 6 comori · ajungi la poartă` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

Al doilea e mersul, care mută **camera**, nu eroul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(camera_x)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1800` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică camera_x cu</span> `4`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">următorul costum</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(camera_x)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică camera_x cu</span> `-4`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">următorul costum</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

**Munții** au un script, care îi mută **mai încet**:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(250 - ((camera_x) * 0,25))` <span style="color:#4C97FF;font-weight:700">y:</span> `20`  

**Harta** are un script, cu punctul care arată cât ai parcurs:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `((((camera_x) / 1800) * 200) - 100)` <span style="color:#4C97FF;font-weight:700">y:</span> `160`  

- [ ] Eroul rămâne pe loc, dar picioarele lui se mișcă  
- [ ] `camera_x` crește cu `→` și scade cu `←`, între `0` și `1800`  
- [ ] Munții se mișcă mai încet decât restul  
- [ ] Punctul de pe hartă merge de la stânga la dreapta  

### Pasul 3 — Copacii, comorile și poarta *(Minim)*
**Copac** are 3 scripturi: modelul, blocul tău și clona. Mai întâi **blocul tău**:

<span style="color:#FF6680;font-weight:700">definește pe ecran</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#59C059;font-weight:700">(</span><span style="color:#FF8C1A;font-weight:700">(lume_x)</span> <span style="color:#59C059;font-weight:700">-</span> <span style="color:#FF8C1A;font-weight:700">(camera_x)</span><span style="color:#59C059;font-weight:700">)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `-230` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#59C059;font-weight:700">(</span><span style="color:#FF8C1A;font-weight:700">(lume_x)</span> <span style="color:#59C059;font-weight:700">-</span> <span style="color:#FF8C1A;font-weight:700">(camera_x)</span><span style="color:#59C059;font-weight:700">)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `230` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `((lume_x) - (camera_x))` <span style="color:#4C97FF;font-weight:700">y:</span> `-55`  
↳ <span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">ascunde</span>  

Apoi modelul, care construiește lista și clonele:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [copaci_x]</span>  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `0`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `9`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(((i) * 200) + 100)` <span style="color:#FF8C1A;font-weight:700">la [copaci_x]</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [copaci_x])</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează lume_x la</span> `(element (i) din [copaci_x])`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  

Și clona, care își actualizează poziția la nesfârșit:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF6680;font-weight:700">pe ecran</span>  

**Comoară** are aceleași 3 scripturi, cu aceste **diferențe**: lista e `comori_x`; în loc de `repetă 9` cu formulă, folosește `repetă 6` cu `adaugă (alege aleator între 200 și 1700)`; `y` e `-90`; iar clona face și colectarea:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF6680;font-weight:700">pe ecran</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Poarta** e un singur personaj, **fără clone**, cu blocul `pe ecran` (cu `y: -55`) și 2 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FF8C1A;font-weight:700">setează lume_x la</span> `1800`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF6680;font-weight:700">pe ecran</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">=</span> `6` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai ajuns! Expediția s-a încheiat.` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Mai caută comori!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `80` %  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

- [ ] 9 copaci trec pe lângă erou și dispar la margine  
- [ ] 6 comori sunt împrăștiate prin lume; atinse, dispar și `scor` crește  
- [ ] La poartă cu `scor` mai mic de `6`: „Mai caută comori!”  
- [ ] La poartă cu `scor = 6`: „Ai ajuns!” și jocul se oprește  
- [ ] Steag din nou → totul pornește curat, cu comori în alte locuri  
- [ ] Salvat: `Prenume_Nume_M5_L2`  

**→ Minim când:** joci o expediție întreagă, de la start până la poartă, iar steagul verde pornește mereu o expediție nouă.

### Pasul 4 — Norii și Stânca *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Norii** *(parallax mai lent decât copacii)*. Creezi variabila `lume_x` și `i`, **doar pe Nor**.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Modelul Nor se ascunde, apoi face 6 nori, la câte `300` de pași în lume | `ascunde`, `setează i la 0`, `repetă 6`, `setează lume_x la ((i) * 300)`, `modifică i cu 1`, `creează o clonă a [mea]` |
| Fiecare clonă are o înălțime la întâmplare, **fixă** | înainte de clonă: `mergi la x: 0 y: (alege aleator între 100 și 150)`; în clonă folosești doar `setează x la`, **nu** `mergi la` |
| Clonele merg la jumătate din viteza lumii | `la infinit`, `setează x la ((lume_x) - ((camera_x) * 0,5))` |
| Un nor din afara scenei se ascunde | `dacă (x position) …`, sau calculezi la fel ca în `pe ecran` |

**Stânca** *(≥ 12 blocuri diferite)*: un obstacol care **blochează drumul** până ai destule comori. Creezi variabila `limită`, **pentru toate personajele**, și o schimbi în Erou.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă mică, la `lume_x = 900`, iar `limită` e `850` | `setează mărimea la`, `setează lume_x la`, `setează limită la` |
| Stânca e pe ecran cu același calcul ca la copaci, **inclusiv ascunderea** când e departe | blocul `pe ecran`, copiat și aici, cu `y: -80` |
| **Erou**: în scriptul de mers, `camera_x < 1800` devine `camera_x < limită` | modifici condiția la `→` |
| Dacă te apropii și ai mai puțin de `3` comori, stânca vorbește | `dacă (camera_x > 800) și (scor < 3)`, `spune [Strânge 3 comori!] pentru 2 secunde` |
| Cu cel puțin `3` comori, stânca dispare și `limită` devine `1800` | `dacă (scor > 2)`, `setează limită la 1800`, `repetă 10`, `modifică efectul [fantomă] cu 10`, `ascunde`, `stop [acest script]` |

**Tu alegi:** unde pui stânca, câte comori ceri și ce spune ea.

- [ ] Norii trec încet pe cer, mai încet decât copacii  
- [ ] Fără `3` comori te oprești la stâncă și ea vorbește  
- [ ] Cu `3` comori stânca dispare și poți merge mai departe  
- [ ] Steag din nou → stânca e la loc și `limită` e din nou `850`  
- [ ] Salvat din nou: `Prenume_Nume_M5_L2`  

**Gata Complet când:** joci o expediție în care stânca te-a oprit o dată și apoi te-a lăsat să treci.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Al doilea strat de munți:** încă un rând de dealuri, mai aproape, care se mișcă cu `0,5` din `camera_x`.  
- [ ] ★★★ **Provocare:** **camera lină.** `camera_x` nu mai sare direct: ține o variabilă `țintă_x` și, la fiecare repetare, camera se apropie de ea cu o zecime din distanță. Scrii singur scripturile.

## Recapitulare rapidă
1. Lumea e mai mare decât scena: fiecare obiect are `lume_x`  
2. Poziția pe ecran = `lume_x − camera_x`  
3. Eroul stă pe loc; mersul schimbă `camera_x`  
4. Obiectele îndepărtate se mișcă mai încet (`camera_x * 0,25`): parallax  
5. Ce iese din ecran se ascunde  
6. Nume: **`Prenume_Nume_M5_L2`**  

## Schema pe scurt *(pe foaie)*

**Erou** *(3 scripturi)*  
la steag → `mărimea` → `mergi la` → `camera_x 0` → `scor 0` → `arată` → `lume` → `spune`  
lume → `la infinit`: `dacă → și camera_x < 1800` → `camera_x + 4` → `următorul costum` · `dacă ← și camera_x > 0` → `camera_x − 4` → `următorul costum`  
final → `stop totul`

**Munți** *(1 script)*: lume → `la infinit` → `mergi la x: 250 − camera_x * 0,25`  
**Harta** *(1 script)*: lume → `la infinit` → `mergi la x: (camera_x / 1800) * 200 − 100`

**Copac** *(3 scripturi)*  
definește pe ecran → `dacă lume_x − camera_x între −230 și 230` → `mergi la` → `arată` `altfel` `ascunde`  
lume → `golește lista` → `repetă 9`: `adaugă i*200+100` → `repetă lungimea`: `lume_x` → `clonă`  
clonă → `la infinit` → `pe ecran`

**Comoară** *(3 scripturi)*: ca Copac, cu `comori_x`, `repetă 6`, aleator · clonă → `pe ecran` → `dacă atinge Erou` → `scor + 1` → sunet → `șterge`  
**Poartă** *(2 scripturi)*: lume → `lume_x 1800` → `pe ecran` → `dacă atinge Erou` → `scor = 6` → `spune` → `final` `altfel` `spune`

**Nor** *(Complet)*: `repetă 6` → clone cu `lume_x = i * 300` → `x = lume_x − camera_x * 0,5`  
**Stânca** *(Complet)*: `limită 850` → `dacă scor > 2` → `limită 1800` → efect → `ascunde`

**Quiz scurt (cu profesorul):**  
- De ce eroul stă pe loc?  
- Cum afli poziția pe ecran a unui copac?  
- De ce munții se mișcă mai încet?  
- De ce ascunzi obiectele din afara ecranului?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Norii sau Stânca, în același `Prenume_Nume_M5_L2`.  
- Dacă ai Complet: faci Bonusul cu al doilea strat de munți.  
- Dacă ai terminat Bonusul: lungești lumea la `2400` și muți poarta la capătul nou (schimbi `1800` în `2400` în toate scripturile).
