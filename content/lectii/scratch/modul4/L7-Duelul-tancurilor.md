# Lecția 7 — Duelul tancurilor
### Doi jucători, o tastatură și primul care lovește de 3 ori câștigă
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci un joc pentru **doi jucători** pe aceeași tastatură: două tancuri se învârt, înaintează și trag unul în celălalt. Gloanțele sunt **clone**. Primul care lovește tancul rival de **3 ori** câștigă duelul, iar cu steagul verde faci revanșa.  
> Proiect: **„Duelul tancurilor”** · fișier: `Prenume_Nume_M4_L7` (ex. `Ana_Pop_M4_L7`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci un duel întreg cu un coleg: fiecare are tancul lui, tastele lui și scorul lui. Gloanțele pleacă din țeava tancului, se opresc în zid și lovesc rivalul. Cu steagul verde, duelul pornește mereu curat.  
**Minim:** Tank Roșu, Tank Albastru, Glonț, Zid și Arbitrul, cu **clone** pentru gloanțe și un **bloc propriu cu intrare** pentru mers. Tank Roșu are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 6 și 7 (Cutia cu bonus și Zidurile din liste), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Cutie. Tu alegi unde pui zidurile și ce face bonusul.

## De ce contează
Un joc pentru doi jucători are două personaje care fac **aceleași lucruri cu alte taste**: de aceea faci unul bine și îl **duplici**. Gloanțele sunt clone care știu **cui aparțin** (o variabilă privată `proprietar`), așa încât același personaj-glonț poate lovi oricare dintre tancuri. Tancurile și Arbitrul vorbesc prin **mesaje**: `foc1`, `lovit2`, `final`.

**În clasă:** variabilele pentru toate personajele sunt `scor1` și `scor2` (câte lovituri a dat fiecare jucător). Variabila `proprietar` e **doar pentru Glonț**. Variabilele `gata` și `reîncărcare` sunt **doar pentru fiecare tanc**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + cum se mișcă un tanc (rotești, apoi mergi înainte) |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Duelul tancurilor” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M3.)*

