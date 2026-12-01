# Lecția 2 — Spargem piatra
### Clic pe un cub din apropiere, îl spargi și primești lemn sau piatră
**Modulul 6 · Lume de cuburi · Block 1**  
**Code Maker Club · Cube Crafter**

> Azi eroul din L1 învață să **spargă**. Faci clic pe un copac sau pe o piatră: dacă e **destul de aproape**, cubul se strică (piatra, din **două** lovituri), dispare din hartă și primești lemn sau piatră.  
> Nu e Minecraft oficial: e jocul tău. Continui fișierul **`Prenume_Nume_M6_LumeCuburi`**.  
> Fără alt fișier: deschizi jocul din L1 și îl **extinzi**. La sfârșit el trebuie să meargă cap-coadă, cu restart la steag.

---

## Obiectiv
La finalul orei eroul merge printre cuburi și le sparge cu mouse-ul. Cubul stricat **dispare de pe ecran și din listă**, iar contoarele `lemn` și `piatră` cresc. Dacă dai clic pe un cub prea departe, el spune „Prea departe!”.  
**Minim:** un script de **clic pe clona de Bloc** (cu **rază de minat**, lovituri și resurse), două contoare pe scenă, sunet la lovitură. Clona de Bloc are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajul nou, **Praf** (nori mici care zboară când se sparge un cub), scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi culoarea, mărimea și viteza prafului.

## De ce contează
La L1 ai văzut că harta stă în **listă**, iar cuburile de pe ecran sunt doar desenul ei. Dacă ștergi doar clona, cubul dispare din ochi, dar lista încă spune „aici e un copac”: eroul s-ar lovi de un **cub nevăzut**. Dacă schimbi doar lista, cubul rămâne desenat, iar eroul trece prin el. Un cub se sparge **corect** numai dacă schimbi **și lista, și clona**. Regula asta ține tot jocul: la L3 vei pune cuburi, la L4 vei număra resurse.

