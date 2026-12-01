# Lecția 8 — Proiectul mare: inamici și nivele
### Peștera are acum 3 nivele din liste, inamici din clone și vieți, iar totul se încarcă singur de la un nivel la altul
**Modulul 5 · Reguli de joc · Block 3 · Fir L7→L10**  
**Code Maker Club · Maestru de jocuri**

> Continui proiectul din L7. Azi ai **3 nivele** care se încarcă din **liste**, **inamici făcuți din clone** (spinii, apoi liliecii) și **vieți**: dacă le pierzi pe toate, jocul se termină.  
> Fișier: `Prenume_Nume_M5_Proiect` (**același** ca la L7, nu faci unul nou)  
> Ai nevoie de **foaia de design** din L7, în special de cele `3` lucruri scrise pentru L8.

---

## Obiectiv
La finalul orei joci **trei nivele la rând**: fiecare cu altă hartă, alt țel și alți inamici, încărcate de același cod din liste. Atins un spin, pierzi o viață; la `0` vieți jocul se termină, iar la țelul din nivelul `3` câștigi. Cu steagul verde, jocul pornește mereu de la zero.  
**Minim:** Erou, Teren, Platformă, Țel, Arbitrul și **Spin**, cu blocul propriu `încarcă (n)`. Datele a trei nivele (platforme, țeluri, spini) stau în **liste**. Arbitrul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul 7, **Liliacul**, făcut din clone, **după o schemă**, cu cel puțin **12 blocuri diferite**, plus **două rânduri** noi la Erou. Tu alegi unde zboară liliecii.

## De ce contează
La L7 harta se calcula cu o formulă, deci avea **un singur nivel**. Aici nivelele sunt **date**: coordonatele lor stau în liste, iar **același cod** construiește oricare nivel. Pentru un nivel nou adaugi rânduri în liste, fără script nou. Inamicii sunt **clone**: un singur model, mulți spini sau lilieci, fiecare cu **variabilele lui private**. Iar viețile și imunitatea de o secundă fac jocul **corect**: o greșeală nu te scoate imediat din joc.

**În clasă:** variabilele pentru toate personajele sunt `scor`, `timp`, `vieți`, `nivel` și `nivel_gata`. Pe Erou, `viteza_y`, `pe_sol` și `imun` sunt **doar pentru acest personaj**. Pe Platformă și Spin, `i` e **doar pentru acest personaj**. La Complet, pe Liliac adaugi `i`, `x0` și `dir`, **doar pentru acest personaj**. Listele `plat_x`, `plat_y`, `plat_start`, `tel_x`, `tel_y`, `s_nivel` și `s_x` (și, la Complet, `l_nivel`, `l_x`, `l_y`) sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: 3 nivele, spini, vieți |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Peștera Cristalelor”, nivele și inamici (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare, notele pentru L9 |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4 și în L1–L7.)*

**Blocuri noi azi:** niciunul. Reiei listele „pe rânduri” din L4, clonele cu variabile private din L3 și imunitatea din L1. Ce e nou e **cum le legi** într-un singur joc.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `difuzează … și așteaptă` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]`, `stop [celelalte scripturi din personaj]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția x` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `element ( ) din`, `lungimea lui`, `adaugă … la` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) < ( )`, `( ) > ( )`, `( ) = ( )`, `( ) + ( )`, `( ) − ( )`, `( ) * ( )`, `<și>`, `<sau>` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `setează efectul [culoare] la`, `anulează efectele grafice` |

### 1) Nivelele sunt date
1. Platformele tuturor nivelelor stau în **aceleași două liste**, `plat_x` și `plat_y`, una după alta. O a treia listă, `plat_start`, spune **de la ce rând începe fiecare nivel**: `1`, `6`, `11`, iar un ultim rând, `16`, marchează sfârșitul
2. Nivelul `n` are platformele de la rândul `(element n din plat_start)` până înainte de `(element n+1 din plat_start)`. Cu `n = 2`: rândurile `6` până la `10`
3. Țelurile stau în `tel_x` și `tel_y` (un rând pe nivel). Spinii stau în `s_nivel` și `s_x`: pe fiecare rând scrii **al câtelea nivel** e spinul și **unde** stă
4. Listele **nu se golesc** la steag: le tastezi o dată, pe scenă, și rămân în proiect