**Blocuri noi azi:** niciunul. Reluăm clonele din M3, blocul propriu cu intrare din M2 și variabilele private.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când tasta [ ] este apăsată`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `repetă`, `dacă … atunci`, `așteaptă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `rotește-te ↻ ( ) grade`, `rotește-te ↺ ( ) grade`, `mergi ( ) pași`, `mergi la x: y:`, `orientează-te în direcția`, `direcția` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, variabilă „pentru acest personaj” |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `sau`, `( ) = ( )`, `( ) > ( )`, `( ) * ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `[direcția] din [personaj]` |

### 1) Tancul se rotește și merge
1. Tancul nu se mișcă cu săgeți în 4 direcții: el se **rotește** cu `a` și `d` (`rotește-te ↺ 10 grade`, respectiv `↻`) și **merge înainte** cu `w`
2. `mergi` duce tancul **în direcția în care e rotit**, de aceea tancul pare să conducă
3. Un **bloc propriu**, `rulează (pași)`: `mergi (pași) pași`, apoi, dacă tancul **atinge Zidul**, merge înapoi cu **același număr de pași**, adică `(pași * -1)`. Așa nu poate trece prin zid
4. Tank Roșu pornește în stânga, cu direcția `90` (spre dreapta). Tank Albastru pornește în dreapta, cu direcția `-90`

**Încearcă tu — mersul (4–5 min)**  
- [ ] `a` și `d` rotesc tancul, `w` îl duce înainte  
- [ ] Tancul se oprește în Zid, nu trece prin el  
- [ ] Ai făcut blocul `rulează` și l-ai folosit în loc de `mergi`  

### 2) Glonțul e o clonă
1. Când apeși `f`, tancul trimite mesajul `foc1`. Glonțul-model îl primește și **merge la tanc**, se **orientează în direcția tancului** (`[direcția] din [Tank Roșu]`) și face **o clonă**
2. Înainte să facă clona, Glonțul pune variabila privată `proprietar` pe `1`. Clona copiază valoarea
3. Clona se **arată**, merge `8 pași` de 60 de ori și dispare dacă **atinge Zidul** sau **marginea**
4. Ca să nu tragi 100 de gloanțe pe secundă, tancul are variabila `gata`: trage doar când `gata = 1`, apoi o pune pe `0` și așteaptă `reîncărcare` secunde

**Încearcă tu — focul (4–5 min)**  
- [ ] `f` face să apară un glonț din tanc, în direcția țevii  
- [ ] Glonțul se oprește în Zid sau în margine  
- [ ] Dacă ții `f` apăsat, tragi doar la fiecare 0,6 secunde  

### 3) Lovitura și scorul
1. Clona unui glonț cu `proprietar = 1` verifică dacă **atinge Tank Albastru**. Dacă da, difuzează `lovit2` și dispare. La `proprietar = 2` verifică Tank Roșu și difuzează `lovit1`
2. Tancul lovit primește mesajul: **scorul rivalului crește** cu `1`, tancul **se înroșește** o jumătate de secundă, apoi se întoarce la start
3. Fiecare tanc scrie **ce lovituri a dat**: `scor1` e al Roșului, `scor2` al Albastrului
4. Gloanțele nu trebuie să lovească proprietarul: de aceea glonțul pornește **25 de pași în față** și verifică **doar rivalul**

**Încearcă tu — lovitura (4–5 min)**  
- [ ] Un glonț care ajunge la rival crește `scor1` (sau `scor2`) cu `1`  
- [ ] Tancul lovit clipește și se întoarce la start  
- [ ] Gloanțele tale nu te lovesc pe tine  

### 4) Final și revanșă
1. Arbitrul conduce duelul: **repetă până când** `scor1 > 2` **sau** `scor2 > 2`
2. Apoi difuzează `final` (gloanțele dispar) și apoi `roșu_câștigă` sau `albastru_câștigă`, spune un mesaj și oprește totul
3. Revanșa: steagul verde pune scorurile pe `0` și tancurile la start
4. Ambele tancuri au **aceleași scripturi**, doar tastele și mesajele diferă: duplici Tank Roșu și schimbi

**Încearcă tu — finalul (3–4 min)**  
- [ ] Setezi `scor1` pe `3` și apare „Roșu a câștigat duelul!”  
- [ ] Setezi `scor2` pe `3` și apare „Albastru a câștigat duelul!”  
- [ ] Steag din nou → scorurile sunt `0` și tancurile sunt la start  

---

## Greșeli frecvente
1. **Tancul trece prin zid** — lipsește `dacă atinge [Zid]` în blocul `rulează`, sau nu mergi cu minus pași.  
2. **Glonțul pleacă în altă direcție** — lipsește `orientează-te în direcția (direcția din Tank)`.  
3. **Glonțul lovește chiar tancul care a tras** — glonțul nu pornește din fața tancului sau verifici ambele tancuri.  
4. **Ambele tancuri răspund la aceleași taste** — nu ai schimbat tastele la copie.  
5. **Scorul crește de două ori** — ai lăsat același mesaj (`lovit1`) la ambele tancuri.  
6. **Tragi mereu la nesfârșit** — lipsește `gata`, sau nu revine la `1`.  
7. **Gloanțele rămân pe ecran după final** — clona nu primește mesajul `final`.  
8. **Nu se vede glonțul** — modelul e ascuns, iar clona nu are `arată`.  
9. **Variabilele `scor1` și `scor2` nu apar** — nu sunt bifate sau nu sunt pentru toate personajele.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L7`, nu un fișier vechi.  

---

## De făcut azi — „Duelul tancurilor”
Salvat: `Prenume_Nume_M4_L7`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 2 tancuri, Glonț cu clone, Zid, Arbitru · mers cu blocul `rulează` · foc cu reîncărcare · lovituri și scor · final câștigat · revanșă la steag |
| **Complet (ținta orei)** | Minim + **Cutia cu bonus** (≥ 12 blocuri diferite) + **Zidurile din liste**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** un decor verde, de câmp de luptă, redenumit `Câmp`.  
**Personajele:**
- `Tank Roșu` și `Tank Albastru`: le desenezi tu, cu **Dreptunghi** (corpul) și un dreptunghi mic (țeava), **orientate spre dreapta**. Tank Albastru e o **copie** a celui roșu, în altă culoare (îl faci la Pasul 2)
- `Glonț`: două costume mici, un cerc roșu (`roșu`) și un cerc albastru (`albastru`), în această ordine
- `Zid`: un dreptunghi gri, mai mare, pus în mijloc
- `Arbitrul`: un personaj din bibliotecă, de exemplu `Cat`, mic, sus  

