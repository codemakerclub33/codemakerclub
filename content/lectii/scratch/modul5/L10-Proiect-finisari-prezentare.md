# Lecția 10 — Finisări + prezentare: Maestru de jocuri
### Repari ce a găsit colegul, adaugi sunete, record și ajutor, apoi îți prezinți jocul clasei
**Modulul 5 · Reguli de joc · Block 3 · Fir L7→L10**  
**Code Maker Club · Maestru de jocuri**

> Ultima oră a proiectului „Peștera Cristalelor”. Azi **nu mai adaugi mecanică nouă**: repari, finisezi și **arăți jocul**. La final primești insigna **Maestru de jocuri**.  
> Fișier: `Prenume_Nume_M5_Proiect` (**același** ca la L7, L8 și L9)  
> Ai nevoie de **foaia de design** și de **lista de reparat** din testul cu colegul de la L9.

---

## Obiectiv
La finalul orei ai un joc **mai curat** (greșelile găsite la L9, reparate), cu **sunete**, **record** și **un text de ajutor** pe meniu, iar tu ai **prezentat** jocul clasei în `1–2` minute.  
**Minim:** lista de reparat (cel puțin **o** greșeală reparată) · sunete (cel puțin `3`) · recordul (variabila `record`) · textul de ajutor pe meniu · prezentarea. Arbitrul are cel puțin **10 blocuri diferite**. **Minim e suficient pentru insignă.**  
**Ținta orei (Complet):** personajul **Confetti**, o ploaie de confetti la medalia de aur, scrisă **după o schemă**, cu cel puțin **12 blocuri diferite**. Tu alegi culorile și câte bucăți cad.

## De ce contează
Diferența dintre un proiect și un **joc** stă în finisări: sunetul te anunță că ai prins un cristal, recordul te face să mai joci o dată, ajutorul te scutește de explicații. Iar un joc se **prezintă**: spui ce ai făcut, ce a fost greu și ce ai învățat. Așa arată un **Maestru de jocuri**: reguli grele **și** un joc pe care îl poate juca oricine.

**În clasă:** variabilele pentru toate personajele sunt cele de la L9, plus `record` și `record_nou`. **Variabila `record` nu se pune pe `0` la steag**, altfel își pierde rostul.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + demo: un joc cu sunet, record și confetti |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Peștera Cristalelor”, finisări (vezi **Minim vs Complet**). **Stop cod la minutul 85**; apoi teste și prezentări |
| 105–120 | Recap Modul 5 + quiz + **insignă** |

**Capitole azi (9):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în tot modulul 5.)*

**Blocuri noi azi:** niciunul. Reiei sunetele, variabilele, efectele grafice și clonele.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe steag`, `când primesc`, `difuzează` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `repetă până când`, `dacă … atunci … altfel`, `creează o clonă a [mea]`, `când încep ca și clonă`, `șterge această clonă`, `așteaptă` |
| <span style="color:#4C97FF;font-weight:700">Mișcare</span> | `mergi la x: y:`, `modifică x cu`, `modifică y cu`, `poziția y` |
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `setează … la`, `modifică … cu` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) > ( )`, `( ) = ( )`, `alege aleator între`, `alătură ( ) ( )` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `arată`, `ascunde`, `spune`, `setează efectul [culoare] la`, `setează mărimea la` |
| <span style="color:#CF63CF;font-weight:700">Sunet</span> | `pornește sunetul`, `oprește toate sunetele` |

### 1) Lista de reparat
1. Iei foaia de la L9: ce l-a încurcat pe coleg și ce ai găsit tu. Pui lucrurile **în ordine**: întâi ce **strică jocul** (nu pornește, nu se termină), apoi ce **încurcă** (nu se înțelege), apoi ce e **frumos de avut**
2. Repari întâi primele două feluri. Frumosul vine **după**
3. Fiecare reparație o **testezi** imediat: o schimbare mică, apoi steagul verde, apoi încă o schimbare
4. **Stop cod la minutul 85.** După, repari doar greșeli mici

