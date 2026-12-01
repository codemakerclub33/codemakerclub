# Lecția 8 — Misiunea exploratorului
### Cinci misiuni din date, un obiectiv pe ecran și un final cu medalie
**Modulul 6 · Lume de cuburi · Block 3**  
**Code Maker Club · Cube Crafter**

> Până acum puteai face orice, dar nu aveai un **scop**. Azi jocul primește o **misiune în cinci pași**: strângi lemn, faci o spadă, aduci cristale din peșteră, înfrângi creaturi și faci o poțiune. Pe ecran vezi mereu **obiectivul curent**, iar când le termini pe toate, **câștigi**.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L7 și îl **extinzi**. La sfârșit el trebuie să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei jocul are un **început** (misiunea `1`), un **mijloc** (misiunile se schimbă pe rând, cu un mesaj) și un **final**: „Ai câștigat în … secunde!”, iar cronometrul se oprește. Dacă pierzi toate viețile, jocul se termină ca la L6.  
**Minim:** variabilele `mis`, `obiectiv`, `timp`, cele **patru liste** ale misiunilor, blocul `misiune` și blocul `verifică` la Arhitect, mesajul `câștigat`. Blocul `verifică` are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Final** (un ecran de victorie cu **medalie** de aur, argint sau bronz, după timp), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi pragurile de timp.

## De ce contează
Fără un scop, un joc e doar o jucărie. **Misiunile din date** (ca rețetele de la L7 și magazinul din M5) au un avantaj: ca să schimbi jocul, **schimbi un rând** dintr-un tabel, nu scrii cod. Un singur bloc, `verifică`, citește misiunea curentă și decide dacă s-a îndeplinit: fie că ai **destule resurse** într-un rând al rucsacului, fie că ai **învins destule creaturi**. Aceeași idee e în orice joc cu **sarcini**: o listă de condiții, o poziție curentă și o regulă care o împinge înainte.

**În clasă:** variabilele pentru toate personajele sunt cele de la L7 și noile **`mis`** (misiunea curentă), **`obiectiv`** (textul de pe ecran) și **`timp`** (secunde de joc). Listele pentru toate: `lume`, `rucsac`, cele `7` de la L7 și **cele patru noi**: `m_text`, `m_k`, `m_x`, `m_n`. Variabila `val` este **doar pentru Arhitect** (lângă `zar`).

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: cele cinci misiuni într-o rundă rapidă |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a opta (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L7.)*

