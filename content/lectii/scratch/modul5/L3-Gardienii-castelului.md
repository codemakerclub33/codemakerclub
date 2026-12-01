# Lecția 3 — Gardienii castelului
### Doi paznici patrulează, te văd, te urmăresc, iar tu iei cheia și fugi pe ușă
**Modulul 5 · Reguli de joc · Block 1**  
**Code Maker Club · Maestru de jocuri**

> Azi faci un joc de **furișat prin castel**: doi gardieni patrulează pe un traseu, **te văd** când te apropii, te **urmăresc**, iar când pleci departe se întorc la traseu. Tu iei cheia și ajungi la ușă, fără să fii prins de 3 ori.  
> Proiect: **„Gardienii castelului”** · fișier: `Prenume_Nume_M5_L3` (ex. `Ana_Pop_M5_L3`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.  
> *(„AI” aici înseamnă reguli simple: dacă vezi, urmărești; altfel patrulezi. Nu e inteligență magică.)*

---

## Obiectiv
La finalul orei joci o rundă întreagă: furișezi eroul prin castel, iei cheia, eviți gardienii sau le scapi, iar ușa se deschide doar dacă ai cheia. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Erou, Gardian (2 **clone** care patrulează după puncte din **liste**), Cheie, Ușă și Arbitrul, cu un **bloc propriu cu intrări** pentru mers. Gardianul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 6 și 7 (Alarma și Butoaiele din liste), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Alarmă. Tu alegi unde pui butoaiele și cât durează alarma.

## De ce contează
Inamicii dintr-un joc nu sunt „deștepți”: ei urmează **reguli**. Un gardian are două **stări**: **patrulează** (merge din punct în punct) sau **urmărește** (merge spre erou). Ce îl face să schimbe starea? O **distanță**. Același tipar (stare + regulă de trecere între stări) stă în spatele inamicilor din orice joc, inclusiv în proiectul mare.

**În clasă:** variabilele pentru toate personajele sunt `vieți`, `are_cheie` și `protejat`. Variabilele `punct` și `viteza` sunt **doar pentru Gardian**. Listele `ruta_x` și `ruta_y` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: un gardian care patrulează și unul care te vede |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Gardienii castelului” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4.)*

