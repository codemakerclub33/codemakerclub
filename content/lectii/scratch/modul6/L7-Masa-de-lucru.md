# Lecția 7 — Masa de lucru
### Rețete din liste: lemn, piatră și cristal devin spadă și poțiune
**Modulul 6 · Lume de cuburi · Block 3**  
**Code Maker Club · Cube Crafter**

> Azi resursele din rucsac **devin altceva**. La **masa de lucru** din pădure, din **două feluri de resurse** faci **un obiect nou**: o **spadă** (omori creaturile mai repede) sau o **poțiune** (te vindecă). Rețetele nu sunt scrise în script, ci într-un **tabel de liste**, la fel ca magazinul din M5.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L6 și îl **extinzi**. La sfârșit el trebuie să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei, cu lemn, piatră și cristale strânse, mergi la masa de lucru și cu tastele `X` și `C` faci o **spadă** și o **poțiune**. Spada îți dă lovituri mai tari, poțiunea (tasta `H`) îți umple viața. Dacă nu ai destule resurse sau ești departe de masă, eroul îți spune.  
**Minim:** cele șapte liste ale rețetelor, blocul `rețeta` la Arhitect, rucsacul cu `5` rânduri, personajul **Masă**, blocul tău `crafteză (nr)` la Erou și efectele spadei și poțiunii. Blocul `crafteză` are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Buton** (două butoane lângă masă, cu numele rețetei, care se apasă cu mouse-ul), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi unde stau butoanele și cât de mari sunt.

## De ce contează
Un joc cu `50` de rețete nu poate avea `50` de scripturi. De aceea rețetele stau **în date**: câte un rând în șapte liste, iar **un singur bloc** (`crafteză`) citește rândul `nr` și face tot. Dacă vrei o rețetă nouă, **adaugi un rând**, nu scrii cod. Mai e o idee: **două intrări, o ieșire**. Crafting-ul înseamnă să **consumi** ceva (`scazi`) și să **produci** altceva (`adaugi`), numai dacă ai destul.

**În clasă:** variabilele pentru toate personajele sunt cele de la L6 și noile **`cere`** (la Complet). Listele pentru toate: `lume`, `rucsac` și cele **șapte noi**: `r_a`, `r_na`, `r_b`, `r_nb`, `r_rez`, `r_max`, `r_nume`. Variabilele `ta`, `tb`, `pa`, `pb` și `rz` sunt **doar pentru Erou** (lângă `tx`, `ty`, `are`, `nx`, `ny`). Variabilele `nr` și `clona` la Buton sunt **doar pentru Buton**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: de la 3 lemn și 2 piatră la o spadă, apoi o poțiune |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a șaptea (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L6.)*

