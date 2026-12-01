# Lecția 5 — Două lumi
### Pădurea de la suprafață, peștera de dedesubt și un portal care te duce din una în alta
**Modulul 6 · Lume de cuburi · Block 2**  
**Code Maker Club · Cube Crafter**

> Azi jocul are **două zone**: **pădurea** (copaci și pietre) și **peștera** (multă piatră și cuburi de **cristal**). Între ele stă un **portal**: când îl atingi, harta se schimbă, fundalul se schimbă, dar **rucsacul rămâne la tine**.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L4 și îl **extinzi**. La sfârșit el trebuie să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei pornești în pădure, mergi la portalul din dreapta, intri în peșteră, spargi cristale, te întorci și tot ce ai strâns e în rucsac. Fiecare trecere face **o hartă nouă** în zona nouă, fără cuburi rămase de la cea veche.  
**Minim:** variabila `zona`, blocul `construiește (z)` la Arhitect (două feluri de hartă), mesajul `schimbă`, personajul **Portal**, fundalul care se schimbă și cubul de cristal. Arhitectul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Umbră** (în peșteră se face întuneric și vezi doar în jurul eroului), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi cât de mare e „lumina” și cât de întunecat e.

## De ce contează
Până acum harta era una singură. Un joc adevărat are **locuri diferite**, iar locurile se deosebesc prin **reguli**, nu prin cod copiat de două ori. Aici ai **un singur** script care construiește harta, dar cu o **intrare** (`z`): cu `z = 1` iese pădurea, cu `z = 2` iese peștera. Lucrăm la fel ca în M5 cu `încarcă (n)`: o variabilă (`zona`) spune unde ești, iar tot restul jocului se uită la ea.

**În clasă:** variabilele pentru toate personajele sunt `pași`, `ce`, `ales`, `ux`, `uy`, `tip`, `cap` și noua **`zona`**. Listele pentru toate sunt `lume` și `rucsac`. Variabila `zar` e **doar pentru Arhitect**. Restul variabilelor rămân ca la L4: `tx`, `ty`, `are` **doar pentru Erou**; `px`, `py`, `idx`, `lovituri`, `clona` **doar pentru Bloc**; `nr`, `clona` **doar pentru Slot**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: trecerea pădure → peșteră → pădure, cu rucsacul neatins |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a cincea (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L4.)*