**Blocuri noi azi:** niciunul. Reluăm clonele, listele și blocul propriu din M4, plus `distanța până la` din M2. Ce e nou e **ideea de stare**: patrulează sau urmărește.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `modifică x cu`, `modifică y cu`, `mergi ( ) pași`, `orientează-te spre`, `mergi la x: y:`, `poziția x`, `poziția y`, `setează stilul de rotație` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `( ) < ( )`, `( ) > ( )`, `( ) = ( )`, `( ) + ( )`, `( ) − ( )`, `( ) * ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `distanța până la [ ]`, `tasta [ ] apăsată?` |

### 1) Gardianul patrulează după puncte
1. Traseul e un dreptunghi cu 4 colțuri. Coordonatele lor stau în listele `ruta_x` și `ruta_y`: punctul `1` e `(-180, 100)`, punctul `2` e `(180, 100)`, punctul `3` e `(180, -100)`, punctul `4` e `(-180, -100)`
2. Fiecare gardian are variabila privată `punct`: **spre ce colț merge**. Modelul pune `punct` pe `1`, merge la acel colț, **face o clonă**, apoi crește `punct` cu `2` și face a doua clonă, de la colțul `3`. Clona copiază `punct` și `viteza`
3. Blocul tău, `către (tx) (ty)`, mută gardianul cu `viteza` pași spre punctul `(tx, ty)`, pe x și pe y. Când ajunge **aproape** (la mai puțin de `4` pași pe fiecare axă), trece la **următorul punct**: `punct` crește cu `1`, iar peste `4` revine la `1`
4. Comparația cu `=` nu merge: gardianul nu nimerește **exact** punctul. De aceea verifici „aproape” cu `<` și `>`

**Încearcă tu — patrularea (4–5 min)**  
- [ ] Apar 2 gardieni, unul sus-stânga și unul jos-dreapta  
- [ ] Fiecare merge în jurul camerei, din colț în colț, fără să se oprească  
- [ ] Nu se ciocnesc de același colț în același timp (sunt la jumătatea traseului unul față de celălalt)  

### 2) Gardianul vede și urmărește
1. În `la infinit`, gardianul verifică **distanța până la Erou**. Dacă e **mai mică de `80`** și eroul nu e `protejat`, gardianul **vede**: schimbă costumul la `furios`, se **orientează spre Erou** și **merge** `viteza` pași
2. Altfel, gardianul **nu vede**: schimbă costumul la `calm` și cheamă blocul `către` spre punctul lui din listă
3. De aici apare **comportamentul de stare**: aceeași regulă (distanța) face gardianul să alterneze între patrulare și urmărire, fără alt buton
4. Eroul merge cu `5` pași, gardianul cu `3`: eroul poate fugi. Când se depărtează de `80`, gardianul se întoarce la traseu

**Încearcă tu — vederea (4–5 min)**  
- [ ] Când te apropii de un gardian (sub `80` de pași), își schimbă costumul și vine după tine  
- [ ] Când fugi, nu te prinde (ești mai rapid)  
- [ ] După ce te-ai depărtat, gardianul se întoarce la traseu  

### 3) Prins și vieți
1. Clona unui gardian verifică **dacă atinge Erou** și, dacă eroul nu e `protejat`, difuzează `prins` și **așteaptă o secundă**
2. Erou primește `prins`: scade `vieți` cu `1`, pune `protejat` pe `1`, se întoarce la start, devine puțin transparent, așteaptă `2` secunde și pune `protejat` pe `0`. Cât e `protejat`, gardienii **nu-l văd** și nu-l pot prinde: așa nu pierzi 3 vieți dintr-o atingere
3. Arbitrul pune `vieți` pe `3`, `are_cheie` pe `0` și `protejat` pe `0`, apoi difuzează `lume`. Dacă `vieți < 1`, difuzează `pierdut` și oprește totul
4. Cheia se strânge când o atingi: `are_cheie` devine `1` și cheia dispare

**Încearcă tu — viețile (4–5 min)**  
- [ ] Un gardian te prinde: pierzi o viață, te întorci la start și clipești  
- [ ] În cele 2 secunde de protecție, gardienii nu te mai urmăresc  
- [ ] După 3 prinderi apare „Prins de prea multe ori!” și jocul se oprește  

### 4) Ușa și finalul
1. Ușa e la marginea de sus a camerei. Dacă **atinge Erou**: dacă `are_cheie = 1`, spune „Ai scăpat din castel!” și difuzează `câștigat`. Altfel spune „Ai nevoie de cheie!”
2. Arbitrul, la `câștigat`, **oprește totul**. La `pierdut`, spune mesajul și oprește totul
3. Steagul verde reface totul: clonele vechi se șterg și gardienii se construiesc iar
4. Verifici cele două capete: fără cheie, ușa nu se deschide; cu cheie, se deschide

**Încearcă tu — finalul (3–4 min)**  
- [ ] La ușă fără cheie: „Ai nevoie de cheie!”  
- [ ] Iei cheia, mergi la ușă: „Ai scăpat din castel!” și jocul se oprește  
- [ ] Steag din nou → cheia e la loc, ai 3 vieți, gardienii patrulează  

---

## Greșeli frecvente
1. **Gardianul stă pe loc** — listele `ruta_x` și `ruta_y` nu sunt pline, sau `punct` nu e pus înainte de `creează o clonă`.  
2. **Ambii gardieni pornesc din același colț** — lipsește `modifică punct cu 2` între clone.  
3. **Gardianul tremură lângă colț** — compari cu `=` exact, în loc de „aproape” cu `<` și `>`.  
4. **Gardianul nu te vede** — `distanța până la [Erou]` e comparată invers (`>` în loc de `<`), sau ai ales alt personaj.  
5. **Gardianul te vede de pe toată scena** — numărul din comparație e prea mare.  
6. **Pierzi 3 vieți dintr-o atingere** — lipsește `protejat`, sau `așteaptă` după `prins`.  
7. **Gardianul te prinde la nesfârșit după ce te-ai întors la start** — nu îi spui să te ignore cât ești `protejat`.  
8. **Gardianul se învârte ca un titirez** — lipsește `setează stilul de rotație [nu se rotește]`.  
9. **Ușa se deschide fără cheie** — lipsește `are_cheie = 1` în condiție.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L3`, nu un fișier vechi.  