**Încearcă tu — reparația (5 min)**  
- [ ] Pe foaie ai lista, în ordine: strică jocul · încurcă · frumos de avut  
- [ ] Ai reparat cel puțin **o** greșeală din primele două feluri  
- [ ] După reparație ai apăsat steagul verde și jocul pornește curat, cu meniul  

### 2) Sunete
1. Un sunet **răspunde** unei întâmplări: cristal luat, săritură, lovitură, final. Pui `pornește sunetul` **exact** acolo unde se întâmplă lucrul
2. Cristalul are deja `Pop`. Adaugi un sunet scurt la **săritură** (în scriptul de mers al lui Erou), unul la **lovitură** (în scriptul de lovitură) și unul la **final** (în scriptul lui Final)
3. Sunetele alese de tine, din biblioteca de sunete (sau înregistrate). **Nu** prea multe deodată: un sunet scurt pentru fiecare întâmplare
4. Un sunet **lung** pus la `final` poate continua după restart. De aceea, la steag, în Arbitru, adaugi `oprește toate sunetele`

**Încearcă tu — sunetele (4–5 min)**  
- [ ] Săritura, cristalul și lovitura au fiecare câte un sunet, **diferit**  
- [ ] La ecranul de final se aude un sunet  
- [ ] Apeși steagul verde în mijlocul jocului: nu se mai aude niciun sunet vechi  

### 3) Record și ajutor
1. **Recordul:** variabila `record` ține cel mai mare scor. La câștig, dacă `scor > record`, `record` ia valoarea lui `scor`, iar `record_nou` devine `1`. Recordul **nu** se pune pe `0` la steag, dar `record_nou` **da**
2. Ecranul de final arată recordul: „Record nou!” sau „Scor … · Record …”
3. **Ajutorul:** pe meniu, sub titlu, o frază scurtă cu comenzile: „Săgeți: mergi · Spațiu: sari”. Un joc bun se explică singur
4. Nu faci ecrane noi: schimbi doar ce spune Start

**Încearcă tu — recordul (4–5 min)**  
- [ ] La primul câștig apare „Record nou!”, iar `record` ia valoarea scorului  
- [ ] Al doilea joc cu scor mai mic: apare „Scor … · Record …”, iar `record` rămâne la fel  
- [ ] Meniul spune cum se joacă  

### 4) Prezentarea
1. Prezentarea durează `1–2` minute. Pe foaie scrii **înainte** cinci propoziții:  
   1) „Jocul meu se numește …”  
   2) „În el tu …” *(sari, strângi cristale, eviți spinii…)*  
   3) „Partea grea a fost … și am rezolvat cu …” *(`viteza_y`, liste, `încheie`, imun…)*  
   4) „Sunt mândru de …”  
   5) **Demo 30–40 de secunde:** meniu → joci → final
2. **Exersezi** demo-ul o dată, cu cronometrul: nu depășești `2` minute
3. Regulile sălii: aplauze la final · fiecare spune **un compliment** și **o idee**
4. Prezentarea se face **din fișierul salvat**, fără să mai modifici ceva în ultimul moment

**Încearcă tu — prezentarea (5 min)**  
- [ ] Ai cele `5` propoziții scrise pe foaie  
- [ ] Ai exersat demo-ul o dată, cu cronometrul, și ai încăput în `2` minute  
- [ ] Fișierul `Prenume_Nume_M5_Proiect` e salvat și deschis la meniu  

---

## Greșeli frecvente
1. **O funcție mare după minutul 85** — oprește-te; ce nu încape rămâne pentru alt proiect.  
2. **Prezentare fără demo** — arată jocul, nu doar spune.  
3. **Sunetele rămân după restart** — la steag, în Arbitru, lipsește `oprește toate sunetele`.  
4. **Recordul dispare la fiecare joc** — l-ai pus pe `0` la steag.  
5. **„Record nou!” apare mereu** — `record_nou` nu se pune pe `0` la steag.  
6. **Un sunet pentru fiecare cristal se aude de zeci de ori** — l-ai pus într-o buclă, în loc de la atingere.  
7. **Confetti-ul rămâne pe ecran** — clona nu dispare când ajunge jos, sau nu se pune ascuns la steag.  
8. **Meniul acoperă textul de ajutor** — `spune` pe Start are alt text, sau Start nu e în față.  
9. **Fișier greșit** — azi e `Prenume_Nume_M5_Proiect`, același ca la L7–L9.  
10. **Confuzie cu Cube Crafter** — acela e Modulul 6.  

