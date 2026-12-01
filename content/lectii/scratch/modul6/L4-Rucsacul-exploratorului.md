# Lecția 4 — Rucsacul exploratorului
### Toate resursele într-o listă: capacitate, cristale rare și o regulă mai scurtă la pus
**Modulul 6 · Lume de cuburi · Block 2**  
**Code Maker Club · Cube Crafter**

> Până acum ții resursele în două variabile separate, `lemn` și `piatră`. Azi le muți într-un **rucsac**: o **listă** cu un rând pentru fiecare tip de resursă. Rucsacul are **capacitate** (când e plin, nu mai poți sparge), iar din pietre pică, rar, un **cristal**.  
> Nu e Minecraft oficial: e jocul tău. Continui **`Prenume_Nume_M6_LumeCuburi`**.  
> Același fișier: deschizi jocul din L3 și îl **rescrii pe alocuri**. Un cod bun nu doar crește: uneori se **face mai scurt**, cum vei vedea la scriptul de pus.

---

## Obiectiv
La finalul orei toate resursele stau în lista `rucsac` (rândul `1` = lemn, `2` = piatră, `3` = cristal), vizibilă pe scenă. Fiecare tip are o **capacitate** de `9`: dacă e plină, cubul **nu se mai sparge**, iar el spune „Rucsac plin!”. O piatră din cinci dă și un **cristal**. Eroul pune cuburi scăzând din rucsac. Jocul se pornește curat cu steagul.  
**Minim:** lista `rucsac` (cu variabila `cap`), blocul tău `ia (r)`, scriptul de clic rescris, scriptul `E` rescris și lista vizibilă. Clona de Bloc are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Slot** (trei căsuțe cu icoană, număr și selecție la clic), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi poziția și mărimea căsuțelor.

## De ce contează
Cu `lemn` și `piatră` separate, fiecare resursă nouă înseamnă **cod nou**: încă o variabilă, încă un `dacă`. Cu o **listă**, un tip nou e doar **încă un rând**, iar codul rămâne același: `element (r) din [rucsac]`. Așa lucrează jocurile reale: datele stau într-un tabel, iar codul le citește. Un alt avantaj: scriptul de pus se **scurtează**, pentru că nu mai alegi între `lemn` și `piatră` cu `dacă … altfel`.

**În clasă:** variabilele pentru toate personajele sunt `pași`, `ce`, `ales`, `ux`, `uy`, `tip` și noua **`cap`**. Variabilele `lemn` și `piatră` **dispar** (le ștergi la sfârșit). Listele pentru toate personajele sunt `lume` și **`rucsac`**. Variabilele `nr` și `clona` sunt **doar pentru Slot**. Variabilele `tx`, `ty`, `are` rămân **doar pentru Erou**, iar `clona`, `px`, `py`, `idx`, `lovituri` **doar pentru Bloc**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: rucsac plin, cristal rar, resurse în listă |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a patra (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M5 și în L1–L3.)*

**Blocuri noi azi:** niciunul. Reluăm listele (`element ( ) din`, `înlocuiește item ( ) din [ ] cu`, `adaugă … la`, `șterge tot din`), blocurile tale cu intrare și clonele. Ce e nou ca **idee**: datele stau într-un singur tabel, iar codul se scurtează.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când se dă click pe acest personaj`, `când primesc`, `când tasta [ ] este apăsată` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `la infinit` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `spune ( )`, `treci la costumul`, `setează mărimea la`, `setează efectul [fantomă] la` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, liste: `adaugă … la`, `șterge tot din`, `element ( ) din`, `înlocuiește item ( ) din [ ] cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `<`, `>`, `=`, `+`, `−`, `și`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `distanța până la [Erou]` |
| <span style="color:#FF6680;font-weight:700">Blocurile mele</span> | `definește ia (r)` |

### 1) Rucsacul e o listă
1. Lista `rucsac` are **3 rânduri**: rândul `1` ține câte bucăți de lemn ai, rândul `2` câte de piatră, rândul `3` câte cristale. **Numărul rândului este numărul tipului**: același cu costumul cubului (`1` copac, `2` piatră) și cu `ales`
2. Arhitectul o pregătește la steag: `șterge tot din [rucsac]`, apoi `repetă 3` cu `adaugă 0 la [rucsac]`. În plus pune `cap` pe `9` (capacitatea) și `ales` pe `1`
3. Poți citi sau schimba un rând: `element (2) din [rucsac]`, `înlocuiește item (2) din [rucsac] cu 5`. Cu `ales` în loc de `2`, **un singur script** merge pentru oricare material
4. Variabilele `lemn` și `piatră` nu mai trebuie. Le ștergi **după** ce ai rescris toate scripturile care le foloseau (Scratch îți arată unde mai sunt)

