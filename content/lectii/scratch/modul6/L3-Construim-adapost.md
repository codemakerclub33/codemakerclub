# Lecția 3 — Construim un adăpost
### Tasta E pune un cub exact pe celula de sub mouse, dacă ai resurse și e loc
**Modulul 6 · Lume de cuburi · Block 1**  
**Code Maker Club · Cube Crafter**

> Azi eroul învață și să **construiască**. Cu mouse-ul alegi o celulă, apeși tasta `E`, iar acolo apare un cub: de **lemn** sau de **piatră**, plătit din resursele pe care le-ai strâns la L2. Cubul nou stă **drept**, pe grilă, pentru că mouse-ul e „tras” spre centrul celulei (**snap la grilă**).  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L2 și îl extinzi. La sfârșit să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei spargi, strângi și construiești: poți să-ți faci un **adăpost** (eroul stă într-o celulă înconjurată de cuburi). Cubul se pune **doar** dacă ținta e aproape, în hartă, **liberă**, nu e chiar sub erou și ai cu ce plăti. Cubul pus se poate sparge din nou, ca oricare altul.  
**Minim:** scriptul de pus de la tasta `E` pe Erou (cu snap, rază, celulă liberă și resurse), alegerea materialului cu tastele `1` și `2` și mesajul `pune` care face clona nouă. Eroul are cel puțin **10 blocuri diferite** în scriptul tastei `E`.  
**Ținta orei (Complet):** personajul nou, **Mână** (o mică bară în colț care arată ce ții în mână și câte bucăți ai), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi poziția și mărimea barei.

## De ce contează
La L2 ai strâns resurse, dar nu aveai ce face cu ele. Acum le **cheltui**: fiecare cub pus costă o bucată. Așa se naște un joc: ai o limită (resursele), faci alegeri (lemn sau piatră) și vezi rezultatul pe ecran. Regula de **snap** (`rotunjește (mouse / 32) × 32`) o vei folosi în orice joc cu grilă: altfel cuburile ar ieși strâmbe, între celule.

**În clasă:** variabilele pentru toate personajele sunt `pași`, `ce`, `lemn`, `piatră` și **noile** `ales`, `ux`, `uy`, `tip` (la Complet și `bx`, `by`). Variabilele `tx`, `ty` și `are` sunt **doar pentru Erou**. Variabila `clona` este **doar pentru Bloc** (lângă `px`, `py`, `idx`, `lovituri`). Lista `lume` rămâne **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: un adăpost construit în 20 de secunde |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a treia (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L2.)*

