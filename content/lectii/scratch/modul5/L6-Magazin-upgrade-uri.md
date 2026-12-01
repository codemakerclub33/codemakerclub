# Lecția 6 — Magazin și upgrade-uri
### Strângi monede în 4 runde, cumperi upgrade-uri între runde, iar magazinul se construiește singur din liste
**Modulul 5 · Reguli de joc · Block 2**  
**Code Maker Club · Maestru de jocuri**

> Azi faci un joc cu **4 runde de câte 20 de secunde**: din cer cad monede, tu le prinzi într-un coș. Între runde se deschide un **magazin** unde cumperi **upgrade-uri permanente**: coș mai rapid, rundă mai lungă, monede mai valoroase. Trebuie să strângi **150 de monede** în total.  
> Proiect: **„Colectorul de monede”** · fișier: `Prenume_Nume_M5_L6` (ex. `Ana_Pop_M5_L6`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci tot jocul: patru runde, un magazin între ele, upgrade-uri care chiar schimbă cum joci (viteza, timpul, valoarea monedelor) și un final cu câștig sau pierdere. Cu steagul verde, jocul pornește mereu de la zero.  
**Minim:** Erou (coșul), Monedă (clone), Buton (butoane de magazin făcute din **clone**, câte unul pe fiecare produs din **liste**), Gata și Arbitrul, cu **două blocuri proprii** (`aplică` și `cumpără (nr)`). Arbitrul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 6 și 7 (Negustorul și Bomba) și **un produs nou**, `Scut`, adăugat doar în liste. Scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Bombă. Tu alegi prețurile și cât scade reducerea.

## De ce contează
Într-un magazin de joc, **lucrurile de vândut sunt date**: nume, preț, câte ai cumpărat. Dacă le pui în liste, **butoanele se construiesc singure**: pentru un produs nou adaugi doar un rând în fiecare listă, fără script nou. **Upgrade-urile** nu sunt scripturi separate, ci **numere** (câte ai cumpărat din fiecare), pe care blocul `aplică` le transformă în viteză, timp și valoare. Iar **prețul crește** cu fiecare cumpărare, așa că alegerile contează.

**În clasă:** variabilele pentru toate personajele sunt `monede`, `total`, `runda`, `timp`, `timp_runda`, `viteza_e`, `valoare`, `preț_c`, `ales` și `magazin_deschis`. Variabila `nr` este **doar pentru Buton**. Variabila `vm` este **doar pentru Monedă**. Listele `produs`, `pret` și `cumparat` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: o rundă, apoi magazinul |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Colectorul de monede” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4.)*

**Blocuri noi azi:** niciunul. Reluăm clonele cu variabilă privată, listele (inclusiv `înlocuiește item`) și blocurile proprii. Ce e nou e **ideea**: un magazin construit din date.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]`, `stop [celelalte scripturi din personaj]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția y` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `înlocuiește item ( ) din [ ] cu`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) < ( )`, `( ) > ( )`, `( ) = ( )`, `( ) + ( )`, `( ) * ( )`, `( ) / ( )`, `alege aleator între`, `alătură ( ) ( )` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |

### 1) Datele magazinului și upgrade-urile
1. Trei liste, câte **3 rânduri** (câte unul pe produs): `produs` ține **numele** (`Viteză`, `Timp`, `Valoare`), `pret` ține **prețul de bază** (`10`, `12`, `15`) și `cumparat` ține **de câte ori** ai cumpărat produsul (la început `0`, `0`, `0`)
2. **Prețul curent** crește cu fiecare cumpărare: `(element (nr) din [pret]) * (1 + (element (nr) din [cumparat]))`. Dacă `Timp` costă `12` și ai cumpărat-o o dată, următoarea costă `24`
3. Blocul tău, `aplică`, transformă numerele din `cumparat` în efecte: `viteza_e = 4 + (element 1 din cumparat * 2)`, `timp_runda = 20 + (element 2 din cumparat * 5)` și `valoare = 1 + (element 3 din cumparat)`. Îl chemi **la începutul fiecărei runde** și **după fiecare cumpărare**
4. Cel mult **3** nivele pe produs: la al patrulea, magazinul spune „Maxim!”