**Blocuri noi azi:** niciunul. Reluăm `alătură ( ) ( )`, listele și blocul propriu cu intrare, ca la magazinul din M5. Ce e nou ca **idee**: un tabel de rețete în șapte liste și un singur bloc care îl citește.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când tasta [ ] este apăsată`, `când primesc`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `dacă … atunci … altfel`, `la infinit`, `repetă`, `creează o clonă a [mea]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `arată`, `ascunde` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `înlocuiește item ( ) din [ ] cu`; `setează … la`, `modifică … cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `<`, `>`, `=`, `+`, `−`, `alătură ( ) ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `distanța până la [Masă]` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește rețeta (…)` cu `7` intrări, `definește crafteză (nr)` |

### 1) Rețetele sunt date
1. Un rând din cele șapte liste ține **o rețetă**: `r_a` = tipul primului ingredient, `r_na` = câte bucăți, `r_b` = tipul al doilea, `r_nb` = câte, `r_rez` = rândul din rucsac în care apare produsul, `r_max` = câte poți avea cel mult, `r_nume` = numele
2. Tipurile sunt rândurile rucsacului: `1` lemn, `2` piatră, `3` cristal. Rucsacul crește la **5 rânduri**: `4` = **spadă**, `5` = **poțiune**
3. Rețeta `1`: `3` lemn + `2` piatră → spadă (`max 1`). Rețeta `2`: `2` cristal + `1` lemn → poțiune (`max 5`). Ca să nu scrii cele `14` rânduri de `adaugă`, Arhitectul are un bloc: **`rețeta (a) (na) (b) (nb) (r) (mx) (nume)`**, care adaugă câte un rând în fiecare listă
4. La steag, Arhitectul golește cele șapte liste și cheamă `rețeta` de două ori. Rucsacul se umple acum cu **5** zerouri (nu `3`)

**Încearcă tu — rețetele (4–5 min)**  
- [ ] Apeși steagul: fiecare din cele șapte liste are exact `2` rânduri  
- [ ] Citești de pe liste rețeta `2`: ce ingrediente, câte, ce iese? *(2 cristal + 1 lemn → poțiune)*  
- [ ] Rucsacul are `5` rânduri, toate `0`  

### 2) Masa de lucru și blocul `crafteză`
1. **Masă** stă fix în **pădure**, la stânga, în rândul din mijloc (`x: -224, y: 0`). În peșteră se ascunde. Arhitectul pune `liber (76)` și `liber (77)`, ca să ajungi la ea
2. `crafteză (nr)` citește rețeta `nr` din liste: `ta`, `tb` (tipurile), `pa`, `pb` (cantitățile), `rz` (rezultatul)
3. **Verificări, în ordine:** (1) ești în pădure **și** la mai puțin de `100` de masă, altfel „Du-te la masa de lucru!”; (2) ai destule din ambele ingrediente: `element (ta) din [rucsac] > pa − 1` **și** la fel pentru `tb`, altfel „Nu ai destule resurse!”; (3) nu ai deja maximul din produs, altfel „Ai deja destule!”
4. Dacă toate trec: **scazi** `pa` din rândul `ta` și `pb` din rândul `tb`, **adaugi** `1` în rândul `rz` și spui „Ai făcut: ” + numele

**Încearcă tu — masa (5 min)**  
- [ ] Cu rucsacul gol, apeși `X`: „Nu ai destule resurse!” (lângă masă)  
- [ ] Cu resurse, dar departe de masă: „Du-te la masa de lucru!”  
- [ ] Setezi de mână `3` lemn și `2` piatră, ești lângă masă, `X`: rândul `4` devine `1`, lemnul `0`, piatra `0`  

### 3) Spada și poțiunea
1. **Spada:** clona de Creatură, când o lovești cu clic, scade `hp` cu **`1 + element (4) din [rucsac]`**. Fără spadă, `1 + 0 = 1`, cu spadă `1 + 1 = 2`: **o lovitură** omoară creatura (`hp` e `2`)
2. **Poțiunea:** un script nou, la tasta `H`: dacă ai cel puțin `1` poțiune (`element (5) din [rucsac] > 0`) **și** `viață < 5`, scade poțiunea cu `1` și pune `viață` pe `5`
3. La fel ca la L3 și L4, **toată puterea e în date**: efectele citesc rucsacul, nu variabile speciale

**Încearcă tu — efectele (4–5 min)**  
- [ ] Cu spada în rucsac, o creatură dispare dintr-un clic  
- [ ] Fără spadă, tot din două clicuri (ca la L6)  
- [ ] Cu `viață = 2` și o poțiune: `H` pune `viață` pe `5`, iar poțiunile scad cu `1`  
- [ ] Cu `viață = 5`: `H` nu face nimic (poțiunea nu se pierde)  

### 4) Limite și ce lipsește
1. Fără `r_max`, ai putea face `100` de spade. `max` oprește: spada **1**, poțiunea **5**
2. La **peșteră** `crafteză` spune „Du-te la masa de lucru!”: ai cristalele aici, dar masa e sus
3. Dacă un ingredient are **același tip** ca celălalt, scăderea ar greși. Rețetele noastre au două tipuri diferite *(regulă de grijă pentru rețete noi)*
4. Cristalele din rețeta `2` vin din peșteră, lemnul din pădure: un joc în care **mergi dintr-un loc în altul** ca să faci un obiect

**Încearcă tu — limitele (4 min)**  
- [ ] Ai o spadă și mai ai resurse pentru alta: „Ai deja destule!”, iar resursele **nu** se pierd  
- [ ] Faci `5` poțiuni, a șasea e refuzată  
- [ ] În peșteră, `X` și `C` te trimit la masă  

---

## Greșeli frecvente
1. **Resursele scad, dar produsul nu apare** — lipsește `înlocuiește item (rz) din [rucsac] cu (element (rz) din [rucsac] + 1)`.  
2. **Produsul apare, dar resursele nu scad** — lipsește `înlocuiește item (ta) …` sau `(tb) …`.  
3. **Poți face obiecte fără resurse** — condiția `>` e greșită (de exemplu `> pa` în loc de `> pa − 1`), sau lipsește `și`.  
4. **Resursele se pierd când ai deja produsul** — verifici maximul **după** ce ai scăzut. Verifică **înainte**.  
5. **Merge și departe de masă** — lipsește `distanța până la [Masă] < 100` sau `zona = 1`.  
6. **Rândul din listă e greșit** — `r_a`, `r_na` … nu au același număr de rânduri, sau le-ai golit de două ori.  
7. **Spada nu schimbă nimic** — în clona de Creatură lipsește `1 + element (4) din [rucsac]`.  
8. **Poțiunea se pierde la `viață = 5`** — lipsește `viață < 5` în condiție.  
9. **Rucsacul are `3` rânduri** — `repetă 3` la steag n-a fost schimbat în `repetă 5`.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a șaptea
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — cele `7` liste + `rețeta` · rucsac cu `5` rânduri · Masa · `crafteză` cu toate verificările · tastele `X`, `C`, `H` · efectul spadei · restart la steag |
| **Complet (ținta orei)** | Minim + **Buton** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L6.  
**Liste noi, pentru toate:** `r_a`, `r_na`, `r_b`, `r_nb`, `r_rez`, `r_max`, `r_nume` (le poți ascunde de pe scenă după ce verifici).  
**Personaj nou:** `Masă` (un pătrat maro cu un blat, de circa `30` de pași). **Pe Erou** adaugi `ta`, `tb`, `pa`, `pb`, `rz`, **doar pentru acest personaj**.  
La Complet adaugi `Buton`: un dreptunghi (de circa `70` × `24`), cu variabila `cere` **pentru toate** și `nr`, `clona` **doar pentru Buton**.

- [ ] Cele `7` liste, personajul `Masă`, cele `5` variabile private pe Erou  

### Pasul 2 — Rețete, masă și crafteză *(Minim)*
Ordinea e un **model**: poți schimba cantitățile și numele.

**Arhitect**: blocul `rețeta`, nou:

<span style="color:#FF6680;font-weight:700">definește rețeta (a) (na) (b) (nb) (r) (mx) (nume)</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(a)` <span style="color:#FF8C1A;font-weight:700">la [r_a]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(na)` <span style="color:#FF8C1A;font-weight:700">la [r_na]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(b)` <span style="color:#FF8C1A;font-weight:700">la [r_b]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(nb)` <span style="color:#FF8C1A;font-weight:700">la [r_nb]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(r)` <span style="color:#FF8C1A;font-weight:700">la [r_rez]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(mx)` <span style="color:#FF8C1A;font-weight:700">la [r_max]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(nume)` <span style="color:#FF8C1A;font-weight:700">la [r_nume]</span>  