**Blocuri noi azi:** niciunul. Reluăm `rotunjește ( )` și `mouse x` / `mouse y` din Cursorul de la L1, `distanța până la [cursorul mouse-ului]` (ca la L2, dar spre mouse) și clona care primește mesaje. Ce e nou ca **idee**: snap-ul la grilă și un cub care **costă** ceva.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când tasta [ ] este apăsată`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `poziția x`, `poziția y` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `treci la costumul`, `spune … pentru … secunde` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu`, `înlocuiește item ( ) din [ ] cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `rotunjește ( )`, `și`, `nu`, `<`, `>`, `=`, `*`, `/`, `+`, `−` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `mouse x`, `mouse y`, `distanța până la [cursorul mouse-ului]` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `caută (cx) (cy)` din L1 |

### 1) Snap la grilă
1. Mouse-ul poate fi oriunde: `mouse x` = `75`, de exemplu. Noi vrem **centrul celulei** în care e el. Împarți la `32`, **rotunjești**, înmulțești la loc: `rotunjește (75 / 32) × 32` → `rotunjește (2,34) × 32` → `2 × 32` = `64`
2. La fel pe verticală: `mouse y` = `-50` → `-50 / 32` = `-1,56` → rotunjit `-2` → `-64`
3. Perechea `(tx, ty)` este centrul celulei de sub mouse. Eroul o ține în două variabile **private**: `tx` și `ty`
4. La marginea scenei mouse-ul poate da `240`, iar `240 / 32 = 7,5` → rotunjit `8` → `256`: **în afara hărții**. Tocmai de aceea verificăm că `tx` e între `-224` și `224` și `ty` între `-160` și `160`

**Încearcă tu — snap-ul (4 min)**  
- [ ] Calculezi pe foaie: `mouse x = -100`, `mouse y = 20` *(`-100/32 = -3,12 → -3 → -96`; `20/32 = 0,62 → 1 → 32`)*  
- [ ] Calculezi pe foaie: `mouse x = 230` *(`7,19 → 7 → 224`)*  
- [ ] Pui temporar în scriptul tastei `E` (după `setează ty`) un `spune (tx) pentru 1 secunde` și verifici că dă multipli de `32`; apoi îl scoți  

### 2) Când ai voie să pui
Scriptul tastei `E` verifică **în ordine**, cu `dacă` unul în altul:
1. Ținta e **aproape**: `distanța până la [cursorul mouse-ului] < 100` (cam trei celule, ca la sparge)
2. Ținta e **în hartă**: `tx` între `-224` și `224`, `ty` între `-160` și `160`
3. Celula e **liberă**: `caută (tx) (ty)`, apoi `ce = 0`, și **nu** e chiar sub erou (`nu <tx = poziția x și ty = poziția y>`)
4. Ai **resurse**: variabila privată `are` ia valoarea lui `lemn` (dacă ai ales lemnul) sau a lui `piatră`. Dacă `are > 0`, pui cubul. Altfel eroul spune „Nu ai destule!”

**Încearcă tu — regulile (5 min)**  
- [ ] `E` pe o celulă liberă din apropiere: apare un cub  
- [ ] `E` pe un cub: nu se întâmplă nimic  
- [ ] `E` prea departe sau chiar sub erou: nu se întâmplă nimic  
- [ ] Cu `lemn = 0`, `E` cu lemnul ales: eroul spune „Nu ai destule!”  

### 3) Mesajul `pune` și clona nouă
1. Dacă ai trecut toate verificările, eroul **plătește** (`modifică lemn cu -1` sau `modifică piatră cu -1`), apoi scrie **în variabile pentru toate** unde și ce: `ux` = `tx`, `uy` = `ty`, `tip` = `ales`. În final difuzează `pune`
2. **Bloc** (modelul) răspunde la `pune`: merge la `ux, uy`, trece la costumul `tip`, **calculează `idx`** cu aceeași formulă ca la L1 (`((160 − uy) / 32) × 15 + ((ux + 224) / 32) + 1`), pune `tip` în lista `lume` (`înlocuiește item (idx) din [lume] cu (tip)`) și face o **clonă**
3. Clona se naște ca la L1 și L2: `arată`, `lovituri` din listă. Un cub pus se sparge **la fel** ca unul din hartă
4. **Atenție:** clonele primesc și ele mesajul `pune`. De aceea Bloc are acum variabila privată `clona`: modelul o ține pe `0`, clona o pune pe `1` la naștere, iar răspunsul la `pune` stă într-un `dacă (clona = 0)`. Fără ea, fiecare cub ar face alte cuburi, în același loc, până se umple memoria

**Încearcă tu — cubul nou (4–5 min)**  
- [ ] Pui un cub: apare exact în celulă, drept  
- [ ] Îl spargi și eroul poate trece prin loc (lista are iar `0`)  
- [ ] Pui un cub, mergi spre el și te oprești: eroul îl respectă (lista are `1` sau `2`)  
- [ ] Pui cuburi de mai multe ori repede: nu apar cuburi în plus  

### 4) Alegerea materialului și adăpostul
1. Variabila `ales` (pentru toate) spune ce pui: `1` = lemn, `2` = piatră. `când tasta [1] este apăsată` → `setează ales la 1`, `când tasta [2] este apăsată` → `setează ales la 2`. La steag, Arhitectul o pune pe `1`
2. Materialul ales decide **și** costumul (`tip`) **și** ce resursă scazi
3. **Adăpostul:** o celulă în care stă eroul, cu cuburi în cele **4 părți** (sus, jos, stânga, dreapta). Ai nevoie de `4` bucăți de resurse. Strângi, apoi construiești

**Încearcă tu — adăpostul (5 min)**  
- [ ] Tastele `1` și `2` schimbă materialul: cu `2` apar pietre, cu `1` copaci  
- [ ] Construiești un adăpost din `4` cuburi în jurul eroului: nu poate ieși, dar vezi că poate sparge un perete și ieși  
- [ ] Steag din nou: hartă nouă, contoare `0`, `ales = 1`  

---

## Greșeli frecvente
1. **Cubul apare strâmb, între celule** — lipsește snap-ul (`rotunjește (mouse / 32) × 32`) sau ai pus `10` în loc de `32`.  
2. **Cubul apare în altă parte decât mouse-ul** — ai inversat `tx` cu `ty`, sau ai folosit `poziția x` în loc de `mouse x`.  
3. **Cuburile se pun și peste alte cuburi** — lipsește `caută` + `ce = 0`.  
4. **Se pune cubul chiar sub erou** — lipsește `nu <tx = poziția x și ty = poziția y>`.  
5. **Se pun cuburi fără resurse** — nu scazi `lemn` sau `piatră`, sau `are > 0` lipsește.  
6. **Cubul pus nu se sparge** — lista nu a primit `tip`, sau clona nu a luat `lovituri` din listă.  
7. **Eroul trece prin cubul pus** — `înlocuiește item (idx) …` lipsește, deci lista are `0`.  
8. **Apar zeci de cuburi dintr-un singur `E`** — lipsește `dacă (clona = 0)` sau clona nu-și pune `clona` pe `1`.  
9. **Cubul nou are costumul greșit** — lipsește `treci la costumul (tip)` înainte de `creează o clonă`.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a treia
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — variabilele noi · tasta `E` pune un cub pe grilă, doar în rază, în hartă, pe celulă liberă, nu sub erou, cu resurse scăzute · tastele `1` și `2` aleg materialul · cubul pus se sparge și se respectă · un adăpost din 4 cuburi · restart la steag |
| **Complet (ținta orei)** | Minim + **Mână** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L2. Nu ștergi nimic.  
**Variabile noi, pentru toate personajele:** `ales`, `ux`, `uy`, `tip` (poți scoate bifa de pe ecran la `ux`, `uy`, `tip`). Pe **Erou** adaugi `tx`, `ty`, `are`, **doar pentru acest personaj**. Pe **Bloc** adaugi `clona`, **doar pentru acest personaj**.  
La Complet adaugi `Mână`: un personaj nou, cu **două costume** (`copac` și `piatră`, mici, de circa `20` de pași).

- [ ] Variabilele `ales`, `ux`, `uy`, `tip` (pentru toate)  
- [ ] Variabilele `tx`, `ty`, `are` (doar Erou) și `clona` (doar Bloc)  

### Pasul 2 — Eroul și Blocul *(Minim)*
Ordinea e un **model**: poți schimba numerele (raza, `-1`, textul).

**Arhitect**: la steag, lângă `lemn` și `piatră`, adaugi:

<span style="color:#FF8C1A;font-weight:700">setează ales la</span> `1`  

**Erou**: alegerea materialului, 2 scripturi mici:

<span style="color:#E6A800;font-weight:700">când tasta</span> `[1]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF8C1A;font-weight:700">setează ales la</span> `1`  

