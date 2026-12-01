# Lecția 4 — Zidarul și furtuna
### Un Tetris cu cărămizi: zidești rânduri pline înainte să vină furtuna
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci o versiune de **Tetris**: Zidarul trebuie să ridice un zid, iar tu muți cărămizile care cad. Un rând plin de cărămizi dispare și îți aduce puncte. Dacă zidul ajunge sus, pierzi. La Complet, o furtună se apropie și cărămizile cad tot mai repede.  
> Proiect: **„Zidarul și furtuna”** · fișier: `Prenume_Nume_M4_L4` (ex. `Ana_Pop_M4_L4`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci un Tetris care merge: cărămizile cad într-o grilă, tu le muți stânga-dreapta, rândurile pline dispar, iar scorul crește. Jocul se termină fie când zidești **5 rânduri**, fie când zidul ajunge sus. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Zidul, Cărămida și Zidarul, cu **grila ca listă**. Cărămida are cel puțin **10 blocuri diferite** și două blocuri proprii.  
**Ținta orei (Complet):** personajul 4 (Norul cu furtuna), cu cel puțin **12 blocuri diferite**, scris **după o schemă**. Cu el, jocul are limită de timp și cărămizile cad din ce în ce mai repede.

## De ce contează
Tetris pare greu, dar e făcut din idei pe care le știi: o **listă** care ține minte unde sunt cărămizile, **bucle** care parcurg lista, **variabile** pentru coloană și rând și **blocuri proprii** pentru lucrurile care se repetă. Zidul **nu** e o grămadă de personaje: e un singur personaj care **ștampilează** lista pe scenă, cu extensia Stilou. Așa ajungi la un joc real, cu mai puține scripturi decât crezi.

**În clasă:** variabilele de azi sunt `scor`, `viteza`, `col`, `rând` și `ancorat`, plus lista `grila`, toate **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + cum arată grila în listă |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Zidarul și furtuna” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span> · <span style="color:#0FBD8C;font-weight:700">Stilou</span>  
*(Folosești ce ai învățat în M1–M3. Stilou îl știi din M2.)*

**Blocuri noi azi:** niciunul. Folosim liste (M3), Stilou (M2) și blocuri proprii (M2), într-un joc nou.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `adaugă ( ) la [listă]`, `șterge tot din [listă]`, `șterge ( ) din [listă]`, `înlocuiește item ( ) din [listă] cu ( )`, `element ( ) din [listă]`, `setează … la`, `modifică … cu` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `repetă până când`, `dacă … atunci`, `dacă … atunci … altfel`, `așteaptă`, `stop [totul]` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) + ( )`, `( ) - ( )`, `( ) * ( )`, `( ) = ( )`, `( ) > ( )`, `și`, `sau`, `nu` |
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe` steagul verde, `când tasta [ ] este apăsată`, `când primesc`, `difuzează`, `difuzează … și așteaptă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `spune … pentru … secunde`, `schimbă decorul la` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul`, `oprește toate sunetele` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `creează un bloc`, `definește` |
| <span style="color:#0FBD8C;font-weight:700">Stilou</span> | `șterge tot`, `ștampila` |

### 1) Grila e o listă
1. Zona de joc are **6 coloane** și **8 rânduri**: **48 de celule**. Fiecare celulă are un număr în listă: `0` e goală, `1` e plină de cărămidă
2. Lista `grila` pornește cu 48 de zerouri: <span style="color:#FF8C1A;font-weight:700">șterge tot din [grila]</span>, apoi <span style="color:#FFAB19;font-weight:700">repetă</span> `48` cu <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [grila]</span>
3. Poziția unei celule în listă (indicele) e `(rând − 1) × 6 + col`. Rândul `1` e jos, iar celula din colțul stânga-jos are indicele `1`
4. Ce e `1` în listă se vede pe scenă, desenat cu <span style="color:#0FBD8C;font-weight:700">ștampila</span>: personajul se mută pe fiecare celulă plină și se ștampilează

**Încearcă tu — grila (4–5 min)**  
- [ ] Lista `grila` are 48 de elemente, toate `0`  
- [ ] Ai schimbat cu mâna primul element din `grila` în `1`, apoi un cod simplu a pus personajul pe celula din colțul stânga-jos  
- [ ] Ai ștampilat personajul pe scenă  

