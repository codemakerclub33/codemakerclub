# Lecția 3 — Clădiri înalte
### Rânduri de ferestre și un pod între turnuri
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Casele stau jos, în zona verde. În **centru** se ridică blocurile: aceleași ferestre, copiate în sus. La bonus, două turnuri se leagă printr-un pod, mai greu decât o piesă care doar stă pe masă: podul nu are voie să intre în ferestre.  
> Proiect: **„Blocurile”**  
> Fișier: `Prenume_Nume_T4_L03` și `Prenume_Nume_T4_L03_B` (turnul scund)

---

## Obiectiv
La finalul orei ai **două blocuri**.  
**Minim:** **Obiectul 1:** bloc `30 × 20 × 54` (15 m × 10 m × 27 m), ușă `8 · 4 · 8`, **3 rânduri** a câte **4 ferestre** `4 · 4 · 3`, la `8` mm una de alta și `6` mm între rânduri, blocul la înălțimea **4** pe zona de **centru**. **Obiectul 2:** un bloc mai scund, `30 × 20 × 30`, cu **2 rânduri** de ferestre. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** primul bloc are **8 rânduri**, o terasă cu parapet și o antenă.

## De ce contează
Un rând copiat strâmb se vede pe toată fațada. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> repetă **aceeași** mutare: dacă primul pas e de `6` mm în sus, toate rândurile rămân egale.  
Blocul de `54` mm este de `27` m. Casele tale au `12` mm, deci `6` m. Blocul e de peste patru ori mai înalt. Trebuie să încapă pe zona de `67` mm și să nu acopere strada.

**Notă:** imprimanta nu e la oră. Lucrezi pe copia plăcii din L2.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap casele · `27 m = 54 mm`. Centrul e colțul stânga-față |
| 10–45 | **Obiectul 1** — blocul înalt, 3 rânduri |
| 45–72 | **Obiectul 2** — blocul scund |
| 72–85 | **Complet** — 8 rânduri, terasă, antenă |
| 85–110 | **Bonus ★★★** — podul dintre turnuri |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 29 min (în 35), obiectul 2 = 16 min (în 27), Complet = 13 min (în 13).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#D400D4;font-weight:700">Front</span> · <span style="color:#E65722;font-weight:700">Ruler</span>

---

## Pas cu pas

**Obiectul 1 — Blocul înalt**

### 1) Copia orașului
1. Duplicate `Prenume_Nume_T4_L02` → `Prenume_Nume_T4_L03`  
2. Snap Grid **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Casele din L2 sunt pe placă și numele e `T4_L03`  

### 2) Corpul și ușa
1. <span style="color:#1E90FF;font-weight:700">Box</span> **30 · 20 · 54**, lângă placă  
2. Ușă Hole **8 · 4 · 8**, lipită de fața din față, jos, la mijloc, intrată **2 mm**

**Încearcă tu — Corpul (5 min)**  
- [ ] Blocul are **30 · 20 · 54** și ușa taie doar **2 mm**  

### 3) Primul rând de ferestre
1. Hole **4 · 4 · 3**, pe fața din față, intrat **2 mm**, ridicat la **12**  
2. Îl muți **12 mm** spre stânga față de mijlocul fațadei  
3. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> și muți copia **8 mm** la dreapta. Mai repeți de **2** ori: **4 ferestre**, din `8` în `8` mm  

**Încearcă tu — Rândul (8 min)**  
- [ ] Un rând de **4** ferestre, pas **8 mm**, la înălțimea **12**  

### 4) Încă două rânduri
1. Selectezi cele **4** ferestre → <span style="color:#DC143C;font-weight:700">Ctrl+D</span> → ridici copia cu **6 mm**  
2. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> încă o dată: al treilea rând, încă `6` mm  
3. <span style="color:#DC143C;font-weight:700">Ctrl+G</span> pe corp, ușă și toate ferestrele  
4. <span style="color:#D400D4;font-weight:700">Front</span>: trei rânduri drepte, ușa nu e tăiată de un rând  

**Încearcă tu — Trei rânduri (8 min)**  
- [ ] **3** rânduri, câte **6 mm** între ele, grupate cu corpul  

### 5) Pe zona de centru
1. Muți blocul pe zona **gri** (stânga-față)  
2. <span style="color:#E65722;font-weight:700">conul negru</span> → **4**  
3. Nu calcă casele și nu intră în golul de 16 mm  

**Încearcă tu — În centru (5 min)**  
- [ ] Blocul stă la **4** pe centru și lasă strada liberă  

**Obiectul 2 — Blocul scund**

### 6) Jumătate de înălțime
1. Proiect nou `Prenume_Nume_T4_L03_B`  
2. Corp **30 · 20 · 30**, ușă la fel **8 · 4 · 8**  
3. **2 rânduri** a câte 4 ferestre, același pas: primul la `12`, al doilea la `18`  
4. Group

**Încearcă tu — Blocul scund (10 min)**  
- [ ] Înălțimea e **30**, sunt **2** rânduri, ușa e liberă  

### 7) Lângă blocul înalt
1. Copiezi blocul scund în `T4_L03`, pe aceeași zonă de centru, la **4**  
2. Între blocuri lași cel puțin **4 mm**  
3. Din <span style="color:#D400D4;font-weight:700">Front</span> se vede care e mai înalt

**Încearcă tu — Ambele (6 min)**  
- [ ] Două blocuri pe centru, la **4**, fără să se atingă  

**Complet**