---

## De făcut azi — „Gardienii castelului”
Salvat: `Prenume_Nume_M5_L3`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 5 personaje · Gardian cu 2 clone pe traseu din liste, cu blocul `către` · vede și urmărește · prins, vieți, protejat · cheie și ușă · câștig și pierdere · restart la steag |
| **Complet (ținta orei)** | Minim + **Alarma** (≥ 12 blocuri diferite) + **Butoaiele din liste**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** o sală de castel, de exemplu `Castle 2`, redenumit `Sala`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `40` %. În panoul personajului, la **Direcție**, alegi **„nu se rotește”**
- `Gardian`: un personaj rotund, desenat de tine, cu **2 costume**: `calm` (verde) și `furios` (roșu), în această ordine
- `Cheie`: o cheie galbenă mică, desenată de tine. Adaugi sunetul `Pop`
- `Ușă`: un dreptunghi maro mare, desenat de tine
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de sus

La Complet adaugi `Alarmă` (un cerc roșu mic) și `Butoi` (un butoi maro, desenat de tine).  
**Variabilele:** `vieți`, `are_cheie` și `protejat`, **pentru toate personajele**; bifezi `vieți`. Pe Gardian adaugi `punct` și `viteza`, **doar pentru acest personaj**. **Listele:** `ruta_x` și `ruta_y`, **pentru toate personajele**.

- [ ] Decorul `Sala`  
- [ ] Personajele `Erou` (direcția „nu se rotește”), `Gardian` (2 costume în ordine), `Cheie` (cu sunetul `Pop`), `Ușă` și `Arbitrul`  
- [ ] Variabilele `vieți`, `are_cheie`, `protejat` (pentru toate) și `punct`, `viteza` (private), listele `ruta_x` și `ruta_y`  

### Pasul 2 — Eroul, Cheia, Ușa și Arbitrul *(Minim)*
Ordinea e un **model**: poți schimba pozițiile și numerele.

**Arbitrul** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează are_cheie la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `0`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-200` <span style="color:#4C97FF;font-weight:700">y:</span> `150`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  
<span style="color:#9966FF;font-weight:700">spune</span> `Săgeți: mergi · Ia cheia, apoi fugi pe ușă` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `pierdut`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Prins de prea multe ori!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

**Erou** are 3 scripturi. Primul îl pune la start, al doilea îl mișcă:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">setează stilul de rotație</span> `[nu se rotește]`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată sus] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată jos] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `-5`  

Al treilea, pentru când ești prins:

<span style="color:#E6A800;font-weight:700">când primesc</span> `prins`  
<span style="color:#FF8C1A;font-weight:700">modifică vieți cu</span> `-1`  
<span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `1`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">setează efectul [fantomă] la</span> `60`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `2` secunde  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#FF8C1A;font-weight:700">setează protejat la</span> `0`  

**Cheia** și **Ușa** au câte un script:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-120` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">setează are_cheie la</span> `1`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(are_cheie)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai scăpat din castel!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai nevoie de cheie!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  

- [ ] Eroul merge cu săgețile în 4 direcții  
- [ ] Cheia dispare când o atingi, iar `are_cheie` devine `1`  
- [ ] Ușa spune „Ai nevoie de cheie!” fără cheie și „Ai scăpat din castel!” cu cheie  
- [ ] Arbitrul spune instrucțiunile la start  

### Pasul 3 — Gardienii *(Minim)*
**Gardian** are 3 scripturi: modelul, blocul tău și clona. Mai întâi **blocul tău**, cu 2 intrări:

<span style="color:#FF6680;font-weight:700">definește către (tx) (ty)</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `((tx) - 3)` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza)</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `((tx) + 3)` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `((viteza) * -1)`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `((ty) - 3)` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza)</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `((ty) + 3)` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `((viteza) * -1)`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `((tx) - 4)` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `((tx) + 4)` <span style="color:#59C059;font-weight:700">&gt;&gt; și &lt;&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `((ty) - 4)` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `((ty) + 4)` <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică punct cu</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(punct)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `4` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează punct la</span> `1`  