La Complet adaugi `Cutia`, un pătrat galben, desenat de tine. Adaugi un sunet scurt (de exemplu `Pop`) pe tancuri.  
**Variabilele:** `scor1` și `scor2`, **pentru toate personajele**, bifate. Pe Glonț adaugi `proprietar`, **doar pentru acest personaj**. Pe Tank Roșu adaugi `gata` și `reîncărcare`, **doar pentru acest personaj**.

- [ ] Decorul `Câmp`  
- [ ] Personajele `Tank Roșu`, `Glonț` (2 costume în ordine), `Zid` și `Arbitrul`  
- [ ] Variabilele `scor1` și `scor2` (pentru toate) și `proprietar`, `gata`, `reîncărcare` (private)  

### Pasul 2 — Tancurile *(Minim)*
Ordinea e un **model**: poți schimba pozițiile, numerele și tastele.

**Tank Roșu** are 7 scripturi. Primul e **blocul tău**, cu o intrare:

<span style="color:#FF6680;font-weight:700">definește rulează (pași)</span>  
<span style="color:#4C97FF;font-weight:700">mergi</span> <span style="color:#FF6680;font-weight:700">(pași)</span> pași  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Zid]?</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi</span> `((pași) * -1)` pași  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-180` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `90`  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#FF8C1A;font-weight:700">setează gata la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează reîncărcare la</span> `0,6`  
<span style="color:#9966FF;font-weight:700">arată</span>  

Patru scripturi pentru taste:

<span style="color:#E6A800;font-weight:700">când tasta [a] este apăsată</span>  
<span style="color:#4C97FF;font-weight:700">rotește-te ↺</span> `10` grade  

<span style="color:#E6A800;font-weight:700">când tasta [d] este apăsată</span>  
<span style="color:#4C97FF;font-weight:700">rotește-te ↻</span> `10` grade  

<span style="color:#E6A800;font-weight:700">când tasta [w] este apăsată</span>  
<span style="color:#FF6680;font-weight:700">rulează</span> `6`  

<span style="color:#E6A800;font-weight:700">când tasta [f] este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(gata)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează gata la</span> `0`  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `foc1`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> <span style="color:#FF8C1A;font-weight:700">(reîncărcare)</span> secunde  
↳ <span style="color:#FF8C1A;font-weight:700">setează gata la</span> `1`  

Iar când e lovit:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lovit1`  
<span style="color:#FF8C1A;font-weight:700">modifică scor2 cu</span> `1`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
<span style="color:#9966FF;font-weight:700">setează efectul [culoare] la</span> `100`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,5` secunde  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-180` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `90`  

**Tank Albastru** îl faci **duplicând** Tank Roșu (click dreapta → **duplică**) și schimbi:

| Ce schimbi | Valoarea |
|------------|----------|
| Culoarea costumului | albastru |
| Poziția de start | `x: 180`, `y: 0`, direcția `-90` |
| Tastele | `←` (stânga), `→` (dreapta), `↑` (înainte) și `m` (foc) |
| Mesajul de foc | `foc2` |
| Mesajul de lovitură | `când primesc lovit2` și `modifică scor1 cu 1` |

**Zid** nu are scripturi. **Arbitrul** conduce duelul, cu 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor1 la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează scor2 la</span> `0`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#9966FF;font-weight:700">spune</span> `Roșu: A D W F · Albastru: săgeți și M` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor1)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(scor2)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,2` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor1)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `roșu_câștigă`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `albastru_câștigă`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `roșu_câștigă`  
<span style="color:#9966FF;font-weight:700">spune</span> `Roșu a câștigat duelul!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `albastru_câștigă`  
<span style="color:#9966FF;font-weight:700">spune</span> `Albastru a câștigat duelul!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

