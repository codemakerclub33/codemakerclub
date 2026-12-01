# Lecția 4 — Nivele și checkpoint
### Trei nivele făcute din date, bile care te vânează, steaguri de salvare și o ușă spre următorul nivel
**Modulul 5 · Reguli de joc · Block 2**  
**Code Maker Club · Maestru de jocuri**

> Azi faci un joc cu **3 nivele**, dar **un singur set de scripturi**: nivelele stau în **liste** (date), iar jocul le **încarcă** pe rând. Treci printre bile care urcă și coboară, ajungi la un **steag de salvare** (checkpoint) și apoi la ușă. Dacă ești lovit, reapari la ultimul steag.  
> Proiect: **„Drumul prin lavă”** · fișier: `Prenume_Nume_M5_L4` (ex. `Ana_Pop_M5_L4`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci toate cele 3 nivele: treci printre bile, atingi steagul din mijloc (salvezi locul), ajungi la ușă și treci la nivelul următor. Ai **5 vieți** în total. Cu steagul verde, jocul pornește mereu de la nivelul 1.  
**Minim:** Erou, Lavă (bile din **clone**, construite din **liste**), Steag (checkpoint), Ușă și Arbitrul, cu un **bloc propriu cu intrare** pentru încărcarea unui nivel. Eroul are cel puțin **10 blocuri diferite**, iar Arbitrul folosește blocul `încarcă` de două ori.  
**Ținta orei (Complet):** personajele 6 și 7 (Monedele din liste și Ceasul), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Monedă. Tu alegi unde pui monedele și cât durează ceasul.

## De ce contează
Într-un joc adevărat nu scrii un script separat pentru fiecare nivel. Scrii **o singură dată** regula „construiește nivelul `n`” și pui **datele** (unde sunt bilele, unde e ușa) în liste. Pentru nivelul 4, 5 sau 20 adaugi doar rânduri noi în liste. **Checkpoint-ul** e o variabilă care ține minte unde să te întorci. **Nivelul** e o variabilă care spune ce rânduri din liste folosești.

**În clasă:** variabilele pentru toate personajele sunt `nivel`, `vieți`, `punct_x` și `punct_y`. Variabilele `i`, `viteza` și `dir` sunt **doar pentru Lavă**. Listele sunt **pentru toate personajele**: `bila_nivel`, `bila_x`, `bila_y`, `usa_y` și `cp_y`.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: același joc, 3 nivele, un singur set de scripturi |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Drumul prin lavă” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4.)*

**Blocuri noi azi:** niciunul. Reluăm clonele, listele și blocul propriu cu intrare. Ce e nou e **ideea**: nivelele sunt **date**, iar `nivel` alege ce date folosești.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `difuzează … și așteaptă` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția x`, `poziția y` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `șterge tot din`, `element ( ) din`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `sau`, `( ) < ( )`, `( ) > ( )`, `( ) = ( )`, `( ) + ( )`, `( ) * ( )`, `alătură ( ) ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |

### 1) Nivelele sunt date, în liste
1. Listele `bila_nivel`, `bila_x` și `bila_y` descriu **toate bilele din toate nivelele**, câte un rând pe bilă: din ce **nivel** e, unde e pe **x**, de unde începe pe **y**. Rândul `1` din fiecare listă e prima bilă, rândul `2` a doua, și tot așa
2. Listele `usa_y` și `cp_y` au câte **3 numere**: rândul `nivel` spune unde e ușa și unde e steagul în nivelul acela. `element (nivel) din [usa_y]` îți dă înălțimea ușii **pentru nivelul curent**
3. Listele nu se umplu din scripturi. Le **bifezi** (să apară pe scenă) și **scrii numerele direct în ele**, cu butonul `+` din colțul listei, în ordinea din tabel
4. Toate listele de bile au **același număr de rânduri** (12). Dacă una are mai multe sau mai puține, bilele se încurcă

| Rând | `bila_nivel` | `bila_x` | `bila_y` |
|------|-------------|----------|----------|
| 1 | 1 | -130 | -100 |
| 2 | 1 | -70 | 100 |
| 3 | 1 | 90 | -100 |
| 4 | 2 | -150 | -100 |
| 5 | 2 | -90 | 100 |
| 6 | 2 | 70 | -100 |
| 7 | 2 | 130 | 100 |
| 8 | 3 | -160 | -100 |
| 9 | 3 | -100 | 100 |
| 10 | 3 | 60 | -100 |
| 11 | 3 | 110 | 100 |
| 12 | 3 | 160 | -100 |