**Blocuri noi azi:** niciunul. Reluăm `difuzează … și așteaptă` din M5, blocul propriu cu intrare, clonele și listele. Ce e nou ca **idee**: o variabilă de „loc” (`zona`) care schimbă regulile, și o **ordine** de mesaje la schimbarea lumii.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `difuzează … și așteaptă`, `comută fundalul la` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `dacă … atunci … altfel`, `așteaptă ( ) secunde`, `așteaptă până când`, `șterge această clonă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `treci la costumul`, `arată`, `ascunde` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, liste: `adaugă … la`, `șterge tot din` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `alege aleator între`, `<`, `=`, `−` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [Portal]?` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește construiește (z)`, `liber (n)` |

### 1) Un singur constructor, două feluri de hartă
1. Variabila `zona` spune unde ești: `1` = pădure, `2` = peșteră. La steag, Arhitectul o pune pe `1`
2. Arhitectul scoate **harta din script** și o pune într-un bloc al lui, **`construiește (z)`**. Blocul face ce făcea scriptul de steag la L1: golește lista `lume`, trage `165` de zaruri și umple lista. **Diferența:** dacă `z = 1`, folosește regulile pădurii (`1`–`7` gol, `8`–`9` copac, `10` piatră). Altfel, regulile peșterii: `1`–`4` gol, `5`–`9` piatră, `10` **cristal** *(valoarea `3`)*
3. La sfârșit blocul cheamă `liber` pentru cele `5` celule din jurul startului **și** pentru celulele `89` și `90`, unde va sta portalul (rândul din mijloc, ultimele două coloane)
4. Cubul de **cristal** are valoarea `3` în listă, deci **`lovituri = 3`**: se sparge din trei lovituri, iar `ia (costumul [număr])` îți dă direct un **cristal** (rândul `3` din rucsac)

**Încearcă tu — constructorul (4–5 min)**  
- [ ] Cu `construiește (1)` în scriptul de steag: harta e ca până acum (copaci și pietre)  
- [ ] Schimbi temporar în `construiește (2)`: harta e doar piatră și cristal, cu loc liber mai puțin  
- [ ] Cele `7` celule din jurul startului și de la portal sunt libere în **ambele** hărți  

### 2) Portalul
1. **Portal** e un personaj cu **două costume**: `1` = intrare în peșteră (gaură întunecată), `2` = ieșire (scări luminoase). La mesajul `lume` merge la `x: 224, y: 0`, trece la costumul `zona` și se arată
2. Eroul are un script nou la `lume`: **așteaptă `0.5` secunde** (ca să nu vadă portalul din prima clipă, înainte să fie mutat la start), apoi **așteaptă până când atinge Portal** și difuzează `schimbă`
3. De ce `lume` și nu steagul? La fiecare hartă nouă, `lume` pornește **din nou** toate scripturile care o ascultă. Așa eroul așteaptă portalul și în zona nouă
4. Portalul stă în rândul din mijloc, la capătul din dreapta: eroul trebuie să **traverseze** harta, spărgând ce îi iese în cale

**Încearcă tu — portalul (4 min)**  
- [ ] Portalul apare în dreapta, la mijloc, în ambele hărți  
- [ ] Costumul lui e diferit în pădure și în peșteră  
- [ ] Când ajungi la el, se întâmplă **ceva** (încă un `spune` de test: „Trec!”)  

### 3) Schimbarea lumii, în ordine
Când se primește `schimbă`, **Arhitectul** face, în ordine:
1. `setează zona la (3 − zona)` *(din `1` face `2`, din `2` face `1`)*
2. `difuzează curăță și așteaptă`: **toate** cuburile (clonele de Bloc) se șterg. Bloc ascultă `curăță` și, dacă e clonă, se șterge
3. `construiește (zona)`: lista se umple cu harta nouă
4. `difuzează lume`: Bloc desenează harta, Erou se întoarce la start, Portal își schimbă costumul, fundalul se schimbă

**Ordinea contează.** Dacă ai construi harta înainte să ștergi clonele, ar rămâne cuburi din vechea zonă, **vizibile** și **fără rând în listă** *(cuburi-fantomă, ca la L2)*. De aceea folosim `și așteaptă`: următorul pas începe **abia după** ce toate clonele au dispărut.

**Încearcă tu — trecerea (5 min)**  
- [ ] Atingi portalul: harta se schimbă, eroul e din nou în mijloc  
- [ ] Nu rămâne **niciun** cub din zona veche  
- [ ] Rucsacul **nu** se schimbă (ce ai strâns, rămâne)  
- [ ] Te întorci prin portal, iar în pădure apare o **hartă nouă**  

### 4) Cristalul și fundalul
1. **Bloc** primește al **treilea costum**: `cristal` (un pătrat de `32` × `32`, mov sau albastru deschis). Scriptul `lume` nu se schimbă: `treci la costumul (element (idx) din [lume])` știe să citească și `3`
2. **Fundalul** (Scena) are două costume: `Iarbă` (`1`) și `Peșteră` (gri închis, `2`). Un script pe Scenă: `când primesc lume` → `comută fundalul la (zona)`
3. Cristalul se strânge la fel ca restul: `ia (costumul [număr])`, cu capacitate `cap` și „Rucsac plin!”
4. Cuburile **puse** de tine (lemn și piatră) rămân și ele în listă, iar la `curăță` dispar, ca restul: **construcțiile nu trec prin portal**

**Încearcă tu — peștera (4–5 min)**  
- [ ] În peșteră fundalul e gri, în pădure verde  
- [ ] Spargi un cub de cristal din **trei** lovituri, iar rândul `3` din rucsac crește  
- [ ] Construiești ceva în pădure, treci prin portal și te întorci: construcția a dispărut *(e normal: harta e nouă)*  

---

## Greșeli frecvente
1. **Harta peșterii arată ca pădurea** — în `construiește` lipsește `dacă (z = 1) … altfel`, sau `zona` nu e dată ca intrare.  
2. **Portalul nu apare** — la `lume` lipsește `arată`, sau a rămas ascuns din pasul 1.  
3. **Eroul trece prin portal de două ori la rând** — lipsește `așteaptă 0.5 secunde` înainte de `așteaptă până când atinge Portal`.  
4. **Rămân cuburi din zona veche** — lipsește `difuzează curăță și așteaptă`, sau clonele nu ascultă `curăță`.  
5. **Apar cuburi-fantomă** — ai construit harta **înainte** de `curăță`.  
6. **Jocul rămâne blocat la schimbare** — un script de la `curăță` conține un `la infinit` (cu `și așteaptă` nu se termină).  
7. **Nu pot ajunge la portal** — lipsește `liber (89)` sau `liber (90)`, sau cubul din drum nu l-ai spart.  
8. **Cristalul are costum de piatră** — costumul `3` nu există la Bloc.  
9. **Fundalul nu se schimbă** — Scena nu are scriptul la `lume`, sau `comută fundalul la` nu primește `zona`.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a cincea
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — `zona` · `construiește (z)` cu două feluri de hartă · Portal · mesajul `schimbă` cu `curăță` · fundal diferit · cubul de cristal · rucsacul se păstrează · restart la steag |
| **Complet (ținta orei)** | Minim + **Umbră** (≥ 12 blocuri diferite), scrisă **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L4.  
**Variabilă nouă, pentru toate:** `zona`. **La Arhitect:** variabila `zar` rămâne **doar pentru el**.  
**Personaj nou:** `Portal`, cu **două costume** (`intrare` și `ieșire`, de circa `28` de pași).  
**Bloc:** un al treilea costum, `cristal`. **Scena:** al doilea fundal, `Peșteră` (gri închis).  
La Complet adaugi `Umbră`: un personaj cu **un costum**: un pătrat negru de **`960` × `720`** (de două ori scena) cu o **gaură rotundă** în mijloc (ștergi cu radiera un cerc de circa `180` de pași).

- [ ] Variabila `zona`, personajul `Portal`, costumul `cristal`, fundalul `Peșteră`  

### Pasul 2 — Constructorul, portalul și schimbarea *(Minim)*
Ordinea e un **model**: poți schimba procentele hărților.

**Arhitect**: scriptul de la steag **se scurtează**. Păstrezi `ales`, `cap`, `rucsac` din L4 și **muți** harta într-un bloc nou:

<span style="color:#FF6680;font-weight:700">definește construiește (z)</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [lume]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `165`  
↳ <span style="color:#FF8C1A;font-weight:700">setează zar la</span> `(alege aleator între 1 și 10)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(z)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `8` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `10` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `1` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `2` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `5` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(zar)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `10` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `2` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `3` <span style="color:#FF8C1A;font-weight:700">la [lume]</span>  
<span style="color:#FF6680;font-weight:700">liber</span> `83`  
<span style="color:#FF6680;font-weight:700">liber</span> `82`  
<span style="color:#FF6680;font-weight:700">liber</span> `84`  
<span style="color:#FF6680;font-weight:700">liber</span> `68`  
<span style="color:#FF6680;font-weight:700">liber</span> `98`  
<span style="color:#FF6680;font-weight:700">liber</span> `89`  
<span style="color:#FF6680;font-weight:700">liber</span> `90`  

