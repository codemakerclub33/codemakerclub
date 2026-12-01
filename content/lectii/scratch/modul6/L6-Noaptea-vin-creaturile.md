# Lecția 6 — Noaptea vin creaturile
### Creaturi din clone care te urmăresc, viață pentru erou și un zid care te apără
**Modulul 6 · Lume de cuburi · Block 2**  
**Code Maker Club · Cube Crafter**

> Azi jocul capătă **pericol**. Când se face **noapte** (și oricând în peșteră), apar **creaturi** care vin spre tine, **pas cu pas**, pe grilă. Dacă te ating, pierzi o **viață**. Le poți învinge cu clic (din două lovituri), sau te poți ascunde în adăpostul pe care l-ai învățat să-l construiești la L3: creaturile **nu sparg cuburi**.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L5 și îl **extinzi**. La sfârșit el trebuie să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei ziua și noaptea se schimbă, pe timp de noapte apar creaturi care te urmăresc, iar tu ai `5` vieți. Cu fiecare atingere pierzi una, cu `0` jocul se oprește („Ai pierdut!”), iar la steag pornești din nou. Cu clic dai lovituri creaturilor și numeri câte ai învins.  
**Minim:** variabilele `viață`, `noapte`, `învinse`, `creaturi`, `ex`, `ey`, personajul **Creatură** (apariție, urmărire, atingere, clic), ciclul zi/noapte și regenerarea la Arhitect, Scena care se întunecă. Creatura (modelul și clona) are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Inimă** (cinci inimi în colț, care se golesc când pierzi viață), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi unde stau inimile și cât de mari sunt.

## De ce contează
Un joc fără pericol e doar o jucărie. Pericolul face ca **deciziile** să conteze: construiești adăpost, strângi resurse, te aperi. Tehnic, azi faci ceva nou: **mai multe personaje independente** (clonele de Creatură) fiecare cu **propriul** cap: își urmează pasul spre erou, își pierd propriile lovituri (`hp`) și dispar singure. Acestea sunt clonele ca în M4 și M5, doar că acum au un „creier” simplu: **uită-te unde e eroul și fă un pas într-acolo**.

**În clasă:** variabilele pentru toate personajele sunt `pași`, `ce`, `ales`, `ux`, `uy`, `tip`, `cap`, `zona` și **noile** `viață`, `învinse`, `creaturi`, `noapte`, `ex`, `ey`. Variabilele **doar pentru Creatură** sunt `hp`, `sx`, `sy`, `dx`, `dy`, `nx`, `ny` și `clona`. Variabilele `nr` și `clona` la Inimă sunt **doar pentru Inimă**. Listele pentru toate: `lume` și `rucsac`.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: noaptea, creaturile, adăpostul care te salvează |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a șasea (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L5.)*

**Blocuri noi azi:** niciunul. Reluăm clonele cu variabile private, blocurile tale cu intrări, `atinge [ ]?` și `distanța până la`. Un singur lucru nou: efectul `luminozitate` pe **Scenă**. Ce e nou ca **idee**: un personaj cu un „creier” de trei rânduri.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când primesc`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `așteaptă ( ) secunde`, `așteaptă până când`, `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `poziția x`, `poziția y` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `arată`, `ascunde`, `setează efectul [luminozitate] la` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `sau`, `<`, `>`, `=`, `+`, `−`, `*`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [Erou]?`, `distanța până la [Erou]` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește urmărește`, `definește încearcă (a) (b)`, `caută (cx) (cy)` |

