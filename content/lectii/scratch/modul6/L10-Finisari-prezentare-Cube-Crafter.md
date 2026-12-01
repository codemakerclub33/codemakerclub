# Lecția 10 — Finisări + prezentare: Cube Crafter
### Repari ce a găsit colegul, adaugi sunete și un record de timp, apoi îți prezinți jocul clasei
**Modulul 6 · Lume de cuburi · Block 3 · Fir L7→L10**  
**Code Maker Club · Cube Crafter**

> Ultima oră a proiectului „Lume de cuburi”. Azi **nu mai adaugi mecanică nouă**: repari, finisezi și **arăți jocul**. La final primești insigna **Cube Crafter**.  
> Fișier: `Prenume_Nume_M6_LumeCuburi` (**același** ca la L1–L9)  
> Ai nevoie de **lista de reparat**: ce l-a încurcat pe colegul de la L9 și ce ai găsit tu.

---

## Obiectiv
La finalul orei ai un joc **mai curat** (greșelile găsite, reparate), cu **sunete** și un **record de timp** care se păstrează între jocuri, iar tu ai **prezentat** jocul clasei în `1–2` minute.  
**Minim:** lista de reparat (cel puțin **o** greșeală reparată) · cel puțin `3` sunete · variabila `record` și mesajul de câștig cu recordul · prezentarea. Scriptul `câștigat` al Arhitectului are cel puțin **10 blocuri diferite**. **Minim e suficient pentru insignă.**  
**Ținta orei (Complet):** personajul **Confetti**, o ploaie de cuburi colorate la **medalia de aur**, scris **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi culorile și câte bucăți cad.

## De ce contează
Diferența dintre un proiect și un **joc** stă în finisări: un sunet te anunță că ai spart un bloc, un **record** te face să mai joci o dată, un ghid te scutește de explicații. Iar un joc se **prezintă**: spui ce ai făcut, ce a fost greu și ce ai învățat. Așa arată un **Cube Crafter**: o lume pe care o poate juca **oricine**, nu doar tu.

**În clasă:** variabilele pentru toate personajele sunt cele de la L9, plus **`record`** (cel mai bun timp) și **`record_nou`**. **Variabila `record` nu se pune pe `0` la steag**, altfel își pierde rostul.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: un joc cu sunet, record și confetti |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Lume de cuburi”, finisări (vezi **Minim vs Complet**). **Stop cod la minutul 85**; apoi teste și prezentări |
| 105–120 | Recap Modul 6 + quiz + **insignă** |

**Capitole azi (8):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Senzori</span>  
*(Folosești ce ai învățat în tot modulul 6.)*