**Blocuri noi azi:** niciunul. Reluăm blocurile proprii cu intrări, listele, `alătură` și `stop [totul]`. Ce e nou ca **idee**: **o stare** (misiunea curentă) și **o regulă** care o schimbă când condiția e îndeplinită.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `dacă … atunci … altfel`, `așteaptă ( ) secunde`, `așteaptă până când`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `arată`, `treci la costumul` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `lungimea lui [ ]` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `<`, `>`, `=`, `+`, `−`, `alătură ( ) ( )` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește misiune (t) (k) (x) (n)`, `definește verifică` |

### 1) Misiunile sunt un tabel
1. O misiune are patru **date**, câte un rând în patru liste: `m_text` (ce scrie pe ecran), `m_k` (**felul** verificării), `m_x` (rândul din rucsac, dacă e cazul) și `m_n` (ținta: câte)
2. **Felul `1`** înseamnă „ai destule într-un rând al rucsacului” (`element (m_x) din [rucsac] ≥ m_n`). **Felul `2`** înseamnă „ai învins destule creaturi” (`învinse ≥ m_n`; atunci `m_x` nu contează, punem `0`)
3. Blocul `misiune (t) (k) (x) (n)` adaugă un rând în fiecare listă, ca `rețeta` la L7. Cele cinci misiuni: **(1)** „Strânge 6 lemn” (`1`, `1`, `6`) · **(2)** „Fă o spadă la masă” (`1`, `4`, `1`) · **(3)** „Strânge 3 cristale din peșteră” (`1`, `3`, `3`) · **(4)** „Învinge 3 creaturi” (`2`, `0`, `3`) · **(5)** „Fă o poțiune” (`1`, `5`, `1`)
4. La steag, Arhitectul golește cele patru liste, cheamă `misiune` de cinci ori și pune `mis` pe `1` și `timp` pe `0`

**Încearcă tu — tabelul (4 min)**  
- [ ] Apeși steagul: fiecare din cele patru liste are exact `5` rânduri  
- [ ] Citești misiunea `3` din liste și o spui cu cuvinte: *(felul 1, rândul 3 din rucsac, ținta 3: trei cristale)*  
- [ ] `mis = 1`, `timp = 0`  

### 2) Blocul `verifică`
1. `verifică` se uită **doar la misiunea curentă** (`mis`). Dacă felul e `1`, `val` ia numărul din rândul `m_x` al rucsacului. Altfel, `val` ia `învinse`
2. Dacă `val` ajunge la țintă (`val > m_n − 1`), misiunea e **gata**: `modifică mis cu 1`, un sunet și „Misiune îndeplinită!” o secundă
3. Un script la `lume` repetă la infinit, **cât mai sunt misiuni** (`mis < lungimea lui [m_text] + 1`): pune textul misiunii în variabila `obiectiv`, cheamă `verifică`, așteaptă o jumătate de secundă
4. Variabila `obiectiv` o lași **vizibilă pe scenă**: asta e „ghidul” jucătorului, fără alt personaj

**Încearcă tu — verificarea (5 min)**  
- [ ] `obiectiv` arată „Strânge 6 lemn”  
- [ ] Setezi de mână rândul `1` din rucsac pe `6`: apare „Misiune îndeplinită!” și `obiectiv` trece la misiunea `2`  
- [ ] Setezi `învinse` pe `3` când ești la misiunea `4`: trece la `5`  

### 3) Câștigul
1. Un alt script la `lume` **așteaptă până când `mis` depășește numărul de misiuni** (`mis > lungimea lui [m_text]`), setează `obiectiv` pe „Gata!” și difuzează `câștigat`
2. La `câștigat`, Arhitectul spune **„Ai câștigat în (timp) secunde!”** (cu `alătură`) trei secunde și apoi `stop [totul]`
3. **Cronometrul:** la sfârșitul scriptului de steag, un `la infinit` care **așteaptă o secundă** și `modifică timp cu 1`. Se oprește odată cu `stop [totul]`
4. **Două finaluri** acum: pierdut (L6) și câștigat. Fiecare cu mesajul lui și cu oprirea jocului

**Încearcă tu — finalul (4–5 min)**  
- [ ] Setezi `mis` pe `6` (peste ultima misiune): apare „Gata!” și mesajul de câștig cu timpul  
- [ ] După mesaj nu mai merge nimic *(joc oprit)*  
- [ ] Steag din nou: totul de la capăt, `timp = 0`, `mis = 1`  

### 4) O rundă întreagă
1. Joci **cap-coadă**: lemn, spadă la masă, cristale din peșteră, creaturi noaptea, poțiune la masă
2. Observi unde **se blochează** jucătorul (e prea greu? prea ușor?) și ajustezi **numerele din tabel**: `6`, `3`, `3`, … Asta e „echilibrul” jocului și îl faci **fără cod nou**
3. Un coleg joacă **fără ajutorul tău** o rundă: trebuie să înțeleagă ce are de făcut doar din `obiectiv`

**Încearcă tu — runda (5 min)**  
- [ ] Ai terminat cele cinci misiuni într-o rundă  
- [ ] Un coleg a înțeles ce să facă doar citind `obiectiv`  
- [ ] Ai schimbat cel puțin **un număr** din tabel (de exemplu `6` lemn → `4`) și ai văzut diferența  

---

## Greșeli frecvente
1. **Misiunea nu trece niciodată** — `verifică` citește rândul greșit (`m_x`), sau condiția e `>` cu `m_n` în loc de `m_n − 1`.  
2. **Trece imediat, fără să faci nimic** — `val` e comparat cu o țintă prea mică, sau `învinse` nu e pus pe `0` la steag.  
3. **Sare peste mai multe misiuni dintr-odată** — `verifică` e chemat de mai multe ori pe tur, sau lipsește `așteaptă 0.5`. Într-un tur trebuie **o singură** verificare.  
4. **Eroare la „element” după ultima misiune** — lipsește `dacă (mis < lungimea lui [m_text] + 1)` în scriptul care pune `obiectiv`.  
5. **Nu apare mesajul de câștig** — scriptul `așteaptă până când mis > lungimea lui [m_text]` lipsește, sau nu difuzează `câștigat`.  
6. **Timpul nu se oprește** — `stop [totul]` lipsește la `câștigat`.  
7. **Timpul nu pornește de la `0`** — `setează timp la 0` lipsește la steag.  
8. **Rândurile tabelului nu se potrivesc** — una din cele patru liste are alt număr de rânduri.  
9. **Obiectivul nu se vede** — variabila `obiectiv` nu e bifată pe scenă.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a opta
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — cele `4` liste + `misiune` · `verifică` · `obiectiv` pe scenă · `câștigat` cu timp și oprire · pierdut ca la L6 · un coleg joacă fără ajutor · restart la steag |
| **Complet (ținta orei)** | Minim + **Final** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L7.  
**Variabile noi, pentru toate:** `mis`, `obiectiv`, `timp` (lasă `obiectiv` și `timp` bifate pe scenă). **Liste noi, pentru toate:** `m_text`, `m_k`, `m_x`, `m_n` (pot rămâne ascunse). **Pe Arhitect:** `val`, **doar pentru acest personaj**, și un sunet scurt de succes din bibliotecă.  
La Complet adaugi `Final`: un personaj cu **trei costume** (`aur`, `argint`, `bronz`: medalii mari, de circa `120` de pași, cu un text desenat în ele).

- [ ] Variabilele `mis`, `obiectiv`, `timp`, cele `4` liste, `val` și sunetul  

### Pasul 2 — Misiuni, verificare și câștig *(Minim)*
Ordinea e un **model**: poți schimba textul și numerele.

**Arhitect**: blocul `misiune`, nou:

<span style="color:#FF6680;font-weight:700">definește misiune (t) (k) (x) (n)</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(t)` <span style="color:#FF8C1A;font-weight:700">la [m_text]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(k)` <span style="color:#FF8C1A;font-weight:700">la [m_k]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(x)` <span style="color:#FF8C1A;font-weight:700">la [m_x]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `(n)` <span style="color:#FF8C1A;font-weight:700">la [m_n]</span>  

