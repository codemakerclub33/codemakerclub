# Lecția 7 — Proiectul mare: schița și scheletul
### Începi „Peștera Cristalelor”: o foaie de design, apoi scheletul jocului, cu eroul, platformele și un țel
**Modulul 5 · Reguli de joc · Block 3 · Fir L7→L10**  
**Code Maker Club · Maestru de jocuri**

> Azi începe **proiectul mare**, un platformer în care exploratorul trece prin peșteră și ajunge la țel. Îl continui **patru ore**, în **același fișier**. Azi faci **schița pe foaie** și **scheletul** care merge.  
> Proiect: **„Peștera Cristalelor”** (poți schimba tema și titlul) · fișier: `Prenume_Nume_M5_Proiect` (ex. `Ana_Pop_M5_Proiect`)  
> **Același fișier până la L10.** Nu faci unul nou la fiecare oră.

---

## Obiectiv
La finalul orei ai o **foaie de design** completată și un joc care **merge de la start la țel**: eroul cade, merge, sare, urcă pe platforme, atinge țelul și câștigă; timpul curge, iar steagul verde pornește mereu de la zero.  
**Minim:** foaia de design · Erou (cu gravitație și săritură), Teren, Platformă (din liste), Țel și Arbitrul, cu blocul propriu `aterizează`. Arbitrul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 6 și 7 (**Cristalul** și **Meniul Start**). Scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Cristal. Țelul se deschide doar după `3` cristale.

## De ce contează
L1–L6 au fost **piese**: gravitație, scroll, inamici, nivele, blocuri proprii, magazin. Un joc mare nu le pune pe toate. **Alegi** ce piese intră, într-o **foaie** făcută **înainte** de Scratch. Cine are foaia știe ce adaugă la L8 și L9. Cine nu are, se pierde pe la jumătatea proiectului. Iar **scheletul** (fizica și harta) vine **primul**: costumele frumoase vin după ce jocul merge.

**În clasă:** variabilele pentru toate personajele sunt `scor`, `timp` și `vieți` (le folosim la L8). Pe Erou, `viteza_y` și `pe_sol` sunt **doar pentru acest personaj**. Pe Platformă și pe Cristal, `i` e **doar pentru acest personaj**. Listele `plat_x` și `plat_y` sunt **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: scheletul și cum arată foaia |
| 5–35 | Pas cu pas: foaia + **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Peștera Cristalelor”, scheletul (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare, notele pentru L8 |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M4 și în L1–L6.)*