### 2) Cărămida cade pe rânduri
1. Cărămida nu cade pixel cu pixel. Cade **un rând odată**, la fiecare `viteza` secunde. Coloana ei e `col` (de la `1` la `6`), iar rândul e `rând` (de la `8` jos la `1`)
2. Un **bloc propriu**, <span style="color:#FF6680;font-weight:700">pune cărămida</span>, o așază pe scenă: <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `((col * 30) - 105)` <span style="color:#4C97FF;font-weight:700">y:</span> `((rând * 30) - 165)`. Îl folosești de câte ori se schimbă `col` sau `rând`
3. Tastele schimbă coloana: stânga `col − 1`, dreapta `col + 1`, doar dacă mai e loc pe lateral
4. Cărămida **se oprește** când e pe rândul `1` sau când celula de sub ea e plină. Atunci devine `1` în listă, iar `ancorat` devine `1`

**Încearcă tu — căderea (4–5 min)**  
- [ ] Ai făcut blocul `pune cărămida`, iar cărămida apare în colțul de sus al zonei de joc  
- [ ] La fiecare secundă cărămida coboară un rând, până jos  
- [ ] Săgețile stânga și dreapta o mută pe coloane, fără să iasă din zonă  

### 3) Aterizarea și rândul plin
1. Celula de sub cărămidă are indicele `((rând − 2) × 6 + col)`. Dacă acolo e `1` sau dacă ești pe rândul `1`, cărămida aterizează
2. Aterizarea înseamnă <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `((rând − 1) × 6 + col)` <span style="color:#FF8C1A;font-weight:700">din [grila] cu</span> `1`
3. Un rând e plin când toate cele 6 celule ale lui sunt `1`. Îl verifici cu o buclă și cu o variabilă `plin`: pornește de la `1` și devine `0` dacă găsești un `0`
4. Când rândul e plin, ștergi cele 6 celule cu <span style="color:#FF8C1A;font-weight:700">șterge ( ) din [listă]</span> (de 6 ori, de la același loc, ca să coboare tot ce e deasupra) și adaugi 6 zerouri la sfârșit. Scorul crește cu `10`

**Încearcă tu — aterizarea (4–5 min)**  
- [ ] O cărămidă care a ajuns jos pune un `1` în lista `grila`  
- [ ] Ai umplut singur toate cele 6 celule de pe rândul `1` din listă și blocul tău a șters rândul  
- [ ] După ștergere, `scor` a crescut cu `10`  

### 4) Începutul și sfârșitul jocului
1. **Cum pierzi:** când celula de pornire a cărămizii (coloana `3`, rândul `8`, indicele `45`) e deja plină, zidul a ajuns sus
2. **Cum câștigi:** când `scor` ajunge peste `49`, adică ai zidit 5 rânduri
3. Mesajele spun povestea: `actualizează` desenează zidul, `curățat` face Zidarul să se bucure, `câștigat` și `pierdut` încheie jocul
4. Steagul verde reia totul: golești lista, pui `scor` pe `0` și `viteza` pe `0,3`

**Încearcă tu — finalul (3–4 min)**  
- [ ] Ai pus un `1` pe celula `45` și jocul spune „Zidul s-a prăbușit!”  
- [ ] Ai pus `scor` pe `50` și jocul spune „Zidul e gata!”  
- [ ] Steag din nou → lista e goală, `scor` e `0`  

---