**Încearcă tu — datele (5 min)**  
- [ ] `plat_x` și `plat_y` au câte `15` rânduri, iar `plat_start` are `4` (`1`, `6`, `11`, `16`)  
- [ ] `tel_x` și `tel_y` au câte `3` rânduri, iar `s_nivel` și `s_x` au câte `5`  
- [ ] Alegi nivelul `2`: știi (din `plat_start`) că platformele lui sunt rândurile `6` până la `10`  

### 2) Încărcarea unui nivel
1. Blocul tău, `încarcă (n)`, pune `nivel` pe `n`, apoi **curăță** nivelul vechi (`difuzează curăță și așteaptă`), **construiește** pe cel nou (`difuzează nivel și așteaptă`), pune `nivel_gata` pe `0` și **dă drumul** jocului (`difuzează joacă`)
2. Cine construiește ceva **răspunde la `nivel`**: Platformă pune clone pe rândurile nivelului, Spin la fel, Țel se mută la `tel_x`, `tel_y`, iar Erou se întoarce la start
3. Cine are clone **le șterge la `curăță`**. Eroul se ascunde și își oprește scripturile (nu cade în gol între nivele)
4. **Atenție:** `difuzează … și așteaptă` ar rămâne blocat dacă răspunsul ar avea un `la infinit`. De aceea scripturile de la `nivel` și `curăță` sunt **scurte**, iar buclele infinite pornesc abia la `joacă`

**Încearcă tu — nivelele (5 min)**  
- [ ] Nivelul `1` apare cu cele `5` platforme și cu țelul, iar eroul stă la start  
- [ ] Apeși steagul: nu rămâne nimic din nivelul precedent (nici platforme, nici spini în plus)  
- [ ] Setezi temporar `nivel_gata` pe `1` după ce pornește nivelul `1`: apare nivelul `2`, cu altă hartă  

### 3) Inamici din clone, scriși din liste
1. **Spin**: la `nivel`, parcurge rândurile din `s_nivel`. **Doar** la cele cu `nivel` curent, merge la `x = element i din s_x`, `y = −127` și face o clonă. Clonele se arată și rămân pe loc
2. **Imunitate:** o variabilă privată `imun` pe Erou. Dacă atinge un spin și `imun = 0`: `imun = 1`, `vieți − 1`, săritură mică (`viteza_y = 9`), efectul `culoare` pus la `100`, așteaptă `1` secundă, `anulează efectele grafice`, `imun = 0`
3. La `0` vieți, Arbitrul oprește jocul. Fără `imun`, atingerea unui spin ar scădea vieți **zeci de ori într-o secundă**
4. La Complet, **liliecii** sunt tot clone, dar **se mișcă**: fiecare ține în variabile private **de unde pornește** (`x0`) și **încotro merge** (`dir`)

**Încearcă tu — spinii (4–5 min)**  
- [ ] Nivelul `1` are un spin pe podea; nivelul `2`, doi; nivelul `3`, doi  
- [ ] Atingi un spin: `vieți` scade cu `1` o singură dată, iar eroul sare puțin și își schimbă culoarea o secundă  
- [ ] Mai atingi un spin în aceea secundă: nu se întâmplă nimic  

### 4) Vieți, nivele și final
1. Arbitrul repetă `3` nivele: `încarcă (nivel + 1)`, apoi **așteaptă până când `nivel_gata = 1` sau `vieți < 1`**
2. Dacă `vieți < 1`: spune „Ai rămas fără vieți!” și oprește totul. Dacă a terminat și al treilea nivel: „Ai străbătut peștera! Ai câștigat!”
3. **Țelul** setează `nivel_gata` pe `1` când îl atinge eroul. Cronometrul de la L7 merge mai departe, cu `120` de secunde pentru toate nivelele
4. Steagul verde oprește tot și refă `vieți = 3`, `nivel = 0` și `timp = 120`

