# Lecția 1 — Pământ sub picioare
### O hartă din listă, desenată din cuburi, și un explorator care merge pătrat cu pătrat
**Modulul 6 · Lume de cuburi · Block 1**  
**Code Maker Club · Cube Crafter**

> Azi începi jocul pe care îl vei construi **zece lecții la rând**: o lume de cuburi văzută de sus. Harta e o **listă** cu `165` de numere, fiecare număr e o celulă (gol, copac sau piatră), iar un explorator merge **pătrat cu pătrat** și se oprește în fața copacilor și a pietrelor.  
> Nu e Minecraft oficial: e un joc al nostru, făcut de tine. Fișier: `Prenume_Nume_M6_LumeCuburi` (ex. `Ana_Pop_M6_LumeCuburi`)  
> **Același fișier** îl continui până la L10. La sfârșitul fiecărei lecții jocul trebuie să meargă.

---

## Obiectiv
La finalul orei ai o hartă nouă la fiecare steag verde, cu copaci și pietre așezate la întâmplare. Eroul pornește din mijloc și face **un pas de o celulă** la fiecare apăsare de săgeată. Nu iese din ecran și nu intră într-un copac sau într-o piatră.  
**Minim:** Fundal, Erou, Bloc (cu **clone**) și Arhitect (care umple **lista** `lume`), plus **două blocuri proprii** (`caută` și `mută`). Eroul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul al patrulea, **Cursorul** (un chenar care urmărește mouse-ul **din celulă în celulă** și devine roșu peste un bloc), scris **după o schemă**, cu cel puțin **12 blocuri diferite**.

## De ce contează
Un joc de cuburi are nevoie de o lume **pe care o ține minte**: unde e fiecare copac și fiecare piatră. Nu o ținem „din ochi”, ci într-o **listă**. Ce vezi pe ecran e doar un desen al listei. Mâine, când spargi un copac, schimbi un număr în listă, iar desenul urmează. Dacă pașii eroului nu sunt egali, nimic nu se mai potrivește cu lista. De aceea azi punem **bazele**: grila de `32` și formula care leagă un loc de pe ecran de un rând din listă.

**În clasă:** variabila pentru toate personajele este `pași`, iar variabila `ce` (ce se află într-o celulă) e tot **pentru toate**. Variabilele `nx` și `ny` sunt **doar pentru Erou**. Variabilele `px`, `py` și `idx` sunt **doar pentru Bloc**, iar `zar` e **doar pentru Arhitect**. Lista `lume` este **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: eroul care merge pătrat cu pătrat prin copaci și pietre |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — prima parte (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (7):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5: liste, clone, mesaje, blocuri proprii cu intrări.)*

**Blocuri noi azi:** niciunul la Minim. La Complet apar `rotunjește ( )` și `mouse x` / `mouse y`. Ce e nou e **ideea**: o hartă ținută într-o listă și o formulă care leagă ecranul de listă.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când tasta [ ] este apăsată`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `dacă … atunci`, `creează o clonă a [mea]`, `când încep ca și clonă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `poziția x`, `poziția y` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `treci la costumul`, `mergi la stratul [în față]` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `înlocuiește item ( ) din [ ] cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `<`, `>`, `=`, `+`, `−`, `*`, `/`, `alege aleator între` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește … (intrări)`, apelul blocului |

### 1) Lumea e o grilă
1. Scena are `480` de pași pe lățime și `360` pe înălțime. O celulă are `32` × `32`, deci încap `15` coloane și `11` rânduri (`15 × 11 = 165` de celule)
2. Centrul fiecărei celule e un **multiplu de `32`**: pe orizontală de la `-224` la `224`, pe verticală de la `-160` la `160`. Celula din mijloc are centrul în `0, 0`
3. Celulele se numără ca la citit: de la stânga la dreapta, rând după rând, **de sus în jos**. Celula `1` e în colțul din stânga sus (`-224, 160`), celula `165` în colțul din dreapta jos (`224, -160`)
4. Formula: **`număr = ((160 − y) / 32) × 15 + ((x + 224) / 32) + 1`**. Prima parte spune în ce rând ești (câte rânduri sub `160`), a doua în ce coloană. Pentru `0, 0`: `5 × 15 + 7 + 1 = 83`