**Încearcă tu — datele (4–5 min)**  
- [ ] `produs`, `pret` și `cumparat` au câte **3** rânduri, bifate pe scenă  
- [ ] Setezi temporar `cumparat` rândul `2` pe `1` și calculezi prețul `Timp`: `24`  
- [ ] Apeși blocul `aplică`: `timp_runda` e `25`, iar `viteza_e` și `valoare` rămân `4` și `1`  

### 2) Runda: coșul și monedele
1. **Arbitrul** pune `timp` pe `timp_runda`, difuzează `runda` și numără înapoi: **repetă până când `timp < 1`**: așteaptă `1` secundă, `timp` scade cu `1`. Apoi difuzează `sfârșit`
2. **Coșul** (Erou) merge stânga–dreapta cu `viteza_e` pași. La `sfârșit` își oprește scripturile
3. **Monedă** (modelul), cât `timp` nu e sub `1`: alege dacă moneda e **normală** (`vm = 1`) sau, o dată din 6, **aurie** (`vm = 5`, costumul `auriu`), merge sus, într-un loc aleatoriu, face o clonă și așteaptă `0,7` secunde. `vm` e variabilă **privată**: clona copiază valoarea
4. **Clona** cade (`y` scade cu `4`). Dacă **atinge Erou**, `monede` și `total` cresc cu `(vm * valoare)`, pornește un sunet și clona dispare. Dacă ajunge jos, dispare. La `sfârșit`, dispare

**Încearcă tu — runda (4–5 min)**  
- [ ] Cad monede, mai multe normale și câte una aurie din când în când  
- [ ] Coșul prinde monedele: `monede` și `total` cresc (cu `1` sau `5`)  
- [ ] La `0` secunde cad doar cele deja în aer, iar la `sfârșit` dispar toate  

### 3) Magazinul din liste
1. La `magazin`, **Butonul-model** trece prin toate rândurile din `produs`: pentru fiecare **face o clonă** la `x = (nr − ((lungimea lui produs + 1) / 2)) * 130`, pe linie. `nr` e **variabilă privată**: fiecare clonă ține rândul ei
2. Fiecare clonă își scrie **eticheta** (blocul tău, `etichetă`): `spune (alătură (alătură (element nr din produs) [: ]) (prețul curent))`
3. Click pe clonă: `ales` ia valoarea lui `nr` și se difuzează `cumpără`. Arbitrul răspunde cu blocul tău, `cumpără (nr)`: calculează prețul; dacă `monede` nu ajung, spune „Nu ai destule monede!”; dacă produsul are deja `3`, spune „Maxim!”; altfel scade prețul din `monede`, **înlocuiește** `cumparat` cu valoarea `+ 1`, cheamă `aplică` și difuzează `actualizează` (butoanele își rescriu prețurile)
4. Butonul **Gata** apare la `magazin`; la click pune `magazin_deschis` pe `0`, difuzează `închide` (clonele dispar) și se ascunde

**Încearcă tu — magazinul (4–5 min)**  
- [ ] La `magazin` apar **3 butoane** pe linie, cu `Viteză: 10`, `Timp: 12`, `Valoare: 15`  
- [ ] Cumperi `Valoare` cu monede destule: `monede` scade, prețul de pe buton devine `30`  
- [ ] Fără monede destule apare „Nu ai destule monede!” și nu se întâmplă nimic  

### 4) Rundele și finalul
1. Arbitrul repetă **4 runde**: `runda` crește, `aplică`, `timp` ia `timp_runda`, `runda`, numărătoarea, `sfârșit`. După rundele `1`, `2` și `3` deschide magazinul (`magazin_deschis` `1`, `difuzează magazin`) și **așteaptă până când `magazin_deschis = 0`**
2. După a patra rundă: dacă `total > 149`, spune „Ai strâns destule monede! Ai câștigat!”; altfel „Nu ai ajuns la 150 de monede.” Apoi oprește totul
3. Steagul verde reface totul: listele se golesc și se umplu din nou, iar `monede`, `total` și `runda` pornesc de la `0`
4. Ca să te asiguri că magazinul ajută: joci o dată **fără să cumperi** și o dată **cumpărând**