## Greșeli frecvente
1. **Cărămida cade prin zid** — indicele celulei de sub ea e greșit. Verifică formula `(rând − 2) × 6 + col`.  
2. **Rândul plin nu dispare** — `plin` nu se pune pe `1` înainte de verificare, sau ai uitat `șterge ( ) din [grila]`.  
3. **Zidul rămâne desenat după steag** — lipsește `șterge tot` din Stilou la desenare.  
4. **Zidul nu se vede** — ștampila nu funcționează dacă personajul e ascuns. Îl arăți înainte de desenat și îl ascunzi după.  
5. **Cărămida iese din zonă** — lipsește condiția `col > 1` sau `col < 6` la tastele stânga și dreapta.  
6. **Scorul crește de două ori la același rând** — după ștergere, `r` nu trebuie să crească, ca să verifici din nou același rând.  
7. **Variabilele `x`, `y` și `index` apar la alte personaje** — pentru ele alegi „pentru acest personaj”, nu „pentru toate”.  
8. **Lista nu e golită la steag** — rămân cărămizi de la jocul trecut.  
9. **Blocul meu nu se vede** — l-ai făcut pe alt personaj. Fiecare personaj are blocurile lui.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L4`, nu un fișier vechi.  

---

## De făcut azi — „Zidarul și furtuna”
Salvat: `Prenume_Nume_M4_L4`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — Zidul, Cărămida și Zidarul · grila ca listă · cărămida cade și se mută · rândurile pline dispar · scor · final câștigat sau pierdut · restart la steag |
| **Complet (ținta orei)** | Minim + **Norul** cu ≥ 12 blocuri diferite, scris **după schemă**: limită de timp și viteză crescătoare, plus o melodie de fundal |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** alegi din bibliotecă un decor de șantier sau de cer albastru și îl redenumești `Șantier`. În editorul de decoruri desenezi un dreptunghi gol, care înconjoară zona de joc: de la `x: -90` la `x: 90` și de la `y: -150` la `y: 90`.  
**Personajele:** `Zidul` și `Cărămida` sunt personaje desenate chiar de tine: câte un **pătrat de aproximativ 30 × 30** (cu unealta **Dreptunghi**, cu umplere), de culori diferite. Apoi `Zidarul` (un personaj-om din bibliotecă, de exemplu `Casey`) și, la Complet, `Norul` (un nor desenat cu **Cerc**, gri-albastru). Pe Cărămidă adaugi un sunet scurt (pentru un rând plin).  
**Extensia:** adaugi extensia **Stilou** (butonul din stânga jos).  
**Variabilele:** `scor`, `viteza`, `col`, `rând` și `ancorat`, toate **pentru toate personajele**, plus lista `grila`, tot **pentru toate personajele**. Bifezi `scor` și `grila`, ca să se vadă pe scenă.

- [ ] Decorul `Șantier`, cu zona de joc desenată  
- [ ] Personajele `Zidul`, `Cărămida` și `Zidarul`  
- [ ] Extensia Stilou adăugată  
- [ ] Variabilele și lista `grila` sunt **pentru toate personajele**  

### Pasul 2 — Zidul *(Minim)*
Zidul **nu cade**: el **desenează** ce e în listă. Are un bloc propriu, <span style="color:#FF6680;font-weight:700">desenează zidul</span>, apelat la mesajul `actualizează`. Variabilele `x`, `y` și `index` le faci **doar pentru acest personaj**.

<span style="color:#FF6680;font-weight:700">definește desenează zidul</span>  
<span style="color:#0FBD8C;font-weight:700">șterge tot</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FF8C1A;font-weight:700">setează y la</span> `-135`  
<span style="color:#FF8C1A;font-weight:700">setează index la</span> `0`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `8`  
↳ <span style="color:#FF8C1A;font-weight:700">setează x la</span> `-75`  
↳ <span style="color:#FFAB19;font-weight:700">repetă</span> `6`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică index cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> <span style="color:#FF8C1A;font-weight:700">(index)</span> <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> <span style="color:#FF8C1A;font-weight:700">(x)</span> <span style="color:#4C97FF;font-weight:700">y:</span> <span style="color:#FF8C1A;font-weight:700">(y)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#0FBD8C;font-weight:700">ștampila</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică x cu</span> `30`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică y cu</span> `30`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#0FBD8C;font-weight:700">șterge tot</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `actualizează`  
<span style="color:#FF6680;font-weight:700">desenează zidul</span>  

**Scenă** are un singur script:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">schimbă decorul la</span> `[Șantier]`  
<span style="color:#CF63CF;font-weight:700">oprește toate sunetele</span>  

- [ ] Pui de mână `1` în câteva elemente din `grila`, trimiți `actualizează` (click pe blocul `difuzează`) și apar pătrate în zona de joc  
- [ ] Pătratele stau pe celule, fără goluri între ele  
- [ ] Steag din nou → zidul dispare  

### Pasul 3 — Cărămida și Zidarul *(Minim)*
**Cărămida** are **două blocuri proprii** și variabilele locale `r`, `plin` și `k` (**doar pentru acest personaj**). Primul bloc o așază pe scenă:

<span style="color:#FF6680;font-weight:700">definește pune cărămida</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `((col * 30) - 105)` <span style="color:#4C97FF;font-weight:700">y:</span> `((rând * 30) - 165)`  

Al doilea verifică rândurile pline și le șterge:

<span style="color:#FF6680;font-weight:700">definește curăță rândurile</span>  
<span style="color:#FF8C1A;font-weight:700">setează r la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(r)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `8` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează plin la</span> `1`  
↳ <span style="color:#FF8C1A;font-weight:700">setează k la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">repetă</span> `6`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică k cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> `(((r - 1) * 6) + k)` <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează plin la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(plin)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">repetă</span> `6`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">șterge</span> `(((r - 1) * 6) + 1)` <span style="color:#FF8C1A;font-weight:700">din [grila]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">repetă</span> `6`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [grila]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `10`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `curățat`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică r cu</span> `1`  

Scriptul mare conduce jocul. El pornește la steag și așază cărămizile una câte una:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează viteza la</span> `0,3`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [grila]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `48`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [grila]</span>  
<span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `actualizează`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `49` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează col la</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">setează rând la</span> `8`  
↳ <span style="color:#FF8C1A;font-weight:700">setează ancorat la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> `45` <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `pierdut`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">stop [totul]</span>  
↳ <span style="color:#FF6680;font-weight:700">pune cărămida</span>  
↳ <span style="color:#9966FF;font-weight:700">arată</span>  
↳ <span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(ancorat)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> <span style="color:#FF8C1A;font-weight:700">(viteza)</span> secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(rând)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> `(((rând - 2) * 6) + col)` <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(((rând - 1) * 6) + col)` <span style="color:#FF8C1A;font-weight:700">din [grila] cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează ancorat la</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică rând cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">pune cărămida</span>  
↳ <span style="color:#9966FF;font-weight:700">ascunde</span>  
↳ <span style="color:#FF6680;font-weight:700">curăță rândurile</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `actualizează`  
<span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