Scriptul de steag al Arhitectului devine:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [rucsac]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [rucsac]</span>  
<span style="color:#FF8C1A;font-weight:700">setează cap la</span> `9`  
<span style="color:#FF8C1A;font-weight:700">setează ales la</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează zona la</span> `1`  
<span style="color:#FF6680;font-weight:700">construiește</span> `1`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  

Și un script nou, pentru schimbare:

<span style="color:#E6A800;font-weight:700">când primesc</span> `schimbă`  
<span style="color:#FF8C1A;font-weight:700">setează zona la</span> `(3 − (zona))`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `curăță` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#FF6680;font-weight:700">construiește</span> `(zona)`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `lume`  

**Bloc**: un script nou, `curăță`:

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(clona)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Portal** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `224` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">treci la costumul</span> `(zona)`  
<span style="color:#9966FF;font-weight:700">arată</span>  

**Erou** primește un script nou:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `0.5` secunde  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Portal]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `schimbă`  

**Scena** primește un script:

<span style="color:#E6A800;font-weight:700">când primesc</span> `lume`  
<span style="color:#E6A800;font-weight:700">comută fundalul la</span> `(zona)`  

- [ ] Pornești în pădure, cu fundalul verde, și vezi portalul în dreapta  
- [ ] Atingi portalul: apare peștera (piatră mult, cristale, fundal gri), eroul e la start  
- [ ] Spargi un cristal din 3 lovituri, rucsacul crește  
- [ ] Te întorci: pădure nouă, rucsacul neatins  
- [ ] Steag din nou: pădure, `zona = 1`, rucsac gol  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** treci de trei ori portalul (pădure → peșteră → pădure) și de fiecare dată harta e curată și rucsacul nu se pierde.