---

## De făcut azi — „Peștera Cristalelor”, finisări și prezentare
Salvat: `Prenume_Nume_M5_Proiect`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit” + insignă)** | **Pasul 1 + Pasul 2 + Pasul 3** — lista de reparat (≥ 1 reparație) · ≥ `3` sunete · `record` și ecran de final cu recordul · text de ajutor pe meniu · **prezentare** · salvare |
| **Complet (ținta orei)** | Minim + **Confetti** (≥ 12 blocuri diferite), scris **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Reparații și sunete *(Minim)*
Repari ce ai pe lista ta. Apoi adaugi sunetele. Pe **Arbitru**, la steag, ca să nu rămână sunete vechi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#CF63CF;font-weight:700">oprește toate sunetele</span>  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează nivel la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează nivel_gata la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează cristale la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează record_nou la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează timp la</span> `120`  

La **Erou**, în scriptul de mers și săritură, un sunet la săritură *(alegi tu sunetul)*:

<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#5CB1D1;font-weight:700">tasta [spațiu] apăsată?</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#59C059;font-weight:700">și</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(pe_sol)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span><span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează viteza_y la</span> `13`  
↳ <span style="color:#FF8C1A;font-weight:700">setează pe_sol la</span> `0`  
↳ <span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunetul tău]`  

La **Erou**, în scriptul de lovitură, **un sunet scurt** după `modifică vieți cu -1`. La **Țel**, un sunet după `setează nivel_gata la 1`. La **Final**, un sunet la `final` (vezi Pasul 2).

- [ ] Lista de reparat, cu cel puțin o greșeală reparată  
- [ ] Sunete la săritură, la cristal, la lovitură și la final  
- [ ] `oprește toate sunetele` la steag, în Arbitru  

### Pasul 2 — Record și ajutor *(Minim)*
**Variabile noi:** `record` și `record_nou`, **pentru toate personajele**; `record` îl **creezi o dată** și nu îl mai pui pe `0`.

Pe **Arbitru**, în blocul `încheie (r)`, după `modifică scor cu ((vieți) * 20)` și **înainte** de medalii, adaugi recordul:

<span style="color:#FF6680;font-weight:700">definește încheie (r)</span>  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `curăță` <span style="color:#E6A800;font-weight:700">și așteaptă</span>  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(r)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `((vieți) * 20)`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FF8C1A;font-weight:700">(record)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează record la</span> <span style="color:#FF8C1A;font-weight:700">(scor)</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează record_nou la</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `129` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `99` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `2`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `3`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#FF8C1A;font-weight:700">setează medalie la</span> `((r) + 2)`  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  

**Final**, cu sunet și cu recordul:

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> <span style="color:#FF8C1A;font-weight:700">(medalie)</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">mergi la stratul [în față]</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[sunetul tău]`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(record_nou)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Record nou! Scor: ] (scor))`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură (alătură [Scor: ] (scor)) (alătură [ · Record: ] (record)))`  

**Start**, cu ajutor (schimbi doar `spune` din scriptul de la steag):

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
<span style="color:#9966FF;font-weight:700">mergi la stratul [în față]</span>  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#9966FF;font-weight:700">spune</span> `Peștera Cristalelor · Săgeți: mergi · Spațiu: sari`  

- [ ] La primul câștig apare „Record nou!”  
- [ ] La un scor mai mic, `record` rămâne la fel, iar finalul spune „Scor … · Record …”  
- [ ] Meniul spune cum se joacă  
- [ ] Salvat: `Prenume_Nume_M5_Proiect`  