Blocul `verifică`:

<span style="color:#FF6680;font-weight:700">definește verifică</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (mis) din [m_k])</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează val la</span> `(element (element (mis) din [m_x]) din [rucsac])`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează val la</span> `(învinse)`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(val)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">((element (mis) din [m_n]) − 1)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică mis cu</span> `1`  
↳ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[succes]`  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Misiune îndeplinită!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

La scriptul de steag al Arhitectului adaugi, **după** liniile cu rețetele, și apoi, **la sfârșit**, cronometrul:

<span style="color:#FF8C1A;font-weight:700">șterge tot din [m_text]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [m_k]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [m_x]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [m_n]</span>  
<span style="color:#FF6680;font-weight:700">misiune</span> `Strânge 6 lemn` `1` `1` `6`  
<span style="color:#FF6680;font-weight:700">misiune</span> `Fă o spadă la masă` `1` `4` `1`  
<span style="color:#FF6680;font-weight:700">misiune</span> `Strânge 3 cristale din peșteră` `1` `3` `3`  
<span style="color:#FF6680;font-weight:700">misiune</span> `Învinge 3 creaturi` `2` `0` `3`  
<span style="color:#FF6680;font-weight:700">misiune</span> `Fă o poțiune` `1` `5` `1`  
<span style="color:#FF8C1A;font-weight:700">setează mis la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `0`  

*(În același script, **după** `difuzează lume`, adaugi cronometrul:)*

<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `1`  

Două scripturi noi la Arhitect, la `lume`:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(mis)</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#59C059;font-weight:700">((lungimea lui [m_text]) + 1)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează obiectiv la</span> `(element (mis) din [m_text])`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">verifică</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0.5` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(mis)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [m_text])</span> <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">setează obiectiv la</span> `Gata!`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `(alătură (alătură [Ai câștigat în ] (timp)) [ secunde!])` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop</span> `[totul]`  