**În clasă:** variabilele pentru toate personajele sunt `pași`, `ce`, `lemn` și `piatră` (la Complet și `bx`, `by`). Variabila `lovituri` este **doar pentru Bloc** (lângă `px`, `py`, `idx`). Variabila `clona` este **doar pentru Praf**. Lista `lume` rămâne **pentru toate personajele**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: eroul sparge un copac, apoi o piatră (două lovituri) |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi” — partea a doua (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span>  
*(Folosești ce ai învățat în M1–M5 și în L1.)*

**Blocuri noi azi:** `distanța până la [Erou]` (Detectare) și `când se dă click pe acest personaj` pe o **clonă**. Ce e nou ca **idee**: raza de minat și o spargere care schimbă lista și desenul deodată.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe acest personaj`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `dacă … atunci … altfel`, `repetă`, `șterge această clonă`, `când încep ca și clonă`, `creează o clonă a [mea]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mută ( ) pași`, `orientează-te în direcția`, `mergi la x: y:` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `spune … pentru … secunde`, `setează efectul [fantomă] la`, `modifică efectul [fantomă] cu`, `arată`, `ascunde`, `costumul [număr]` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `modifică … cu`, `setează … la`, `înlocuiește item ( ) din [ ] cu`, `element ( ) din` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `<`, `=`, `alege aleator între` |
| <span style="color:#5CB1D1;font-weight:700">Detectare</span> | `distanța până la [Erou]` |

### 1) Spargerea schimbă lista **și** clona
1. Fiecare clonă de Bloc își ține în `idx` rândul ei din lista `lume` (L1). Când o spargi, rândul `idx` din listă devine `0`: `înlocuiește item (idx) din [lume] cu 0`
2. Imediat după, clona se șterge (`șterge această clonă`). Acum lista **și** ecranul spun același lucru: celula e goală
3. Eroul poate merge prin acea celulă, pentru că blocul `mută` din L1 citește lista și găsește `0`
4. Fără lista actualizată, ar exista **cuburi nevăzute**, iar fără ștergerea clonei, **cuburi-fantomă** prin care treci

**Încearcă tu — lista și ecranul (4 min)**  
- [ ] Apeși steagul, apoi **pe scenă** (în lista `lume` vizibilă) schimbi **de mână** un `1` în `0`: eroul poate trece prin celula respectivă, dar cubul **rămâne desenat**  
- [ ] Faci invers: ștergi o clonă (doar cu un script de test) și lista rămâne `1`: eroul **nu** poate trece prin locul gol  
- [ ] Spui în cuvintele tale de ce spargerea trebuie să schimbe **amândouă**  

### 2) Raza de minat
1. Clona de Bloc primește scriptul `când se dă click pe acest personaj`. Nu orice clic sparge: cubul trebuie să fie **aproape de erou**
2. Măsori cu `distanța până la [Erou]`. Un cub din celula de lângă erou e la `32`, la două celule `64`, la trei `96`, la patru `128`. Regula noastră: **`distanța < 100`**, adică eroul sparge până la **trei celule** distanță
3. Dacă e prea departe, clona spune „Prea departe!” o secundă și **nu** se întâmplă nimic altceva
4. **Atenție:** clicul se dă pe **cub**, nu pe erou. Dacă îți pare că „nu merge”, verifică și că Cursorul (Complet) are interiorul **gol** și conturul **subțire**, altfel prinde el clicul

**Încearcă tu — raza (4 min)**  
- [ ] Dai clic pe un cub de lângă erou: **nu** spune „Prea departe!”  
- [ ] Dai clic pe un cub din capătul scenei: spune „Prea departe!”  
- [ ] Mergi spre acel cub, până ajungi la trei celule de el: acum merge  

### 3) Lovituri: copacul una, piatra două
1. Fiecare cub are o variabilă privată `lovituri`. La naștere, clona o ia direct din listă: `setează lovituri la (element (idx) din [lume])`. Copacul are valoarea `1`, piatra `2`: **numărul din listă e și numărul de lovituri**
2. La fiecare clic reușit: `modifică lovituri cu -1`, apoi `pornește sunetul`
3. Dacă `lovituri < 1`, cubul se **sparge**: lista primește `0`, ești plătit cu resursa, clona se șterge
4. Dacă mai are lovituri, cubul doar **se estompează** (`setează efectul [fantomă] la 50`), ca să vezi că l-ai lovit.

**Încearcă tu — loviturile (4–5 min)**  
- [ ] Un copac se sparge dintr-un clic  
- [ ] O piatră se estompează la primul clic și se sparge la al doilea  
- [ ] După spargere, eroul merge prin celula goală  

### 4) Resurse, sunet și restart
1. Resursa depinde de **costumul** clonei: costumul `1` (copac) dă `lemn`, costumul `2` (piatră) dă `piatră`. Folosești `costumul [număr]`
2. Variabilele `lemn` și `piatră` sunt **pentru toate**, vizibile pe scenă. Arhitectul le pune pe `0` la steag, ca să nu moștenești resurse din runda trecută
3. Sunetul îl ai pe Bloc: un sunet scurt (de exemplu `Pop`), la fiecare lovitură
4. La steag, **toate clonele dispar** (clonele nu supraviețuiesc steagului), harta e nouă și contoarele sunt la `0`

**Încearcă tu — resursele (4–5 min)**  
- [ ] Spargi 3 copaci: `lemn` este `3`, `piatră` rămâne `0`  
- [ ] Spargi 2 pietre: `piatră` este `2`  
- [ ] Steag din nou: contoarele sunt `0`, harta e alta  

---

## Greșeli frecvente
1. **Eroul trece printr-un cub spart, dar și printr-unul întreg** — pui `0` în rândul greșit din listă. Folosește `idx`, nu `(idx + 1)` sau altă variabilă.  
2. **Cubul dispare, dar eroul nu poate trece prin loc** — lipsește `înlocuiește item (idx) din [lume] cu 0`.  
3. **Cubul rămâne desenat, dar lista e `0`** — lipsește `șterge această clonă`.  
4. **Toate cuburile se sparg dintr-un clic** — `lovituri` e pus mereu pe `1`, nu din `element (idx) din [lume]`.  
5. **Piatra se sparge dintr-o lovitură** — ai scris `lovituri < 2` sau ai setat `lovituri` pe `1`.  
6. **Se sparge și de departe** — lipsește `distanța până la [Erou] < 100`, sau ai pus `>` în loc de `<`.  
7. **Resursele nu cresc** — lipsește `modifică lemn cu 1` / `modifică piatră cu 1`, sau variabila e „doar pentru acest personaj”.  
8. **Lemnul și piatra se încurcă** — condiția `costumul [număr] = 1` e greșită.  
9. **Contoarele nu se pun pe `0` la steag** — Arhitectul nu le resetează.  
10. **Fișier greșit** — azi continui `Prenume_Nume_M6_LumeCuburi`, nu un fișier nou.  

---

## De făcut azi — „Lume de cuburi”, partea a doua
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2** — variabilele `lemn`, `piatră`, `lovituri` · clona de Bloc se sparge cu clic, doar în rază (`< 100`), copacul din 1 lovitură și piatra din 2 · lista se schimbă · contoarele cresc · sunet · restart la steag |
| **Complet (ținta orei)** | Minim + **Praf** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Pregătirea *(Minim)*
Deschizi `Prenume_Nume_M6_LumeCuburi` din L1. Nu ștergi nimic.  
**Variabile noi:** `lemn` și `piatră`, **pentru toate personajele** (lasă-le bifate, pe ecran). Pe **Bloc** adaugi `lovituri`, **doar pentru acest personaj**.  
**Sunet:** pe `Bloc` adaugi un sunet scurt din bibliotecă, de exemplu `Pop`.  
La Complet adaugi `Praf`, **un personaj nou**: un cerc maro-gri de circa `10` pași, cu variabila **`clona`**, **doar pentru acest personaj**, și două variabile **pentru toate**: `bx` și `by`.

- [ ] Variabilele `lemn`, `piatră` (pentru toate) și `lovituri` (doar Bloc)  
- [ ] Sunetul pe Bloc  

### Pasul 2 — Clona de Bloc *(Minim)*
Ordinea e un **model**: poți schimba numărul de lovituri sau textul.

**Arhitect**: la scriptul de la steag, **după** `șterge tot din [lume]`, adaugi:

<span style="color:#FF8C1A;font-weight:700">setează lemn la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează piatră la</span> `0`  

**Bloc**: scriptul clonei din L1 primește un rând nou:

<span style="color:#FFAB19;font-weight:700">când încep ca și clonă</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#FF8C1A;font-weight:700">setează lovituri la</span> `(element (idx) din [lume])`  

Clicul pe clonă este un script nou:

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">(distanța până la [Erou])</span> <span style="color:#59C059;font-weight:700">&lt;</span> `100` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică lovituri cu</span> `-1`  
↳ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(lovituri)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `(idx)` <span style="color:#FF8C1A;font-weight:700">din [lume] cu</span> `0`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#9966FF;font-weight:700">(costumul [număr])</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică lemn cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică piatră cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">șterge această clonă</span>  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">setează efectul [fantomă] la</span> `50`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Prea departe!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secunde  

- [ ] Un copac se sparge dintr-un clic, o piatră din două  
- [ ] Clic prea departe: „Prea departe!”  
- [ ] Contoarele cresc corect, iar eroul poate merge prin celulele sparte  
- [ ] Steag din nou: contoarele sunt `0`  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

**→ Minim când:** poți sparge un copac și o piatră, vezi `lemn` și `piatră` crescând, iar cubul spart rămâne spart (eroul trece prin el).

### Pasul 3 — Praful *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** Praful, iar blocurile le alegi tu. Scripturile din Pașii 1 și 2 rămân, doar adaugi.

**Pe Bloc** adaugi **două rânduri** în scriptul de clic, în ramura „se sparge”, **înainte** de `șterge această clonă`: `setează bx la (poziția x)`, `setează by la (poziția y)` și `difuzează praf`.

**Praf** (≥ 12 blocuri diferite). Variabila `clona` e privată.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag se ascunde și își pune `clona` pe `0` (modelul) | `când se dă click pe steag`, `ascunde`, `setează clona la 0` |
| La mesajul `praf` (doar modelul!) face **4 nori** care pornesc din locul spargerii, fiecare în altă direcție | `când primesc praf`, `dacă (clona = 0)`, `repetă 4`, `mergi la x: (bx) y: (by)`, `orientează-te în direcția (alege aleator între 1 și 360)`, `setează efectul [fantomă] la 0`, `creează o clonă a [mea]` |
| Fiecare nor zboară 10 repetări, se face tot mai transparent și dispare | `când încep ca și clonă`, `setează clona la 1`, `arată`, `repetă 10`, `mută 3 pași`, `modifică efectul [fantomă] cu 10`, `șterge această clonă` |

**De ce `dacă (clona = 0)`?** Și **clonele** primesc mesajele. Dacă spargi alt cub cât norii încă zboară, ei ar auzi `praf` și ar face **alți nori**, apoi alți nori, până se umple ecranul. Cu `clona = 1`, norii **ignoră** mesajul.

**Tu alegi:** culoarea prafului, mărimea (de exemplu `100` sau `60` %) și viteza (`mută 3` sau `5`).

- [ ] Când spargi un cub, norii zboară din locul lui și dispar  
- [ ] Spargi mai multe cuburi repede: nu apar nori în plus și nu se încarcă ecranul  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** spargi 5 cuburi la rând, repede, și de fiecare dată norii dispar singuri.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Sunet diferit:** pentru piatră alegi alt sunet decât pentru copac (aceeași condiție, `costumul [număr]`).  
- [ ] ★★★ **Provocare:** **noroc.** O piatră din cinci (`alege aleator între 1 și 5 = 1`) dă `3` bucăți de `piatră` în loc de `1`. Scrii singur scripturile, în ramura în care piatra se sparge.

## Recapitulare rapidă
1. Spargerea schimbă **două** lucruri: lista (`0`) și ecranul (`șterge această clonă`)  
2. Raza de minat: `distanța până la [Erou] < 100` (cam trei celule)  
3. `lovituri` începe din lista `lume`: copac `1`, piatră `2`  
4. Resursa depinde de `costumul [număr]`  
5. Clonele primesc și ele mesaje: le protejezi cu `clona`  
6. Nume: **`Prenume_Nume_M6_LumeCuburi`** — același până la L10  

## Schema pe scurt *(pe foaie)*

**Arhitect** *(+2 rânduri)*: la steag → `lemn 0` → `piatră 0`

**Bloc** *(4 scripturi)*  
steag → `ascunde` · lume → grila (L1)  
clonă → `arată` → `lovituri` din listă  
clic → `dacă distanța < 100` → `lovituri − 1` → `sunet` → `dacă lovituri < 1`: `lista idx = 0` → `lemn` sau `piatră` → `șterge` · `altfel` `fantomă 50` · `altfel` `spune Prea departe`

**Praf** *(Complet, 3 scripturi)*  
steag → `ascunde` → `clona 0` · praf → `dacă clona = 0` → `repetă 4`: `mergi la bx, by` → `direcție la întâmplare` → `clonă` · clonă → `clona 1` → `arată` → `repetă 10`: `mută`, `fantomă + 10` → `șterge`

**Quiz scurt (cu profesorul):**  
- Ce se întâmplă dacă schimbi doar lista, nu și clona?  
- De ce `lovituri` ia valoarea din listă?  
- Cât de departe poți sparge? *(sub `100` = până la trei celule)*  
- De ce Praful are nevoie de `clona`?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Praful, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu sunetele diferite.  
- Dacă ai terminat Bonusul: încerci raza `70` sau `130` și simți cum se schimbă jocul. La L3 vei **pune** cuburi: aceeași listă, dar cu un număr în loc de `0`.