**Încearcă tu — finalul (3–4 min)**  
- [ ] După runda `1` se deschide magazinul; cu **Gata** începe runda `2`  
- [ ] După runda `4` apare câștigul sau pierderea, după `total`  
- [ ] Setezi temporar `total` pe `150` și, la finalul rundei `4`, câștigi  

---

## Greșeli frecvente
1. **Butoanele nu apar** — `magazin` nu e difuzat, modelul nu face clone, sau listele sunt goale.  
2. **Butoanele sunt unul peste altul** — lipsește `nr` din formula lui `x`, sau `nr` nu crește.  
3. **Apeși un buton și se cumpără altul** — `nr` nu e „doar pentru acest personaj”, sau `ales` nu ia valoarea lui `nr`.  
4. **Cumperi fără să ai monede** — lipsește verificarea `monede < preț_c`.  
5. **Prețul de pe buton nu se schimbă** — lipsește `difuzează actualizează` după cumpărare.  
6. **Upgrade-ul nu are efect** — `aplică` nu e chemat după cumpărare sau la începutul rundei.  
7. **Runda nu se termină** — în `repetă până când timp < 1` lipsește `modifică timp cu -1`.  
8. **Jocul rămâne blocat în magazin** — **Gata** nu pune `magazin_deschis` pe `0`.  
9. **Monedele cad și după runda terminată** — lipsește `când primesc sfârșit` pe Monedă.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_L6`, nu un fișier vechi.  

---

## De făcut azi — „Colectorul de monede”
Salvat: `Prenume_Nume_M5_L6`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, 5 personaje · 3 liste · `aplică` și `cumpără (nr)` · 4 runde cu monede (clone, `vm`) · magazin cu butoane din clone · prețuri care cresc · câștig și pierdere · restart la steag |
| **Complet (ținta orei)** | Minim + **Negustorul** + **Bomba** (≥ 12 blocuri diferite) + produsul `Scut` (doar în liste), scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** unul simplu, de exterior, de exemplu `Blue Sky`, redenumit `Piața`.  
**Personajele:**
- `Erou`: **coșul**, un semicerc maro desenat de tine, la mărimea `40` %
- `Monedă`: **2 costume**, desenate de tine: `normal` (un cerc galben) și `auriu` (un cerc portocaliu, mai strălucitor), în această ordine. Adaugi sunetul `Pop`
- `Buton`: un dreptunghi mare, colorat, desenat de tine (eticheta o scrie scriptul)
- `Gata`: un dreptunghi mai mic, verde, desenat de tine
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de sus

La Complet adaugi `Negustor` (un personaj din bibliotecă, mic, în colț) și `Bombă` (un cerc negru, cu o scânteie).  
**Variabilele:** `monede`, `total`, `runda`, `timp`, `timp_runda`, `viteza_e`, `valoare`, `preț_c`, `ales` și `magazin_deschis`, **pentru toate personajele**; bifezi `monede`, `total`, `runda` și `timp`. Pe Buton adaugi `nr`, **doar pentru acest personaj**. Pe Monedă adaugi `vm`, **doar pentru acest personaj**. **Listele:** `produs`, `pret` și `cumparat`, **pentru toate personajele**, bifate.

- [ ] Decorul `Piața`  
- [ ] Personajele `Erou`, `Monedă` (2 costume în ordine, cu `Pop`), `Buton`, `Gata` și `Arbitrul`  
- [ ] Cele 10 variabile pentru toate, `nr` și `vm` private, listele `produs`, `pret` și `cumparat`  

### Pasul 2 — Arbitrul și blocurile lui *(Minim)*
Ordinea e un **model**: poți schimba numerele și textele.

**Arbitrul** are 4 scripturi. Primele două sunt **blocurile tale**:

<span style="color:#FF6680;font-weight:700">definește aplică</span>  
<span style="color:#FF8C1A;font-weight:700">setează viteza_e la</span> `(4 + ((element (1) din [cumparat]) * 2))`  
<span style="color:#FF8C1A;font-weight:700">setează timp_runda la</span> `(20 + ((element (2) din [cumparat]) * 5))`  
<span style="color:#FF8C1A;font-weight:700">setează valoare la</span> `(1 + (element (3) din [cumparat]))`  

Al doilea e blocul cu intrare:

<span style="color:#FF6680;font-weight:700">definește cumpără (nr)</span>  
<span style="color:#FF8C1A;font-weight:700">setează preț_c la</span> `((element (nr) din [pret]) * (1 + (element (nr) din [cumparat])))`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(monede)</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#FF8C1A;font-weight:700">(preț_c)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Nu ai destule monede!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span>`(element (nr) din [cumparat])` <span style="color:#59C059;font-weight:700">&gt;</span> `2` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Maxim!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică monede cu</span> `((preț_c) * -1)`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(nr)` <span style="color:#FF8C1A;font-weight:700">din [cumparat] cu</span> `((element (nr) din [cumparat]) + 1)`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">aplică</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `actualizează`  

