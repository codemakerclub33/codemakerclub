# Lecția 9 — Meniu, ajutor și restart
### Ușa jocului: ecran Start, ghid de taste și o pornire curată de fiecare dată
**Modulul 6 · Lume de cuburi · Block 3**  
**Code Maker Club · Cube Crafter**

> Până acum jocul **începe în mijlocul lumii**, imediat ce apeși steagul. Azi îi pui o **ușă**: un ecran de **Start** cu titlul jocului, un buton care pornește aventura și un **ghid** cu tastele. Cine joacă prima dată înțelege ce are de făcut **fără tine alături**.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L8 și îl **extinzi**. Fiecare apăsare pe steag trebuie să te ducă **înapoi la meniu**, cu totul resetat.

---

## Obiectiv
La finalul orei apeși steagul și vezi **meniul**. Lumea nu merge până nu apeși **Start**. După Start jocul merge ca până acum, iar un coleg îl pornește **singur**.  
**Minim:** variabila `stare`, personajele `Panou` (ecranul de meniu) și `Start` (butonul), scriptul de steag al Arhitectului modificat și mesajele `meniu` și `start_joc`. Personajul `Start` are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Ghid** (un buton `?` care deschide și închide panoul cu tastele), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu scrii textul ghidului.

## De ce contează
Un joc fără meniu pare neterminat: începe când nu ești pregătit și nu spune ce taste are. **Meniul** e o **stare** a jocului: „încă nu a început” (`stare = 0`) și „merge” (`stare = 1`). Restul jocului **așteaptă** până când starea se schimbă. Aceeași idee e în fiecare joc pe care îl cunoști: ecran de titlu, buton **Play**, apoi nivelul. **Ghidul** înlocuiește explicațiile tale de la prezentarea de la L10.