Săgețile mută cărămida:

<span style="color:#E6A800;font-weight:700">când tasta [săgeată stânga] este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(col)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `1` <span style="color:#59C059;font-weight:700">&gt; și &lt;nu &lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> `(((rând - 1) * 6) + (col - 1))` <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică col cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">pune cărămida</span>  

<span style="color:#E6A800;font-weight:700">când tasta [săgeată dreapta] este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(col)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `6` <span style="color:#59C059;font-weight:700">&gt; și &lt;nu &lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> `(((rând - 1) * 6) + (col + 1))` <span style="color:#FF8C1A;font-weight:700">din [grila]</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică col cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">pune cărămida</span>  

**Zidarul** vorbește la mesajele jocului:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `50` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `170` <span style="color:#4C97FF;font-weight:700">y:</span> `-80`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Zidește 5 rânduri!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curățat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Un rând gata!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secundă  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Zidul e gata! Ai scăpat de furtună!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Zidul s-a prăbușit!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

- [ ] Cărămida pornește sus, în mijloc, și coboară câte un rând  
- [ ] Săgețile o mută stânga-dreapta, fără să iasă din zonă și fără să intre într-o cărămidă  
- [ ] Când ajunge jos sau pe o altă cărămidă, devine parte din zid, iar zidul se vede pe scenă  
- [ ] Un rând cu toate cele 6 celule pline dispare, iar `scor` crește cu `10`  
- [ ] La `scor` `50` apare „Zidul e gata!” și jocul se oprește  
- [ ] Dacă zidul ajunge sus, apare „Zidul s-a prăbușit!”  
- [ ] Steag din nou → lista e goală, `scor` e `0`  
- [ ] Salvat: `Prenume_Nume_M4_L4`  

**→ Minim când:** joci un joc întreg, de la prima cărămidă până la un final (câștigat sau pierdut), iar steagul verde pornește mereu un joc curat.

### Pasul 4 — Norul și furtuna *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 **nu se schimbă**.

**Norul** (≥ 12 blocuri diferite):

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă sus, în stânga, mic, și pornește cronometrul | `setează mărimea`, `mergi la x: y:`, `arată`, `resetează cronometru` |
| Se apropie încet de zid: **3 minute** pe scenă, de la stânga la dreapta | `glisează în … secunde la x: y:` |
| Dacă ajunge la capăt, furtuna a venit: jocul se pierde | `difuzează … și așteaptă pierdut`, `stop [totul]` |
| Din 20 în 20 de secunde cărămizile cad mai repede, dar nu sub `0,1` secunde | `la infinit`, `așteaptă`, `dacă viteza > 0,1`, `modifică viteza cu` |
| Pe măsură ce viteza crește, norul își schimbă culoarea | `modifică efectul [culoare] cu` |

**Melodia jocului** (pe Zidar): alegi din biblioteca de sunete un **sunet lung de fundal** (în căutare scrii `loop`) și îl repeți. Indiciu: `la infinit`, `redă sunetul … până la final`. Se oprește la steag cu `oprește toate sunetele`, din Scenă.