**Încearcă tu — rucsacul (4 min)**  
- [ ] Apeși steagul: lista `rucsac` are `3` rânduri, toate `0`, și e vizibilă pe scenă  
- [ ] Schimbi **de mână** rândul `1` în `5`: o să te ajute la teste  
- [ ] Spui cu cuvintele tale: ce rând ar trebui să crească dacă spargi o piatră?  

### 2) Capacitate: blocul `ia (r)`
1. Blocul tău, **`ia (r)`**, pune o bucată din tipul `r` în rucsac, **doar dacă mai e loc**: `dacă (element (r) din [rucsac]) < cap` → `înlocuiește item (r) din [rucsac] cu ((element (r) din [rucsac]) + 1)`
2. Spargerea verifică **înainte** să lovească: dacă `element (costumul [număr]) din [rucsac]` e **mai mic** decât `cap`, atunci se poate sparge. Altfel clona spune „Rucsac plin!” și **nu se întâmplă nimic** (cubul nu se strică, ca să nu pierzi resursa)
3. Ordinea verificărilor în scriptul de clic: întâi **raza** (`distanța < 100`), apoi **rucsacul**, apoi loviturile
4. Un singur loc care crește rucsacul (`ia`) înseamnă o singură regulă pentru capacitate. Dacă o schimbi, se schimbă peste tot

**Încearcă tu — capacitatea (5 min)**  
- [ ] Spargi copaci până ai `9` lemn: al zecelea spune „Rucsac plin!” și rămâne pe loc  
- [ ] Pui un cub de lemn (scade la `8`): acum al zecelea copac se sparge  
- [ ] Piatra nu e afectată de lemnul plin (rândurile sunt separate)  

### 3) Cristalul rar
1. La spargerea unei pietre (`costumul [număr] = 2`) tragi un zar: `alege aleator între 1 și 5`. Dacă e `1` (o dată din cinci), primești **și** un cristal: `ia (3)`
2. Piatra dă **oricum** o bucată de piatră. Cristalul e un **bonus**, nu un înlocuitor
3. Cristalul **nu se pune** (nu are costum). La L7 va intra în **rețetele de crafting**, de aceea îl strângem de pe acum
4. Eroul nu poate alege cristalul cu `E`: `ales` rămâne `1` sau `2`

**Încearcă tu — cristalul (4–5 min)**  
- [ ] Spargi 10 pietre: rândul `3` din `rucsac` crește de câteva ori, nu de fiecare dată  
- [ ] Piatra crește mereu cu `1`, cu sau fără cristal  
- [ ] Cristalul nu se poate pune: tasta `3` nu face nimic  

### 4) Un `E` mai scurt
1. Scriptul de pus citește acum din listă: `setează are la (element (ales) din [rucsac])`. **Dispare** `dacă (ales = 1) … altfel …` pentru citire
2. Plata e tot o singură linie: `înlocuiește item (ales) din [rucsac] cu (are − 1)`
3. Restul scriptului (raza, harta, celula liberă, `ux`, `uy`, `tip`, `difuzează pune`) rămâne la fel
4. Codul s-a **scurtat**, iar un material nou nu ar mai cere `dacă` în plus

**Încearcă tu — pusul (4 min)**  
- [ ] Cu `ales = 1` pui lemn și rândul `1` scade cu `1`  
- [ ] Cu `ales = 2` pui piatră și rândul `2` scade cu `1`  
- [ ] Cu rândul respectiv `0`: „Nu ai destule!” și nu apare cub  

---