La scriptul de steag al Arhitectului, **schimbi** `repetă 3` din rucsac în `repetă 5` și adaugi, **după** `setează cap la 9`:

<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_a]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_na]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_b]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_nb]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_rez]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_max]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [r_nume]</span>  
<span style="color:#FF6680;font-weight:700">rețeta</span> `1` `3` `2` `2` `4` `1` `Spadă`  
<span style="color:#FF6680;font-weight:700">rețeta</span> `3` `2` `1` `1` `5` `5` `Poțiune`  

În blocul `construiește (z)` adaugi, lângă celelalte, `liber (76)` și `liber (77)`.

**Masă** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-224` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zona)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">ascunde</span>  

**Erou**: blocul `crafteză`:

<span style="color:#FF6680;font-weight:700">definește crafteză (nr)</span>  
<span style="color:#FF8C1A;font-weight:700">setează ta la</span> `(element (nr) din [r_a])`  
<span style="color:#FF8C1A;font-weight:700">setează tb la</span> `(element (nr) din [r_b])`  
<span style="color:#FF8C1A;font-weight:700">setează pa la</span> `(element (nr) din [r_na])`  
<span style="color:#FF8C1A;font-weight:700">setează pb la</span> `(element (nr) din [r_nb])`  
<span style="color:#FF8C1A;font-weight:700">setează rz la</span> `(element (nr) din [r_rez])`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(zona)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Masă])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `100` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (ta) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">((pa) − 1)</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(element (tb) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">((pb) − 1)</span> <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (rz) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#FF8C1A;font-weight:700">(element (nr) din [r_max])</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(ta)` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((element (ta) din [rucsac]) − (pa))`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(tb)` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((element (tb) din [rucsac]) − (pb))`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(rz)` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((element (rz) din [rucsac]) + 1)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Ai făcut: ] (element (nr) din [r_nume]))` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai deja destule!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Nu ai destule resurse!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Du-te la masa de lucru!` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  

Trei scripturi mici pentru taste:

<span style="color:#E6A800;font-weight:700">când tasta</span> `[x]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF6680;font-weight:700">crafteză</span> `1`  

<span style="color:#E6A800;font-weight:700">când tasta</span> `[c]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF6680;font-weight:700">crafteză</span> `2`  