### 1) Viață și noapte
1. `viață` (pentru toate) pornește de la `5`. La steag, Arhitectul o pune pe `5`, pune `învinse` pe `0`, `creaturi` pe `0` și `noapte` pe `0`
2. **Ceasul zilei** stă tot la Arhitect, într-un script la `lume`: `la infinit` → `noapte = 0` → `așteaptă 25` secunde → `noapte = 1`, eroul spune „Se face noapte!” → `așteaptă 15` secunde
3. **Scena** se uită la `noapte`: `la infinit`, dacă `noapte = 1`, `setează efectul [luminozitate] la -40`, altfel `la 0`
4. **Regenerare:** un alt script la `lume`: `la infinit` → `așteaptă 10` secunde → dacă `viață < 5`, `modifică viață cu 1`
5. Eroul își scrie pozițiile în variabilele pentru toate, `ex` și `ey`: **creaturile le citesc**, ca să știe unde să meargă

**Încearcă tu — noaptea (4–5 min)**  
- [ ] La steag: `viață = 5`, `noapte = 0`, ecranul e luminos  
- [ ] După `25` de secunde ecranul se întunecă și apare „Se face noapte!”  
- [ ] Setezi temporar `viață` pe `2`: după `10` secunde crește la `3`  
- [ ] Când te muți, `ex` și `ey` arată unde ești  

### 2) Creatura apare
1. **Creatură** e un personaj mic, verde. Modelul (care stă ascuns) are un script la `lume`, **doar dacă `clona = 0`**, cu `la infinit`
2. În buclă: `așteaptă (alege aleator între 3 și 6)` secunde. Apoi, **doar dacă** e noapte (`noapte = 1`) **sau** ești în peșteră (`zona = 2`) **și** sunt sub `4` creaturi (`creaturi < 4`), încearcă să apară una
3. Alege o celulă la întâmplare: `sx = (alege aleator între -7 și 7) × 32`, `sy = (alege aleator între -5 și 5) × 32`. Cheamă `caută (sx) (sy)`, merge acolo și **face clona doar dacă** `ce = 0` (celulă liberă) **și** `distanța până la [Erou] > 120` (nu apare lângă tine). Apoi `modifică creaturi cu 1`
4. **Atenție:** clonele primesc și mesajul `lume`: de aceea tot scriptul are `dacă (clona = 0)`, ca la L3 și L4. La `lume` modelul pune și `creaturi` pe `0`, pentru că clonele s-au șters la `curăță`

**Încearcă tu — apariția (4–5 min)**  
- [ ] Ziua, în pădure, nu apare nicio creatură  
- [ ] Noaptea apar creaturi la câteva secunde distanță, niciodată lângă erou  
- [ ] În peșteră apar și ziua, dar nu mai mult de `4` deodată  

### 3) Creatura te urmărește
1. Clona își pune `clona = 1`, `hp = 2` și se arată. Apoi, la infinit: `așteaptă 0.6` secunde și cheamă blocul tău **`urmărește`**
2. **`urmărește`** compară pozițiile: `dx = ex − poziția x`, `dy = ey − poziția y`. Dacă **diferența pe orizontală e mai mare** (`dx × dx > dy × dy`, ca să nu ne trebuiască valoarea absolută), face un pas pe orizontală: dacă `dx > 0` spre dreapta, altfel spre stânga. Altfel, face un pas pe verticală
3. **`încearcă (a) (b)`** e un pas de o celulă: `nx = poziția x + a × 32`, `ny = poziția y + b × 32`, apoi `caută (nx) (ny)`. **Doar dacă** `ce = 0`, creatura merge la `nx, ny`. Dacă e un cub în drum, ea **rămâne pe loc**
4. Creaturile **nu sparg cuburi**. Un zid între tine și ele te apără. Aceeași regulă de grilă și de listă ca la erou, aplicată altui personaj

**Încearcă tu — urmărirea (5 min)**  
- [ ] Creatura vine spre tine din orice parte, câte o celulă la `0.6` secunde  
- [ ] Un cub între tine și ea o oprește  
- [ ] Spargi cubul: creatura vine mai departe  