**Încearcă tu — finalul (4 min)**  
- [ ] Treci cele `3` nivele (poți pune temporar `nivel_gata` pe `1`): apare „Ai străbătut peștera!”  
- [ ] Pierzi toate cele `3` vieți: apare „Ai rămas fără vieți!” și jocul se oprește  
- [ ] Steag din nou → `vieți` e `3`, `nivel` e `1`, eroul la start  

---

## Greșeli frecvente
1. **Platformele nivelului nou apar peste cele vechi** — lipsește `difuzează curăță și așteaptă` sau clonele n-au `când primesc curăță`.  
2. **Toate nivelele arată la fel** — `plat_start` greșit, sau `repetă` nu folosește `(element (nivel + 1) din plat_start) − (element (nivel) din plat_start)`.  
3. **Jocul rămâne blocat la încărcare** — un script de la `nivel` sau `curăță` are `la infinit` (cu `și așteaptă` nu se termină niciodată).  
4. **Eroul cade în gol între nivele** — la `curăță` nu își oprește celelalte scripturi.  
5. **Pierzi toate viețile dintr-o atingere** — lipsește `imun`: `vieți − 1` se repetă la fiecare repetare.  
6. **Spinii stau în aer sau sub podea** — `y` greșit la clonă: pe podea e `−127`.  
7. **Spinii apar din alt nivel** — lipsește `dacă (element i din s_nivel) = nivel` în buclă.  
8. **Țelul nu schimbă nivelul** — nu setează `nivel_gata` pe `1`, sau Arbitrul nu așteaptă `nivel_gata = 1`.  
9. **Nivelele nu ajung la `3`** — `repetă 3` lipsește, sau `încarcă` primește mereu `1` în loc de `(nivel + 1)`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_Proiect`, același ca la L7.  

---

## De făcut azi — „Peștera Cristalelor”, nivele și inamici
Salvat: `Prenume_Nume_M5_Proiect`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — datele în liste · `încarcă (n)` · `3` nivele de la platforme și țeluri din liste · spini din clone · `vieți` și `imun` · câștig și pierdere · restart la steag |
| **Complet (ținta orei)** | Minim + **Liliacul** (≥ 12 blocuri diferite), scris **după schemă**, plus **două rânduri** noi la Erou |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea din L7 *(Minim)*
Pornești de la `Prenume_Nume_M5_Proiect`. Schimbi **câteva lucruri**:
- Toate scripturile care porneau cu `când primesc platforme` (la `Erou` și `Țel`) pornesc acum la **`când primesc joacă`** (în Pasul 2 și 3 le primești gata scrise)
- La `Platformă`, scriptul de la `start` **îl înlocuiești** cu cel de azi (nu mai folosește formula din L7)
- La `Arbitru`, scripturile de la `câștigat` și cronometrul se **înlocuiesc** cu cele de azi
- La `Țel`, scriptul de la steag **doar ascunde** țelul (îl mută și îl arată scriptul de la `nivel`)
- Dacă ai făcut `Cristalul` la L7: **pune-l în pauză** (șterge-i scriptul de la `platforme`). Revine la L9
- Dacă ai făcut `Meniul Start` la L7: **lași** `difuzează start` pe `Start` și îl scoți din scriptul de la steag al Arbitrului

**Personaje noi:** `Spin`, un triunghi roșu, mic, desenat de tine. La Complet, la sfârșit: `Liliac`.  
**Variabile noi:** `nivel` și `nivel_gata`, **pentru toate personajele**; bifezi `nivel` și `vieți`. Pe Erou adaugi `imun`, **doar pentru acest personaj**. Pe Spin adaugi `i`, **doar pentru acest personaj**.  
**Liste noi:** `plat_start`, `tel_x`, `tel_y`, `s_nivel` și `s_x`, **pentru toate personajele**, bifate. (`plat_x` și `plat_y` le ai din L7.)

**Datele nivelelor** *(le tastezi pe scenă: la fiecare listă apeși `+` din colțul monitorului și scrii câte un rând)*:

| Listă | Rândurile, în ordine |
|-------|----------------------|
| `plat_x` | `-200`, `-100`, `0`, `100`, `200` · `-200`, `-100`, `0`, `-100`, `0` · `-200`, `-110`, `-20`, `70`, `160` |
| `plat_y` | `-80`, `-35`, `10`, `55`, `100` · `-80`, `-35`, `10`, `55`, `100` · `-80`, `-35`, `10`, `55`, `100` |
| `plat_start` | `1`, `6`, `11`, `16` |
| `tel_x` | `200`, `0`, `160` |
| `tel_y` | `125`, `125`, `125` |
| `s_nivel` | `1`, `2`, `2`, `3`, `3` |
| `s_x` | `40`, `-60`, `80`, `-150`, `100` |

*(`plat_x` și `plat_y` sunt **câte o singură listă de `15` rânduri**: cele `3` grupuri de mai sus sunt doar nivelele `1`, `2` și `3`, scrise unul după altul. La `plat_y` cele trei grupuri sunt la fel; la `plat_x`, nivelul `2` merge în zigzag.)*

- [ ] Decorul și personajele din L7, plus `Spin`  
- [ ] Variabilele `nivel`, `nivel_gata` (pentru toate), `imun` (pe Erou) și `i` (pe Spin)  
- [ ] Listele cu datele de mai sus: `plat_x` (`15`), `plat_y` (`15`), `plat_start` (`4`), `tel_x` și `tel_y` (`3`), `s_nivel` și `s_x` (`5`)  

### Pasul 2 — Arbitrul, Platformă și Țel *(Minim)*
Ordinea e un **model**: poți schimba pozițiile și numerele.

**Arbitrul** are 4 scripturi. Primul este **blocul tău**, cu intrare:

<span style="color:#FF6680;font-weight:700">definește încarcă (n)</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> <span style="color:#FF8C1A;font-weight:700">(n)</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `curăță` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `nivel` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `0`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `joacă`  

Al doilea pregătește jocul:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `120`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-190` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#9966FF;font-weight:700">spune</span> `Săgeți: mergi · Spațiu: sari · Atenție la spini!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `start`  