<span style="color:#E6A800;font-weight:700">când tasta</span> `[2]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF8C1A;font-weight:700">setează ales la</span> `2`  

**Erou**: scriptul de pus:

<span style="color:#E6A800;font-weight:700">când tasta</span> `[e]` <span style="color:#E6A800;font-weight:700">este apăsată</span>  
<span style="color:#FF8C1A;font-weight:700">setează tx la</span> `((rotunjește ((mouse x) / 32)) * 32)`  
<span style="color:#FF8C1A;font-weight:700">setează ty la</span> `((rotunjește ((mouse y) / 32)) * 32)`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [cursorul mouse-ului])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `100` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(tx)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `-225` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(tx)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `225` <span style="color:#59C059;font-weight:700">&gt;&gt; și &lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(ty)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `-161` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(ty)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `161` <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">caută</span> `(tx)` `(ty)`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(ce)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt; și &lt;nu &lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(tx)</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#4C97FF;font-weight:700">(poziția x)</span> <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#FF8C1A;font-weight:700">(ty)</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#4C97FF;font-weight:700">(poziția y)</span> <span style="color:#59C059;font-weight:700">&gt;&gt;&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(ales)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează are la</span> `(lemn)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează are la</span> `(piatră)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(are)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(ales)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică lemn cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică piatră cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează ux la</span> `(tx)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează uy la</span> `(ty)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează tip la</span> `(ales)`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează</span> `pune`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Nu ai destule!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

**Bloc**: la scriptul clonei adaugi **primul** rând (`clona`), iar la steag un rând nou. Apoi un script nou, `pune`:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#FF8C1A;font-weight:700">setează clona la</span> `1`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FF8C1A;font-weight:700">setează lovituri la</span> `(element (idx) din [lume])`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pune`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(clona)</span> <span style="color:#59C059;font-weight:700">=</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#4C97FF;font-weight:700">mergi la x:</span> `(ux)` <span style="color:#4C97FF;font-weight:700">y:</span> `(uy)`  
↳ <span style="color:#9966FF;font-weight:700">treci la costumul</span> `(tip)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează idx la</span> `((((160 − (uy)) / 32) * 15) + (((ux) + 224) / 32) + 1)`  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(idx)` <span style="color:#FF8C1A;font-weight:700">din [lume] cu</span> `(tip)`  
↳ <span style="color:#FFAB19;font-weight:700">creează o clonă a</span> `[mea]`  