**Blocuri noi azi:** niciunul. Reiei din **L1**: gravitația, săritura, `aterizează` și platformele din liste. Ce e nou e **organizarea**: foaia și mesajul `start`.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează`, `când se dă click pe acest personaj` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `la infinit`, `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă`, `așteaptă până când`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția y` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `lungimea lui` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) < ( )`, `( ) = ( )`, `( ) + ( )`, `( ) * ( )`, `<și>`, `<sau>`, `<nu>`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `atinge [ ]?`, `tasta [ ] apăsată?` |

### 1) Foaia de design *(înainte de Scratch)*
Pe o foaie completezi, cu creionul, **șase rânduri**:
1. **Titlul** jocului
2. **Eroul:** cine e, ce poate face (merge, sare)
3. **Câștigi dacă…** (de exemplu: strângi `3` cristale și atingi țelul)
4. **Pierzi dacă…** (de exemplu: timpul se termină sau pierzi toate viețile)
5. **Harta:** un desen cu startul, `5` platforme și țelul
6. **Piesele din L1–L6:** alegi **3**, nu toate. **Gravitația** e obligatorie. Restul, de exemplu: nivele din liste (L4), inamici (L3), dragon (L5), magazin (L6)

**Încearcă tu — foaia (5 min)**  
- [ ] Toate cele `6` rânduri sunt completate, cu creionul  
- [ ] Arăți foaia unui coleg, iar el înțelege **cum se câștigă**  
- [ ] Pe foaie sunt scrise `3` piese din L1–L6, iar gravitația e una dintre ele  

### 2) Eroul: cădere, mers, săritură
1. Reiei din L1: `viteza_y` urcă sau coboară eroul, iar **gravitația** scade `1` din ea la fiecare repetare. Ordinea: **întâi** `viteza_y`, **apoi** `y`
2. Blocul tău, `aterizează`, urcă eroul din platformă, pune `viteza_y` pe `0` și `pe_sol` pe `1`. Sari **doar** când `pe_sol = 1`
3. Săritura urcă cel mult `78` de pași (`viteza_y = 13`, gravitația `-1`). De aceea platformele sunt la `45` de pași una peste alta
4. **Pregătim L8:** `vieți` se pune pe `3`, dar azi nu o folosim încă

**Încearcă tu — eroul (4–5 min)**  
- [ ] Eroul cade de sus și stă pe teren, fără să tremure  
- [ ] Săgețile îl mută fluid, iar spațiu îl face să sară doar de pe sol  
- [ ] Când stă pe ceva, `pe_sol` arată `1`  

### 3) Harta din liste și țelul
1. Reiei din L1: listele `plat_x` și `plat_y` țin coordonatele celor `5` platforme (`x = i * 100 − 200`, `y = i * 45 − 80`). Platformă le umple, apoi face câte o **clonă** pentru fiecare pereche
2. **Țelul** stă în capătul hărții. Când Erou îl atinge, se difuzează `câștigat`
3. **Mesajul `start`:** în loc ca toate personajele să pornească de la steag, Arbitrul pregătește variabilele și **difuzează `start`**, iar Platformă construiește harta la `start`. Așa poți adăuga mâine un meniu, fără să strici nimic

**Încearcă tu — harta (4–5 min)**  
- [ ] Apar `5` platforme în scară, iar `plat_x` și `plat_y` au câte `5` numere, bifate  
- [ ] Eroul poate urca pe toate cele `5` platforme  
- [ ] Atingi țelul și apare „Ai ajuns!”  

### 4) Arbitrul și restartul
1. **Arbitrul** pune `scor` pe `0`, `vieți` pe `3` și `timp` pe `60`, anunță scopul și difuzează `start`
2. La `start`, un alt script numără înapoi: **repetă până când `timp < 1`**: așteaptă `1` secundă, `timp` scade cu `1`. Dacă timpul se termină, spune „Timpul a expirat!” și oprește totul
3. La `câștigat`, Arbitrul își oprește celelalte scripturi și anunță câștigul
4. **Restart:** steagul verde oprește tot și pornește de la zero. Pentru asta, **nimic** nu trebuie să rămână din runda trecută

**Încearcă tu — finalul (3–4 min)**  
- [ ] La steag, `scor`, `vieți` și `timp` pornesc de la `0`, `3` și `60`  
- [ ] Setezi temporar `timp` pe `1`: apare „Timpul a expirat!” și jocul se oprește  
- [ ] Apeși din nou steagul și jocul pornește curat, cu eroul la start  

---

## Greșeli frecvente
1. **Decor înainte de fizică** — fără costume frumoase până nu merge scheletul.  
2. **Proiect nou la fiecare oră** — L7–L10 se fac în același fișier `Prenume_Nume_M5_Proiect`.  
3. **Fără foaie** — la L8 nu știi ce adaugi.  
4. **Toate piesele din L1–L6** — alege `3`, bine făcute.  
5. **Fără condiție de câștig** — L9 nu are ce închide.  
6. **Eroul trece prin podea** — lipsește `dacă viteza_y < 0 și (atinge Teren sau atinge Platformă)`, sau `aterizează` nu e chemat.  
7. **Platformele nu apar** — Platformă pornește de la steag, nu la `start`, sau `start` nu e difuzat.  
8. **Eroul cade înainte să apară platformele** — scripturile lui nu pornesc cu `când primesc platforme`.  
9. **Platformele sunt prea sus** — săritura urcă `78` de pași; ține platformele la `45` de pași una peste alta.  
10. **Fișier greșit** — azi e `Prenume_Nume_M5_Proiect`, nu `M5_L1`.  

---

## De făcut azi — „Peștera Cristalelor”, scheletul
Salvat: `Prenume_Nume_M5_Proiect`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Foaia + Pasul 1 + Pasul 2 + Pasul 3** — 5 personaje · `aterizează` · săritură doar de pe sol · 5 platforme din liste · țel · timp · câștig și expirare · restart la steag |
| **Complet (ținta orei)** | Minim + **Cristalul** (≥ 12 blocuri diferite) + **Meniul Start**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Foaia și lumea *(Minim)*
**Foaia:** o ai din „Pas cu pas”. Dacă nu e completă, o termini **acum**, înainte de Scratch.  
**Decorul:** unul închis, de peșteră, de exemplu `Castle 2`, redenumit `Peștera`.  
**Personajele:**
- `Erou`: un personaj din bibliotecă, de exemplu `Cat`, la mărimea `40` %
- `Teren`: un dreptunghi gri desenat de tine, **cât lățimea scenei** și înalt de circa `40` de pași, la baza scenei
- `Platformă`: un dreptunghi maro, lat de circa `60` și **înalt de circa `14`** de pași
- `Țel`: un obiect desenat de tine (de exemplu un steag roșu)
- `Arbitrul`: un personaj din bibliotecă, mic, într-un colț de sus

La Complet adaugi `Cristal` (un romb albastru, mic, desenat de tine, cu sunetul `Pop`) și `Start` (un dreptunghi verde, desenat de tine).  
**Variabilele:** `scor`, `timp` și `vieți`, **pentru toate personajele**, bifate. Pe Erou adaugi `viteza_y` și `pe_sol`, **doar pentru acest personaj**. Pe Platformă adaugi `i`, **doar pentru acest personaj**. **Listele:** `plat_x` și `plat_y`, **pentru toate personajele**.

- [ ] Foaia de design, completată  
- [ ] Decorul `Peștera`  
- [ ] Personajele `Erou`, `Teren`, `Platformă`, `Țel` și `Arbitrul`  
- [ ] Variabilele `scor`, `timp`, `vieți` (pentru toate), `viteza_y`, `pe_sol` și `i` (private), listele `plat_x` și `plat_y`  

### Pasul 2 — Eroul și Terenul *(Minim)*
Ordinea e un **model**: poți schimba pozițiile și numerele.

**Teren** are un singur script:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-160`  
<span style="color:#9966FF;font-weight:700">arată</span>  