### 4) Lovitura, apărarea și final
1. Dacă creatura **atinge Erou** *(la `32` de pași nu se ating, deci e aceeași celulă)*: `modifică viață cu -1`, pornește un sunet, `modifică creaturi cu -1` și **dispare** (`șterge această clonă`)
2. **Apărarea:** clic pe creatură, în rază. `dacă (distanța până la Erou) < 100`: `modifică hp cu -1`, sunet. Dacă `hp < 1`: `modifică învinse cu 1`, `modifică creaturi cu -1`, `șterge această clonă`
3. **Final:** la `lume`, Arhitectul **așteaptă până când `viață < 1`**, spune „Ai pierdut!” două secunde și `stop [totul]`. Steagul pornește totul din nou
4. La `curăță` (trecerea prin portal) creaturile se șterg, ca și cuburile

**Încearcă tu — lupta (4–5 min)**  
- [ ] O creatură te atinge: `viață` scade cu `1`, creatura dispare  
- [ ] Două clicuri pe o creatură apropiată: ea dispare și `învinse` crește  
- [ ] La `viață = 0`: „Ai pierdut!” și jocul se oprește  
- [ ] Treci prin portal: creaturile dispar, nu rămâne nicio „fantomă”  

---

## Greșeli frecvente
1. **Creaturile apar și ziua** — în condiție lipsește `noapte = 1`, sau ai pus `și` în loc de `sau` în parantezele cu `zona = 2`.  
2. **Apar zeci de creaturi** — lipsește `dacă (creaturi < 4)`, sau `creaturi` nu crește la apariție.  
3. **Creaturi la nesfârșit după un portal** — la `lume` nu pui `creaturi` pe `0`.  
4. **Apar creaturi lângă erou și te lovesc imediat** — lipsește `distanța până la [Erou] > 120`.  
5. **Creatura trece prin cuburi** — în `încearcă` lipsește `caută` + `ce = 0`.  
6. **Creatura nu se mișcă** — lipsește `ex` / `ey` la erou, sau `urmărește` nu e chemat din clonă.  
7. **Creatura merge în sens greșit** — `dx` ar trebui să fie `ex − poziția x`, nu invers.  
8. **Creatura dă viață cu `-1` la nesfârșit** — nu dispare după atingere (`șterge această clonă`).  
9. **Jocul nu se oprește la `viață = 0`** — lipsește `așteaptă până când (viață < 1)`, sau `stop [totul]`.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a șasea
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — variabilele noi · ciclu zi/noapte, regenerare, final la `viață < 1` · Creatura (apariție, urmărire, atingere, clic) · Scena care se întunecă · un adăpost din cuburi te apără · restart la steag |
| **Complet (ținta orei)** | Minim + **Inimă** (≥ 12 blocuri diferite), scrisă **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L5.  
**Variabile noi, pentru toate personajele:** `viață`, `învinse`, `creaturi`, `noapte`, `ex`, `ey`.  
**Personaj nou:** `Creatură` (un pătrat verde de circa `28` de pași, cu ochi, desenat de tine, plus un sunet scurt din bibliotecă), cu variabilele **doar pentru acest personaj**: `hp`, `sx`, `sy`, `dx`, `dy`, `nx`, `ny` și `clona`. **Copiezi** blocul `caută` de la Erou: tragi scriptul `definește caută` peste personajul Creatură.  
La Complet adaugi `Inimă`: un personaj nou cu **două costume** (`plină`, roșie, și `goală`, doar contur), `nr` și `clona`, **doar pentru acest personaj**.

- [ ] Variabilele noi (șase, pentru toate), personajul `Creatură` cu cele opt variabile private și blocul `caută` copiat  

### Pasul 2 — Zi, noapte și creaturi *(Minim)*
Ordinea e un **model**: poți schimba duratele și numărul maxim de creaturi.

**Arhitect**: scriptul de la steag primește, înainte de `construiește`:

<span style="color:#FF8C1A;font-weight:700">setează viață la</span> `5`  
<span style="color:#FF8C1A;font-weight:700">setează învinse la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează creaturi la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează noapte la</span> `0`  