### Pasul 3 — Prezentarea *(Minim)*
Minutul `85`: **Stop cod.** Apoi: o rundă de test completă (meniu → joc → final), repornești de la steag, verifici fișierul salvat și îți exersezi prezentarea cu cele `5` propoziții și cu demo-ul.

- [ ] Ai jucat o dată tot jocul după ultimele schimbări  
- [ ] Ai cele `5` propoziții și ai exersat demo-ul  
- [ ] Ai prezentat clasei (`1–2` minute)  
- [ ] Ai spus un compliment și o idee colegilor la prezentările lor  

**→ Minim când:** ai finisările din Pașii 1 și 2 și ai prezentat. **Atunci primești insigna.**

### Pasul 4 — Confetti *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajul, iar blocurile le alegi tu.

**Confetti** (≥ 12 blocuri diferite): un pătrat mic, colorat, desenat de tine. Cade la **medalia de aur** (`medalie = 1`).

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă ascuns, mic | `ascunde`, `setează mărimea la` |
| La `final`, dacă ai medalie de aur, face `30` de clone sus, în locuri aleatorii, cu **culori diferite** | `când primesc final`, `dacă (medalie = 1)`, `repetă 30`, `mergi la x: (alege aleator …) y: 180`, `setează efectul [culoare] la (alege aleator între 0 și 200)`, `creează o clonă a [mea]`, `așteaptă 0,1` |
| Clona cade, ușor în lateral, până jos, apoi dispare | `când încep ca și clonă`, `arată`, `repetă până când (poziția y < -170)`, `modifică y cu (alege aleator între -6 și -3)`, `modifică x cu (alege aleator între -2 și 2)`, `șterge această clonă` |

**Tu alegi:** culorile, câte bucăți cad și cât de repede.

- [ ] La medalia de aur cad confetti colorate, care dispar jos  
- [ ] La argint sau bronz nu cade nimic  
- [ ] Steag din nou → nu rămâne nicio bucată pe ecran  
- [ ] Salvat din nou: `Prenume_Nume_M5_Proiect`  

**Gata Complet când:** câștigi cu medalie de aur și vezi confetti, apoi repornești curat.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Muzică de fundal:** un sunet lung, în buclă, care se oprește la `final`.  
- [ ] ★★★ **Provocare:** **al patrulea nivel secret.** Adaugi rânduri în liste și un nivel în plus, care apare doar după medalia de aur. Scrii singur scripturile.

## Recapitulare rapidă — modulul 5
1. Fizică și săritură, scroll, inamici cu minte, nivele din liste, blocuri proprii, magazin  
2. Proiectul mare: foaie → schelet → nivele și inamici → joc complet → finisări  
3. **Finisările** (sunet, record, ajutor) fac un joc din proiect  
4. **Prezentarea:** titlu, ce faci, ce a fost greu, mândru, demo  
5. Insignă **Maestru de jocuri**. Urmează **Modulul 6**, Cube Crafter  

## Schema pe scurt *(pe foaie)*

**Arbitru**: steag → `oprește toate sunetele` → variabile (`record` rămâne) → `record_nou 0` · încheie (r) → `dacă r = 1` → `scor + vieți * 20` → `dacă scor > record` → `record` → `record_nou 1` → medalie → `final`  
**Final**: final → `costum (medalie)` → `arată` → sunet → `dacă record_nou = 1` → `Record nou!` `altfel` `Scor … · Record …`  
**Start**: steag → `arată` → `spune` titlu și ajutor  
**Confetti** *(Complet)*: final → `dacă medalie = 1` → `repetă 30`: culoare la întâmplare → `clonă` · clonă → cade → `șterge`

**Quiz scurt (cu profesorul):**  
- Ce 3 finisări ai făcut?  
- De ce `record` nu se pune pe `0` la steag?  
- Ce regulă de joc ai explicat în prezentare?  
- Ce modul urmează?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Confetti, în același `Prenume_Nume_M5_Proiect`.  
- Dacă ai Complet: faci Bonusul cu muzica de fundal.  
- Joacă-l pe cineva din familie și întreabă ce să mai repari.
