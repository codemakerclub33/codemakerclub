# Lecția 6 — Cafeneaua pisicilor
### Pisicile intră pe rând, comandă o băutură, iar tu le servești înainte să plece supărate
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci un joc de **cafenea**: clienți-pisici apar la 3 mese, fiecare cere altă băutură și are răbdare puțină. Tu alegi masa, apoi apeși băutura potrivită și primești monede. Câștigi la **100 de monede**, pierzi dacă **3 pisici pleacă supărate**.  
> Proiect: **„Cafeneaua pisicilor”** · fișier: `Prenume_Nume_M4_L6` (ex. `Ana_Pop_M4_L6`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o cafenea care merge: pisicile vin singure la mesele libere, fiecare cu comanda ei și cu răbdarea ei, iar tu le servești cu butoanele. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Barista, Clientul (cu clone), Cafea, Lapte și Ceai, cu **2 liste** (`meniu` și `mese`). Clientul are cel puțin **10 blocuri diferite** și 3 variabile private.  
**Ținta orei (Complet):** personajele 6 și 7 (Depozitul și Ceasul), scrise **după o schemă**, cu o listă `stoc` și cu cel puțin **12 blocuri diferite** pe Depozit. Tu alegi cât costă să umpli depozitul și ce faci când se termină o băutură.

## De ce contează
Un joc de gestiune are mai multe lucruri care se întâmplă în același timp: clienți noi, răbdare care scade, stocuri care se golesc. Le ții sub control cu **liste** (cine stă la ce masă, ce e pe meniu), cu **clone** (fiecare client are viața lui) și cu **variabile private** (răbdarea unuia nu o schimbă pe a altuia). Mai ai și **decizii**: pe cine servești întâi?

**În clasă:** variabilele pentru toate personajele sunt `monede`, `plecate`, `masa_aleasă`, `servit` și `pauză`. Variabilele `masa`, `comanda` și `răbdare` sunt **doar pentru Client**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + ce ține minte fiecare listă |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Cafeneaua pisicilor” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M3.)*