Trei scripturi noi la Arhitect, toate la `lume`:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează noapte la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `25` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">setează noapte la</span> `1`  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Se face noapte!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `15` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `10` secunde  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(viață)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `5` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică viață cu</span> `1`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(viață)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai pierdut!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
<span style="color:#FFAB19;font-weight:700">stop</span> `[totul]`  

**Scena**:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(noapte)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [luminozitate] la</span> `-40`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [luminozitate] la</span> `0`  

**Erou**: la scriptul `lume` (cel care pornește de la `0, 0`) adaugi `setează ex la 0` și `setează ey la 0`. În blocul `mută`, **după** `mergi la x: (nx) y: (ny)`, adaugi:

<span style="color:#FF8C1A;font-weight:700">setează ex la</span> `(nx)`  
<span style="color:#FF8C1A;font-weight:700">setează ey la</span> `(ny)`  

**Creatură**: la **model**:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">setează clona la</span> `0`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(clona)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează creaturi la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">la infinit</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `(alege aleator între 3 și 6)` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(noapte)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(zona)</span> <span style="color:#59C059;font-weight:700">=</span> `2` <span style="color:#59C059;font-weight:700">&gt;&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(creaturi)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `4` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează sx la</span> `((alege aleator între -7 și 7) * 32)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează sy la</span> `((alege aleator între -5 și 5) * 32)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">caută</span> `(sx)` `(sy)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(sx)` <span style="color:#4C97FF;font-weight:700">y:</span> `(sy)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(ce)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Erou])</span> <span style="color:#59C059;font-weight:700">&gt;</span> `120` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică creaturi cu</span> `1`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(clona)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

Blocurile tale, la Creatură:

<span style="color:#FF6680;font-weight:700">definește încearcă (a) (b)</span>  
<span style="color:#FF8C1A;font-weight:700">setează nx la</span> `((poziția x) + ((a) * 32))`  
<span style="color:#FF8C1A;font-weight:700">setează ny la</span> `((poziția y) + ((b) * 32))`  
<span style="color:#FF6680;font-weight:700">caută</span> `(nx)` `(ny)`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(ce)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(nx)` <span style="color:#4C97FF;font-weight:700">y:</span> `(ny)`  

<span style="color:#FF6680;font-weight:700">definește urmărește</span>  
<span style="color:#FF8C1A;font-weight:700">setează dx la</span> `((ex) − (poziția x))`  
<span style="color:#FF8C1A;font-weight:700">setează dy la</span> `((ey) − (poziția y))`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">((dx) * (dx))</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">((dy) * (dy))</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(dx)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">încearcă</span> `1` `0`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">încearcă</span> `-1` `0`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(dy)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">încearcă</span> `0` `1`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">încearcă</span> `0` `-1`  

**Clona** de Creatură:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FF8C1A;font-weight:700">setează clona la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează hp la</span> `2`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0.6` secunde  
↳ <span style="color:#FF6680;font-weight:700">urmărește</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică viață cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunet scurt]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică creaturi cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Erou])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `100` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică hp cu</span> `-1`  
↳ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunet scurt]`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(hp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică învinse cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică creaturi cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

- [ ] Ziua nu vin creaturi, noaptea vin, iar ecranul se întunecă  
- [ ] Creatura vine spre tine și un zid de cuburi o oprește  
- [ ] Atingerea scade `viață`; clicul din două lovituri o învinge  
- [ ] Viața crește singură, încet  
- [ ] La `0`: „Ai pierdut!” și totul se oprește; steag nou = joc nou  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** supraviețuiești o noapte întreagă, o dată luptând și o dată într-un adăpost, iar jocul se termină corect când pierzi toate viețile.

### Pasul 3 — Inimă *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Inima, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Inimă** (≥ 12 blocuri diferite). Variabilele `nr` și `clona` sunt private.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde, `clona` e `0` | `când se dă click pe steag`, `ascunde`, `setează clona la 0` |
| La `lume` (doar modelul) face **5 clone** în colțul de sus-dreapta | `când primesc lume`, `dacă (clona = 0)`, `setează nr la 1`, `repetă 5`, `mergi la x: ((nr * 24) + 100) y: 160`, `creează o clonă a [mea]`, `modifică nr cu 1` |
| Fiecare clonă se arată și stă în fața celorlalte | `când încep ca și clonă`, `setează clona la 1`, `arată`, `mergi la stratul [în față]` |
| Repetă la nesfârșit: inima e **plină** dacă `nr ≤ viață`, **goală** altfel | `la infinit`, `dacă (nr > viață) atunci treci la costumul 2 altfel treci la costumul 1` |

**Tu alegi:** mărimea și culorile inimilor.

- [ ] Apar `5` inimi în colț, toate pline la steag  
- [ ] Când pierzi viață, ultima inimă plină devine goală  
- [ ] Când te vindeci, inima se umple la loc  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** supraviețuiești o noapte uitându-te doar la inimi, nu la variabila `viață`.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet la lovitură:** alt sunet când pierzi viață decât când lovești o creatură.  
- [ ] ★★★ **Provocare:** **creatura rapidă.** O creatură din patru (`alege aleator între 1 și 4 = 1`) are variabila privată `rit` = `0.3`, celelalte `0.6`, iar `așteaptă` din buclă folosește `rit` în loc de `0.6`. Scrii singur scripturile și verifici că se vede diferența.

## Recapitulare rapidă
1. `noapte` pornește creaturile; în peșteră sunt mereu  
2. Modelul face clone (max `4`), clonele **nu** repetă apariția (`clona`)  
3. Creatura citește `ex` și `ey` și face un pas pe axa mai lungă  
4. Fiecare pas verifică lista (`caută`, `ce = 0`): cubul o oprește  
5. Atingere: `viață − 1`; clic în rază: `hp − 1`; `viață < 1` oprește jocul  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(+3 scripturi, steag completat)*: ceas zi/noapte · regenerare · `așteaptă până viață < 1` → `Ai pierdut!` → `stop`

**Scena**: `la infinit` → `dacă noapte` `luminozitate −40` `altfel` `0`

**Erou** *(+ex, ey)*: la `lume` și în `mută` → `ex`, `ey`

**Creatură** *(model, 3 scripturi)*  
steag → `ascunde` → `clona 0` · lume → `dacă clona = 0` → `creaturi 0` → `la infinit`: `așteaptă` → `dacă (noapte sau peșteră) și creaturi < 4` → `sx`, `sy` → `caută` → `mergi la` → `dacă liber și departe` → `clonă` → `creaturi + 1` · curăță → `șterge`  
**blocuri:** `încearcă (a)(b)` · `urmărește`  
**clonă** *(2 scripturi)*: `clona 1` → `hp 2` → `la infinit`: `așteaptă 0.6` → `urmărește` → `dacă atinge Erou` → `viață − 1` → `șterge` · clic → `dacă distanța < 100` → `hp − 1` → `dacă hp < 1` → `învinse + 1` → `șterge`

**Inimă** *(Complet)*: lume → `dacă clona = 0` → `repetă 5`: `mergi la` → `clonă` · clonă → `la infinit`: `dacă nr > viață` `costum 2` `altfel` `costum 1`

**Quiz scurt (cu profesorul):**  
- De ce modelul face clone doar dacă `clona = 0`?  
- Cum știe creatura încotro să meargă?  
- De ce un zid de cuburi te apără?  
- De ce `dx × dx > dy × dy` și nu `dx > dy`?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Inima, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul.  
- Dacă ai terminat Bonusul: încerci `noapte` mai lungă sau creaturi mai multe și vezi cât mai poți supraviețui. La L7 vine **crafting-ul**: transformi resurse în lucruri noi, ca să te aperi mai bine.