**Erou** are 4 scripturi. Primul îl pune la start:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-220` <span style="color:#4C97FF;font-weight:700">y:</span> `-60`  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  
<span style="color:#9966FF;font-weight:700">arată</span>  

Al doilea e **blocul tău**, fără intrări:

<span style="color:#FF6680;font-weight:700">definește aterizează</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;nu</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Teren]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">sau</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Platformă]?</span><span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `1`  

Al treilea e gravitația:

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică viteza_y cu</span> `-1`  
↳ <span style="color:#4C97FF;font-weight:700">modifică y cu</span> <span style="color:#FF8C1A;font-weight:700">(viteza_y)</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(viteza_y)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Teren]?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">sau</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Platformă]?</span><span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">aterizează</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

Al patrulea e mersul și săritura:

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">la infinit</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată dreapta] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [săgeată stânga] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#4C97FF;font-weight:700">modifică x cu</span> `-5`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [spațiu] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(pe_sol)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `13`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  

- [ ] Terenul stă jos, cât scena  
- [ ] Eroul pornește sus-stânga și aterizează (după ce platformele apar la Pasul 3)  
- [ ] Mersul și săritura merg cu săgețile și cu spațiu  
- [ ] Spațiu nu mai face nimic cât eroul e în aer  

### Pasul 3 — Platformele, țelul și Arbitrul *(Minim)*
**Platformă** are 3 scripturi. Primul o ascunde la steag:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

Al doilea construiește harta **din liste**, la `start`:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [plat_x]</span>  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [plat_y]</span>  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `0`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `5`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(((i) * 100) - 200)` <span style="color:#FF8C1A;font-weight:700">la [plat_x]</span>  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(((i) * 45) - 80)` <span style="color:#FF8C1A;font-weight:700">la [plat_y]</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `1`  
<span style="color:#FFAB19;font-weight:700">repetă</span> <span style="color:#FF8C1A;font-weight:700">(lungimea lui [plat_x])</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(element (i) din [plat_x])` <span style="color:#4C97FF;font-weight:700">y:</span> `(element (i) din [plat_y])`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `platforme`  