**Blocuri noi azi:** niciunul. Reluăm listele și clonele din M3 și blocul propriu cu intrare din M2.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#FFAB19;font-weight:700">Control</span> | `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `la infinit`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `adaugă ( ) la [listă]`, `șterge tot din [listă]`, `înlocuiește item ( ) din [listă] cu ( )`, `element ( ) din [listă]`, variabile private |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `arată`, `ascunde`, `setează efectul [culoare] la` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `cronometru`, `resetează cronometru` |
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe acest personaj`, `când primesc`, `difuzează` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `și`, `sau`, `( ) = ( )`, `( ) > ( )`, `alege aleator între ( ) și ( )` |

### 1) Meniul, mesele și clientul nou
1. Lista `meniu` ține cele 3 băuturi: `cafea`, `lapte`, `ceai`. Lista `mese` ține 3 numere: `0` masa e liberă, `1` e ocupată
2. La steag le pui în ordine: `șterge tot din [meniu]`, apoi 3 × `adaugă`, la fel pentru `mese` (3 zerouri)
3. Clientul-model alege o masă la întâmplare: `setează masa la (alege aleator între 1 și 3)`. Dacă `element (masa) din [mese]` e `0`, pune acolo `1` și **creează o clonă**
4. Între clienți așteaptă `pauză` secunde (la început `5`)

**Încearcă tu — clientul nou (4–5 min)**  
- [ ] La steag, lista `meniu` are exact 3 elemente, iar `mese` are 3 zerouri  
- [ ] Apare o pisică la una dintre cele 3 mese  
- [ ] Două pisici nu stau niciodată la aceeași masă  

### 2) Comanda și răbdarea
1. Fiecare clonă își alege **comanda**: `setează comanda la (element (alege aleator între 1 și 3) din [meniu])`, apoi **spune** ce vrea, 2 secunde
2. Culoarea o schimbi la întâmplare cu `setează efectul [culoare] la (alege aleator între 0 și 100)`: pisicile arată diferit
3. `răbdare` pornește de la `10` și scade cu 1 în fiecare secundă: `repetă până când răbdare < 1`
4. Dacă răbdarea ajunge la `0`, pisica pleacă supărată: `plecate` crește cu 1, masa se eliberează (`înlocuiește … cu 0`) și clona dispare

**Încearcă tu — răbdarea (4–5 min)**  
- [ ] Fiecare pisică spune o comandă, iar două pisici pot cere lucruri diferite  
- [ ] Dacă nu faci nimic, după 10 secunde pisica pleacă și `plecate` crește cu 1  
- [ ] Masa ei devine liberă și poate veni altă pisică  

### 3) Alegi masa și servești
1. Faci **click pe pisică**: `masa_aleasă` ia numărul mesei ei și pisica **repetă comanda** (ca să nu uiți ce a cerut)
2. Faci click pe un buton (Cafea, Lapte sau Ceai). Butonul folosește un **bloc propriu** `dă (ce)`: pune `servit` pe băutura lui și **difuzează** `servește`
3. Fiecare clonă primește mesajul. Dacă e **masa aleasă** și `servit = comanda`, primești monede (**10** dacă a mai avut răbdare peste 5, altfel **5**), masa se eliberează și clona dispare
4. Dacă e masa aleasă, dar băutura e greșită, răbdarea scade cu 3 și pisica spune „Nu asta!”

**Încearcă tu — servirea (4–5 min)**  
- [ ] Click pe pisică → ea repetă comanda  
- [ ] Butonul corect → `monede` crește și pisica pleacă mulțumită  
- [ ] Butonul greșit → pisica spune „Nu asta!” și pleacă mai repede  

### 4) Final și restart
1. Barista conduce jocul: **repetă până când** `monede > 99` **sau** `plecate > 2`
2. Apoi difuzează `final` (clonele dispar) și `câștigat` sau `pierdut`, spune un mesaj și oprește totul
3. La steag toate variabilele și listele se reiau de la zero
4. Ai grijă la **textele băuturilor**: `cafea` din `meniu` și `cafea` din buton trebuie să fie **identice**

**Încearcă tu — finalul (3–4 min)**  
- [ ] Setezi `monede` pe `100` și apare „Cafeneaua e plină de clienți fericiți!”  
- [ ] Setezi `plecate` pe `3` și apare „Prea mulți clienți supărați!”  
- [ ] Steag din nou → variabilele sunt `0`, iar listele sunt resetate  

---

## Greșeli frecvente
1. **Două pisici la aceeași masă** — lipsește verificarea `element masa din mese = 0` sau nu pui `1` când ocupi masa.  
2. **Nimeni nu mai vine** — masa nu se eliberează (`înlocuiește … cu 0`) când pisica pleacă sau e servită.  
3. **Toate pisicile cer același lucru** — `comanda` e „pentru toate personajele”. Fă-o doar pentru Client.  
4. **Toate pisicile stau pe aceeași masă** — `masa` e „pentru toate personajele”.  
5. **Lista `meniu` crește la fiecare joc** — lipsește `șterge tot din [meniu]` la steag.  
6. **Băutura corectă nu merge** — textele diferă (`Cafea` și `cafea`).  
7. **Pisica nu se vede** — modelul e ascuns, iar clona nu are `arată`.  
8. **Servești mereu altă masă** — nu ai făcut click pe pisică înainte de buton.  
9. **Jocul nu se oprește** — Barista nu are `stop [totul]` după mesaj.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L6`, nu un fișier vechi.  

---