- [ ] Norul se apropie și, după 3 minute, jocul se pierde cu furtuna  
- [ ] Din 20 în 20 de secunde cărămizile cad mai repede  
- [ ] Melodia cântă în buclă și se oprește la steag  
- [ ] Steag din nou → Norul e iar în stânga, iar `viteza` e `0,3`  
- [ ] Salvat din nou: `Prenume_Nume_M4_L4`  

**Gata Complet când:** joci un joc cu furtuna, simți cum cad mai repede cărămizile, iar jocul se termină cu „Zidul e gata!”, „Zidul s-a prăbușit!” sau cu furtuna.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Cădere rapidă:** apeși săgeata în jos și cărămida coboară mai repede, cât ții tasta apăsată.  
- [ ] ★★★ **Provocare:** piesa e acum **două cărămizi lipite** (un domino orizontal). Ea ocupă două coloane, aterizează pe cea mai înaltă dintre ele și lasă uneori goluri. Doar rândurile **fără goluri** dispar. Scrii singur scripturile, cu aceeași grilă și cu aceleași mesaje. Nu schimbi niciun script de la Minim, ci faci o copie a proiectului.

## Recapitulare rapidă
1. Grila e o **listă**: `0` gol, `1` cărămidă, cu indicele `(rând − 1) × 6 + col`  
2. Zidul **ștampilează** lista pe scenă, deci nu sunt zeci de personaje  
3. Cărămida cade **un rând odată**, cu variabilele `col` și `rând`  
4. Un rând plin se șterge cu `șterge ( ) din [grila]`, iar ce e deasupra coboară singur  
5. Blocurile proprii (`pune cărămida`, `curăță rândurile`, `desenează zidul`) fac scriptul clar  
6. Nume: **`Prenume_Nume_M4_L4`**  

## Schema pe scurt *(pe foaie)*

**Scenă** *(1 script)*  
la steag → `schimbă decorul la Șantier` → `oprește sunetele`

**Zid** *(3 scripturi)*  
definește desenează zidul → `șterge tot` → `arată` → (`repetă 8` rânduri: `repetă 6` coloane: `dacă element(index) = 1` `atunci` `mergi la x y` + `ștampila`) → `ascunde`  
la steag → `șterge tot` → `ascunde`  
când primesc actualizează → `desenează zidul`

**Cărămidă** *(5 scripturi)*  
definește pune cărămida → `mergi la x: (col*30 − 105) y: (rând*30 − 165)`  
definește curăță rândurile → `repetă până când r > 8` (`plin`, `repetă 6` `dacă element = 0` → `plin = 0`; `dacă plin = 1` → `șterge ×6` + `adaugă 0 ×6` + `scor + 10`; `altfel` `r + 1`)  
la steag → `scor 0` → `viteza 0,3` → golești și umpli `grila` → (`repetă până când scor > 49`: `col 3` `rând 8` → `dacă element 45 = 1` → `pierdut` → `pune` → `arată` → (`repetă până când ancorat = 1`: `așteaptă viteza` → `dacă rând = 1 sau jos plin` → `înlocuiește 1` + `ancorat 1` `altfel` `rând − 1` + `pune`) → `ascunde` → `curăță` → `actualizează`) → `câștigat`  
tasta stânga / dreapta → `dacă col > 1 și nu plin lateral` → `col ± 1` → `pune cărămida`

**Zidar** *(4 scripturi)*  
la steag → `spune`; curățat → `spune`; câștigat → `spune`; pierdut → `spune`

**Nor** *(Complet, după schemă)*: `glisează 180 s` → `pierdut`; din 20 în 20 s `viteza` mai mică; `modifică efectul culoare`  
**Melodie** *(Complet)*: `la infinit` → `redă sunetul … până la final`

**Quiz scurt (cu profesorul):**  
- Ce ține minte lista `grila`?  
- Cum afli indicele unei celule din rând și coloană?  
- De ce Zidul se ascunde după desenat?  
- De ce, după ce ștergi un rând, `r` nu crește?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Norul și melodia, în același `Prenume_Nume_M4_L4`.  
- Dacă ai Complet: adaugi acasă căderea rapidă (Bonus).  
- Dacă ai terminat Bonusul: schimbi cărămizile cu alte forme (de exemplu o piesă în L) și păstrezi aceeași grilă.