**Încearcă tu — pe foaie (5 min)**  
- [ ] Verifici formula pentru colțul de sus-stânga (`-224, 160`): trebuie să iasă `1`  
- [ ] Calculezi numărul celulei cu centrul în `64, -32` *(100)*  
- [ ] Calculezi numărul celulei cu centrul în `-96, 96` *(35)*  

### 2) Harta e o listă
1. Lista `lume` are `165` de rânduri, câte unul pentru fiecare celulă. Valoarea unui rând spune ce e în celulă: **`0` = gol** (se poate merge), **`1` = copac**, **`2` = piatră**
2. **Arhitectul** umple lista la steag: pentru fiecare celulă trage un zar între `1` și `10`. Zarurile `1`–`7` dau `0` (gol), `8` și `9` dau `1` (copac), `10` dă `2` (piatră). Deci harta are circa `70` % loc liber, `20` % copaci și `10` % pietre
3. Eroul trebuie să aibă loc la start. Blocul tău, **`liber (n)`**, pune `0` în rândul `n`. Îl chemi pentru celula din mijloc (`83`) și pentru vecinii ei: `82`, `84` (stânga și dreapta), `68` (sus: `83 − 15`) și `98` (jos: `83 + 15`)
4. La sfârșit, Arhitectul difuzează mesajul `lume`: harta e gata, celelalte personaje pot începe

**Încearcă tu — lista (4–5 min)**  
- [ ] Apeși steagul și lista `lume` are exact `165` de rânduri  
- [ ] Rândurile `83`, `82`, `84`, `68` și `98` sunt toate `0`  
- [ ] Apeși steagul din nou: lista arată altfel *(harta e nouă)*  

### 3) Cuburile din listă
1. **Bloc** e modelul: un pătrat de `32` × `32` cu **două costume** (1 = copac, 2 = piatră). Modelul stă ascuns, iar la mesajul `lume` parcurge lista **rând după rând**
2. Folosești **două bucle una într-alta**: cea de afară (`repetă 11`) coboară rândurile, cea dinăuntru (`repetă 15`) merge pe coloane. Variabila `idx` numără rândul din listă (de la `1` la `165`), iar `px` și `py` țin centrul celulei
3. Dacă `element (idx) din [lume]` e mai mare ca `0`, Bloc merge la `px, py`, trece la costumul cu **același număr ca în listă** (`1` sau `2`) și face o clonă. Clona doar se arată
4. De ce `idx` nu se strică? Variabilele **private** se copiază în clonă **în clipa în care se face clona**. Fiecare cub își ține deci numărul lui din listă. La L2, când spargi un cub, vei ști ce rând să schimbi

**Încearcă tu — cuburile (4–5 min)**  
- [ ] Apar copaci și pietre pe grilă, drepte, fără să se suprapună  
- [ ] În jurul centrului ecranului e loc liber, cât să încapă eroul  
- [ ] Număr cuburile: sunt circa o treime din cele `165` de celule  

### 4) Eroul face pași de o celulă
1. Eroul are **două blocuri proprii**. Primul, **`caută (cx) (cy)`**, folosește formula din pasul 1: pune în variabila `ce` valoarea din lista `lume` pentru celula în care e punctul `cx, cy`
2. Al doilea, **`mută (dx) (dy)`**, calculează unde ar ajunge eroul: `nx = poziția x + dx × 32` și `ny = poziția y + dy × 32`. Apoi verifică **de două ori**: (1) noul loc e în ecran (`nx` între `-224` și `224`, `ny` între `-160` și `160`) și (2) celula e liberă (`caută`, apoi `ce = 0`). Doar dacă ambele sunt adevărate, eroul **merge** la `nx, ny` și `pași` crește cu `1`
3. Fiecare săgeată cheamă `mută` cu alte numere: dreapta `(1, 0)`, stânga `(-1, 0)`, sus `(0, 1)`, jos `(0, -1)`
4. Eroul pornește la mesajul `lume` (nu la steag), din centru: așa nu apare înainte să existe harta. Cât ții o săgeată apăsată, eroul merge mai departe, pas cu pas

