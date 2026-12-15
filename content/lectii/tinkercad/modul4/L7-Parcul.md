# Lecția 7 — Parcul
### Copaci, fântână și un carusel care se învârte
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Malurile râului sunt goale. Azi parcul primește **copaci în șir**, o **bancă**, o **alee** și o **fântână**. La bonus, caruselul din Modulul 3 se întoarce la scara orașului: se învârte pe un stâlp, cu joc, și încape între copaci fără să cadă în râu.  
> Proiect: **„Parcul”**  
> Fișier: `Prenume_Nume_T4_L07` și `Prenume_Nume_T4_L07_B` (fântâna, făcută separat)

---

## Obiectiv
La finalul orei parcul se recunoaște.  
**Minim:** **Obiectul 1:** **4 copaci** (trunchi `Cylinder` `2 · 2 · 6`, coroană `Cone` `10 · 10 · 14`), în șir, la **14 mm** unul de altul, pe mal, la înălțimea **4**. O **bancă** (scaun `8 · 3 · 1` pe 2 picioare `1 · 3 · 2`). O **alee** `4 · 20 · 0,4` care nu cade în râu. **Obiectul 2:** fântână (bazin `Ø14 · 2`, apă `Ø11 · 1`, coloană `Ø2 · 4`, sferă `Ø3`). Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** **8 copaci** și **2 bănci**.

## De ce contează
Un șir se face cu o singură mutare repetată. Dacă primul copac e la `14` mm de al doilea, <span style="color:#DC143C;font-weight:700">Ctrl+D</span> păstrează pasul.  
Coroana de `Ø10` e lată. Doi copaci la `14` mm din centru în centru se apropie, dar nu se înghit: între margini rămân `4` mm.

**Notă:** imprimanta nu e la oră. Copia din L6. Copacii stau pe mal, nu în apă și nu pe asfalt.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap râul · unde e malul liber? |
| 10–40 | **Obiectul 1** — 4 copaci, banca, aleea |
| 40–70 | **Obiectul 2** — fântâna |
| 70–85 | **Complet** — încă 4 copaci și a doua bancă |
| 85–110 | **Bonus ★★★** — caruselul |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 23 min (în 30), obiectul 2 = 11 min (în 30), Complet = 12 min (în 15).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#1E90FF;font-weight:700">Cone</span> · <span style="color:#1E90FF;font-weight:700">Sphere</span> · <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#E65722;font-weight:700">Ruler</span>

---

## Pas cu pas

**Obiectul 1 — Aleia**

### 1) Copia orașului
1. Duplicate `T4_L06` → `Prenume_Nume_T4_L07`  
2. Snap Grid **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Râul și podul sunt pe placă, numele e `T4_L07`  

### 2) Primul copac
1. Trunchi `Cylinder` **2 · 2 · 6**  
2. Coroană `Cone` **10 · 10 · 14**, așezată pe trunchi cu <span style="color:#E65722;font-weight:700">Align</span> (mijloc pe plan, conul pornește de la vârful trunchiului)  
3. <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#00A600;font-weight:700">Color</span>: trunchi maro, coroană verde, **înainte** de grup dacă vrei culori diferite. Dacă le-ai grupat, desparte, colorează, grupează din nou

**Încearcă tu — Copacul (6 min)**  
- [ ] Trunchi **2 · 2 · 6**, coroană **10 · 10 · 14**, un singur grup  

### 3) Șirul de patru
1. Pui copacul pe un mal, la înălțimea **4**, la cel puțin **2 mm** de apă  
2. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> și muți copia **14 mm** de-a lungul malului  
3. Mai dai <span style="color:#DC143C;font-weight:700">Ctrl+D</span> de **2** ori: **4 copaci**  
4. <span style="color:#E65722;font-weight:700">Ruler</span> între primii doi centri: **14**

**Încearcă tu — Șirul (8 min)**  
- [ ] **4** copaci, pas **14 mm**, niciunul în apă sau pe asfalt  

### 4) Banca și aleea
1. Două picioare `Box` **1 · 3 · 2**, un scaun `Box` **8 · 3 · 1** deasupra lor  
2. Grupezi banca. O pui la **4**, lângă șir, cu fața spre alee  
3. Alee: `Box` **4 · 20 · 0,4**, la **4**, pe mal, fără să intre în râu

**Încearcă tu — Banca (6 min)**  
- [ ] Banca **8 · 3** și aleea **4 · 20** stau pe mal, la **4**  

**Obiectul 2 — Fântâna**

### 5) Bazinul și apa
1. Proiect `Prenume_Nume_T4_L07_B`  
2. Bazin `Cylinder` **14 · 14 · 2**  
3. Apă `Cylinder` **11 · 11 · 1**, albastră, pe bazin, centrată. Nu o lași să iasă din margine: rază `5,5` în rază `7`