**În clasă:** variabila nouă **`stare`** e **pentru toate** personajele (`0` = meniu, `1` = joc). Mesajele noi: **`meniu`** și **`start_joc`**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: steag → meniu → Start → joc |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a noua (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#5CB1D1;font-weight:700">Senzori</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L8.)*

**Blocuri noi azi:** `ascunde variabila`, `arată variabila`, `ascunde lista`, `arată lista` (capitolul <span style="color:#FF8C1A;font-weight:700">Variabile</span>), ca să ascunzi **monitoarele** de pe scenă în meniu. Ce e nou ca **idee**: o **stare** care ține lumea „în așteptare” și un **strat** (`Panou`) care acoperă tot până la Start.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când primesc`, `difuzează`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `așteaptă până când`, `la infinit`, `dacă … atunci … altfel`, `așteaptă ( ) secunde` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `treci la costumul`, `mergi la stratul [în față]`, `setează efectul [luminozitate]` |
| <span style="color:#5CB1D1;font-weight:700">Senzori</span> | `atinge [cursorul mouse-ului]`, `costumul [număr]` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `ascunde variabila [ ]`, `arată variabila [ ]`, `ascunde lista [ ]`, `arată lista [ ]` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `=` |

### 1) Starea jocului
1. Variabila `stare` are două valori: `0` înseamnă „suntem în meniu”, `1` înseamnă „jocul merge”
2. **Arhitectul** o pune pe `0` **chiar la începutul** scriptului de steag. Așa, o rulare veche (în care ai apăsat Start) nu strică următoarea
3. La **sfârșitul** aceluiași script (în locul lui `difuzează lume`) pui trei blocuri: `difuzează meniu`, `așteaptă până când stare = 1`, `difuzează lume`. Lumea se **construiește** în spatele meniului, dar **pornește** abia după Start
4. Cronometrul de la L8 stă **după** `difuzează lume`, deci începe să numere abia după Start

**Încearcă tu — starea (4 min)**  
- [ ] Apeși steagul: pe scenă `stare = 0`  
- [ ] Setezi de mână `stare` pe `1`: lumea pornește *(creaturile, cronometrul)*  
- [ ] Steag din nou: `stare = 0`, lumea așteaptă  

### 2) Panoul și butonul Start
1. **`Panou`** e un personaj cu **un singur costum**, mare cât scena (`480 × 360`), cu titlul „Cube Crafter” și o culoare de fundal. Stă **în față** și acoperă totul: lumea, Erou, creaturile
2. **`Start`** e un buton mare (de exemplu `160 × 60`, cu textul „START” desenat), cu **un singur costum**. Un efect de **luminozitate** îl face să „răspundă” când treci cu mouse-ul
3. Când se dă click pe `Start`: `stare` devine `1`, butonul se ascunde, se difuzează `start_joc`. Panoul se ascunde la `start_joc`
4. **Monitoarele** (`viață`, `timp`, `rucsac`…) stau mereu **deasupra** personajelor, deci panoul **nu le acoperă**. Le ascunzi cu blocuri: Arhitectul le ascunde la `meniu` și le arată la `start_joc`
5. **Ordinea straturilor:** panoul trebuie să fie **sub** buton, dar **peste** lume. Soluția: la `meniu`, panoul merge „în față” **imediat**, iar butonul **așteaptă o clipă** și apoi merge și el „în față”

**Încearcă tu — butonul (5 min)**  
- [ ] La steag vezi titlul și butonul, **nimic altceva** din lume *(nici contoarele de pe scenă)*  
- [ ] Treci cu mouse-ul peste buton: se luminează  
- [ ] Click pe Start: panoul și butonul dispar, lumea se vede și merge  

### 3) Ghidul
1. Un jucător nou nu știe tastele. **Ghidul** e un buton mic `?` în colț (costumul `1`). La click el se **transformă** într-un panou mare cu tastele (costumul `2`), în mijloc și în față
2. Un nou click pe panou îl face la loc buton mic. Un singur personaj, **două costume**, un `dacă … altfel` care alege după **costumul curent**
3. Ghidul se vede **doar în meniu**: apare la `meniu`, dispare la `start_joc`
4. Textul panoului: săgeți = mers · click = spargi · `E` = pui · `1` / `2` / `3` = alegi blocul · `X`, `C`, `H` = crafteză · obiectivul e scris în colț

**Încearcă tu — ghidul (4 min)** *(pe foaie, înainte să desenezi)*  
- [ ] Scrii **toate** tastele jocului tău, câte una pe rând  
- [ ] Nici una nu lipsește *(verifici scripturile Erou și Cursor)*  
- [ ] Textul încape în patru-cinci rânduri scurte  

### 4) Restart curat
1. Un joc bun poate fi **pornit de câte ori vrei**. Fiecare apăsare pe steag trebuie să aducă **totul** la început: meniu, `viață = 5`, `învinse = 0`, `timp = 0`, `mis = 1`, rucsacul pe `0`, zona `1`
2. Cele mai multe sunt deja setate la steag, din L4–L8. **Verifici** dacă n-ai uitat nimic: joci, câștigi, apeși steagul și te uiți la **fiecare** valoare
3. Un coleg joacă **fără ajutorul tău**: deschide jocul, apasă steagul și trebuie să ajungă singur în joc, citind doar meniul

**Încearcă tu — restartul (5 min)**  
- [ ] Joci puțin (strângi lemn, pierzi o viață), apoi steag: meniu, `viață = 5`, rucsacul gol  
- [ ] Ai câștigat odată și după steag ai din nou `mis = 1` și `timp = 0`  
- [ ] Un coleg a pornit jocul **singur**, fără întrebări  

---

## Greșeli frecvente
1. **Lumea merge în spatele meniului** — lipsește `așteaptă până când stare = 1`, sau a rămas `difuzează lume` mai sus în script.  
2. **Meniul nu mai apare la a doua rulare** — `stare` nu e pusă pe `0` **la începutul** scriptului de steag.  
3. **Butonul Start e sub panou** — lipsește `așteaptă 0.1` înainte de `mergi la stratul [în față]` la buton. Nu-l poți apăsa.  
4. **Panoul rămâne după Start** — lipsește `ascunde` în scriptul `când primesc start_joc` al panoului.  
5. **Start nu face nimic** — `stare` e pusă pe `1`, dar variabila nu e **pentru toate personajele**, sau lipsește `difuzează start_joc`.  
6. **Butonul rămâne vizibil după Start** — lipsește `ascunde` în scriptul de click.  
7. **Ghidul nu se închide** — `dacă … altfel` compară cu `costumul [număr] = 1`, dar în `altfel` lipsește `treci la costumul 1`.  
8. **Ghidul se vede în timpul jocului** — lipsește `ascunde` la `start_joc`. Contoarele nu apar în joc: lipsește `arată variabila` la `start_joc`.  
9. **După restart rămân resurse** — rucsacul sau `învinse` nu sunt resetate la steag.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a noua
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — `stare` · `Panou` · `Start` · steagul Arhitectului cu `meniu` și `start_joc` · restart curat · un coleg pornește jocul singur |
| **Complet (ținta orei)** | Minim + **Ghid** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L8.  
**Variabilă nouă, pentru toate:** `stare` (o poți ascunde de pe scenă).  
**Personaje noi:** `Panou`: un costum, `480 × 360`, fundal întunecat și titlul „Cube Crafter”; `Start`: un buton cu textul „START”. La Complet adaugi `Ghid`: **două costume** (`1` = un `?` mic, `2` = panoul cu tastele, mare).  
Din biblioteca de sunete alegi unul scurt pentru buton.

- [ ] Variabila `stare`, personajele `Panou` și `Start`, sunetul  

### Pasul 2 — Meniu și Start *(Minim)*
Ordinea e un **model**: poți schimba culori, texte și poziții.

**Arhitect** — modifici scriptul de steag: **prima linie** devine `setează stare la 0`, iar **ultimul `difuzează lume`** este înlocuit cu trei blocuri (cronometrul de la L8 rămâne după ele).

<span style="color:#E6A800;font-weight:700">când se dă click pe steag</span>  
<span style="color:#FF8C1A;font-weight:700">setează stare la</span> `0`  
`… (tot ce aveai până acum) …`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `meniu`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(stare)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  
`… (cronometrul de la L8, neschimbat) …`  

Încă două scripturi la **Arhitect**, pentru monitoare *(ascunzi variabilele și lista bifate pe scenă; aici `viață`, `învinse`, `timp`, `obiectiv` și `rucsac`)*:

<span style="color:#E6A800;font-weight:700">când primesc</span> `meniu`  
<span style="color:#FF8C1A;font-weight:700">ascunde variabila</span> `[viață]`  
<span style="color:#FF8C1A;font-weight:700">ascunde variabila</span> `[învinse]`  
<span style="color:#FF8C1A;font-weight:700">ascunde variabila</span> `[timp]`  
<span style="color:#FF8C1A;font-weight:700">ascunde variabila</span> `[obiectiv]`  
<span style="color:#FF8C1A;font-weight:700">ascunde lista</span> `[rucsac]`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `start_joc`  
<span style="color:#FF8C1A;font-weight:700">arată variabila</span> `[viață]`  
<span style="color:#FF8C1A;font-weight:700">arată variabila</span> `[învinse]`  
<span style="color:#FF8C1A;font-weight:700">arată variabila</span> `[timp]`  
<span style="color:#FF8C1A;font-weight:700">arată variabila</span> `[obiectiv]`  
<span style="color:#FF8C1A;font-weight:700">arată lista</span> `[rucsac]`  

**Panou**:

<span style="color:#E6A800;font-weight:700">când se dă click pe steag</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `meniu`  
<span style="color:#9966FF;font-weight:700">mergi la stratul</span> `[în față]`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `start_joc`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

**Start** (butonul):

<span style="color:#E6A800;font-weight:700">când se dă click pe steag</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-60`  
<span style="color:#9966FF;font-weight:700">treci la costumul</span> `1`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `meniu`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `0.1` secunde  
<span style="color:#9966FF;font-weight:700">mergi la stratul</span> `[în față]`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">(atinge [cursorul mouse-ului]?)</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul</span> `[luminozitate]` <span style="color:#9966FF;font-weight:700">la</span> `25`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul</span> `[luminozitate]` <span style="color:#9966FF;font-weight:700">la</span> `0`  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[pop]`  
<span style="color:#FF8C1A;font-weight:700">setează stare la</span> `1`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `start_joc`  

- [ ] Steag: apare meniul, nimic din lume nu se vede  
- [ ] Butonul se luminează sub mouse  
- [ ] Click pe Start: meniul dispare, lumea pornește, cronometrul începe de la `0`  
- [ ] Steag din nou: din nou meniul, `viață = 5`, rucsac gol  
- [ ] Un coleg pornește jocul **singur**  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** un coleg care n-a văzut jocul ajunge în el doar apăsând steagul și Start.

### Pasul 3 — Ghid *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Ghid** (≥ 12 blocuri diferite).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde | `când se dă click pe steag`, `ascunde` |
| La `meniu` apare ca `?` mic, în colțul de jos | `când primesc meniu`, `așteaptă 0.1`, `treci la costumul 1`, `mergi la x: 200 y: -150`, `mergi la stratul [în față]`, `arată` |
| La click: dacă e mic, devine panou mare în mijloc; altfel revine mic în colț | `când se dă click pe acest personaj`, `dacă (costumul [număr] = 1) atunci … altfel …`, `treci la costumul`, `mergi la x: y:`, `mergi la stratul [în față]` |
| La `start_joc` dispare | `când primesc start_joc`, `ascunde` |

**Tu alegi:** textul de pe panou, culorile, locul butonului `?`.

- [ ] În meniu apare `?` în colț  
- [ ] Click: panoul mare cu **toate** tastele; click din nou: revine `?`  
- [ ] După Start, ghidul dispare și nu mai poate fi apăsat  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** un coleg joacă o rundă folosind **doar** ghidul pentru taste.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Muzică:** o melodie scurtă care se aude în meniu *(`redă sunetul până la capăt` într-un `la infinit`, oprită la `start_joc` cu `oprește toate sunetele`)*.  
- [ ] ★★★ **Provocare:** **pauză cu tasta `P`.** O variabilă `pauză`, **pentru toate**, care se schimbă între `0` și `1` la fiecare apăsare de `P`. Pune `așteaptă până când pauză = 0` în **buclele care mișcă lucruri** (Erou, creaturile, cronometrul). Scrii singur scripturile și testezi: în pauză nu se mișcă nimic, iar jocul continuă exact de unde a rămas.

## Recapitulare rapidă
1. Meniul e o **stare**: `stare = 0` înseamnă că jocul așteaptă  
2. Arhitectul construiește lumea, difuzează `meniu` și **așteaptă** până când `stare = 1`  
3. Butonul Start pune `stare` pe `1` și difuzează `start_joc`  
4. `Panou` acoperă totul cu `mergi la stratul [în față]`; butonul așteaptă o clipă și urcă deasupra  
5. Ghidul e un singur personaj cu două costume și un `dacă … altfel`  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(modificat)*  
steag → `stare 0` → … (ca la L8) … → `difuzează meniu` → `așteaptă până stare = 1` → `difuzează lume` → cronometru

**Panou**: steag → `mergi la 0, 0` → `arată` · `meniu` → `în față` → `arată` · `start_joc` → `ascunde`

**Start**: steag → `mergi la 0, −60` → `costum 1` → `arată` · `meniu` → `așteaptă 0.1` → `în față` → `arată` → `la infinit`: `dacă atinge mouse` `luminozitate 25` `altfel` `0` · click → sunet → `stare 1` → `ascunde` → `start_joc`

**Ghid** *(Complet)*: steag → `ascunde` · `meniu` → `costum 1` → colț → `în față` → `arată` · click → `dacă costum = 1` panou mare `altfel` mic · `start_joc` → `ascunde`

**Quiz scurt (cu profesorul):**  
- Ce înseamnă `stare = 0` și `stare = 1`?  
- De ce lumea se construiește **înainte** de Start?  
- De ce butonul așteaptă `0.1` secunde înainte să urce în față?  
- Ce trebuie resetat la steag ca restartul să fie curat?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Ghidul, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu muzica.  
- Dacă ai terminat Bonusul: adaugi un al doilea buton „Joc nou” pe ecranul de final. La L10 faci **finisările** și **prezentarea** jocului: sunete, un **record** și insigna **Cube Crafter**.
