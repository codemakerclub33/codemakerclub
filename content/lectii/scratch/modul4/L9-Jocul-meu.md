# Lecția 9 — Jocul meu: de la idee la publicare
### Ideea e a ta, regulile sunt ale tale, iar la final îl joacă altcineva
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci **jocul tău**, de la zero: alegi ideea, scrii regulile pe o foaie, construiești jocul cu **titlu, start, câștig, pierdere și „Joacă din nou”**, îl lași să-l testeze un coleg și îl pregătești de **publicare**.  
> Proiect: **„Jocul meu”** · fișier: `Prenume_Nume_M4_L9` (ex. `Ana_Pop_M4_L9`)  
> **Joc de sine stătător**, într-un fișier nou. Nu primești scripturile gata făcute: primești un **schelet** și o **cutie cu rețete** din lecțiile 1–8.

---

## Obiectiv
La finalul orei ai un joc al tău care se joacă de la titlu până la final, fără ajutor, și pe care un coleg îl poate juca în 5 minute, doar citind instrucțiunile de pe ecran.  
**Minim:** cel puțin **4 personaje**, **2 variabile**, un **ecran de titlu cu buton Start**, **câștig** și **pierdere**, un buton **„Joacă din nou”** și **un sistem** din cutia cu rețete.  
**Ținta orei (Complet):** Minim + **3 sisteme** din cutia cu rețete + **instrucțiuni** pe ecranul de titlu + **2 îmbunătățiri** făcute după testul colegului.

## De ce contează
Până acum ai construit 8 jocuri după un plan. Azi **tu** hotărăști: ce se întâmplă, cum se câștigă, cum arată. Un joc al tău e mai greu de început decât unul dat, dar are două ajutoare: **scheletul** (titlu, start, final, din nou) și **rețetele** (ce ai învățat deja). Un joc bun nu e cel cu cele mai multe lucruri, ci cel pe care îl poate juca altcineva **fără să-i explici**.

**În clasă:** variabilele de bază sunt `scor`, `vieți` și `țintă` (jocul se câștigă la scor mai mare decât ea: cu `9`, câștigi la 10 puncte). Restul le alegi tu.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + ce înseamnă „un joc cu final” |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Jocul tău (vezi **Minim vs Complet**) + test coleg |
| 105–120 | Publicare, recap, salvare |

**Capitole azi (toate):**  
<span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span>  
*(Folosești ce ai învățat în M1–M3 și în lecțiile 1–8 din M4.)*

**Blocuri noi azi:** niciunul. Reluăm tot, în jocul tău.

---

## Pas cu pas

### 1) Ideea pe foaie
Înainte de calculator, completezi **Foaia jocului** (4 minute):

| Întrebarea | Răspunsul tău |
|------------|---------------|
| Cum se numește jocul? | |
| Ce face jucătorul? (1 propoziție) | |
| Cum **câștigi**? (ex. 10 puncte) | |
| Cum **pierzi**? (ex. 0 vieți sau timpul a trecut) | |
| Cine sunt cele **4 personaje**? | |
| Ce **3 variabile** ai? (`scor`, `vieți` și încă una) | |

Câteva idei de pornire: o **misiune** (adună obiecte ferindu-te de ceva), un **joc de reflexe** (click pe ce apare), un **joc de păzit** (ceva vine spre tine și îl oprești), un **quiz cu poveste**, o **cursă**. Poți lua o idee din L1–L8 și o schimbi cât să fie a ta.

**Încearcă tu — foaia (5 min)**  
- [ ] Foaia are toate cele 6 rânduri completate  
- [ ] Poți explica jocul în 2 propoziții, fără calculator  
- [ ] Regula de câștig și cea de pierdere sunt **numere sau condiții clare** (nu „când vreau eu”)  

### 2) Scheletul: titlu, start, final, din nou
Orice joc are 4 momente: **titlu**, **joc**, **final**, **din nou**. Le legi cu 4 mesaje: `titlu`, `start`, `final`, iar `câștigat` și `pierdut` spun cum s-a terminat.