**Blocuri noi azi:** niciunul. Reiei sunetele, variabilele, efectele grafice și clonele.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `repetă până când`, `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `așteaptă`, `stop [totul]` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția y` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `spune … pentru … secunde`, `setează efectul [culoare] la`, `setează mărimea la`, `mergi la stratul [în față]` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul`, `oprește toate sunetele` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `<`, `=`, `alege aleator între`, `alătură ( ) ( )` |

### 1) Lista de reparat
1. Iei foaia de la L9: ce l-a încurcat pe coleg și ce ai găsit tu. Pui lucrurile **în ordine**: întâi ce **strică jocul** (nu pornește, nu se termină), apoi ce **încurcă** (nu se înțelege), apoi ce e **frumos de avut**
2. Repari întâi primele două feluri. Frumosul vine **după**
3. Fiecare reparație o **testezi** imediat: o schimbare mică, apoi steagul verde, apoi încă o schimbare
4. **Stop cod la minutul 85.** După, repari doar greșeli mici

**Încearcă tu — reparația (5 min)**  
- [ ] Pe foaie ai lista, în ordine: strică jocul · încurcă · frumos de avut  
- [ ] Ai reparat cel puțin **o** greșeală din primele două feluri  
- [ ] După reparație ai apăsat steagul verde: meniu, Start, jocul pornește curat  

### 2) Sunete
1. Un sunet **răspunde** unei întâmplări: bloc spart, bloc pus, creatură lovită, obiect făcut, final. Pui `pornește sunetul` **exact** acolo unde se întâmplă lucrul
2. Adaugi cel puțin trei: la **spargere** (în scriptul de click al clonei de bloc), la **lovitura** primită (în scriptul lui Erou, când pierde o viață) și la **crafteză** (când obiectul chiar se face)
3. Sunete **scurte**, din biblioteca de sunete. Nu prea multe deodată
4. Un sunet **lung** poate continua după restart. De aceea, la steag, în Arhitect, adaugi `oprește toate sunetele`

**Încearcă tu — sunetele (4–5 min)**  
- [ ] Spargerea, lovitura și craftarea au fiecare câte un sunet, **diferit**  
- [ ] Un sunet se aude **o singură dată** pe întâmplare, nu de zeci de ori  
- [ ] Apeși steagul în mijlocul jocului: nu se mai aude niciun sunet vechi  

### 3) Recordul de timp
1. La L8 jocul măsoară `timp`. Acum îl **păstrăm**: variabila `record` ține **cel mai bun** (cel mai mic) timp. Un timp mai mic e mai bun, deci la câștig verifici `timp < record`
2. `record` pornește **mare** (de exemplu `9999`), ca prima victorie să fie mereu record. Îl setezi **o singură dată**, de mână (un bloc `setează record la 9999` pe care îl apeși cu click, apoi îl **ștergi**). La steag **nu** îl mai atingi
3. `record_nou` e `0` la steag, iar la câștig devine `1` doar dacă ai doborât recordul
4. Mesajul de câștig are două variante: „Record nou!” sau „Ai câștigat în … secunde! Record: …”

**Încearcă tu — recordul (4–5 min)**  
- [ ] La primul câștig apare „Record nou!”, iar `record` ia valoarea lui `timp`  
- [ ] Al doilea joc, mai lent: apare mesajul cu recordul vechi, iar `record` rămâne la fel  
- [ ] Apeși steagul: `record` **nu** se întoarce la `9999`  

### 4) Prezentarea
1. Prezentarea durează `1–2` minute. Pe foaie scrii **înainte** cinci propoziții:  
   1) „Jocul meu se numește …”  
   2) „În el tu …” *(minezi, construiești, faci o spadă, înfrângi creaturi)*  
   3) „Partea grea a fost … și am rezolvat cu …” *(liste, clone, `verifică`, blocuri cu intrări…)*  
   4) „Sunt mândru de …”  
   5) **Demo 30–40 de secunde:** meniu → Start → minezi → faci o misiune
2. **Exersezi** demo-ul o dată, cu cronometrul: nu depășești `2` minute
3. Regulile sălii: aplauze la final · fiecare spune **un compliment** și **o idee**
4. Prezentarea se face **din fișierul salvat**, fără să mai modifici ceva în ultimul moment

**Încearcă tu — prezentarea (5 min)**  
- [ ] Ai cele `5` propoziții scrise pe foaie  
- [ ] Ai exersat demo-ul o dată, cu cronometrul, și ai încăput în `2` minute  
- [ ] Fișierul `Prenume_Nume_M6_LumeCuburi` e salvat și deschis la meniu  

---

## Greșeli frecvente
1. **O funcție mare după minutul 85** — oprește-te; ce nu încape rămâne pentru alt proiect.  
2. **Prezentare fără demo** — arată jocul, nu doar spune.  
3. **Sunetele rămân după restart** — la steag, în Arhitect, lipsește `oprește toate sunetele`.  
4. **Un sunet se aude de zeci de ori** — l-ai pus într-o buclă, în loc de exact la întâmplare.  
5. **Recordul dispare la fiecare joc** — l-ai pus din nou pe `9999` la steag.  
6. **„Record nou!” apare mereu** — `record_nou` nu se pune pe `0` la steag, sau compari `timp > record` în loc de `timp < record`.  
7. **Niciodată record nou** — `record` a rămas `0` (nu l-ai setat pe `9999`).  
8. **Confetti-ul rămâne pe ecran** — clona nu dispare când ajunge jos, sau nu se pune ascuns la steag.  
9. **Confetti-ul apare sub medalie** — lipsește `mergi la stratul [în față]`.  
10. **Fișier greșit** — azi e `Prenume_Nume_M6_LumeCuburi`, același ca la L1–L9.  

---

## De făcut azi — „Lume de cuburi”, finisări și prezentare
Salvat: `Prenume_Nume_M6_LumeCuburi`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit” + insignă)** | **Pasul 1 + Pasul 2 + Pasul 3** — lista de reparat (≥ 1 reparație) · ≥ `3` sunete · `record` și mesajul de câștig · **prezentare** · salvare |
| **Complet (ținta orei)** | Minim + **Confetti** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Reparații și sunete *(Minim)*
Repari ce ai pe lista ta. Apoi adaugi sunetele. Pe **Arhitect**, la începutul scriptului de steag, **după** `setează stare la 0`, adaugi două blocuri:

<span style="color:#E6A800;font-weight:700">când se dă click pe steag</span>  
<span style="color:#FF8C1A;font-weight:700">setează stare la</span> `0`  
<span style="color:#CF63CF;font-weight:700">oprește toate sunetele</span>  
<span style="color:#FF8C1A;font-weight:700">setează record_nou la</span> `0`  
`… (restul scriptului, neschimbat) …`  

Apoi alegi **trei întâmplări** și pui câte un `pornește sunetul` exact acolo. De exemplu, la **Bloc**, în scriptul de click pe clonă, imediat după ce blocul se sparge, și la **Erou**, imediat după `modifică viață cu −1`:

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
`… (ce aveai: distanța, lovituri, ia (r)) …`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunetul tău]`  