- [ ] Pe scenă vezi `obiectiv` și `timp`  
- [ ] Când ai destul lemn, trece la „Fă o spadă la masă”, cu mesaj  
- [ ] Cele cinci misiuni trec pe rând, apoi apare „Ai câștigat în … secunde!”  
- [ ] La pierdut (`viață = 0`) jocul se oprește ca la L6  
- [ ] Un coleg joacă o rundă fără ajutorul tău  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** un coleg termină cele cinci misiuni doar cu ce scrie în `obiectiv`.

### Pasul 3 — Final *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Final** (≥ 12 blocuri diferite).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde | `când se dă click pe steag`, `ascunde` |
| La `câștigat` se arată **în mijloc și în față**, cu medalia potrivită după timp | `când primesc câștigat`, `mergi la x: 0 y: 0`, `mergi la stratul [în față]`, `arată` |
| Aur sub `300` de secunde, argint sub `480`, altfel bronz | `dacă (timp < 300) atunci treci la costumul 1 altfel dacă (timp < 480) treci la costumul 2 altfel treci la costumul 3` |
| Spune cât a durat | `spune (alătură [Timp: ] (timp))` |

**Tu alegi:** pragurile de timp (la început `300` și `480`). Le ajustezi după ce joci tu o rundă, ca medalia de aur să fie **grea, dar posibilă**.

- [ ] La câștig apare medalia în mijloc și rămâne vizibilă și după `stop [totul]`  
- [ ] Cu o rundă rapidă primești aur, cu una lungă bronz  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** un coleg joacă o rundă și îți spune ce medalie a luat, fără să-l ajuți.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet de final:** un sunet scurt la `câștigat`.  
- [ ] ★★★ **Provocare:** **felul `3`.** O a șasea misiune, „Construiește 4 cuburi”: o variabilă `puse`, **pentru toate**, pe care Erou o crește cu `1` la fiecare cub pus (`pune`), iar `verifică` o folosește când `m_k = 3`. Adaugi misiunea cu **un singur rând nou** la `misiune` și un `dacă` în `verifică`. Scrii singur scripturile.

## Recapitulare rapidă
1. Misiunile sunt **date**: patru liste, un rând pe misiune  
2. `mis` e misiunea curentă; `verifică` citește rândul `mis`  
3. Felul `1` = rând din rucsac, felul `2` = `învinse`  
4. Când `mis` depășește lungimea listei, se difuzează `câștigat`  
5. `stop [totul]` oprește jocul la câștig și la pierdut  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(modificat, +5 scripturi)*  
`misiune (t)(k)(x)(n)` → `adaugă` în `4` liste  
`verifică` → `dacă felul = 1` `val` din rucsac `altfel` `învinse` → `dacă val ≥ țintă` → `mis + 1` → sunet → `Misiune îndeplinită!`  
steag → golește `4` liste → `misiune` ×5 → `mis 1` → `timp 0` → … → `la infinit`: `așteaptă 1` → `timp + 1`  
lume → `la infinit`: `dacă mis ≤ nr misiuni` → `obiectiv` → `verifică` · lume → `așteaptă până mis > nr` → `Gata!` → `câștigat`  
câștigat → `spune Ai câștigat în timp` → `stop totul`

**Final** *(Complet)*: câștigat → `mergi la 0, 0` → `față` → `dacă timp < 300` `1` `altfel` `dacă < 480` `2` `altfel` `3` → `arată`

**Quiz scurt (cu profesorul):**  
- De ce misiunile sunt în liste și nu în script?  
- Ce înseamnă felul `1` și felul `2`?  
- Cum afli că ai terminat toate misiunile?  
- Ce schimbi ca să fie jocul mai ușor, fără cod nou?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Final, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul de final.  
- Dacă ai terminat Bonusul: schimbi ordinea sau numerele misiunilor și joci o rundă. La L9 pui o **ușă** jocului: **meniu Start** și **instrucțiuni**.