Apoi modelul, care construiește traseul și cele 2 clone:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#4C97FF;font-weight:700">setează stilul de rotație</span> `[nu se rotește]`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [ruta_x]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [ruta_y]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `-180` <span style="color:#FF8C1A;font-weight:700">la [ruta_x]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `180` <span style="color:#FF8C1A;font-weight:700">la [ruta_x]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `180` <span style="color:#FF8C1A;font-weight:700">la [ruta_x]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `-180` <span style="color:#FF8C1A;font-weight:700">la [ruta_x]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `100` <span style="color:#FF8C1A;font-weight:700">la [ruta_y]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `100` <span style="color:#FF8C1A;font-weight:700">la [ruta_y]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `-100` <span style="color:#FF8C1A;font-weight:700">la [ruta_y]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `-100` <span style="color:#FF8C1A;font-weight:700">la [ruta_y]</span>  
<span style="color:#FF8C1A;font-weight:700">setează punct la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează viteza la</span> `3`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `2`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (punct) din [ruta_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (punct) din [ruta_y])`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică punct cu</span> `2`  

Și clona, care patrulează, vede, urmărește și prinde:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Erou])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `80` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(protejat)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[furios]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">orientează-te spre</span> `[Erou]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi</span> <span style="color:#FF8C1A;font-weight:700">(viteza)</span> pași  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[calm]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">către</span> `(element (punct) din [ruta_x])` `(element (punct) din [ruta_y])`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(protejat)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `prins`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  

- [ ] 2 gardieni patrulează în jurul camerei, din colț în colț  
- [ ] Când te apropii (sub `80`), un gardian devine furios și te urmărește  
- [ ] Când fugi, se întoarce la traseu  
- [ ] Prins: pierzi o viață, te întorci la start, ești protejat 2 secunde  
- [ ] După 3 vieți pierdute: „Prins de prea multe ori!” și jocul se oprește  
- [ ] Steag din nou → totul pornește curat  
- [ ] Salvat: `Prenume_Nume_M5_L3`  

**→ Minim când:** joci o rundă întreagă, de la start până la ușă sau până pierzi toate viețile, iar steagul verde pornește mereu o rundă nouă.

### Pasul 4 — Alarma și Butoaiele din liste *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Alarma** *(≥ 12 blocuri diferite)*. Creezi variabilele `alarme` (pentru toate personajele) și, pe Gardian, `stare` (**doar pe Gardian**).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag pune `alarme` pe `0` și se ascunde, mică, în colț | `setează alarme la 0`, `ascunde`, `mergi la x: y:`, `setează mărimea la` |
| **Gardian**: prima dată când te vede (trece din `calm` în `furios`), difuzează `alarmă` | variabila `stare`: `dacă (stare = 0) atunci difuzează alarmă`, apoi `setează stare la 1`; în `altfel`, `setează stare la 0` |
| La `alarmă`, Alarma se arată și clipește roșu, cu sunet | `când primesc alarmă`, `arată`, `repetă 6`, `setează efectul [culoare] la 0`, `pornește sunetul`, `așteaptă 0,3`, `ascunde` |
| La fiecare alarmă crește `alarme`. La a treia, ești pierdut | `modifică alarme cu 1`, `dacă (alarme > 2)`, `difuzează pierdut` |
| **Gardian**: la `alarmă` aleargă mai repede 5 secunde | `când primesc alarmă`, `setează viteza la 4`, `așteaptă 5`, `setează viteza la 3` |

**Butoaiele din liste:** listele `butoi_x` și `butoi_y` (pentru toate personajele), plus variabila `ascuns` (pentru toate) și `i` (**doar pe Butoi**), țin coordonatele butoaielor, pe care **le alegi tu**: de exemplu 3 butoaie.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Modelul Butoi se ascunde, apoi pune un butoi la fiecare pereche de coordonate | `ascunde`, `setează i la 1`, `repetă (lungimea lui [butoi_x])`, `mergi la x: (element i din [butoi_x]) y: (element i din [butoi_y])`, `creează o clonă a [mea]`, `modifică i cu 1` |
| Clonele se arată și rămân | `când încep ca și clonă`, `arată` |
| **Erou**: cât stă **în** un butoi, e ascuns | `la infinit`, `dacă (atinge [Butoi]?)`, `setează ascuns la 1`, `altfel`, `setează ascuns la 0` |
| **Gardian**: nu vede un erou ascuns | în condiția de vedere adaugi `și (ascuns = 0)`, iar Arbitrul pune `ascuns` pe `0` la start |