Regula de aur: **scripturile de joc pornesc cu `când primesc start`, nu cu steagul verde.** Steagul verde face doar un singur lucru: `difuzează titlu`.

Fiecare personaj de joc are 3 scripturi de bază: la `titlu` se ascunde, la `start` se arată și începe, la `final` se oprește (`stop [celelalte scripturi din personaj]` și `ascunde`). Butoanele `Start` și `Din nou` au și ele scripturile lor (le vezi la Pasul 2 de mai jos).

**Încearcă tu — scheletul (6–7 min)**  
- [ ] Steag verde → apare ecranul de titlu cu butonul Start  
- [ ] Click pe Start → apare jocul  
- [ ] Setezi `scor` pe `10` din bloc → jocul se termină cu „Ai câștigat!” și apare „Joacă din nou”  

### 3) Cutia cu rețete
Un joc bun combină **sisteme**. Iată ce ai învățat și de unde îl iei:

| Sistem | Ce face în joc | Din lecția |
|--------|----------------|------------|
| Vieți și nivele | Pierzi vieți, treci de la nivelul 1 la 2 | L1 |
| Alegeri cu butoane | Povestea merge după ce apeși | L2 |
| Întrebări cu bloc propriu | Verifici răspunsuri, ai scor | L3 |
| Listă-grilă + Stilou | O tablă desenată din numere | L4 |
| Clone cu variabilă privată | Mulți inamici sau obiecte, fiecare cu starea lui | L5 |
| Liste + mese/locuri libere | Cine e unde, ce a rămas | L6 |
| Doi jucători + proprietar | Fiecare cu tastele lui, gloanțe care știu al cui sunt | L7 |
| Compari două liste | Parolă, cod, schemă de memorat | L8 |
| Cronometru | Presiune de timp, ora de vârf | L3, L6, L8 |

Alegi **un sistem** pentru Minim și **trei** pentru Complet. Pentru fiecare, deschizi lecția respectivă și iei **ideea**, nu copiezi tot.

**Încearcă tu — rețetele (5–6 min)**  
- [ ] Ai bifat pe foaie un sistem (Minim) sau trei (Complet)  
- [ ] Ai notat din ce lecție ai luat fiecare  
- [ ] Ai spus colegului ce face fiecare în jocul tău  

### 4) Testul colegului și publicarea
1. **Test de 5 minute:** colegul joacă **fără ajutor**, iar tu **taci**. Te uiți unde se oprește, ce nu înțelege, ce îi place
2. Notezi: **o chestie bună**, **o chestie neclară**, **o chestie care lipsește**
3. Faci **2 îmbunătățiri** (de exemplu, o instrucțiune mai clară, o viteză mai blândă, un sunet)
4. **Publicarea:** ecranul de titlu are titlul, **3 rânduri de instrucțiuni** (scopul, controalele, cum câștigi și cum pierzi), iar fișierul e salvat cu numele corect

**Încearcă tu — test și publicare (6–7 min)**  
- [ ] Un coleg a jucat 5 minute fără ajutor  
- [ ] Ai notat cele 3 observații  
- [ ] Ecranul de titlu are titlul și instrucțiunile  

---