### 8) Opt rânduri, terasă, antenă
1. Pasul de `6` mm nu încape de 8 ori: `12 + 7 × 6 = 54`, iar fereastra are `3` mm și ar ieși prin acoperiș. Desfaci grupul și reașezi cele **8 rânduri** cu pas de **5 mm**. Bazele, față de baza corpului: `12, 17, 22, 27, 32, 37, 42, 47`. Vârful ultimului rând e la **50**. Acoperișul corpului e la **54**  
2. Terasă: `Box` **34 · 24 · 1**, lipită de fața de sus. Cu baza corpului la `4`, vârful corpului e la **58**. Baza terasei e la **58**, fața la **59**  
3. Parapet: patru `Box` subțiri **1 · 24 · 2** și **34 · 1 · 2** pe marginea terasei  
4. Antenă: `Cylinder` **1 · 1 · 8** în centrul terasei, cu baza pe fața terasei  
5. Grupezi din nou blocul înalt. Cu <span style="color:#E65722;font-weight:700">Ruler</span> verifici că nu iese din zona de `67`

**Încearcă tu — Complet (13 min)**  
- [ ] **8** rânduri de ferestre  
- [ ] Terasa e mai lată decât corpul cu **2 mm** pe fiecare parte (`34` și `24`)  
- [ ] Antena stă pe terasă, nu în aer lângă bloc  

---

## Greșeli frecvente
1. **Ferestrele nu sunt pe un rând** — prima mutare nu a fost doar în lateral. Undo și reia `Ctrl+D` cu o singură mutare de `8` mm.  
2. **Rândul taie ușa** — primul rând stă la `12`, ușa are `8` mm.  
3. **Blocul a căzut pe case** — centrul e zona gri, nu verde.  
4. **Terasa plutește** — o lipești de fața de sus a corpului cu Align, nu o ridici „din ochi”.  
5. **Ai grupat ambele blocuri** — rămân două grupuri, ca să le muți separat.

---

## De făcut azi — „Blocurile”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–7** — bloc `54` cu 3 rânduri și bloc `30` cu 2 rânduri, ambele la `4` pe centru |
| **Complet** | Minim + pasul **8** — 8 rânduri, terasă, antenă |

### Pasul 1 — Blocul înalt *(Minim)*
- [ ] **30 · 20 · 54**, ușă, 3×4 ferestre, la **4** pe centru  

### Pasul 2 — Blocul scund *(Minim)*
- [ ] **30 · 20 · 30**, 2 rânduri, la **4**, la cel puțin **4 mm** de cel înalt  

**→ Ai Minim când:** din Front se văd două înălțimi și ferestrele stau în rânduri drepte.

### Pasul 3 — Complet
- [ ] 8 rânduri · terasă **34 · 24 · 1** · antenă · blocul încape în zonă  

**Gata Complet când:** spui câți metri are blocul înalt (`27`) și de ce terasa e mai lată decât corpul.

---

## Bonus ★★★ — Provocare: Podul dintre turnuri
*Doar dacă ai terminat Complet. În `T4_L03`. Podul e o piesă separată: nu îl grupezi cu blocurile.*

- [ ] **Treapta 1 — Înălțimea.** Cota e **29,5** (între ferestre). La pasul de `5` mm, un rând se termină la `29` și următorul începe la `31`, măsurate de pe planul de lucru după ce blocul stă la `4`. Podul de `1` mm, cu baza la `29,5`, ocupă `29,5–30,5` și nu intră în ferestre. Blocul scund are ferestrele până la `25` și acoperișul la `34`, deci podul îi atinge peretele, nu o fereastră.  
- [ ] **Treapta 2 — Podul.** Un `Box` lung cât golul dintre blocuri, **4** mm lățime și **1** mm grosime. Îl pui la **29,5**, de la un perete la celălalt. Măsori lungimea cu `Ruler` și o scrii.  
- [ ] **Treapta 3 — Parapetele.** Două `Box` de **1** mm înălțime pe marginile lungi ale podului.  
- [ ] **Treapta 4 — Aerul.** Din `Front`, sub pod se vede aer până la zona de la `4`. Podul nu atinge strada.  
- [ ] **Treapta 5 — Culoarea.** Podul are altă culoare decât blocurile, ca să se vadă că e o piesă separată.  
- [ ] **Treapta 6 — Proba.** Muți podul `2` mm în sus și în jos cu conul negru și îl aduci înapoi la **29,5**. Ferestrele rămân întregi.  

**Verificare:** colegul vede aerul de sub pod și poate numi lungimea măsurată.

---

## Recapitulare rapidă
1. `Ctrl+D` repetă aceeași mutare: așa ies rândurile egale  
2. Blocul înalt are `54` mm, adică `27` m  
3. Primul rând de ferestre stă deasupra ușii  
4. Centrul e zona gri, casele rămân pe verde  
5. Podul dintre turnuri este o piesă separată

## Quiz scurt
1. Câți metri are blocul de 54 mm?  
2. Ce repetă Ctrl+D, mutarea sau doar copia?  
3. De ce primul rând nu stă la înălțimea 4?  
4. Unde stau casele și unde stau blocurile?  
5. De ce podul nu se grupează cu turnurile?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi încă un rând la blocul scund.  
- Dacă ai Complet: numeri ferestrele de pe fațadă și scrii totalul.  
- Dacă ai terminat și Bonusul: un al doilea pod, la cota `20`, în golul dintre primul rând (se termină la `19`) și al doilea (începe la `21`).

## Ce urmează
În lecția 4, pe zona bej, construim **școala** și **spitalul**: trepte, steag, coloane și crucea.