**Încearcă tu — Bazinul (5 min)**  
- [ ] Bazin **Ø14 · 2**, apă **Ø11 · 1**, apa e înăuntru  

### 6) Coloana și sfera
1. Coloană `Cylinder` **2 · 2 · 4** în centrul apei  
2. Sferă **Ø3** pe coloană  
3. Group. Copiezi fântâna în parc, la **4**, la capătul aleii, nu peste copaci

**Încearcă tu — În parc (6 min)**  
- [ ] Fântâna e la **4**, separată de copaci și de râu  

**Complet**

### 7) Încă un șir și a doua bancă
1. Selectezi cei 4 copaci. Dacă sunt departe unul de altul, îi copiezi ca grup doar dacă i-ai grupat temporar. Mai simplu: copiezi **primul** și repeți pasul de `14` mm pe **celălalt mal**, până ai **8**  
2. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> pe bancă. A doua bancă privește spre alee, din partea cealaltă  
3. Nimic nu stă pe pod sau pe asfalt

**Încearcă tu — Complet (12 min)**  
- [ ] **8** copaci · **2** bănci · aleea liberă  

---

## Greșeli frecvente
1. **Coroana plutește** — o lipești de vârful trunchiului cu Align, nu o ridici separat „din ochi”.  
2. **Copacii intră în râu** — primul copac e la `2` mm de mal, apoi pasul de `14` rămâne pe uscat.  
3. **Pasul nu e egal** — ai mutat al treilea copac cu mâna. Undo și folosește doar Ctrl+D.  
4. **Apa fântânii e mai lată decât bazinul** — `Ø11` în `Ø14`.  
5. **Aleea astupă râul** — o oprești la `2` mm de apă.

---

## De făcut azi — „Parcul”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–6** — 4 copaci, bancă, alee, fântână |
| **Complet** | Minim + pasul **7** — 8 copaci și 2 bănci |

### Pasul 1 — Aleia *(Minim)*
- [ ] 4 copaci, pas **14** · bancă · alee **4 · 20**, toate la **4**, pe mal  

### Pasul 2 — Fântâna *(Minim)*
- [ ] Bazin **Ø14**, apă **Ø11**, coloană, sferă  

**→ Ai Minim când:** șirul e drept și fântâna nu atinge copacii.

### Pasul 3 — Complet
- [ ] **8** copaci · **2** bănci  

**Gata Complet când:** spui câți mm rămân între coroane (`4`) și de ce pasul e `14`, nu `10`.

---

## Bonus ★★★ — Provocare: Caruselul din parc
*Doar dacă ai terminat Complet. În `T4_L07`, lângă fântână, pe mal. Stâlpul e fix. Acoperișul cu scaunele se învârte și rămâne separat.*

- [ ] **Treapta 1 — Stâlpul.** `Cylinder` `Ø3 · 12`, la `4` pe mal.  
- [ ] **Treapta 2 — Butucul.** `Cylinder` `Ø6 · 2`, cu o gaură Hole `Ø4` prin mijloc. Gaura e mai largă decât stâlpul. Butucul stă pe stâlp, la înălțimea `12`, și **nu** e grupat cu el.  
- [ ] **Treapta 3 — Acoperișul.** `Cone` `Ø12 · 4` pe butuc, grupat cu butucul, nu cu stâlpul.  
- [ ] **Treapta 4 — Patru scaune.** Patru `Box` `2 · 2 · 2`, sub marginea acoperișului, din `90°` în `90°`, grupate cu butucul.  
- [ ] **Treapta 5 — Proba.** Rotești butucul `45°`. Stâlpul nu se mișcă. Scaunele nu intră în fântână.  
- [ ] **Treapta 6 — Locul.** Cu `Ruler`, caruselul e la cel puțin `4` mm de apă și de coroana celui mai apropiat copac.  

**Verificare:** colegul învârte doar acoperișul. Stâlpul stă.

---

## Recapitulare rapidă
1. Copacii stau în șir, cu pas egal, datorită lui Ctrl+D  
2. Între coroane rămân 4 mm când pasul e 14 și coroana are Ø10  
3. Fântâna are apa mai îngustă decât bazinul  
4. Aleea nu cade în râu  
5. La carusel, butucul se învârte, stâlpul nu

## Quiz scurt
1. De ce pasul dintre copaci e 14 mm, nu 10?  
2. Ce unealtă păstrează pasul egal?  
3. Cât e bazinul și cât e apa?  
4. Unde nu ai voie să pui copaci?  
5. Care piesă a caruselului rămâne nemișcată?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi al cincilea copac cu același pas.  
- Dacă ai Complet: numeri copacii de pe fiecare mal.  
- Dacă ai terminat și Bonusul: încă două scaune, tot din 60° dacă le reașezi; dacă rămân 4, le lași.

## Ce urmează
În lecția 8 punem **mașini** și un **autobuz** pe asfaltul din lecția 5, la scara orașului.