| Rând | `usa_y` | `cp_y` |
|------|--------|--------|
| 1 | 0 | 0 |
| 2 | 80 | -60 |
| 3 | -80 | 60 |

**Încearcă tu — datele (4–5 min)**  
- [ ] `bila_nivel`, `bila_x` și `bila_y` au câte **12** rânduri, iar `usa_y` și `cp_y` câte **3**  
- [ ] Poți spune: „bila 8 e din nivelul `3`, la `x = -160`, începe jos”  
- [ ] Ai bifat listele și le vezi pe scenă  

### 2) Construiești nivelul
1. Blocul tău, `încarcă (n)`, e în Arbitru. Pune `nivel` pe `n`, apoi face două lucruri **în ordine**: `difuzează curăță și așteaptă` (toate bilele vechi dispar), apoi `difuzează construiește și așteaptă` (se pun lucrurile noi). La final, Arbitrul spune „Nivelul `n`” o secundă
2. Modelul Lavă, la `construiește`: se ascunde, apoi **trece prin toate rândurile** (`repetă (lungimea lui [bila_nivel])`). Dacă rândul `i` are `bila_nivel = nivel`, merge la `x` și `y` din rândul acela, pune `viteza` pe `nivel + 1` și **face o clonă**
3. Clona decide singură direcția: dacă pornește **sub** `y = 0`, urcă (`dir = 1`), altfel coboară (`dir = -1`). Apoi, la infinit, `modifică y cu (dir * viteza)` și, la capete (`y > 150` sau `y < -150`), își **întoarce direcția** (`dir * -1`)
4. Atenție la `difuzează … și așteaptă`: scriptul care răspunde **trebuie să se termine**. Buclele `la infinit` stau pe **steagul verde**, nu pe `construiește`

**Încearcă tu — bilele (4–5 min)**  
- [ ] Setezi `nivel` pe `1` și apeși `încarcă 1`: apar **3 bile**; la `încarcă 2` apar **4**, iar la `încarcă 3` apar **5**  
- [ ] Bilele urcă și coboară între capetele scenei și se întorc  
- [ ] La un alt `încarcă`, bilele vechi dispar înainte să apară cele noi  

### 3) Eroul, steagul de salvare și ușa
1. **Eroul** merge cu săgețile, cu `4` pași. La `construiește` se întoarce la start (`x: -210`, `y: 0`) și pune **steagul de salvare** pe start: `punct_x` și `punct_y` devin locul de start
2. Dacă Eroul **atinge Lavă**, pierde o viață, merge la `punct_x` și `punct_y` și așteaptă o jumătate de secundă. Verificarea e **în Erou** (nu în bile), ca o singură atingere să scadă **o singură viață**
3. **Steagul** (checkpoint) stă în mijloc, la `x: 0` și `y: (element nivel din [cp_y])`. Când Eroul îl atinge, `punct_x` și `punct_y` iau poziția steagului, iar steagul își schimbă costumul din `gri` în `verde`
4. **Ușa** stă la `x: 210` și `y: (element nivel din [usa_y])`. Dacă Eroul o atinge: dacă `nivel = 3`, spune „Ai trecut toate nivelele!” și difuzează `câștigat`; altfel difuzează `gata`. La `gata`, Arbitrul cheamă `încarcă (nivel + 1)`

**Încearcă tu — steagul și ușa (4–5 min)**  
- [ ] Atingi o bilă: pierzi o viață și reapari la start  
- [ ] Atingi steagul (devine verde), apoi o bilă: reapari **la steag**  
- [ ] Ajungi la ușă în nivelul `1` și începe nivelul `2`, cu steagul pe gri și ușa în alt loc  

### 4) Vieți, final și restart
1. Arbitrul, la steagul verde, pune `vieți` pe `5`, cheamă `încarcă (1)`, apoi **așteaptă până când `vieți < 1`** și difuzează `pierdut`
2. La `pierdut`, spune „Ai rămas fără vieți!” și oprește totul. La `câștigat`, oprește totul
3. Steagul verde reface totul: clonele vechi se șterg, iar jocul pornește de la nivelul `1`
4. Poți testa fiecare nivel direct: apeși blocul `încarcă 3` și ești în nivelul `3`, fără să joci primele două