<span style="color:#E6A800;font-weight:700">când tasta</span> `[h]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (5) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(viață)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `5` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `5` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((element (5) din [rucsac]) − 1)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează viață la</span> `5`  

**Creatură**: în scriptul de clic al clonei, **înlocuiești** `modifică hp cu -1` cu:

<span style="color:#FF8C1A;font-weight:700">modifică hp cu</span> `(0 − (1 + (element (4) din [rucsac])))`  

- [ ] Lângă masă, cu resursele cerute, `X` face spada și scade lemnul și piatra  
- [ ] `C` face poțiunea, `H` o bea și umple viața  
- [ ] Departe de masă sau în peșteră, eroul te trimite la masă  
- [ ] Fără resurse, eroul spune „Nu ai destule resurse!”  
- [ ] Spada omoară o creatură dintr-un clic  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** strângi resurse, faci o spadă la masă, apoi, după o noapte grea, o poțiune care te salvează.

### Pasul 3 — Buton *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Butonul, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Buton** (≥ 12 blocuri diferite). Variabilele `nr` și `clona` sunt private, `cere` e pentru toate.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde, `clona` e `0` | `când se dă click pe steag`, `ascunde`, `setează clona la 0` |
| La `lume` (doar modelul) face **câte o clonă pentru fiecare rețetă**, una sub alta, în dreapta | `când primesc lume`, `dacă (clona = 0)`, `setează nr la 1`, `repetă (lungimea lui [r_nume])`, `mergi la x: 190 y: (100 − (nr * 40))`, `creează o clonă a [mea]`, `modifică nr cu 1` |
| Fiecare clonă își ține rețeta și spune numele ei | `când încep ca și clonă`, `setează clona la 1`, `spune (element (nr) din [r_nume])` |
| Se vede **numai lângă masă**, altfel se ascunde | `la infinit`, `dacă (distanța până la [Masă] < 100) și (zona = 1) atunci arată altfel ascunde` |
| Clic pe buton cere rețeta | `când se dă click pe acest personaj`, `setează cere la (nr)`, `difuzează fă` |

**La Erou** adaugi un script nou: `când primesc fă` → `crafteză (cere)`.

**Tu alegi:** unde stau butoanele și ce mărime au.

- [ ] Lângă masă apar `2` butoane: `Spadă` și `Poțiune`  
- [ ] Clic pe un buton face obiectul, la fel ca tasta  
- [ ] Departe de masă, butoanele dispar  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** faci o spadă și o poțiune **doar cu mouse-ul**.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet la făcut:** un sunet scurt când faci un obiect.  
- [ ] ★★★ **Provocare:** **scut.** O a **treia rețetă** (`3` piatră + `1` cristal → rândul `6`, `max 1`), cu **un singur rând nou** în `rețeta` și **fără** să schimbi `crafteză` *(tasta `V` → `crafteză 3`; rucsacul crește la `6` rânduri)*. Cu scut, o creatură te lovește doar o dată din două (`alege aleator între 1 și 2 = 1`). Scrii singur scripturile.

## Recapitulare rapidă
1. Rețetele sunt **date**: șapte liste, câte un rând pe rețetă  
2. `rețeta (…)` adaugă un rând în fiecare listă; `crafteză (nr)` citește rândul  
3. Verifici **înainte**: masa, ingredientele, maximul. Apoi scazi și adaugi  
4. Spada: `hp − (1 + element (4) din rucsac)`; poțiunea: `H` pune `viață 5`  
5. O rețetă nouă = **un rând nou**, nu cod nou  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(modificat)*: `rețeta (a)(na)(b)(nb)(r)(mx)(nume)` → `adaugă` în `7` liste · steag → `repetă 5` rucsac → golește listele → `rețeta` ×2

**Masă** *(2 scripturi)*: steag → `ascunde` · lume → `mergi la -224, 0` → `dacă zona = 1` `arată` `altfel` `ascunde`

**Erou** *(+5 scripturi)*  
`crafteză (nr)` → `ta`, `tb`, `pa`, `pb`, `rz` → `dacă pădure și lângă masă` → `dacă ai ambele` → `dacă sub max` → `scade ta`, `scade tb`, `adaugă rz` → `spune Ai făcut` · altfel mesajele  
`X` → `crafteză 1` · `C` → `crafteză 2` · `H` → `dacă poțiune > 0 și viață < 5` → `−1` → `viață 5`

**Creatură** *(clonă)*: clic → `hp − (1 + spadă)`

**Buton** *(Complet)*: lume → `dacă clona = 0` → `repetă lungimea r_nume`: `mergi la` → `clonă` · clonă → `spune nume` → `la infinit`: `arată` lângă masă, altfel `ascunde` · clic → `cere nr` → `fă`

**Quiz scurt (cu profesorul):**  
- De ce rețetele sunt în liste și nu în script?  
- De ce verifici maximul **înainte** să scazi resursele?  
- Ce rânduri din rucsac sunt spada și poțiunea?  
- Cum ai adăuga o rețetă nouă?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Butonul, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul.  
- Dacă ai terminat Bonusul: inventezi o **a patra** rețetă pe foaie (ce, câte, ce rezultă). La L8 jocul capătă un **scop**: o misiune pe care o termini.