Al treilea e jocul propriu-zis:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF6680;font-weight:700">încarcă</span> `((nivel) + 1)`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(nivel_gata)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">sau</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Ai rămas fără vieți!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">stop [totul]</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai străbătut peștera! Ai câștigat!` <span style="color:#9966FF;font-weight:700">pentru</span> `4` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

Al patrulea e cronometrul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `-1`  
<span style="color:#9966FF;font-weight:700">spune</span> `Timpul a expirat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

**Platformă** are 4 scripturi. Primul o ascunde la steag:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

Al doilea construiește **nivelul curent** din liste:

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `(element (nivel) din [plat_start])`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `((element ((nivel) + 1) din [plat_start]) - (element (nivel) din [plat_start]))`  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [plat_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (i) din [plat_y])`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  

Clona se arată și dispare la `curăță`:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

**Țel** are 4 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (nivel) din [tel_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (nivel) din [tel_y])`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `joacă`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `1`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

- [ ] Arbitrul are blocul `încarcă (n)` și patru scripturi  
- [ ] Platformă construiește nivelul curent din liste și își șterge clonele la `curăță`  
- [ ] Țelul se mută la fiecare nivel în locul din `tel_x`, `tel_y`  

### Pasul 3 — Eroul, Spinii și viețile *(Minim)*
**Erou** are 7 scripturi. Primul îl pregătește:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează imun la</span> `0`  

Al doilea e blocul `aterizează` din L7 (rămâne **la fel**). Al treilea oprește eroul între nivele:

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

Al patrulea îl pune la startul nivelului:

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-220` <span style="color:#4C97FF;font-weight:700">y:</span> `-60`  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează imun la</span> `0`  
<span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