**Încearcă tu — finalul (3–4 min)**  
- [ ] Setezi temporar `vieți` pe `0` și apare „Ai rămas fără vieți!”  
- [ ] Treci ușa din nivelul `3` și apare „Ai trecut toate nivelele!”  
- [ ] Steag din nou → nivelul `1`, `5` vieți  

---

## Greșeli frecvente
1. **În nivelul 2 apar bilele din nivelul 1** — lipsește `difuzează curăță și așteaptă` înainte de `construiește`.  
2. **Jocul „îngheață” la încărcarea nivelului** — un script care răspunde la `construiește` sau `curăță` are `la infinit`. Buclele infinite stau pe steagul verde.  
3. **Bilele nu apar sau apar prea multe** — listele de bile nu au același număr de rânduri, sau `nivel` nu e pus pe numărul dorit.  
4. **Toate bilele merg în aceeași direcție** — lipsește regula `dacă y < 0 atunci dir = 1 altfel dir = -1`.  
5. **Bilele ies din scenă și nu se mai întorc** — lipsește `dir * -1` la capete.  
6. **Reapari la start, nu la steag** — `punct_x` și `punct_y` nu se schimbă când atingi steagul, sau Eroul merge la `-210`, nu la `punct_x`.  
7. **Steagul nu devine verde** — verificarea `atinge Erou` e în afara lui `la infinit`.  
8. **Pierzi mai multe vieți dintr-o atingere** — verificarea e în bile și nu în Erou, sau lipsește `așteaptă`.  
9. **Ușa nu duce la nivelul următor** — `încarcă (nivel + 1)` e greșit, sau Ușa nu difuzează `gata`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L4`, nu un fișier vechi.  

---

## De făcut azi — „Drumul prin lavă”
Salvat: `Prenume_Nume_M5_L4`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 5 personaje · 5 liste umplute · `încarcă (n)` cu `curăță` și `construiește` · bile din clone · steag de salvare · ușă care duce la nivelul următor · vieți · câștig și pierdere · restart la steag |
| **Complet (ținta orei)** | Minim + **Monedele din liste** (≥ 12 blocuri diferite) + **Ceasul**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea și datele *(Minim)*
**Decorul:** unul închis la culoare, de exemplu `Stars`, redenumit `Peșteră`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `30` %. În panoul personajului, la **Direcție**, alegi **„nu se rotește”**
- `Lavă`: o **bilă roșie** mică, desenată de tine, de circa `20` de pași diametru
- `Steag`: un steag, desenat de tine, cu **2 costume**: `gri` și `verde`, în această ordine. Adaugi sunetul `Pop`
- `Ușă`: un dreptunghi maro, desenat de tine
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de sus

La Complet adaugi `Monedă` (un cerc galben mic) și `Ceas` (un personaj mic, în colț).  
**Variabilele:** `nivel`, `vieți`, `punct_x` și `punct_y`, **pentru toate personajele**; bifezi `nivel` și `vieți`. Pe Lavă adaugi `i`, `viteza` și `dir`, **doar pentru acest personaj**. **Listele:** `bila_nivel`, `bila_x`, `bila_y`, `usa_y` și `cp_y`, **pentru toate personajele**, bifate. **Umpli listele cu numerele din tabelele de la Pasul 1.**

- [ ] Decorul `Peșteră`  
- [ ] Personajele `Erou`, `Lavă`, `Steag` (2 costume în ordine, cu sunetul `Pop`), `Ușă` și `Arbitrul`  
- [ ] Variabilele `nivel`, `vieți`, `punct_x`, `punct_y` (pentru toate) și `i`, `viteza`, `dir` (private)  
- [ ] Cele 5 liste, umplute cu numerele din tabele  

### Pasul 2 — Arbitrul și blocul `încarcă` *(Minim)*
Ordinea e un **model**: poți schimba textele și numerele.

**Arbitrul** are 5 scripturi. Primul e **blocul tău**, cu o intrare:

<span style="color:#FF6680;font-weight:700">definește încarcă (n)</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> `(n)`  
<span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `curăță`  
<span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `construiește`  
<span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Nivelul ] (nivel))` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