## Greșeli frecvente
1. **Prea multe idei deodată** — alegi 4 personaje și un singur sistem, apoi adaugi.  
2. **Jocul nu se termină niciodată** — nu ai o regulă clară de câștig sau de pierdere.  
3. **Scripturile pornesc cu steagul verde** — jocul începe înainte de Start. Folosește `când primesc start`.  
4. **După „Joacă din nou” jocul e rămas de la runda trecută** — variabilele nu se resetează la mesajul `titlu`.  
5. **Personajele rămân pe ecran la final** — lipsește `când primesc final` cu `ascunde` și `stop [celelalte scripturi din personaj]`.  
6. **Clonele rămân la „Joacă din nou”** — lipsește `șterge această clonă` la mesajul `final`.  
7. **Colegul nu știe ce taste să apese** — controalele nu sunt scrise pe ecranul de titlu.  
8. **Copiezi tot dintr-o lecție** — iei ideea, nu tot scriptul.  
9. **Schimbi 10 lucruri după test** — alegi 2 și le faci bine.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L9`, nu un fișier vechi.  

---

## De făcut azi — „Jocul meu”
Salvat: `Prenume_Nume_M4_L9`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — Foaia jocului · scheletul (titlu, Start, final, Din nou) · cel puțin 4 personaje · `scor` și `vieți` · câștig și pierdere · **1 sistem** din rețete |
| **Complet (ținta orei)** | Minim + **3 sisteme** + instrucțiuni pe titlu + **test coleg** + **2 îmbunătățiri** notate |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Foaia jocului *(Minim)*
Completezi Foaia (vezi mai sus) și o pui lângă calculator. **Nu începi să construiești** până nu ai toate cele 6 rânduri.

- [ ] Foaia completă  
- [ ] Decorurile alese: un decor `Titlu` și un decor `Joc` (poți adăuga altele)  
- [ ] Personajele alese și redenumite  

### Pasul 2 — Scheletul *(Minim)*
Ordinea e un **model**: textele, pozițiile și numerele sunt ale tale.

**Regizorul** e un personaj mic (poate fi ascuns) care conduce jocul. Are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `titlu`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `titlu`  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează țintă la</span> `9`  
<span style="color:#9966FF;font-weight:700">schimbă decorul la</span> `[Titlu]`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#9966FF;font-weight:700">schimbă decorul la</span> `[Joc]`  
<span style="color:#5CB1D1;font-weight:700">resetează cronometru</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FF8C1A;font-weight:700">(țintă)</span> <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,2` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FF8C1A;font-weight:700">(țintă)</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `pierdut`  