Gravitația și mersul sunt **cele din L7**, dar acum pornesc la `joacă` (nu la `platforme`):

<span style="color:#E6A800;font-weight:700">când primesc</span> `joacă`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică viteza_y cu</span> `-1`  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza_y)</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(viteza_y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Teren]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">sau</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Platformă]?</span><span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">aterizează</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `joacă`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [spațiu] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(pe_sol)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `13`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

Al șaptelea e **lovitura**, cu imunitate:

<span style="color:#E6A800;font-weight:700">când primesc</span> `joacă`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Spin]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(imun)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează imun la</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică vieți cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `9`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [culoare] la</span> `100`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">anulează efectele grafice</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează imun la</span> `0`  

**Spin** are 4 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `nivel`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [s_nivel])</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (i) din [s_nivel])</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">(nivel)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [s_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `-127`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `curăță`  
<span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  

- [ ] Apar `3` nivele la rând, cu platforme și țeluri diferite  
- [ ] Spinii apar pe podea, în nivelul potrivit, iar la `curăță` dispar  
- [ ] Un spin atins scade `1` viață o singură dată și te face imun o secundă  
- [ ] La `0` vieți apare „Ai rămas fără vieți!”, iar la țelul nivelului `3`, „Ai străbătut peștera!”  
- [ ] Steag din nou → totul pornește curat  
- [ ] Salvat: `Prenume_Nume_M5_Proiect`  

**→ Minim când:** joci cele `3` nivele (sau pierzi vieți) până la un final, iar steagul verde pornește mereu un joc nou.

### Pasul 4 — Liliacul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 1–3 rămân, doar adaugi.

**Datele liliecilor:** trei liste noi, **pentru toate personajele**: `l_nivel`, `l_x` și `l_y`. Tastezi **două rânduri**: nivelul `2`, `x = -100`, `y = 120` și nivelul `3`, `x = 70`, `y = 120` (liliecii zboară deasupra platformelor `-100, 55` și `70, 55`, la înălțimea la care lovești dacă sari).

**Liliacul** (≥ 12 blocuri diferite). Pe el adaugi `i`, `x0` și `dir`, **doar pentru acest personaj**.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde, mic | `ascunde`, `setează mărimea la` |
| La `nivel` face o clonă la fiecare rând din `l_nivel` care are nivelul curent | `setează i la 1`, `repetă (lungimea lui [l_nivel])`, `dacă (element i din [l_nivel]) = nivel`, `mergi la x: (element i din [l_x]) y: (element i din [l_y])`, `creează o clonă a [mea]`, `modifică i cu 1` |
| Clona își ține minte de unde pornește și începe spre dreapta | `când încep ca și clonă`, `arată`, `setează x0 la (poziția x)`, `setează dir la 1` |
| Clona zboară stânga–dreapta în jurul punctului de start (`50` de pași în fiecare parte) | `la infinit`, `modifică x cu ((dir) * 2)`, `dacă ((poziția x) > ((x0) + 50)) sau ((poziția x) < ((x0) − 50))`, `setează dir la ((dir) * -1)` |
| La `curăță` dispare | `când primesc curăță`, `șterge această clonă` |
| **Erou:** lovitura merge și cu liliacul | în condiția de la `dacă` din scriptul de lovitură, `atinge [Spin]?` devine `(atinge [Spin]?) sau (atinge [Liliac]?)` |

**Două rânduri noi la Erou:** pe lângă condiția de mai sus, pune și `setează imun la 0` în scriptul `curăță` (înainte de `ascunde`), ca să nu rămână imun din nivelul trecut.