## De făcut azi — „Cafeneaua pisicilor”
Salvat: `Prenume_Nume_M4_L6`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, Barista, Clientul cu clone, 3 butoane · listele `meniu` și `mese` · răbdare · servire corectă și greșită · final câștigat sau pierdut · restart la steag |
| **Complet (ținta orei)** | Minim + **Depozitul** (lista `stoc`, ≥ 12 blocuri diferite) + **Ceasul** (ora de vârf), scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** un decor de interior sau unul desenat de tine, cu **3 mese** (dreptunghiuri maro) la `x: -150`, `x: 0` și `x: 150`. Îl redenumești `Cafenea`.  
**Personajele:** `Barista` (un personaj-om, de exemplu `Casey`), `Client` (o pisică din bibliotecă, de exemplu `Cat`), și trei butoane `Cafea`, `Lapte` și `Ceai`. Fiecare buton îl desenezi tu: un dreptunghi cu unealta **Dreptunghi** și cuvântul scris cu **Text** (`cafea`, `lapte`, `ceai`, cu litere mici, exact ca în meniu). Pe butonul `Cafea` adaugi în tab-ul **Sunete** un sunet scurt (de exemplu `Pop`) și îl copiezi și la celelalte.  
**Variabilele:** `monede`, `plecate`, `masa_aleasă`, `servit` și `pauză`, toate **pentru toate personajele**. Pe Client adaugi `masa`, `comanda` și `răbdare`, **doar pentru acest personaj**. **Listele:** `meniu` și `mese`, pentru toate personajele.

- [ ] Decorul `Cafenea` cu 3 mese  
- [ ] Personajele `Barista`, `Client`, `Cafea`, `Lapte` și `Ceai`  
- [ ] Variabilele (5 pentru toate, 3 doar pe Client) și listele `meniu` și `mese`  

### Pasul 2 — Barista și butoanele *(Minim)*
Ordinea e un **model**: poți schimba textele, numerele și pozițiile.

**Barista** conduce jocul. Are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">schimbă decorul la</span> `[Cafenea]`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-190` <span style="color:#4C97FF;font-weight:700">y:</span> `60`  
<span style="color:#FF8C1A;font-weight:700">setează monede la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează plecate la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează masa_aleasă la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează servit la</span> `[ ]`  
<span style="color:#FF8C1A;font-weight:700">setează pauză la</span> `5`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [meniu]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `cafea` <span style="color:#FF8C1A;font-weight:700">la [meniu]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `lapte` <span style="color:#FF8C1A;font-weight:700">la [meniu]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `ceai` <span style="color:#FF8C1A;font-weight:700">la [meniu]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [mese]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [mese]</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Servește clienții! Click pe pisică, apoi pe băutură.` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(monede)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(plecate)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,2` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(monede)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `pierdut`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Cafeneaua e plină de clienți fericiți!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Prea mulți clienți supărați!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

**Butonul Cafea** are 2 scripturi plus blocul propriu. La **Lapte** și la **Ceai** copiezi scripturile și schimbi textul și poziția (`x: 0`, respectiv `x: 120`):

<span style="color:#FF6680;font-weight:700">definește dă (ce)</span>  
<span style="color:#FF8C1A;font-weight:700">setează servit la</span> <span style="color:#FF6680;font-weight:700">(ce)</span>  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `servește`  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `50` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-120` <span style="color:#4C97FF;font-weight:700">y:</span> `-130`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FF6680;font-weight:700">dă</span> `cafea`  

- [ ] Cele 3 butoane stau jos și se văd  
- [ ] Un click pe buton pune în `servit` exact cuvântul lui (îl vezi bifând `servit`)  
- [ ] Barista spune regulile la start  
- [ ] Steag din nou → `meniu` are 3 elemente, `mese` are 3 zerouri  

### Pasul 3 — Clientul *(Minim)*
**Clientul** are 7 scripturi. Primul ascunde modelul, al doilea aduce clienții:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `2` secunde  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează masa la</span> `(alege aleator între 1 și 3)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#FF8C1A;font-weight:700">din [mese]</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#FF8C1A;font-weight:700">din [mese] cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> <span style="color:#FF8C1A;font-weight:700">(pauză)</span> secunde  