### Pasul 3 — Umbră *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Umbra, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Umbră** (≥ 12 blocuri diferite).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde | `când se dă click pe steag`, `ascunde` |
| La mesajul `lume` apare **doar în peșteră** (`zona = 2`) și urmărește eroul | `când primesc lume`, `dacă (zona = 2) atunci arată altfel ascunde`, `la infinit` |
| Stă tot timpul centrată pe erou, **în față**, puțin transparentă | `mergi la [Erou]`, `mergi la stratul [în față]`, `setează efectul [fantomă] la 20` |

**Tu alegi:** cât de transparentă e umbra (`0` e negru complet) și cât de mare e gaura.  
**Atenție:** Umbra e în față și **prinde clicurile** pe partea neagră: nu poți sparge ce nu vezi. Slotul (L4) rămâne vizibil prin umbra transparentă.

- [ ] În pădure nu se vede umbra  
- [ ] În peșteră vezi doar în jurul eroului și poți sparge doar acolo  
- [ ] Revii în pădure: umbra dispare  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** găsești un cristal în peșteră într-o zonă pe care nu o vedeai înainte de a te apropia.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet la trecere:** un sunet scurt la `schimbă`.  
- [ ] ★★★ **Provocare:** **harta care se ține minte.** Două liste, `mem_1` și `mem_2`. Înainte de `curăță`, Arhitectul **copiază** `lume` în lista zonei de unde pleci; la întoarcere, dacă lista zonei noi nu e goală, **o copiază înapoi** în `lume` în loc să construiască una nouă. Scrii singur scripturile *(ai nevoie de `repetă (lungimea lui [lume])` și `element ( ) din`)*.

## Recapitulare rapidă
1. `zona` spune unde ești (`1` pădure, `2` peșteră); toți se uită la ea  
2. `construiește (z)` e un singur bloc cu intrare, două feluri de hartă  
3. Portalul: Erou `atinge [Portal]` → `schimbă`  
4. Ordinea: `zona` → `curăță` și așteaptă → `construiește` → `lume`  
5. Cristalul e `3` în listă (3 lovituri) și `3` în rucsac  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(3 scripturi)*  
`construiește (z)` → golește → `repetă 165`: `dacă z = 1` pădure `altfel` peșteră → `liber` ×7  
steag → `rucsac` → `cap` → `ales` → `zona 1` → `construiește 1` → `lume`  
schimbă → `zona 3 − zona` → `curăță` și așteaptă → `construiește zona` → `lume`

**Bloc**: `curăță` → `dacă clona = 1` → `șterge`

**Portal** *(2 scripturi)*: steag → `ascunde` · lume → `mergi la 224, 0` → `costum zona` → `arată`

**Erou**: lume → `așteaptă 0.5` → `așteaptă până atinge Portal` → `schimbă`

**Scena**: lume → `comută fundalul la zona`

**Umbră** *(Complet)*: lume → `dacă zona = 2` `arată` `altfel` `ascunde` → `la infinit`: `mergi la Erou` → `față`

**Quiz scurt (cu profesorul):**  
- De ce `construiește` are intrarea `z`?  
- De ce `curăță` se așteaptă înainte de `construiește`?  
- De ce Erou așteaptă `0.5` secunde?  
- Ce se întâmplă cu construcțiile tale la trecere?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Umbra, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul.  
- Dacă ai terminat Bonusul: schimbi procentele peșterii (mai mult loc liber, mai multe cristale) și vezi cum se schimbă jocul. La L6 vin **creaturile**, iar eroul primește **viață**.