**Tu alegi:** unde zboară liliecii (în nivelele `2` și `3`), cât de repede și cât de departe.

- [ ] Liliecii apar în nivelele `2` și `3`, zboară stânga–dreapta și dispar la `curăță`  
- [ ] Atins un liliac: pierzi o viață, ești imun o secundă  
- [ ] Salvat din nou: `Prenume_Nume_M5_Proiect`  

**Gata Complet când:** joci un nivel cu lilieci și treci de el (sau pierzi o viață din cauza lor).

### După joc — notele pentru L9 *(5 minute)*
Pe foaie scrii **3 lucruri** pentru lecția următoare, când facem jocul **complet**: de exemplu **cristale și scor**, **meniul Start**, **efecte și sunete**, **un ecran de final**.

- [ ] Pe foaie sunt scrise `3` lucruri pentru L9  

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Un nivel `4`:** adaugi date în liste (5 platforme, un țel) și schimbi `repetă 3` în `repetă 4`.  
- [ ] ★★★ **Provocare:** **checkpoint.** La nivelul `3`, după jumătatea drumului, o steguleț; dacă pierzi o viață, reapari la steguleț, nu la start. Scrii singur scripturile.

## Recapitulare rapidă
1. **Nivelele sunt date** în liste; `plat_start` spune de la ce rând începe fiecare  
2. **`încarcă (n)`**: `curăță` → `nivel` → `joacă`, toate cu `și așteaptă`, fără `la infinit` în ele  
3. **Inamicii** sunt clone, scriși din liste, cu **variabile private**  
4. **`imun`** oprește pierderea vieților de zeci de ori într-o secundă  
5. `încarcă (nivel + 1)`, apoi `așteaptă până când nivel_gata = 1 sau vieți < 1`  
6. Nume: **`Prenume_Nume_M5_Proiect`**  

## Schema pe scurt *(pe foaie)*

**Arbitru** *(4 scripturi)*: definește încarcă (n) → `nivel n` → `curăță` și așteaptă → `nivel` și așteaptă → `nivel_gata 0` → `joacă` · steag → `scor` → `vieți 3` → `nivel 0` → `timp 120` → `start` · start → `repetă 3`: `încarcă (nivel + 1)` → `așteaptă până când nivel_gata = 1 sau vieți < 1` → `dacă vieți < 1` → `stop` · start → cronometru  
**Platformă** *(4 scripturi)*: steag → `ascunde` · nivel → `i` din `plat_start` → `repetă`: `mergi la` → `clonă` → `i + 1` · clonă → `arată` · curăță → `șterge`  
**Țel** *(4 scripturi)*: steag → `ascunde` · nivel → `mergi la tel` → `arată` · joacă → `atinge Erou` → `nivel_gata 1` · curăță → `stop` → `ascunde`  
**Erou** *(7 scripturi)*: steag · aterizează · curăță → `stop` → `ascunde` · nivel → `mergi la` → `arată` · joacă (gravitație) · joacă (mers, săritură) · joacă (`atinge Spin și imun = 0` → `vieți − 1` → `imun`)  
**Spin** *(4 scripturi)*: steag · nivel → `repetă lungimea s_nivel`: `dacă nivel` → `clonă` · clonă → `arată` · curăță → `șterge`  
**Liliac** *(Complet)*: nivel → clone din `l_nivel` · clonă → `x0`, `dir` → `la infinit`: `x ± 2`, întoarce la `x0 ± 50` · curăță → `șterge`

**Quiz scurt (cu profesorul):**  
- De ce stau nivelele în liste, nu în formule?  
- Ce face `plat_start` și cum îl folosești?  
- De ce nu pui `la infinit` într-un script care răspunde la `nivel`?  
- La ce folosește `imun`?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Liliacul, în același `Prenume_Nume_M5_Proiect`.  
- Dacă ai Complet: faci Bonusul cu nivelul `4`.  
- Urmează **L9**, pe **același** proiect: jocul complet (cristale, meniu, final).