## Greșeli frecvente
1. **Rucsacul crește de la sine sau scade cu mai mult de `1`** — ai folosit `+ 1` în afara lui `ia`, sau ai adunat de două ori.  
2. **Piatra dă lemn** — `ia` primește `costumul [număr]` greșit, sau `r` e `1` peste tot.  
3. **Cubul se sparge și cu rucsacul plin** — lipsește verificarea `element (costumul [număr]) din [rucsac] < cap` **înainte** de lovituri.  
4. **Cubul se strică, dar resursa dispare** — verifici capacitatea **după** ce ai spart. Verifică **înainte**.  
5. **Cristalul pică de fiecare dată** — zarul e `alege aleator între 1 și 1`, sau lipsește `= 1`.  
6. **Cristalul înlocuiește piatra** — ai pus `ia (3)` în loc de `ia (2)`, nu **după** el.  
7. **`E` pune cuburi cu rucsacul gol** — `are` e citit din `ales` greșit sau lipsește `are > 0`.  
8. **Rucsacul are mai mult de `3` rânduri** — la steag nu ai pus `șterge tot din [rucsac]` înainte de `adaugă`.  
9. **Un cod încă folosește `lemn` / `piatră`** — Scratch îți arată un bloc cu variabilă ștearsă; îl înlocuiești cu `element (…) din [rucsac]`.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`.  

---

## De făcut azi — „Lume de cuburi”, partea a patra
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — lista `rucsac` și `cap` · `ia (r)` · spargerea cu verificare de capacitate și cristal rar · `E` rescris cu rucsacul · lista vizibilă · `lemn` și `piatră` șterse · restart la steag |
| **Complet (ținta orei)** | Minim + **Slot** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L3.  
**Variabilă nouă, pentru toate:** `cap`. **Listă nouă, pentru toate:** `rucsac` (lasă-o bifată, pe scenă). Dacă ai personajul `Mână` din L3, îl poți șterge: Slot îi ia locul la Complet.  
La Complet adaugi `Slot`: un personaj nou cu **trei costume** (`copac`, `piatră`, `cristal`: mici, de circa `20` de pași) și două variabile **doar pentru acest personaj**: `nr` și `clona`.

- [ ] Variabila `cap` și lista `rucsac`  

### Pasul 2 — Rucsac, spargere și pus *(Minim)*
Ordinea e un **model**: poți schimba capacitatea sau șansa cristalului.

**Arhitect**: la scriptul de steag **ștergi** rândurile `setează lemn la 0` și `setează piatră la 0` și pui în loc:

<span style="color:#FF8C1A;font-weight:700">șterge tot din [rucsac]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `0` <span style="color:#FF8C1A;font-weight:700">la [rucsac]</span>  
<span style="color:#FF8C1A;font-weight:700">setează cap la</span> `9`  

*(`setează ales la 1` rămâne.)*

**Bloc**: blocul `ia`, nou:

<span style="color:#FF6680;font-weight:700">definește ia (r)</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element (r) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#FF8C1A;font-weight:700">(cap)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(r)` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((element (r) din [rucsac]) + 1)`  

**Bloc**: scriptul de clic, rescris:

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Erou])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `100` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(element ((costumul [număr])) din [rucsac])</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#FF8C1A;font-weight:700">(cap)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică lovituri cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(lovituri)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(idx)` <span style="color:#FF8C1A;font-weight:700">din [lume] cu</span> `0`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">ia</span> `(costumul [număr])`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#9966FF;font-weight:700">(costumul [număr])</span> <span style="color:#59C059;font-weight:700">=</span> `2` <span style="color:#59C059;font-weight:700">&gt; și &lt;</span><span style="color:#59C059;font-weight:700">(alege aleator între 1 și 5)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF6680;font-weight:700">ia</span> `3`  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [fantomă] la</span> `50`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Rucsac plin!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Prea departe!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

Dacă ai făcut Praful la L2, rândurile `setează bx`, `setează by` și `difuzează praf` rămân **înainte de** `șterge această clonă`.

**Erou**: scriptul `E` se scurtează. Păstrezi începutul (snap, rază, hartă, `caută`, `ce = 0`, nu sub erou) și înlocuiești **de la `dacă (ales = 1)`** în jos:

<span style="color:#FF8C1A;font-weight:700">setează are la</span> `(element (ales) din [rucsac])`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(are)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(ales)` <span style="color:#FF8C1A;font-weight:700">din [rucsac] cu</span> `((are) − 1)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează ux la</span> `(tx)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează uy la</span> `(ty)`  
↳ <span style="color:#FF8C1A;font-weight:700">setează tip la</span> `(ales)`  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `pune`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Nu ai destule!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

Apoi **ștergi** variabilele `lemn` și `piatră`. Dacă Scratch îți lasă bucăți care le foloseau (de exemplu la Mână), le rescrii cu `element (ales) din [rucsac]`.

- [ ] Rucsacul are `3` rânduri la steag și se vede pe scenă  
- [ ] Spargi copaci și pietre: rândurile `1` și `2` cresc; din când în când crește și `3`  
- [ ] La `9` într-un rând: „Rucsac plin!”, iar cubul rămâne  
- [ ] `E` pune și scade din rucsac, pentru lemn și pentru piatră  
- [ ] Steag din nou: rucsac gol, hartă nouă  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** strângi resurse până la `9`, vezi „Rucsac plin!”, pui un cub și mai poți sparge, iar un cristal apare din când în când.

### Pasul 3 — Slot *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Slotul, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Slot** (≥ 12 blocuri diferite). Variabilele `nr` și `clona` sunt private.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde și `clona` e `0` | `când se dă click pe steag`, `ascunde`, `setează clona la 0` |
| La mesajul `lume` (doar modelul) face **3 clone**, una lângă alta, în colțul de sus-stânga | `când primesc lume`, `dacă (clona = 0)`, `setează nr la 1`, `repetă 3`, `mergi la x: ((nr * 50) − 200) y: 130`, `creează o clonă a [mea]`, `modifică nr cu 1` |
| Fiecare clonă își ține tipul și se arată | `când încep ca și clonă`, `setează clona la 1`, `arată` |
| Repetă la nesfârșit: costumul `nr`, **numărul de bucăți** spus, iar slotul ales e mai mare | `la infinit`, `treci la costumul (nr)`, `spune (element (nr) din [rucsac])`, `dacă (ales = nr) atunci setează mărimea la 130 altfel setează mărimea la 100` |
| Clic pe un slot de lemn sau piatră îl alege (cristalul nu) | `când se dă click pe acest personaj`, `dacă (nr < 3)`, `setează ales la (nr)` |

**Tu alegi:** unde stau căsuțele și ce mărime au.

- [ ] Apar `3` căsuțe, fiecare cu numărul ei de bucăți  
- [ ] Clic pe căsuța de piatră: `ales = 2` și căsuța se mărește  
- [ ] Clic pe cristal: nu se întâmplă nimic  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** alegi materialul **doar cu mouse-ul**, fără tastele `1` și `2`.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet la „plin”:** un sunet scurt când spune „Rucsac plin!”.  
- [ ] ★★★ **Provocare:** **capacitate pe tip.** În loc de `cap`, o listă `cap_r` cu `12`, `9`, `3` (lemn, piatră, cristal). Schimbi `ia` și scriptul de clic să citească `element (r) din [cap_r]`. Scrii singur scripturile și verifici că cristalul se oprește la `3`.

## Recapitulare rapidă
1. `rucsac` e o listă: rândul = tipul resursei (`1` lemn, `2` piatră, `3` cristal)  
2. `ia (r)` adaugă doar dacă e loc (`< cap`)  
3. Spargerea verifică **înainte**: rază, apoi rucsac, apoi lovituri  
4. Cristalul: `alege aleator între 1 și 5 = 1` la piatră  
5. `E` citește și scade din listă cu `ales` (un singur script, nu `dacă … altfel`)  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(modificat)*: steag → `șterge tot din rucsac` → `repetă 3: adaugă 0` → `cap 9` → `ales 1`

**Bloc** *(6 scripturi)*  
`definește ia (r)` → `dacă element r < cap` → `înlocuiește item r cu +1`  
clic → `dacă distanța < 100` → `dacă rucsac(costum) < cap` → `lovituri − 1` → `sunet` → `dacă lovituri < 1`: `lista 0` → `ia (costum)` → `dacă piatră și zar = 1` → `ia 3` → `șterge` · `altfel` `fantomă` · `altfel` `Rucsac plin!` · `altfel` `Prea departe!`

**Erou** *(E rescris)*: `are = rucsac(ales)` → `dacă are > 0` → `rucsac(ales) − 1` → `ux`, `uy`, `tip` → `pune` · `altfel` `Nu ai destule!`

**Slot** *(Complet, 4 scripturi)*  
steag → `ascunde` → `clona 0` · lume → `dacă clona = 0` → `nr 1` → `repetă 3`: `mergi la` → `clonă` → `nr + 1`  
clonă → `clona 1` → `arată` → `la infinit`: `costum nr` → `spune rucsac(nr)` → `mărime 130/100`  
clic → `dacă nr < 3` → `ales = nr`

**Quiz scurt (cu profesorul):**  
- De ce rândul din listă e și tipul resursei?  
- De ce verifici capacitatea **înainte** să lovești cubul?  
- Cum ai adăuga un al patrulea material fără cod nou?  
- De ce `E` s-a scurtat?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Slot, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetul la „plin”.  
- Dacă ai terminat Bonusul: încerci `cap = 5` sau `cap = 20` și simți cum se schimbă jocul. La L5 harta se împarte în **două zone**, cu alte resurse în fiecare.