Al treilea e al clonei:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  

**Țel** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `200` <span style="color:#4C97FF;font-weight:700">y:</span> `125`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `platforme`  
<span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">atinge [Erou]?</span><span style="color:#59C059;font-weight:700">&gt;</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  

**Arbitrul** are 3 scripturi. Primul pregătește jocul:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `60`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-190` <span style="color:#4C97FF;font-weight:700">y:</span> `140`  
<span style="color:#9966FF;font-weight:700">spune</span> `Săgeți: mergi · Spațiu: sari · Ajunge la steagul roșu!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `start`  

Al doilea e cronometrul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secunde  
↳ <span style="color:#FF8C1A;font-weight:700">modifică timp cu</span> `-1`  
<span style="color:#9966FF;font-weight:700">spune</span> `Timpul a expirat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

Al treilea anunță câștigul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai ajuns! Ai câștigat!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

- [ ] Apar `5` platforme în scară, iar eroul urcă pe ele  
- [ ] Țelul apare în capătul hărții; atins, spune „Ai ajuns! Ai câștigat!”  
- [ ] `timp` scade; la `0` apare „Timpul a expirat!” și jocul se oprește  
- [ ] Steag din nou → totul pornește curat, cu eroul la start  
- [ ] Salvat: `Prenume_Nume_M5_Proiect`  

**→ Minim când:** joci de la start la țel sau până la expirare, iar steagul verde pornește mereu un joc nou.

### Pasul 4 — Cristalul și Meniul Start *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi și schimbi **două rânduri**.

**Cristalul** (≥ 12 blocuri diferite): `3` cristale pe platforme, alese la întâmplare. Țelul nu se deschide fără ele.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde, mic | `ascunde`, `setează mărimea la` |
| La `platforme` pune `3` cristale pe platforme alese la întâmplare, **`25` de pași mai sus** | `repetă 3`, `setează i la (alege aleator între 1 și (lungimea lui [plat_x]))`, `mergi la x: (element i din [plat_x]) y: ((element i din [plat_y]) + 25)`, `creează o clonă a [mea]` |
| Clona se arată și așteaptă să fie atinsă; apoi crește `scor`, face un sunet și dispare | `când încep ca și clonă`, `arată`, `așteaptă până când (atinge [Erou]?)`, `modifică scor cu 1`, `pornește sunetul [Pop]`, `șterge această clonă` |

**Țelul se deschide doar cu `3` cristale.** La **Țel**, în scriptul de la `platforme`, **înainte** de `așteaptă până când atinge Erou`, adaugi `așteaptă până când (scor = 3)`. Țelul poate sta ascuns până atunci (`ascunde`, apoi `arată`).

**Meniul Start** *(schimbi două rânduri la Arbitru)*:

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Start se vede la steag, în mijlocul scenei, cu textul titlului | `arată`, `mergi la x: 0 y: 0`, `spune [Peștera Cristalelor]` |
| La click dispare și pornește jocul | `când se dă click pe acest personaj`, `ascunde`, `difuzează start` |
| **Arbitru:** din scriptul de la steag **ștergi** `difuzează start` (acum îl face Start). Șterge și `spune …` lung, ca să nu acopere meniul | doar scoți blocurile |

**Tu alegi:** unde stau cristalele (nu mai mult de `3`), titlul din meniu și textul din mesajul de start.

- [ ] Apar `3` cristale pe platforme; atinse, dispar și `scor` crește  
- [ ] Țelul nu apare (sau nu merge) până nu ai `3` cristale  
- [ ] La steag apare meniul; la click începe jocul  
- [ ] Steag din nou → meniul apare iar, cu `scor`, `vieți` și `timp` curate  
- [ ] Salvat din nou: `Prenume_Nume_M5_Proiect`  

**Gata Complet când:** joci de la meniu, strângi `3` cristale și atingi țelul.

### După joc — notele pentru L8 *(5 minute)*
Pe foaie, în partea de jos, scrii **3 lucruri** pe care le adaugi la L8 (de exemplu: **inamici din clone**, **un nivel nou din liste**, **pierderea unei vieți**). Vei lucra cu ele data viitoare.

- [ ] Pe foaie sunt scrise `3` lucruri pentru L8  

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Un al doilea țel:** o scară în plus, un drum mai lung, la alegere (dar doar cu platforme din liste).  
- [ ] ★★★ **Provocare:** **harta mai lungă decât ecranul.** Adaugi `camera_x` din L2 și muți platformele după ea. Scrii singur scripturile, fără să strici eroul.

## Recapitulare rapidă
1. **Foaia întâi:** titlu, erou, câștig, pierdere, hartă, `3` piese  
2. **Scheletul:** gravitație, săritură, platforme din liste, țel, timp  
3. **`start`** pornește construcția hărții; steagul resetează totul  
4. Același fișier până la L10: **`Prenume_Nume_M5_Proiect`**  
5. Foaia pregătește L8: inamici, nivele, vieți  

## Schema pe scurt *(pe foaie)*

**Erou** *(4 scripturi)*: la steag → `mărimea` → `mergi la` → `viteza_y 0` → `pe_sol 0` · definește aterizează → `repetă până când nu (atinge Teren sau Platformă)`: `y + 1` → `viteza_y 0` → `pe_sol 1` · platforme → `la infinit`: `viteza_y − 1` → `y + viteza_y` → `dacă viteza_y < 0 și atinge` → `aterizează` · platforme → `la infinit`: săgeți → `x ± 5` → spațiu și `pe_sol = 1` → `viteza_y 13`  
**Platformă** *(3 scripturi)*: la steag → `ascunde` · start → listele → `repetă lungimea`: `clonă` → `platforme` · clonă → `arată`  
**Țel** *(2 scripturi)*: la steag → `mergi la` → `arată` · platforme → `așteaptă până când atinge Erou` → `câștigat`  
**Arbitru** *(3 scripturi)*: la steag → `scor 0` → `vieți 3` → `timp 60` → `spune` → `difuzează start` · start → `repetă până când timp < 1` → `timp − 1` → `Timpul a expirat!` → `stop` · câștigat → `Ai ajuns!`  
**Cristal** *(Complet)*: platforme → `repetă 3`: platformă la întâmplare → `clonă` · clonă → `atinge Erou` → `scor + 1`  
**Start** *(Complet)*: la steag → `arată` → `spune` · click → `ascunde` → `difuzează start`

**Quiz scurt (cu profesorul):**  
- De ce facem foaia înainte de Scratch?  
- Cum alegi cele `3` piese din L1–L6?  
- Care e condiția de câștig de pe foaia ta?  
- Ce face mesajul `start`?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Cristalul și Meniul Start, în același `Prenume_Nume_M5_Proiect`.  
- Dacă ai Complet: faci Bonusul cu al doilea țel.  
- Urmează **L8**, pe **același** proiect: inamici din clone și nivele din liste.