Clona se așază la masă, își alege comanda și o spune:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `((masa - 2) * 150)` <span style="color:#4C97FF;font-weight:700">y:</span> `-10`  
<span style="color:#9966FF;font-weight:700">setează efectul [culoare] la</span> `(alege aleator între 0 și 100)`  
<span style="color:#FF8C1A;font-weight:700">setează comanda la</span> `(element (alege aleator între 1 și 3) din [meniu])`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> <span style="color:#FF8C1A;font-weight:700">(comanda)</span> <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  

Răbdarea scade, iar la zero pisica pleacă:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FF8C1A;font-weight:700">setează răbdare la</span> `10`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(răbdare)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secundă  
↳ <span style="color:#FF8C1A;font-weight:700">modifică răbdare cu</span> `-1`  
<span style="color:#FF8C1A;font-weight:700">modifică plecate cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#FF8C1A;font-weight:700">din [mese] cu</span> `0`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

Click pe pisică alege masa și repetă comanda:

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FF8C1A;font-weight:700">setează masa_aleasă la</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span>  
<span style="color:#9966FF;font-weight:700">spune</span> <span style="color:#FF8C1A;font-weight:700">(comanda)</span> <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  

Servirea:

<span style="color:#E6A800;font-weight:700">când primesc</span> `servește`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(masa_aleasă)</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(servit)</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">(comanda)</span> <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(răbdare)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `5` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică monede cu</span> `10`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică monede cu</span> `5`  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#FF8C1A;font-weight:700">din [mese] cu</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează masa_aleasă la</span> `0`  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `plătit`  
↳ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(masa_aleasă)</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">(masa)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică răbdare cu</span> `-3`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Nu asta!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secundă  

Iar la sfârșit clonele dispar:

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

- [ ] Apare o pisică la o masă liberă, după 2 secunde, apoi alta la 5 secunde  
- [ ] Fiecare pisică spune ce vrea, iar culorile diferă  
- [ ] Click pe pisică → repetă comanda; click pe băutura corectă → `monede` crește, pisica pleacă  
- [ ] Băutură greșită → „Nu asta!”  
- [ ] Dacă aștepți 10 secunde, pisica pleacă și `plecate` crește  
- [ ] La `monede` peste `99` sau `plecate` peste `2` jocul se termină  
- [ ] Steag din nou → totul de la zero  
- [ ] Salvat: `Prenume_Nume_M4_L6`  

**→ Minim când:** joci un joc întreg, de la prima pisică până la un final (câștigat sau pierdut), iar steagul verde pornește mereu un joc curat.

### Pasul 4 — Depozitul și Ceasul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Depozitul** (≥ 12 blocuri diferite): un personaj pe care îl desenezi cu **Dreptunghi** și textul `depozit`. Lista `stoc` are 3 numere, câte unul pentru fiecare băutură din `meniu`.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag golește lista `stoc` și pune `5` pentru fiecare băutură, apoi o arată pe scenă | `șterge tot din [stoc]`, `repetă 3`, `adaugă 5 la [stoc]`, bifezi lista |
| După fiecare servire reușită scade stocul băuturii servite | `când primesc plătit`, `nr. elementului (servit) în [meniu]`, `înlocuiește item … din [stoc] cu (element … − 1)` |
| Când o băutură ajunge la `0`, Depozitul spune care s-a terminat | `dacă element … din [stoc] = 0`, `spune` |
| Click pe Depozit: plătești `10` monede și umpli din nou toate băuturile | `când se dă click pe acest personaj`, `dacă monede > 9`, `modifică monede cu -10`, `înlocuiește item` |

**În butoane** adaugi o condiție în blocul `dă (ce)`: dacă `element … din [stoc]` e `0`, butonul nu mai servește.

**Ceasul** (≥ 8 blocuri): afișează timpul și grăbește jocul.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag pornește cronometrul | `resetează cronometru` |
| Din 30 în 30 de secunde, de 3 ori, clienții vin mai repede și Ceasul anunță „Ora de vârf!” | `repetă 3`, `așteaptă 30`, `modifică pauză cu -1`, `spune` |