Jocul propriu-zis:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează monede la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează total la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează runda la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează magazin_deschis la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [produs]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [pret]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [cumparat]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `Viteză` <span style="color:#FF8C1A;font-weight:700">la [produs]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `Timp` <span style="color:#FF8C1A;font-weight:700">la [produs]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `Valoare` <span style="color:#FF8C1A;font-weight:700">la [produs]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `10` <span style="color:#FF8C1A;font-weight:700">la [pret]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `12` <span style="color:#FF8C1A;font-weight:700">la [pret]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `15` <span style="color:#FF8C1A;font-weight:700">la [pret]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [cumparat]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [cumparat]</span>  
<span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [cumparat]</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-190` <span style="color:#4C97FF;font-weight:700">y:</span> `150`  
<span style="color:#9966FF;font-weight:700">spune</span> `Strânge 150 de monede în 4 runde. Cumpără upgrade-uri între runde!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">repetă</span> `4`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică runda cu</span> `1`  
↳ <span style="color:#FF6680;font-weight:700">aplică</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează timp la</span> <span style="color:#FF8C1A;font-weight:700">(timp_runda)</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `runda`  
↳ <span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `-1`  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `sfârșit`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(runda)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `4` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează magazin_deschis la</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `magazin`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(magazin_deschis)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(total)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `149` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Ai strâns destule monede! Ai câștigat!` <span style="color:#9966FF;font-weight:700">pentru</span> `4` secunde  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Nu ai ajuns la 150 de monede.` <span style="color:#9966FF;font-weight:700">pentru</span> `4` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

Și răspunsul la cumpărare:

<span style="color:#E6A800;font-weight:700">când primesc</span> `cumpără`  
<span style="color:#FF6680;font-weight:700">cumpără</span> <span style="color:#FF8C1A;font-weight:700">(ales)</span>  

- [ ] Arbitrul are blocurile `aplică` și `cumpără (nr)`  
- [ ] La steag, listele se umplu cu cele 3 produse  
- [ ] Jocul repetă 4 runde, cu magazin după rundele `1`, `2` și `3`  
- [ ] La final, câștig sau pierdere, după `total`  

### Pasul 3 — Coșul, monedele și magazinul *(Minim)*
**Erou** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `runda`  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-140`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza_e)</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `((viteza_e) * -1)`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `sfârșit`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  

**Monedă** are 4 scripturi: pornirea, modelul, clona și sfârșitul.

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `runda`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează vm la</span> `1`  
↳ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[normal]`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span>`(alege aleator între 1 și 6)` <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează vm la</span> `5`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `[auriu]`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(alege aleator între -210 și 210)` <span style="color:#4C97FF;font-weight:700">y:</span> `170`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,7` secunde  

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `-150` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `-4`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică monede cu</span> `((vm) * (valoare))`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică total cu</span> `((vm) * (valoare))`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `sfârșit`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Buton** are 7 scripturi. Mai întâi **blocul tău**, fără intrări:

<span style="color:#FF6680;font-weight:700">definește etichetă</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `(alătură (alătură (element (nr) din [produs]) [: ]) ((element (nr) din [pret]) * (1 + (element (nr) din [cumparat]))))`  

Apoi modelul, care construiește butoanele **din liste**:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `magazin`  
<span style="color:#FF8C1A;font-weight:700">setează nr la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [produs])</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(((nr) - (((lungimea lui [produs]) + 1) / 2)) * 130)` <span style="color:#4C97FF;font-weight:700">y:</span> `20`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică nr cu</span> `1`  

Clona se arată, își scrie eticheta, se vinde și dispare:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FF6680;font-weight:700">etichetă</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FF8C1A;font-weight:700">setează ales la</span> `(nr)`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `cumpără`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `actualizează`  
<span style="color:#FF6680;font-weight:700">etichetă</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `închide`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Gata** are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `magazin`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-120`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FF8C1A;font-weight:700">setează magazin_deschis la</span> `0`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `închide`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

- [ ] Cad monede normale și aurii; coșul le prinde  
- [ ] După fiecare rundă (`1`, `2`, `3`) apare magazinul cu 3 butoane și **Gata**  
- [ ] Un upgrade cumpărat scade `monede`, urcă prețul și se simte în runda următoare  
- [ ] Fără monede destule: „Nu ai destule monede!”; la al patrulea nivel: „Maxim!”  
- [ ] După runda `4`: câștig sau pierdere, după `total`  
- [ ] Steag din nou → totul pornește de la zero  
- [ ] Salvat: `Prenume_Nume_M5_L6`  

**→ Minim când:** joci toate cele 4 runde, cumperi cel puțin un upgrade și ajungi la finalul cu câștig sau pierdere, iar steagul verde pornește mereu un joc nou.

### Pasul 4 — Negustorul, Bomba și produsul `Scut` *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Produsul nou, `Scut`:** adaugi doar în liste, **fără script nou pentru butoane**: `Scut` în `produs`, `20` în `pret`, `0` în `cumparat`. Butonul apare singur, iar cele 4 butoane se așază automat pe linie.

**Negustorul** *(un reducere la întâmplare, la fiecare deschidere)*. Creezi variabila `reducere` (pentru toate personajele).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La `magazin` alege un produs la întâmplare, pentru reducere | `când primesc magazin`, `setează reducere la (alege aleator între 1 și (lungimea lui [produs]))` |
| Anunță produsul redus | `spune (alătură [Reducere la: ] (element (reducere) din [produs]))` |
| **Arbitru**, în `cumpără (nr)`: dacă `nr = reducere`, prețul se înjumătățește | după calculul lui `preț_c`: `dacă (nr = reducere) atunci`, `setează preț_c la ((preț_c) / 2)` |

**Bomba** *(≥ 12 blocuri diferite)*: cade ca monedele, dar te costă. Se oprește la `sfârșit`.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascunsă, mică | `ascunde`, `setează mărimea la` |
| La `runda`, cât `timp` nu e sub `1`, face la fiecare `3` secunde o clonă sus, într-un loc aleatoriu | `repetă până când (timp < 1)`, `mergi la x: (alege aleator …) y: 170`, `creează o clonă a [mea]`, `așteaptă 3` |
| Clona cade; dacă atinge Erou **și nu ai Scut**, pierzi `5` monede (dar nu mai puțin de `0`) | `când încep ca și clonă`, `arată`, `repetă până când (poziția y < -150)`, `modifică y cu -5`, `dacă (atinge [Erou]?) și ((element 4 din [cumparat]) < 1)`, `dacă (monede > 4) atunci modifică monede cu -5 altfel setează monede la 0`, `pornește sunetul`, `șterge această clonă` |
| La `sfârșit` dispare | `când primesc sfârșit`, `șterge această clonă` |

**Tu alegi:** prețul lui `Scut`, cât costă bomba și cât de des cade.