La **crafteză**, un al treilea sunet, **doar** când obiectul chiar se face.

- [ ] Lista de reparat, cu cel puțin o greșeală reparată  
- [ ] Sunete la spargere, la lovitură și la crafteză  
- [ ] `oprește toate sunetele` la steag, în Arhitect  

### Pasul 2 — Recordul *(Minim)*
**Variabile noi, pentru toate personajele:** `record` și `record_nou`. Setezi `record` pe `9999` **o singură dată**, de mână, și ștergi blocul.

Scriptul `câștigat` al Arhitectului, cu record (înlocuiește cel de la L8):

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp)</span> <span style="color:#59C059;font-weight:700">&lt;</span> <span style="color:#FF8C1A;font-weight:700">(record)</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează record la</span> <span style="color:#FF8C1A;font-weight:700">(timp)</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează record_nou la</span> `1`  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunetul tău]`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(record_nou)</span> <span style="color:#59C059;font-weight:700">=</span> `1`<span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură (alătură [Record nou! ] (timp)) [ secunde])` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură (alătură (alătură [Ai câștigat în ] (timp)) [ secunde! Record: ]) (record))` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  
<span style="color:#FFAB19;font-weight:700">stop</span> `[totul]`  

- [ ] La primul câștig apare „Record nou!”  
- [ ] Un timp mai mare nu schimbă recordul  
- [ ] Steag din nou: `record` rămâne, `record_nou = 0`  
- [ ] Salvat: `Prenume_Nume_M6_LumeCuburi`  

### Pasul 3 — Prezentarea *(Minim)*
Minutul `85`: **Stop cod.** Apoi: o rundă de test completă (meniu → Start → misiuni → câștig), repornești de la steag, verifici fișierul salvat și îți exersezi prezentarea cu cele `5` propoziții și cu demo-ul.

- [ ] Ai jucat o dată tot jocul după ultimele schimbări  
- [ ] Ai cele `5` propoziții și ai exersat demo-ul  
- [ ] Ai prezentat clasei (`1–2` minute)  
- [ ] Ai spus un compliment și o idee colegilor la prezentările lor  

**→ Minim când:** ai finisările din Pașii 1 și 2 și ai prezentat. **Atunci primești insigna.**

### Pasul 4 — Confetti *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu.

**Confetti** (≥ 12 blocuri diferite): un cub mic, colorat, desenat de tine. Cade la **medalia de aur** (`timp < 300`).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascuns, mic | `ascunde`, `setează mărimea la` |
| La `câștigat`, dacă ai timp sub `300`, face `30` de clone sus, în locuri aleatorii, cu **culori diferite** | `când primesc câștigat`, `dacă (timp < 300)`, `repetă 30`, `mergi la x: (alege aleator …) y: 180`, `setează efectul [culoare] la (alege aleator între 0 și 200)`, `creează o clonă a [mea]`, `așteaptă 0.1` |
| Clona cade, ușor în lateral, până jos, apoi dispare | `când încep ca și clonă`, `mergi la stratul [în față]`, `arată`, `repetă până când (poziția y < −170)`, `modifică y cu (alege aleator între −6 și −3)`, `modifică x cu (alege aleator între −2 și 2)`, `șterge această clonă` |

**Atenție:** `stop [totul]` din scriptul Arhitectului oprește și confetti-ul după **3 secunde**. Alegi tu: mărești pauza dinaintea lui `stop`, sau lași ploaia mai scurtă.  
**Tu alegi:** culorile, câte bucăți cad și cât de repede.

- [ ] La medalia de aur cad cuburi colorate, care dispar jos  
- [ ] La argint sau bronz nu cade nimic  
- [ ] Steag din nou → nu rămâne nicio bucată pe ecran  
- [ ] Salvat din nou: `Prenume_Nume_M6_LumeCuburi`  

**Gata Complet când:** câștigi cu medalie de aur și vezi confetti, apoi repornești curat.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Trailer pe meniu:** în meniu, sub titlu, un text scurt care se schimbă la câteva secunde (sfaturi: „Sparge copacii!”, „Noaptea vin creaturile!”).  
- [ ] ★★★ **Provocare:** **mod ușor / greu.** Două butoane pe meniu, `Ușor` și `Greu`, care schimbă **numerele din tabelele de misiuni** (de exemplu `6` lemn → `3` sau `10`) și viața de start. O variabilă `dificultate`, **pentru toate**. Scrii singur scripturile.

## Recapitulare rapidă — modulul 6
1. Lume pe grilă din listă · spargi · construiești · rucsac · două zone · creaturi · crafting · misiuni · meniu  
2. Proiectul mare: **un singur joc**, construit în zece ore  
3. **Finisările** (sunet, record, ghid) fac un joc din proiect  
4. **Prezentarea:** titlu, ce faci, ce a fost greu, mândru, demo  
5. Insignă **Cube Crafter**  

## Schema pe scurt *(pe foaie)*

**Arhitect**: steag → `stare 0` → `oprește sunetele` → `record_nou 0` → … · câștigat → `dacă timp < record` → `record` → `record_nou 1` → sunet → `dacă record_nou = 1` `Record nou!` `altfel` `Record: …` → `stop totul`  
**Sunete**: spargere · lovitură · crafteză  
**Confetti** *(Complet)*: câștigat → `dacă timp < 300` → `repetă 30`: culoare la întâmplare → `clonă` · clonă → cade → `șterge`

**Prezentare**  
titlu → faci → greu → mândru → demo

**Quiz scurt (cu profesorul):**  
- Ce 3 sunete ai pus?  
- De ce `record` nu se pune pe `9999` la steag?  
- Care e misiunea jocului tău?  
- Cum se numește insigna?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Confetti, în același `Prenume_Nume_M6_LumeCuburi`.  
- Dacă ai Complet: faci Bonusul cu trailerul.  
- Joacă-l pe cineva din familie și întreabă ce să mai repari. Modulul 6 e închis: felicitări, **Cube Crafter**!