**Tu alegi:** unde pui butoaiele, cât durează alarma și ce spune ea.

- [ ] Prima dată când un gardian te vede, Alarma clipește și gardienii aleargă mai repede 5 secunde  
- [ ] Ascuns într-un butoi, nu mai ești urmărit  
- [ ] A treia alarmă = „Prins de prea multe ori!”  
- [ ] Steag din nou → `alarme` e `0` și butoaiele sunt la locul lor  
- [ ] Salvat din nou: `Prenume_Nume_M5_L3`  

**Gata Complet când:** joci o rundă în care ai declanșat o alarmă și te-ai ascuns într-un butoi.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Gardian care se uită în jur:** la fiecare colț stă pe loc `1` secundă înainte să plece spre următorul.  
- [ ] ★★★ **Provocare:** **gardian-căutător.** După ce te pierde din vedere, merge la ultimul loc unde te-a văzut (variabile `ultim_x` și `ultim_y`), stă `2` secunde, apoi se întoarce la traseu. Scrii singur scripturile.

## Recapitulare rapidă
1. Un gardian are **stări**: patrulează sau urmărește  
2. Traseul stă în liste; `punct` spune spre ce colț merge  
3. Blocul `către (tx) (ty)` îl duce spre punct și trece la următorul când e „aproape”  
4. Vede când `distanța până la Erou < 80`  
5. Eroul fuge (`5` > `3`); prins = o viață, apoi `protejat` 2 secunde  
6. Nume: **`Prenume_Nume_M5_L3`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(3 scripturi)*  
la steag → `vieți 3` → `are_cheie 0` → `protejat 0` → `lume` → `spune` → `așteaptă până când vieți < 1` → `pierdut`  
pierdut → `spune` → `stop` · câștigat → `stop`

**Erou** *(3 scripturi)*  
lume → `mărimea` → `stil rotație` → `mergi la` → `arată`  
lume → `la infinit`: 4 × `dacă tastă` → `modifică x/y`  
prins → `vieți − 1` → `protejat 1` → `mergi la start` → `fantomă` → `așteaptă 2` → `protejat 0`

**Cheie** *(1 script)*: lume → `mergi la` → `arată` → `așteaptă până atinge Erou` → `are_cheie 1` → sunet → `ascunde`  
**Ușă** *(1 script)*: lume → `la infinit` → `dacă atinge Erou` → `dacă are_cheie = 1` → `spune` → `câștigat` `altfel` `spune`

**Gardian** *(3 scripturi)*  
definește către (tx) (ty) → 4 × `dacă x/y mai departe de 3` → `modifică ± viteza` → `dacă aproape` → `punct + 1` → `dacă punct > 4` → `punct 1`  
lume → `ascunde` → `golește listele` → 8 × `adaugă` → `punct 1` → `repetă 2`: `mergi la` → `clonă` → `punct + 2`  
clonă → `la infinit`: `dacă distanța < 80 și protejat = 0` → `furios` → `spre Erou` → `mergi` `altfel` `calm` → `către` · `dacă atinge Erou și protejat = 0` → `prins` → `așteaptă 1`

**Alarmă** *(Complet)*: alarmă → `arată` → `repetă 6` clipește → `alarme + 1` → `dacă alarme > 2` → `pierdut`  
**Butoi** *(Complet)*: `repetă lungimea` → `mergi la` din liste → `clonă` · eroul în butoi → `ascuns 1`

**Quiz scurt (cu profesorul):**  
- Care sunt cele două stări ale gardianului?  
- Ce îl face să treacă din patrulare în urmărire?  
- De ce nu compari poziția cu `=`?  
- De ce ai nevoie de `protejat`?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Alarma sau Butoaiele din liste, în același `Prenume_Nume_M5_L3`.  
- Dacă ai Complet: faci Bonusul cu gardianul care se uită în jur.  
- Dacă ai terminat Bonusul: adaugi un al treilea gardian, pe un traseu mai scurt, cu alte 4 puncte în liste.