**Tu alegi:** cât costă umplerea depozitului, dacă o faci des sau rar și pe cine servești primul.

- [ ] Fiecare servire scade stocul băuturii, iar la `0` butonul nu mai merge  
- [ ] Click pe Depozit costă monede și umple din nou stocul  
- [ ] La 30, 60 și 90 de secunde clienții vin mai repede  
- [ ] Steag din nou → stocul e `5` peste tot, iar `pauză` e `5`  
- [ ] Salvat din nou: `Prenume_Nume_M4_L6`  

**Gata Complet când:** joci un joc întreg în care ai umplut depozitul cel puțin o dată și ai trecut de prima „Oră de vârf”.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Clientul VIP:** din când în când apare o pisică aurie. Are răbdare mai mică (`6`), dar plătește `20` de monede.  
- [ ] ★★★ **Provocare:** **comandă dublă.** Un client cere **două** băuturi. Trebuie să le servești pe amândouă, în orice ordine, înainte să plece. Scrii singur scripturile.

## Recapitulare rapidă
1. `meniu` și `mese` sunt **liste**: ce se vinde și care mese sunt ocupate  
2. Clientul-model face **clone**; fiecare clonă își are propria `masa`, `comanda` și `răbdare`  
3. Alegi masa cu click pe pisică, apoi apeși băutura: blocul `dă (ce)` trimite `servește`  
4. Dacă masa e aleasă **și** `servit = comanda`, primești monede  
5. Jocul se termină la `monede > 99` **sau** `plecate > 2`  
6. Nume: **`Prenume_Nume_M4_L6`**  

## Schema pe scurt *(pe foaie)*

**Barista** *(3 scripturi)*  
la steag → variabile pe 0 → `șterge tot` + `adaugă` pentru `meniu` și `mese` → `spune` → `repetă până când monede > 99 sau plecate > 2` → `final` → `dacă` câștigat `altfel` pierdut → `stop`  
câștigat → `spune` · pierdut → `spune`

**Buton (Cafea / Lapte / Ceai)** *(3 scripturi)*  
definește dă (ce) → `servit = ce` → sunet → `difuzează servește`  
la steag → `mărimea` → `mergi la` → `arată`  
click → `dă cafea` (sau `lapte`, `ceai`)

**Client** *(7 scripturi)*  
la steag → `ascunde` · la steag → `așteaptă 2` → `la infinit`: `masa aleator` → `dacă mese[masa] = 0` → `1` + `clonă` → `așteaptă pauză`  
clonă → `mergi la masă` → `efect culoare` → `comanda` → `răbdare 10` → `arată` → `spune`  
clonă → `repetă până când răbdare < 1`: `așteaptă 1`, `răbdare − 1` → `plecate + 1` → `mese[masa] = 0` → `șterge`  
click → `masa_aleasă = masa` → `spune comanda`  
servește → `dacă masa_aleasă = masa și servit = comanda` → `monede` (+10 sau +5) → `mese[masa] = 0` → `plătit` → `șterge` · `altfel` → `răbdare − 3` + `spune`  
final → `șterge`

**Depozit** *(Complet)*: `stoc` 5·5·5 → `plătit` → scade stocul → `0` spune → click: `−10 monede`, umple  
**Ceas** *(Complet)*: `cronometru` → la 30 s, 60 s, 90 s `pauză − 1` → „Ora de vârf!”

**Quiz scurt (cu profesorul):**  
- Ce înseamnă `1` în lista `mese`?  
- De ce `masa` și `comanda` sunt private?  
- De ce apeși întâi pe pisică și apoi pe băutură?  
- Când se oprește jocul?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Depozitul sau Ceasul, în același `Prenume_Nume_M4_L6`.  
- Dacă ai Complet: faci Bonusul cu clientul VIP.  
- Dacă ai terminat Bonusul: schimbi cafeneaua într-o pizzerie sau o înghețatărie (alt meniu, alte personaje) și păstrezi aceleași scripturi.