La scriptul de steag al lui Bloc, după `ascunde`, adaugi `setează clona la 0`.

- [ ] `E` pune un cub exact în celula de sub mouse  
- [ ] Nu pune pe cuburi, sub erou, în afara hărții sau prea departe  
- [ ] Fără resurse: „Nu ai destule!”  
- [ ] Cubul pus se sparge ca oricare altul, iar locul rămâne liber  
- [ ] Un adăpost din 4 cuburi în jurul eroului  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** strângi resurse, construiești un adăpost din cuburi, spargi un perete și ieși, iar harta și lista rămân la fel pe tot parcursul.

### Pasul 3 — Mână *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Mână** (≥ 12 blocuri diferite).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde, se face mică și se pune în colțul din stânga sus | `când se dă click pe steag`, `ascunde`, `setează mărimea la`, `mergi la x: y:` |
| La mesajul `lume` se arată și stă **în fața** celorlalte | `când primesc lume`, `arată`, `mergi la stratul [în față]` |
| Repetă la nesfârșit: costumul e al materialului ales | `la infinit`, `treci la costumul (ales)` |
| Spune cât ai din materialul ales (numai numărul) | `dacă (ales = 1) atunci spune (lemn) altfel spune (piatră)` |

**Tu alegi:** unde stă bara și cât de mare e.

- [ ] Apeși `1` sau `2`: costumul barei se schimbă  
- [ ] Numărul spus de Mână scade când pui un cub și crește când spargi  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** construiești un adăpost uitându-te doar la Mână, fără să te uiți la variabile.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet la pus:** un sunet scurt când pui un cub (la `pune`, pe Bloc).  
- [ ] ★★★ **Provocare:** **zid rapid.** Tasta `Z` pune **3 cuburi** pe orizontală (celula de sub mouse și vecinele ei, stânga și dreapta), doar dacă **toate trei** sunt libere și ai cel puțin `3` bucăți din materialul ales. Scrii singur scripturile (ai nevoie de `caută` de trei ori și de `pune` de trei ori; la fiecare folosești `difuzează pune și așteaptă`, altfel mesajele se calcă unul pe altul).

## Recapitulare rapidă
1. Snap = `rotunjește (mouse / 32) × 32`  
2. Pui doar dacă: aproape, în hartă, celulă liberă, nu sub erou, ai resurse  
3. Eroul plătește și difuzează `pune` cu `ux`, `uy`, `tip`  
4. Bloc pune `tip` în listă și face o clonă; modelul răspunde doar dacă `clona = 0`  
5. Cubul pus se comportă ca oricare altul (se sparge, blochează)  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(+1 rând)*: la steag → `ales 1`

**Erou** *(+3 scripturi)*  
tasta `1` → `ales 1` · tasta `2` → `ales 2`  
tasta `E` → `tx`, `ty` snap → `dacă distanță < 100` → `dacă în hartă` → `caută` → `dacă ce = 0 și nu sub erou` → `are` din `lemn` sau `piatră` → `dacă are > 0` → `scade` → `ux`, `uy`, `tip` → `pune` · `altfel` `Nu ai destule!`

**Bloc** *(5 scripturi)*  
steag → `ascunde` → `clona 0` · lume → grila (L1)  
clonă → `clona 1` → `arată` → `lovituri` · clic → sparge (L2)  
pune → `dacă clona = 0` → `mergi la ux, uy` → `costum tip` → `idx` → `listă tip` → `clonă`

**Mână** *(Complet)*: lume → `la infinit`: `costum ales` → `spune lemn` sau `piatră`

**Quiz scurt (cu profesorul):**  
- De ce împarți la `32`, rotunjești și înmulțești la loc?  
- Ce se întâmplă dacă uiți `dacă (clona = 0)` la `pune`?  
- De ce Bloc pune `tip` în listă?  
- Cum afli că o celulă e liberă?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Mână, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul la pus.  
- Dacă ai terminat Bonusul: încerci un adăpost cu o **ușă** (un loc lăsat fără cub, pe care îl închizi doar când vrei) și vezi dacă îți vine ideea pentru L4: ce ai în **rucsac**?