**Butonul Start** (un dreptunghi cu cuvântul `Start`) are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `titlu`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-100`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `start`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

**Butonul Din nou** (`Joacă din nou`) are 3 scripturi:

<span style="color:#E6A800;font-weight:700">când primesc</span> `titlu`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">așteaptă</span> `1` secundă  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `-100`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  
<span style="color:#E6A800;font-weight:700">difuzează</span> `titlu`  

**Un personaj de joc** (oricare dintre cele 4) are cel puțin aceste 3 scripturi, iar jocul propriu-zis pornește din `când primesc start`:

<span style="color:#E6A800;font-weight:700">când primesc</span> `titlu`  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `start`  
<span style="color:#9966FF;font-weight:700">arată</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `0`  
*(aici scrii jocul: mișcare, atingeri, scor, vieți…)*  

<span style="color:#E6A800;font-weight:700">când primesc</span> `final`  
<span style="color:#FFAB19;font-weight:700">stop [celelalte scripturi din personaj]</span>  
<span style="color:#9966FF;font-weight:700">ascunde</span>  

**Mesajele de final:** un personaj (sau Regizorul) spune `Ai câștigat!` la `câștigat` și `Ai pierdut!` la `pierdut`, pentru 2 secunde.

- [ ] Steag verde → titlu și butonul Start  
- [ ] Start → jocul pornește, butonul dispare  
- [ ] Setezi `scor` pe `10` din bloc → „Ai câștigat!” și apare „Joacă din nou”  
- [ ] Setezi `vieți` pe `0` → „Ai pierdut!” și apare „Joacă din nou”  
- [ ] Click pe „Joacă din nou” → revine titlul și variabilele sunt resetate  
- [ ] Salvat: `Prenume_Nume_M4_L9`  

### Pasul 3 — Jocul tău *(Minim)*
Acum construiești **jocul** în scripturile `când primesc start`. Pentru Minim ai nevoie de:

- [ ] **4 personaje** care fac ceva în joc (se mișcă, apar, se opresc, reacționează)  
- [ ] `scor` care crește și `vieți` care scad (sau o altă variabilă, dacă ai alt tip de joc)  
- [ ] **un sistem** din rețete (de exemplu clone cu o variabilă privată)  
- [ ] jocul se termină și prin **câștig**, și prin **pierdere**  
- [ ] la „Joacă din nou” **nu rămâne nimic** din runda trecută (clone șterse, personaje la start)  

**→ Minim când:** poți juca de la titlu până la „Ai câștigat!” sau „Ai pierdut!” și apoi o nouă rundă curată.

### Pasul 4 — Complet *(cu ghid, nu cu scripturi)*
Aici nu primești nimic gata: **tu decizi**. Bifezi ce ai făcut.

- [ ] **3 sisteme** din rețete, nu doar unul  
- [ ] **Instrucțiuni** pe ecranul de titlu: 3 rânduri (scopul, controalele, cum câștigi și cum pierzi), spuse de un personaj sau scrise în decor  
- [ ] **Test coleg 5 minute**, fără ajutor, cu cele 3 observații notate  
- [ ] **2 îmbunătățiri** făcute după test, notate pe foaie  
- [ ] Sunete: unul la câștig, unul la pierdere  

**Gata Complet când:** un coleg a jucat jocul tău, a înțeles ce are de făcut din instrucțiuni și ai făcut 2 îmbunătățiri după părerea lui.

### Pasul 5 — Publicare
- [ ] Ecranul de titlu: titlul jocului și instrucțiunile  
- [ ] Fișierul salvat ca `Prenume_Nume_M4_L9`  
- [ ] Notat pe foaie: ce sisteme ai folosit și din ce lecții  
- [ ] Jocul e gata de arătat la **Galeria Scratch Creator** (L10)  

*Dacă clasa folosește un cont Scratch de grup, profesorul îl poate partaja. Nu partajezi pe internet fără acordul profesorului și al părinților.*

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **Mod greu:** pe ecranul de titlu apar două butoane, `Ușor` și `Greu`. În `Greu` viteza e mai mare sau ai mai puține vieți.  
- [ ] ★★★ **Provocare:** **topul scorurilor.** O listă ține cele mai bune 3 scoruri. La final, jocul compară scorul tău cu lista și îl pune la locul lui. Scrii singur scripturile.

## Recapitulare rapidă
1. Un joc are 4 momente: **titlu**, **start**, **final** și **din nou**  
2. Scripturile de joc pornesc cu `când primesc start`, **nu** cu steagul verde  
3. La mesajul `titlu` se resetează totul  
4. La `final` personajele se opresc și clonele dispar  
5. Un joc bun se poate juca **fără să-l explici**  
6. Nume: **`Prenume_Nume_M4_L9`**  

## Schema pe scurt *(pe foaie)*

**Regizor** *(3 scripturi)*  
steag → `titlu` · titlu → `scor 0` `vieți 3` `țintă` `decor Titlu` · start → `decor Joc` → `repetă până când scor > țintă sau vieți < 1` → `final` → `dacă scor > țintă` `câștigat` `altfel` `pierdut`

**Start** *(3 scripturi)*: titlu → arată · click → ascunde + `start` · start → ascunde  
**Din nou** *(3 scripturi)*: titlu → ascunde · final → așteaptă + arată · click → ascunde + `titlu`  
**Personaj de joc** *(minim 3 scripturi)*: titlu → ascunde · start → arată + jocul · final → `stop` + ascunde

**Cutia cu rețete:** L1 vieți și nivele · L2 alegeri · L3 întrebări și bloc cu intrare · L4 listă-grilă · L5 clone private · L6 liste cu mese · L7 doi jucători · L8 compară liste · cronometru

**Quiz scurt (cu profesorul):**  
- De ce scripturile de joc nu pornesc cu steagul verde?  
- Ce se resetează la mesajul `titlu`?  
- Ce faci cu clonele la `final`?  
- Ce îi spui colegului, ca să nu-ți ceară explicații?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă încă un sistem din rețete și instrucțiunile pe ecranul de titlu, în același `Prenume_Nume_M4_L9`.  
- Dacă ai Complet: faci Bonusul cu modul greu.  
- Dacă ai terminat Bonusul: alegi un personaj preferat din jocul tău, pe care îl duci la L10, la Galeria Scratch Creator.