Apoi jocul propriu-zis:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `5`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-200` <span style="color:#4C97FF;font-weight:700">y:</span> `150`  
<span style="color:#FF6680;font-weight:700">încarcă</span> `1`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `pierdut`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `gata`  
<span style="color:#FF6680;font-weight:700">încarcă</span> `((nivel) + 1)`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai rămas fără vieți!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

- [ ] Arbitrul are blocul `încarcă (n)` cu `curăță` și `construiește`  
- [ ] La steag, `vieți` e `5` și se încarcă nivelul `1`  
- [ ] `gata` încarcă nivelul următor  
- [ ] `pierdut` și `câștigat` opresc jocul  

### Pasul 3 — Bilele, Eroul, Steagul și Ușa *(Minim)*
**Lavă** are 4 scripturi. Mai întâi modelul, care construiește bilele **din liste**:

<span style="color:#E6A800;font-weight:700">când primesc</span> `construiește`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `100` %  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [bila_nivel])</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span>`(element (i) din [bila_nivel])` <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">(nivel)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [bila_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (i) din [bila_y])`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează viteza la</span> `((nivel) + 1)`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

Clona, care urcă și coboară:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează dir la</span> `1`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează dir la</span> `-1`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `((dir) * (viteza))`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `150` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `-150` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează dir la</span> `((dir) * -1)`  

Un script la steag pentru modelul Lavă: `ascunde`.

**Erou** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `construiește`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `30` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-210` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează punct_x la</span> `-210`  
<span style="color:#FF8C1A;font-weight:700">setează punct_y la</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `4`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-4`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată sus] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `4`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată jos] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `-4`  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Lavă]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică vieți cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> <span style="color:#FF8C1A;font-weight:700">(punct_x)</span> <span style="color:#4C97FF;font-weight:700">y:</span> <span style="color:#FF8C1A;font-weight:700">(punct_y)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,5` secunde  

**Steag** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `construiește`  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[gri]`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (nivel) din [cp_y])`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează punct_x la</span> <span style="color:#4C97FF;font-weight:700">(poziția x)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează punct_y la</span> <span style="color:#4C97FF;font-weight:700">(poziția y)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[verde]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  

**Ușa** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `construiește`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `210` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (nivel) din [usa_y])`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(nivel)</span> <span style="color:#59C059;font-weight:700">=</span> `3` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai trecut toate nivelele!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `gata`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  

- [ ] Nivelul `1` are 3 bile, nivelul `2` are 4, nivelul `3` are 5  
- [ ] Bilele urcă și coboară și se întorc  
- [ ] Lovit: pierzi o viață și reapari la start sau la steagul atins  
- [ ] Steagul devine verde când îl atingi  
- [ ] Ușa duce la nivelul următor, iar la nivelul `3` spune „Ai trecut toate nivelele!”  
- [ ] La `vieți = 0` jocul se oprește  
- [ ] Steag din nou → nivelul `1`, `5` vieți  
- [ ] Salvat: `Prenume_Nume_M5_L4`  

**→ Minim când:** joci toate cele 3 nivele (sau pierzi toate cele 5 vieți), iar steagul verde pornește mereu de la nivelul `1`.

### Pasul 4 — Monedele din liste și Ceasul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Monedele din liste** *(≥ 12 blocuri diferite)*: listele `m_nivel`, `m_x` și `m_y` (pentru toate personajele), variabila `rămase` (pentru toate) și `i` (**doar pe Monedă**). Alegi **2 monede pe nivel**, deci **6 rânduri**, cu coordonate **ale tale**.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La `curăță` clonele dispar | `când primesc curăță`, `șterge această clonă` |
| La `construiește`: pune `rămase` pe `0`, apoi pune câte o clonă pentru rândurile din nivelul curent, numărând monedele | `setează rămase la 0`, `setează i la 1`, `repetă (lungimea lui [m_nivel])`, `dacă (element i din [m_nivel]) = nivel`, `mergi la x: y:`, `creează o clonă a [mea]`, `modifică rămase cu 1`, `modifică i cu 1` |
| Clona se arată și, dacă o atinge Eroul, dispare și `rămase` scade | `când încep ca și clonă`, `arată`, `așteaptă până când atinge [Erou]?`, `modifică rămase cu -1`, `pornește sunetul [Pop]`, `șterge această clonă` |
| **Ușa**: nu se deschide cât timp mai sunt monede | în scriptul Ușii adaugi `dacă (rămase > 0) atunci spune [Strânge monedele!] pentru 2 secunde` înaintea celorlalte verificări |