- [ ] Fiecare tanc se rotește și merge cu tastele lui  
- [ ] Niciun tanc nu trece prin Zid  
- [ ] Tank Albastru e o copie cu alte taste și alte mesaje  
- [ ] Arbitrul spune tastele la start  

### Pasul 3 — Glonțul *(Minim)*
**Glonț** are 5 scripturi. Primul ascunde modelul. Următoarele două creează gloanțele, câte unul pentru fiecare jucător:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  

<span style="color:#E6A800;font-weight:700">când primesc</span> `foc1`  
<span style="color:#4C97FF;font-weight:700">mergi la</span> `[Tank Roșu]`  
<span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `([direcția] din [Tank Roșu])`  
<span style="color:#FF8C1A;font-weight:700">setează proprietar la</span> `1`  
<span style="color:#4C97FF;font-weight:700">mergi</span> `25` pași  
<span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `foc2`  
<span style="color:#4C97FF;font-weight:700">mergi la</span> `[Tank Albastru]`  
<span style="color:#4C97FF;font-weight:700">orientează-te în direcția</span> `([direcția] din [Tank Albastru])`  
<span style="color:#FF8C1A;font-weight:700">setează proprietar la</span> `2`  
<span style="color:#4C97FF;font-weight:700">mergi</span> `25` pași  
<span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  

