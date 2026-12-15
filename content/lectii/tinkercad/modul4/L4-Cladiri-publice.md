# Lecția 4 — Clădiri publice
### Școala, spitalul și treptele
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Zona bej, dreapta-față, era goală. Azi primește două clădiri pe care le recunoști fără să citești un nume: **școala**, cu trepte și steag, și **spitalul**, cu crucea. Treptele sunt mai grele decât un acoperiș: fiecare e mai îngustă decât cea de dedesubt și omul la scară trebuie să aibă loc pe cea de jos.  
> Proiect: **„Școala și spitalul”**  
> Fișier: `Prenume_Nume_T4_L04` și `Prenume_Nume_T4_L04_B` (spitalul, făcut întâi separat)

---

## Obiectiv
La finalul orei ai **două clădiri publice** pe zona bej.  
**Minim:** **Obiectul 1:** școală `40 × 20 × 16` (20 m × 10 m × 8 m), ușă `6 · 4 · 10`, 2 ferestre `6 · 4 · 5`, **2 trepte**, steag (stâlp + pânză), la înălțimea **4**. **Obiectul 2:** spital `30 × 18 × 24`, cu o **cruce** roșie din două Box-uri. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** acoperiș cu streașină la școală și **4 coloane** la intrare.

## De ce contează
O clădire publică se cunoaște după intrare. Treptele și coloanele spun „aici se intră”, crucea spune „spital”, steagul spune „școală”.  
Omul din bonusul lecției 1 are `3` mm. Treapta de jos trebuie să fie mai lată decât atât, altfel intrarea e doar decor.

**Notă:** imprimanta nu e la oră. Copia plăcii din L3. Zona bej nu se suprapune cu centrul gri.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap blocurile · zona bej e dreapta-față |
| 10–42 | **Obiectul 1** — școala, treptele, steagul |
| 42–72 | **Obiectul 2** — spitalul și crucea |
| 72–85 | **Complet** — streașină și 4 coloane |
| 85–110 | **Bonus ★★★** — primăria cu ceas |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 23 min (în 32), obiectul 2 = 14 min (în 30), Complet = 13 min (în 13).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#D400D4;font-weight:700">Front</span>

---

## Pas cu pas

**Obiectul 1 — Școala**

### 1) Copia orașului
1. Duplicate `T4_L03` → `Prenume_Nume_T4_L04`  
2. Snap Grid **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Blocurile și casele sunt pe placă, numele e `T4_L04`  

### 2) Corpul, ușa, ferestrele
1. <span style="color:#1E90FF;font-weight:700">Box</span> **40 · 20 · 16**, lângă placă  
2. Ușă Hole **6 · 4 · 10**, jos, la mijlocul feței, intrată **2 mm**  
3. Două ferestre Hole **6 · 4 · 5**, la înălțimea **8**, la **12 mm** stânga și dreapta de mijloc, intrate **2 mm**  
4. <span style="color:#DC143C;font-weight:700">Ctrl+G</span>

**Încearcă tu — Corpul (8 min)**  
- [ ] Școala are **40 · 20 · 16**, o ușă și **2** ferestre  

### 3) Două trepte
1. Treapta de jos: `Box` **16 · 6 · 1**. O lipești de fața cu ușa, jos, la mijloc. Iese **6 mm** în afara zidului  
2. Treapta de sus: `Box` **12 · 4 · 1**, pe cea de jos, mai aproape de ușă, tot centrată  
3. Le grupezi cu școala. Din <span style="color:#D400D4;font-weight:700">Front</span> se văd două praguri, cel de jos mai lat

**Încearcă tu — Treptele (6 min)**  
- [ ] Treapta de jos e **16 · 6 · 1**, cea de sus **12 · 4 · 1**  
- [ ] Cea de jos e mai lată  

### 4) Steagul
1. Stâlp: `Cylinder` **1 · 1 · 10**, pe un colț al acoperișului (fața de sus a corpului)  
2. Pânză: `Box` **6 · 0,4 · 3**, prinsă de stâlp, sub vârf  
3. <span style="color:#00A600;font-weight:700">Color</span> pe pânză, alta decât zidul  
4. Grupezi tot. Muți școala pe zona **bej**, la înălțimea **4**. Treptele nu intră în strada de 16 mm: dacă ies, rotești clădirea sau o tragi mai în interiorul zonei

**Încearcă tu — Pe zonă (6 min)**  
- [ ] Școala e la **4** pe bej, cu steag, și treptele stau pe zonă  

**Obiectul 2 — Spitalul**

### 5) Corpul
1. Proiect `Prenume_Nume_T4_L04_B`  
2. `Box` **30 · 18 · 24**  
3. Ușă Hole **6 · 4 · 8**, jos, la mijloc, intrată 2 mm  
4. Group

**Încearcă tu — Spitalul (6 min)**  
- [ ] Corpul are **30 · 18 · 24** și ușa e jos  