**Încearcă tu — pașii (5 min)**  
- [ ] O apăsare de săgeată mută eroul exact o celulă  
- [ ] Eroul se oprește în fața unui copac și în fața unei pietre  
- [ ] La marginea scenei eroul nu iese, iar `pași` nu mai crește când rămâne pe loc  

---

## Greșeli frecvente
1. **Eroul trece prin copaci** — în `mută` lipsește `dacă ce = 0`, sau `caută` nu e chemat înainte de verificare.  
2. **Eroul iese din ecran** — lipsește verificarea marginilor (`nx` între `-224` și `224`, `ny` între `-160` și `160`).  
3. **Eroul „plutește” între celule** — pașii nu sunt `32` peste tot. Un `10` pus din greșeală strică tot.  
4. **Eroul se oprește în aer sau intră în cuburi** — formula din `caută` e greșită (de exemplu `14` în loc de `15` coloane). Verific-o pe foaie cu `0, 0` → `83`.  
5. **Toate cuburile sunt în același loc** — lipsește `modifică px cu 32` sau `modifică py cu -32`.  
6. **Cuburile sunt unul peste altul pe un rând** — `px` nu se pune pe `-224` la începutul fiecărui rând.  
7. **Totul e copac** — `treci la costumul` nu citește lista (trebuie `element (idx) din [lume]`).  
8. **Apare doar harta, nu și cuburile** — clonele nu au `când încep ca și clonă` → `arată`.  
9. **Eroul e prins între copaci la start** — lipsește `liber` pentru celulele din jurul lui.  
10. **Fișier greșit** — azi începi `Prenume_Nume_M6_LumeCuburi` și îl ții până la L10.  

---

## De făcut azi — „Lume de cuburi”, prima parte
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — fundal, 3 personaje · harta din lista `lume` (steag nou = hartă nouă) · cuburile din clone · eroul care merge pătrat cu pătrat, nu iese din ecran și nu intră în cuburi · restart la steag |
| **Complet (ținta orei)** | Minim + **Cursorul** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Fundalul:** un fundal desenat de tine: tot ecranul umplut cu **verde deschis** (iarbă), redenumit `Iarbă`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, făcut mic cât să **încapă într-o celulă** (circa `28` de pași)
- `Bloc`: un pătrat de `32` × `32`, desenat de tine, cu **două costume**: `copac` (verde închis, cu un trunchi maro, dacă vrei) și `piatră` (gri). Centrul desenului să fie în mijlocul pătratului
- `Arhitect`: un personaj mic, în orice colț: nu se vede în joc, dar el construiește harta

La Complet adaugi `Cursor`: un chenar de `32` × `32` cu **două costume**: `liber` (contur verde) și `ocupat` (contur roșu), cu interiorul **gol**.  
**Variabilele:** `pași` și `ce`, **pentru toate personajele** (la `ce` scoți bifa de pe ecran). Pe Erou adaugi `nx` și `ny`, **doar pentru acest personaj**. Pe Bloc adaugi `px`, `py` și `idx`, **doar pentru acest personaj**. Pe Arhitect adaugi `zar`, **doar pentru acest personaj**. **Lista:** `lume`, **pentru toate personajele**.

- [ ] Fundalul `Iarbă`  
- [ ] Personajele `Erou`, `Bloc` (cu cele două costume) și `Arhitect`  
- [ ] Variabilele `pași` și `ce` (pentru toate), `nx`, `ny`, `px`, `py`, `idx`, `zar` (private) și lista `lume`  

### Pasul 2 — Arhitectul și Blocul *(Minim)*
Ordinea e un **model**: poți schimba procentele de copaci și pietre.

**Arhitect** are 2 scripturi. Primul e **blocul tău**, cu intrare:

<span style="color:#FF6680;font-weight:700">definește liber (n)</span>  
<span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(n)` <span style="color:#FF8C1A;font-weight:700">din [lume] cu</span> `0`  

Al doilea construiește harta:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [lume]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `165`  
↳ <span style="color:#FF8C1A;font-weight:700">setează zar la</span> `(alege aleator între 1 și 10)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `8` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `10` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `1` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `2` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
<span style="color:#FF6680;font-weight:700">liber</span> `83`  
<span style="color:#FF6680;font-weight:700">liber</span> `82`  
<span style="color:#FF6680;font-weight:700">liber</span> `84`  
<span style="color:#FF6680;font-weight:700">liber</span> `68`  
<span style="color:#FF6680;font-weight:700">liber</span> `98`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  