**Ceasul:** variabila `timp` (pentru toate personajele). Fiecare nivel are **40 de secunde**.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La `construiește` pune `timp` pe `40` | `când primesc construiește`, `setează timp la 40` |
| La steag, în fiecare secundă scade `timp` și îl afișează | `la infinit`, `așteaptă 1`, `modifică timp cu -1`, `spune (timp)` |
| Dacă `timp < 1`, pierzi o viață și nivelul se reîncarcă | `dacă (timp < 1)`, `modifică vieți cu -1`, `difuzează reia` |
| **Arbitrul**: la `reia` reîncarcă nivelul curent | `când primesc reia`, `încarcă (nivel)` |

**Tu alegi:** unde pui monedele și cât durează ceasul.

- [ ] Pe fiecare nivel apar 2 monede, iar ușa nu se deschide până nu le strângi  
- [ ] Ceasul numără înapoi de la `40`  
- [ ] La `timp = 0` pierzi o viață și nivelul începe din nou  
- [ ] Steag din nou → monedele și ceasul pornesc curat  
- [ ] Salvat din nou: `Prenume_Nume_M5_L4`  

**Gata Complet când:** joci un nivel în care ai strâns monedele, ai trecut prin ușă și ceasul a mers corect.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Nivelul 4:** adaugi în liste încă 6 bile și un rând în `usa_y` și `cp_y`, apoi schimbi în ușă `nivel = 3` în `nivel = 4`. Nu scrii niciun script nou.  
- [ ] ★★★ **Provocare:** **cod de nivel.** Fiecare nivel are un cod din 3 litere (de exemplu `ABC`). La start, jocul întreabă „Ai un cod?”; dacă răspunzi cu un cod bun, începi de la nivelul lui. Scrii singur scripturile, cu o listă `coduri`.

## Recapitulare rapidă
1. Nivelele sunt **date** în liste; scripturile sunt aceleași pentru toate  
2. `nivel` alege rândurile pe care le folosești  
3. `încarcă (n)`: `curăță` apoi `construiește`  
4. Scriptul care răspunde la `difuzează … și așteaptă` trebuie să se **termine**  
5. Checkpoint-ul = `punct_x` și `punct_y`; la lovitură mergi acolo  
6. Nume: **`Prenume_Nume_M5_L4`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(5 scripturi)*  
definește încarcă (n) → `nivel n` → `curăță` (așteaptă) → `construiește` (așteaptă) → `spune`  
la steag → `vieți 5` → `încarcă 1` → `așteaptă până când vieți < 1` → `pierdut`  
gata → `încarcă (nivel + 1)` · pierdut → `spune` → `stop` · câștigat → `stop`

**Lavă** *(4 scripturi)*  
construiește → `ascunde` → `i 1` → `repetă lungimea`: `dacă bila_nivel = nivel` → `mergi la x y din liste` → `viteza nivel + 1` → `clonă` · `i + 1`  
curăță → `șterge clona` · la steag → `ascunde`  
clonă → `arată` → `dir` după `y < 0` → `la infinit`: `y + dir * viteza` → capete → `dir * −1`

**Erou** *(3 scripturi)*: construiește → `mergi la start` → `punct` · steag → 4 × `dacă tastă` → `x/y ± 4` · steag → `la infinit` → `dacă atinge Lavă` → `vieți − 1` → `mergi la punct` → `așteaptă`  
**Steag** *(2 scripturi)*: construiește → `gri` → `mergi la` · steag → `la infinit` → `dacă atinge Erou` → `punct = poziția lui` → `verde` → sunet  
**Ușă** *(2 scripturi)*: construiește → `mergi la` · steag → `la infinit` → `dacă atinge Erou` → `nivel = 3` → `câștigat` `altfel` `gata`

**Monedă** *(Complet)*: construiește → `rămase 0` → `repetă lungimea` → `clonă` + `rămase + 1` · clonă → `atinge Erou` → `rămase − 1`  
**Ceas** *(Complet)*: construiește → `timp 40` · steag → `la infinit`: `așteaptă 1` → `timp − 1` → `dacă timp < 1` → `vieți − 1` → `reia`

**Quiz scurt (cu profesorul):**  
- De ce nivelele sunt în liste, nu în scripturi?  
- Ce face `nivel` când parcurgi lista de bile?  
- De ce scriptul de pe `construiește` nu poate avea `la infinit`?  
- Unde reapari după ce ai atins steagul și apoi o bilă?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Monedele sau Ceasul, în același `Prenume_Nume_M5_L4`.  
- Dacă ai Complet: faci Bonusul cu nivelul `4`.  
- Dacă ai terminat Bonusul: faci un nivel `5` cu bile mai rapide (`viteza = nivel + 2`).