- [ ] Apare al 4-lea buton, `Scut`, fără niciun script nou pentru butoane  
- [ ] La fiecare deschidere a magazinului, Negustorul anunță o reducere, iar prețul respectiv e la jumătate  
- [ ] Bombele cad și te costă `5` monede; cu `Scut` cumpărat nu mai pierzi nimic  
- [ ] Steag din nou → listele au iar produsele, bombele sunt ascunse  
- [ ] Salvat din nou: `Prenume_Nume_M5_L6`  

**Gata Complet când:** joci o rundă cu bombe, cumperi `Scut` la reducere și bombele nu te mai costă monede.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Inventar pe scenă:** o listă `inventar`, în care, la fiecare cumpărare, adaugi numele produsului.  
- [ ] ★★★ **Provocare:** **vinde înapoi.** Un buton `Vinde` lângă fiecare produs, care îți dă înapoi **jumătate din preț** și scade `cumparat` cu `1`. Scrii singur scripturile.

## Recapitulare rapidă
1. Produsele sunt **date** în liste: `produs`, `pret`, `cumparat`  
2. **Butoanele** se construiesc din liste, ca **clone** cu variabila privată `nr`  
3. **Prețul curent** = preț de bază × `(1 + câte ai cumpărat)`  
4. `aplică` transformă `cumparat` în viteză, timp și valoare  
5. `cumpără (nr)` verifică monedele și maximul, scade, înlocuiește, aplică, actualizează  
6. Nume: **`Prenume_Nume_M5_L6`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(4 scripturi)*  
definește aplică → `viteza_e` → `timp_runda` → `valoare`  
definește cumpără (nr) → `preț_c` → `dacă monede < preț_c` → `spune` `altfel` `dacă cumparat > 2` → `Maxim` `altfel` `monede − preț` → `înlocuiește` → `aplică` → `actualizează`  
la steag → variabile → golește și umple listele → `spune` → `repetă 4`: `runda + 1` → `aplică` → `timp` → `runda` → `repetă până când timp < 1` → `sfârșit` → `dacă runda < 4` → magazin → `așteaptă magazin_deschis = 0` → final după `total > 149`  
cumpără → `cumpără (ales)`

**Erou** *(2 scripturi)*: runda → `mergi la` → `arată` → `la infinit`: săgeți → `x ± viteza_e` · sfârșit → `stop`  
**Monedă** *(4 scripturi)*: la steag → `ascunde` · runda → `repetă până când timp < 1`: `vm` → costum → `mergi la` → `clonă` → `așteaptă 0,7` · clonă → `cade` → `atinge Erou` → `monede + vm * valoare` → `total` → sunet → `șterge` · sfârșit → `șterge`

**Buton** *(7 scripturi)*: definește etichetă → `spune` · la steag → `ascunde` · magazin → `nr 1` → `repetă lungimea`: `mergi la x` → `clonă` → `nr + 1` · clonă → `arată` → `etichetă` · click → `ales nr` → `cumpără` · actualizează → `etichetă` · închide → `șterge`  
**Gata** *(3 scripturi)*: la steag → `ascunde` · magazin → `arată` · click → `magazin_deschis 0` → `închide` → `ascunde`

**Negustor** *(Complet)*: magazin → `reducere` la întâmplare → `spune`  
**Bombă** *(Complet)*: runda → `repetă până când timp < 1`: clonă la 3 s · clonă → `cade` → `dacă atinge Erou și element 4 < 1` → `monede − 5`

**Quiz scurt (cu profesorul):**  
- De ce butoanele se fac din liste, nu din sprite-uri separate?  
- De ce `nr` e variabilă privată?  
- Cum crește prețul unui produs?  
- Ce face `aplică`, și când îl chemi?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Negustorul, Bomba și produsul `Scut`, în același `Prenume_Nume_M5_L6`.  
- Dacă ai Complet: faci Bonusul cu inventarul.  
- Dacă ai terminat Bonusul: adaugi un al 5-lea produs, `Magnet` (monedele cad mai încet), doar în liste și în `aplică`.