**Bloc** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

Al doilea umple grila, rând după rând, din listă:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">setează idx la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează py la</span> `160`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `11`  
↳ <span style="color:#FF8C1A;font-weight:700">setează px la</span> `-224`  
↳ <span style="color:#FFAB19;font-weight:700">repetă</span> `15`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (idx) din [lume])</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(px)` <span style="color:#4C97FF;font-weight:700">y:</span> `(py)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">treci la costumul</span> `(element (idx) din [lume])`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică idx cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică px cu</span> `32`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică py cu</span> `-32`  

Al treilea e al clonei:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

- [ ] Apeși steagul: lista `lume` are `165` de rânduri, cu `0`, `1` și `2`  
- [ ] Rândurile `83`, `82`, `84`, `68` și `98` sunt `0`  
- [ ] Pe ecran apar copaci și pietre pe grilă, iar în centru e loc liber  
- [ ] Steag din nou → altă hartă, fără cuburi rămase de la cea veche  

### Pasul 3 — Eroul *(Minim)*
**Erou** are 8 scripturi. Primul îl ascunde la steag, iar al doilea îl pornește **la mesajul `lume`** (nu la steag):

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FF8C1A;font-weight:700">setează pași la</span> `0`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">mergi la stratul</span> `[în față]`  
<span style="color:#9966FF;font-weight:700">arată</span>  

Al treilea e blocul `caută`, cu **două intrări** *(aici e formula din pasul 1)*:

<span style="color:#FF6680;font-weight:700">definește caută (cx) (cy)</span>  
<span style="color:#FF8C1A;font-weight:700">setează ce la</span> `(element ((((160 − (cy)) / 32) * 15) + (((cx) + 224) / 32) + 1) din [lume])`  

Al patrulea e blocul `mută`:

<span style="color:#FF6680;font-weight:700">definește mută (dx) (dy)</span>  
<span style="color:#FF8C1A;font-weight:700">setează nx la</span> `((poziția x) + ((dx) * 32))`  
<span style="color:#FF8C1A;font-weight:700">setează ny la</span> `((poziția y) + ((dy) * 32))`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(nx)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `-225` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(nx)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `225` <span style="color:#59C059;font-weight:700">&gt;&gt; și &lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(ny)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `-161` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(ny)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `161` <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF6680;font-weight:700">caută</span> `(nx)` `(ny)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(ce)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(nx)` <span style="color:#4C97FF;font-weight:700">y:</span> `(ny)`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică pași cu</span> `1`  

Ultimele patru sunt săgețile. Pe fiecare le scrii la fel, cu alte numere:

<span style="color:#E6A800;font-weight:700">când tasta</span> `[săgeată dreapta]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF6680;font-weight:700">mută</span> `1` `0`  

- săgeată stânga → `mută` `-1` `0`  
- săgeată sus → `mută` `0` `1`  
- săgeată jos → `mută` `0` `-1`  

- [ ] O apăsare de săgeată = exact o celulă  
- [ ] Eroul se oprește în fața copacilor și a pietrelor  
- [ ] La marginea scenei nu iese, iar `pași` nu crește pe loc  
- [ ] Steag din nou → altă hartă, eroul din nou în mijloc, `pași` la `0`  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** poți merge pe o hartă nouă, făcută de steag, fără să treci prin cuburi și fără să ieși din ecran.

### Pasul 4 — Cursorul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Cursorul, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Cursor** (≥ 12 blocuri diferite). **Copiezi** blocul `caută` de la Erou: tragi scriptul `definește caută` peste personajul Cursor, în lista de personaje. Blocul se copiază întreg.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde. La mesajul `lume` pornește și se arată | `când se dă click pe steag`, `ascunde`, `când primesc`, `arată` |
| Repetă la nesfârșit: stă **în față** și pe mijlocul celulei de sub mouse | `la infinit`, `mergi la stratul [în față]`, `mergi la x: ( ( rotunjește ( mouse x / 32 ) ) * 32 ) y: ( ( rotunjește ( mouse y / 32 ) ) * 32 )` |
| Se vede doar dacă mouse-ul e **în hartă** (`x` între `-240` și `240`, `y` între `-176` și `176`), altfel se ascunde | `dacă … atunci … altfel`, `și`, `<`, `>`, `arată`, `ascunde` |
| E verde peste o celulă liberă și roșie peste un cub | `caută (poziția x) (poziția y)`, `dacă (ce = 0)`, `treci la costumul 1` / `treci la costumul 2` |
| E puțin transparent, ca să vezi cubul de sub el | `setează efectul [fantomă] la 40` |

**Tu alegi:** culorile chenarului și cât de transparent e.

- [ ] Chenarul sare **din celulă în celulă**, nu glisează fluid  
- [ ] E verde peste iarbă și roșu peste copaci și pietre  
- [ ] Dispare când mouse-ul iese din scenă  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** poți arăta cu mouse-ul un cub și Cursorul devine roșu, apoi pe o celulă liberă și devine verde. *(Formula `rotunjește (mouse / 32) × 32` e **snap-ul la grilă**: o folosim la L3 ca să punem cuburi.)*

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **A doua tastă:** `W`, `A`, `S`, `D` fac aceiași pași ca săgețile (aceleași blocuri `mută`).  
- [ ] ★★★ **Provocare:** **hartă nouă la tasta `R`, fără steag.** Creezi mesajul `curăță`: clonele de Bloc se șterg la el. La tasta `R`, Arhitectul difuzează `curăță`, golește lista și refă harta. Scrii singur scripturile și verifici că nu rămân cuburi vechi.

## Recapitulare rapidă
1. Lumea e o **grilă** de celule de `32`; centrele sunt multipli de `32`  
2. Harta stă într-o **listă**: `0` gol, `1` copac, `2` piatră  
3. Număr = `((160 − y) / 32) × 15 + ((x + 224) / 32) + 1`  
4. Cuburile sunt **clone** ale lui Bloc, desenate din listă; fiecare ține în `idx` rândul lui  
5. Eroul verifică **marginea** și **lista** înainte de fiecare pas  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(2 scripturi)*  
definește liber (n) → `înlocuiește item n cu 0`  
steag → golește `lume` → `repetă 165`: `zar` → `0` / `1` / `2` în listă → `liber` ×5 → `lume`

**Bloc** *(3 scripturi)*  
steag → `ascunde`  
lume → `idx 1`, `py 160` → `repetă 11`: `px -224` → `repetă 15`: `dacă element idx > 0` → `mergi la` → `costum` → `clonă` · `idx + 1`, `px + 32` · `py − 32`  
clonă → `arată`

**Erou** *(8 scripturi)*  
steag → `ascunde` · lume → `pași 0` → `mergi la 0, 0` → `față` → `arată`  
caută (cx) (cy) → `ce` = `element` din listă (formula)  
mută (dx) (dy) → `nx`, `ny` → `dacă în ecran` → `caută` → `dacă ce = 0` → `mergi la` → `pași + 1`  
4 × săgeată → `mută`

**Cursor** *(Complet)*: lume → `la infinit`: `față` → `rotunjește (mouse / 32) × 32` → `dacă în hartă` → `caută` → `costum 1` sau `2`

**Quiz scurt (cu profesorul):**  
- De ce pașii sunt `32`, nu `10`?  
- Ce număr are celula cu centrul în `32, 0`? *(`(160/32)×15 + (256/32) + 1 = 75 + 8 + 1 = 84`)*  
- De ce eroul pornește la `lume`, nu la steag?  
- Ce se întâmplă cu lista la un steag nou?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Cursorul, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu `W`, `A`, `S`, `D`.  
- Dacă ai terminat Bonusul: schimbi procentele din zar (mai mulți copaci, mai puține pietre) și vezi cum se simte harta. La L2 vei **sparge** cuburile: schimbi un număr din listă, iar cubul dispare.