Clona zboară și lovește:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> <span style="color:#FF8C1A;font-weight:700">(proprietar)</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `60`  
↳ <span style="color:#4C97FF;font-weight:700">mergi</span> `8` pași  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Zid]?</span> <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [marginea]?</span> <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(proprietar)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Tank Albastru]?</span> <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `lovit2`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(proprietar)</span> <span style="color:#59C059;font-weight:700">=</span> `2` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Tank Roșu]?</span> <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `lovit1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

- [ ] `f` face un glonț roșu din țeava Roșului, `m` un glonț albastru din țeava Albastrului  
- [ ] Gloanțele se opresc în Zid sau în margine  
- [ ] Glonțul roșu lovește doar Tank Albastru, și invers  
- [ ] Tancul lovit clipește și se întoarce la start, iar rivalul primește un punct  
- [ ] La 3 puncte, Arbitrul anunță câștigătorul și jocul se oprește  
- [ ] Steag din nou → scorurile sunt `0`, tancurile sunt la start  
- [ ] Salvat: `Prenume_Nume_M4_L7`  

**→ Minim când:** joci un duel întreg cu un coleg, de la start până la câștigător, iar steagul verde pornește mereu un duel nou.

### Pasul 4 — Cutia și Zidurile din liste *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Cutia** (≥ 12 blocuri diferite):

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascunsă și mică | `ascunde`, `setează mărimea la` |
| La fiecare 8 până la 12 secunde apare într-un loc aleatoriu | `la infinit`, `așteaptă (alege aleator între 8 și 12)`, `mergi la [poziție aleatoare]`, `arată` |
| Dacă o atinge **Tank Roșu**, bonusul e al lui | `dacă atinge [Tank Roșu]?`, `difuzează bonus1`, `ascunde` |
| Dacă o atinge **Tank Albastru**, bonusul e al lui | `dacă atinge [Tank Albastru]?`, `difuzează bonus2`, `ascunde` |
| Se oprește la final | `când primesc final`, `stop [acest script]` sau `ascunde` |

**În tancuri** adaugi: `când primesc bonus1` (la Albastru: `bonus2`): `setează reîncărcare la 0,2`, `așteaptă 5`, `setează reîncărcare la 0,6`. Tancul trage de 3 ori mai repede 5 secunde.

**Zidurile din liste:** listele `zid_x` și `zid_y` (pentru toate personajele) țin coordonatele zidurilor, pe care **le alegi tu**: de exemplu, 4 ziduri.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Modelul Zid se ascunde la steag, apoi construiește zidurile | `ascunde`, `setează i la 0`, `repetă (lungimea lui [zid_x])`, `modifică i cu 1` |
| Pentru fiecare pereche de coordonate face o clonă | `mergi la x: (element i din [zid_x]) y: (element i din [zid_y])`, `creează o clonă a [mea]` |
| Clonele se arată și rămân. Zidul din mijloc de la Minim devine doar modelul, deci se ascunde | `când încep ca și clonă`, `arată` |

**Tu alegi:** unde pui zidurile, cât timp ține bonusul și cine îl primește.

- [ ] Cutia apare din 8 în 12 secunde și ține bonusul rapid pentru cine o atinge  
- [ ] Zidurile apar la coordonatele din liste  
- [ ] Gloanțele și tancurile se opresc în toate zidurile  
- [ ] Steag din nou → zidurile se refac, bonusul nu mai ține  
- [ ] Salvat din nou: `Prenume_Nume_M4_L7`  

**Gata Complet când:** joci un duel în care cineva a luat bonusul și zidurile arată cum ai hotărât tu.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Marșarier:** `s` și `↓` duc tancul înapoi, mai încet decât înainte.  
- [ ] ★★★ **Provocare:** **mine.** La fiecare 15 secunde apare o mină la întâmplare. Cine o atinge pierde un punct din scor (nu mai jos de `0`), iar mina dispare. Scrii singur scripturile.

## Recapitulare rapidă
1. Tancul se **rotește** și **merge înainte**; blocul `rulează (pași)` îl oprește în zid  
2. Glonțul-model face **clone**; fiecare clonă știe al cui e (`proprietar`)  
3. Lovitura trimite `lovit1` sau `lovit2`, iar tancul lovit dă punct rivalului  
4. Tancurile trag cu reîncărcare (`gata` și `reîncărcare`)  
5. Duelul se termină la `scor1 > 2` **sau** `scor2 > 2`  
6. Nume: **`Prenume_Nume_M4_L7`**  

## Schema pe scurt *(pe foaie)*

**Tank Roșu / Albastru** *(7 scripturi, al doilea e copia primului)*  
definește rulează (pași) → `mergi pași` → `dacă atinge Zid` → `mergi pași × −1`  
la steag → `mărimea` → `mergi la` → `direcția` → `gata 1` → `reîncărcare 0,6` → `arată`  
a / d → `rotește` · w → `rulează 6`  
f → `dacă gata = 1` → `gata 0` → `foc1` → `așteaptă reîncărcare` → `gata 1`  
lovit1 → `scor2 + 1` → sunet → efect → `start`

**Glonț** *(5 scripturi)*  
la steag → `ascunde`  
foc1 / foc2 → `mergi la tanc` → `direcția tancului` → `proprietar` → `mergi 25` → `clonă`  
clonă → `costum proprietar` → `arată` → (`repetă 60`: `mergi 8`; zid sau margine → `șterge`; `proprietar = 1 și atinge Albastru` → `lovit2` → `șterge`; invers pentru 2) → `șterge`  
final → `șterge`

**Arbitru** *(3 scripturi)*  
la steag → `scor1 0` → `scor2 0` → `spune` → `repetă până când scor1 > 2 sau scor2 > 2` → `final` → `dacă scor1 > 2` câștigă roșu `altfel` albastru → `stop`  
roșu_câștigă → `spune` · albastru_câștigă → `spune`

**Cutie** *(Complet)*: apare la 8–12 s, cine o atinge primește `bonus` → `reîncărcare 0,2` pentru 5 s  
**Zid (Complet)**: `repetă lungimea lui zid_x` → `mergi la x y din liste` → `clonă`

**Quiz scurt (cu profesorul):**  
- Cum știe glonțul al cui e?  
- De ce glonțul pleacă 25 de pași în față?  
- Cine primește punctul când Roșu e lovit?  
- Când se oprește duelul?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Cutia sau Zidurile din liste, în același `Prenume_Nume_M4_L7`.  
- Dacă ai Complet: faci Bonusul cu marșarierul.  
- Dacă ai terminat Bonusul: schimbi tancurile în două nave spațiale (alt aspect) și păstrezi aceleași scripturi.