### 6) Crucea
1. Două `Box` roșii: **8 · 1 · 2** și **2 · 1 · 8**  
2. Le încrucișezi pe fața din față, deasupra ușii, ieșite **1 mm** din perete, ca să se vadă  
3. Le grupezi cu spitalul  
4. Copiezi spitalul în `T4_L04`, pe zona bej, la **4**, la cel puțin **4 mm** de școală. Școala are `40` mm pe o latură: `40 + 4 + 30 = 74`, mai mult decât zona de `67`. Spitalul stă **în spatele** școlii, nu pe același rând cu ea. Treptele (ies `6` mm) rămân pe bej, nu în strada de `16` mm

**Încearcă tu — Crucea (8 min)**  
- [ ] Crucea e roșie, deasupra ușii, și spitalul nu atinge școala  

**Complet**

### 7) Streașină și coloane
1. La școală: `Box` **44 · 24 · 1** pe fața de sus, iese `2` mm pe fiecare latură  
2. Patru coloane `Cylinder` **2 · 2 · 10**, în fața ușii, două de o parte și două de alta, pe treapta de jos  
3. Coloanele nu astupă ușa: între ele rămâne un gol de cel puțin **6 mm**  
4. Le grupezi cu școala. Înălțimea rămâne **4** la baza corpului; treptele și coloanele stau pe zonă, nu sub ea

**Încearcă tu — Complet (13 min)**  
- [ ] Streașina e **44 · 24 · 1**  
- [ ] **4** coloane, ușa se vede printre cele din mijloc  

---

## Greșeli frecvente
1. **Treptele intră în clădire** — le lipești de față și le lași să iasă în afară, nu le centrezi prin tot corpul.  
2. **Steagul iese din placă** — îl pui pe colțul dinspre interiorul zonei.  
3. **Crucea e în perete** — iese `1` mm în afară.  
4. **Școala și spitalul stau pe centru** — bej, nu gri.  
5. **Coloana astupă ușa** — o muți lateral până golul din mijloc are `6` mm.

---

## De făcut azi — „Școala și spitalul”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–6** — școală cu 2 trepte și steag, spital cu cruce, ambele la `4` pe bej |
| **Complet** | Minim + pasul **7** — streașină și 4 coloane |

### Pasul 1 — Școala *(Minim)*
- [ ] **40 · 20 · 16**, ușă, 2 ferestre, 2 trepte, steag, la **4**  

### Pasul 2 — Spitalul *(Minim)*
- [ ] **30 · 18 · 24**, cruce roșie, la **4**, separat de școală  

**→ Ai Minim când:** un coleg spune care e școala și care e spitalul fără să îl întrebi.

### Pasul 3 — Complet
- [ ] Streașină **44 · 24 · 1** · **4** coloane · ușa liberă  

**Gata Complet când:** spui de ce treapta de jos e mai lată decât cea de sus.

---

## Bonus ★★★ — Provocare: Primăria cu ceas
*Doar dacă ai terminat Complet. În `T4_L04`, pe zona bej, dacă mai ai loc. Dacă nu, o faci lângă placă și o lași acolo, la înălțimea 4, fără să calci strada.*

- [ ] **Treapta 1 — Corpul.** `Box` `16 · 16 · 28`. Ușă Hole `4 · 4 · 6`, jos. La `4` pe bej sau lângă placă.  
- [ ] **Treapta 2 — Trei trepte.** Lățimi `14`, `11`, `8`, toate cu adâncimea `3` și grosimea `1`, cea mai lată jos.  
- [ ] **Treapta 3 — Ceasul.** Un `Cylinder` `6 · 6 · 1` pe fața de sus a turnului, ieșit `1` mm.  
- [ ] **Treapta 4 — Acele.** Două `Box` `0,4 · 2 · 0,4` și `0,4 · 1,2 · 0,4`, pe ceas, unul spre sus și unul spre dreapta.  
- [ ] **Treapta 5 — Steagul mic.** Stâlp `0,6 · 0,6 · 4` și pânză `3 · 0,3 · 1,5` pe acoperiș.  
- [ ] **Treapta 6 — Omul.** Un `Cylinder` `1 · 1 · 3` pe treapta de jos. Treapta e mai lată decât omul. Cu `Ruler` confirmi că omul are `3` mm.  

**Verificare:** colegul vede ceasul, două ace și omul pe treapta cea mai lată.

---

## Recapitulare rapidă
1. Școala se cunoaște după trepte și steag  
2. Spitalul se cunoaște după cruce  
3. Treapta de jos e mai lată decât cea de sus  
4. Ambele stau pe zona bej, la `4`  
5. Coloanele lasă ușa liberă

## Quiz scurt
1. Câți metri are școala de 16 mm înălțime?  
2. De ce crucea iese din perete?  
3. Care treaptă e mai lată și de ce?  
4. Ce culoare are zona clădirilor publice?  
5. Cât loc lași între coloanele din mijloc?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi streașina.  
- Dacă ai Complet: scrii pe foaie ce mai lipsește unei școli (curte, gard). Gardul îl poți pune în lecția 7, la parc, nu aici.  
- Dacă ai terminat și Bonusul: schimbi ora de pe ceas, doar rotind acele.

## Ce urmează
În lecția 5 turnăm **străzile** în golul de 16 mm: asfalt, treceri de pietoni și trotuare.
