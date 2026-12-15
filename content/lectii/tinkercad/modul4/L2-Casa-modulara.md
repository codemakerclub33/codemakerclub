# Lecția 2 — Casa modulară
### Un șablon, trei acoperișuri
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Cartierul din lecția 1 primește primele **case**. Corpul e un șablon: îl faci o dată și îl copiezi, ca pe o stradă adevărată. Acoperișul schimbă casa, nu zidurile.  
> Proiect: **„Casele mele”**  
> Fișier: `Prenume_Nume_T4_L02` (pe placa orașului) și `Prenume_Nume_T4_L02_B` (garajul)

---

## Obiectiv
La finalul orei ai **două construcții**: **Casa** pe zona de locuințe și **Garajul** de lângă ea.  
**Minim:** **Obiectul 1:** corp `24 × 20 × 12` (12 m × 10 m × 6 m), ușă `4 · 4 · 8`, 2 ferestre `4 · 4 · 4`, acoperiș într-o apă, casa ridicată la **4**, pe zona verde de locuințe. **Obiectul 2:** garaj `12 × 10 × 6`, cu o ușă-hole `8 · 2 · 4`. Mașina de probă `9 · 4 · 3` are `2` mm loc liber pe fiecare laterală (`8 − 4`, împărțit la doi). Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** încă **2 case** din același corp, cu acoperiș piramidal și acoperiș plat, și **4 ferestre** pe prima casă.

## De ce contează
În Modulul 1 ai făcut o căsuță din forme. Aici casa trebuie să **încapă în zonă** (`67` mm) și să lase strada liberă.  
Ușa și ferestrele sunt mai mari decât scara strictă: la `1 m = 2 mm` o fereastră reală ar fi o linie. Le facem vizibile, dar **pereții și acoperișul** rămân la scară.

**Notă:** imprimanta 3D nu e folosită la oră. Deschizi placa din L1 prin **Duplicate** și o redenumești. Nu construiești peste golul de `16` mm.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap scara · `12 m = 24 mm`. Zona de locuințe e stânga-spate |
| 10–42 | **Obiectul 1** — casa cu ușă, ferestre, acoperiș |
| 42–72 | **Obiectul 2** — garajul în care încape mașina |
| 72–85 | **Complet** — încă două case, alte acoperișuri |
| 85–110 | **Bonus ★★★** — șirul de case, pe trepte |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 25 min (în 32), obiectul 2 = 20 min (în 30), Complet = 13 min (în 13).

**Unelte noi sau de folosit azi:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Wedge</span> · <span style="color:#1E90FF;font-weight:700">Roof</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#D400D4;font-weight:700">Front</span>

---

## Pas cu pas

**Obiectul 1 — Casa**

### 1) Copia plăcii
1. În lista de proiecte: `Prenume_Nume_T4_L01` → **Duplicate** → redenumești `Prenume_Nume_T4_L02`  
2. <span style="color:#E65722;font-weight:700">Snap Grid</span>: **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Placa cu 4 zone e în proiectul nou și numele e `T4_L02`  

### 2) Corpul
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **24 · 20 · 12**, **lângă** placă  
2. 24 mm = 12 m lățime, 20 mm = 10 m adâncime, 12 mm = 6 m înălțime  

**Încearcă tu — Corpul (3 min)**  
- [ ] Corpul are **24 · 20 · 12** și nu e încă pe placă  

### 3) Ușa
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **4 · 4 · 8** → <span style="color:#00A600;font-weight:700">Hole</span>  
2. Cu corpul → <span style="color:#E65722;font-weight:700">L</span> → mijloc stânga-dreapta, punctul de **jos**, punctul din **față**  
3. Muți gaura **2 mm spre față**: jumătate taie peretele, jumătate iese afară  

**Încearcă tu — Ușa (5 min)**  
- [ ] Ușa taie **2 mm** în peretele din față și stă jos, la mijloc  

### 4) Două ferestre sus
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **4 · 4 · 4** → <span style="color:#00A600;font-weight:700">Hole</span>  
2. O lipești de fața din față la fel ca ușa, o muți **2 mm spre față**, apoi **6 mm la stânga**, și o ridici la **6**  
3. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> → copia **12 mm la dreapta**

**Încearcă tu — Ferestrele (6 min)**  
- [ ] Două ferestre sus, la **12 mm** una de alta  

### 5) Acoperișul și locul pe zonă
1. Selectezi corpul, ușa și ferestrele → <span style="color:#DC143C;font-weight:700">Ctrl+G</span>  
2. <span style="color:#1E90FF;font-weight:700">Wedge</span> → **24 · 20 · 6**. Îl așezi pe corp cu <span style="color:#E65722;font-weight:700">L</span> (mijloc pe plan, punctul de jos al penei pe punctul de sus al corpului)  
3. Grupezi casa cu acoperișul. O muți pe zona **verde de locuințe**, fără să calce golul de 16 mm  
4. <span style="color:#E65722;font-weight:700">conul negru</span> → **4** — casa stă pe fața zonei  
5. <span style="color:#D400D4;font-weight:700">Front</span>: ușa jos, ferestrele sus, acoperișul nu plutește  

**Încearcă tu — Pe zonă (8 min)**  
- [ ] Casa e pe locuințe, la **4**, și nu intră în stradă  
- [ ] Din Front, acoperișul stă pe corp  

**Obiectul 2 — Garajul**

### 6) Corpul garajului
1. **Create new design** `Prenume_Nume_T4_L02_B`  
2. <span style="color:#1E90FF;font-weight:700">Box</span> → **12 · 10 · 6**  
3. Ușă: <span style="color:#1E90FF;font-weight:700">Box</span> **8 · 2 · 4** → Hole, lipită de fața din față, mutată **1 mm spre față**, aliniată jos și la mijloc  
4. <span style="color:#DC143C;font-weight:700">Ctrl+G</span>

**Încearcă tu — Garajul (8 min)**  
- [ ] Garajul are **12 · 10 · 6** și ușa **8 · 2 · 4** taie fața  

### 7) Mașina de probă
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **9 · 4 · 3** (o mașină de 4,5 m × 2 m × 1,5 m)  
2. O așezi în dreptul ușii, **fără** să o grupezi cu garajul  
3. Din față: mașina (`4` mm lățime) trece prin ușa de `8` mm, cu loc pe laterale. Înălțimea `3` trece prin ușa de `4`  

**Încearcă tu — Proba (6 min)**  
- [ ] Mașina **9 · 4 · 3** încape în ușă și rămâne o piesă separată  

### 8) Garajul urcă în oraș
1. Copiezi garajul (nu și mașina) în `T4_L02`, lângă casă, pe aceeași zonă, la înălțimea **4**  
2. Între casă și garaj lași cel puțin **2 mm**  
3. Mașina de probă o lași în fișierul `_B`

**Încearcă tu — Lângă casă (6 min)**  
- [ ] Garajul e pe zona de locuințe, la **4**, și nu atinge casa  

**Complet**

### 9) Încă două case
1. Înainte să muți prima casă ai fi putut copia corpul. Acum: <span style="color:#DC143C;font-weight:700">Ctrl+D</span> pe **casa gata**, de două ori  
2. Casei 2 îi schimbi acoperișul: <span style="color:#DC143C;font-weight:700">Ctrl+Shift+G</span>, ștergi pana, pui <span style="color:#1E90FF;font-weight:700">Roof</span> **24 · 20 · 6**, îl grupezi la loc  
3. Casei 3: acoperiș **plat**, un `Box` **26 · 22 · 1** care iese `1` mm peste ziduri  
4. Le așezi pe zonă, la **4**, cu **4 mm** între ele. Trei case de `24` mm pe un singur rând fac `80` mm și ies din zona de `67`. Le pui **două în față și a treia în spate**: `24 + 4 + 24 = 52` pe lățime și `20 + 4 + 20 = 44` în adâncime. Garajul rămâne în colțul liber, tot pe verde  
5. Prima casă primește încă 2 ferestre jos, copiate din cele de sus și coborâte la **2**. Desfaci grupul, adaugi găurile, grupezi din nou cu acoperișul  
6. Niciuna nu calcă strada

**Încearcă tu — Trei case (13 min)**  
- [ ] Trei acoperișuri diferite: într-o apă, piramidal sau Roof, plat  
- [ ] Prima casă are **4** ferestre  
- [ ] Toate stau la **4**, în zona de locuințe  

---

## Greșeli frecvente
1. **Ușa taie casa în două** — gaura e prea adâncă. O lași să intre doar `2` mm.  
2. **Casa plutește sau intră în zonă** — înălțimea e `4`, nu `0` și nu `3`.  
3. **A călcat strada** — mut-o înapoi pe verde. Golul de 16 mm rămâne gol până în lecția 5.  
4. **Mașina e prinsă în garaj** — nu da Group între ele.  
5. **Acoperișul e mai îngust decât casa** — `24 · 20`, la fel ca amprenta corpului.

---

## De făcut azi — „Casele mele”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–8** — o casă pe zonă și garajul în care încape mașina `9 · 4 · 3` |
| **Complet** | Minim + pasul **9** — 3 case, 3 acoperișuri, 4 ferestre la prima |

### Pasul 1 — Casa *(Minim)*
- [ ] Corp **24 · 20 · 12**, ușă, 2 ferestre, acoperiș, la **4** pe locuințe  

### Pasul 2 — Garajul *(Minim)*
- [ ] **12 · 10 · 6**, ușă **8 · 2 · 4**, mașina de probă încape și e separată  

**→ Ai Minim când:** casa și garajul stau pe verde și strada e goală.

### Pasul 3 — Complet
- [ ] 3 case, 3 acoperișuri, 4 ferestre la prima, **4 mm** între case  

**Gata Complet când:** spui care acoperiș e într-o apă, care e plat și de ce garajul e mai lat decât mașina.

---

## Bonus ★★★ — Provocare: Șirul de pe stradă
*Doar dacă ai terminat Complet. În `T4_L02`, pe trepte.*

- [ ] **Treapta 1 — Aleea.** Un `Box` `4 · 20 · 0,4` de la ușa primei case spre stradă, la `4`. Nu intră mai mult de `2` mm în golul străzii.  
- [ ] **Treapta 2 — Gardul.** Trei `Box` `14 · 0,6 · 2`, la `4`, în jurul unei case, cu poarta de `4` mm în dreptul ușii.  
- [ ] **Treapta 3 — Hornul.** Un `Cylinder` `2 · 2 · 4` pe acoperișul plat, grupat cu casa.  
- [ ] **Treapta 4 — Balconul.** Un `Box` `8 · 3 · 0,6` pe fața primei case, la înălțimea `8`, ieșit `3` mm în afara zidului.  
- [ ] **Treapta 5 — Șirul.** Cele 3 case au **aceeași** distanță între ele. O măsori cu `Ruler` și o scrii pe foaie.  
- [ ] **Treapta 6 — Locul mașinii.** Copiezi mașina `9 · 4 · 3` în oraș, la `4`, în fața garajului, fără să o grupezi. Din `Front` trece prin ușă. Între mașină și pereții ușii rămâne loc.  

**Verificare:** colegul numără 3 case, vede gardul cu poartă și mașina liberă în fața garajului.

---

## Recapitulare rapidă
1. Șablonul se copiază; acoperișul face diferența  
2. Casa de 12 m × 10 m × 6 m este `24 · 20 · 12`  
3. Hole intră `2` mm în perete  
4. Garajul e mai larg decât mașina  
5. Strada de 16 mm rămâne goală

## Quiz scurt
1. Câți metri are corpul casei, în realitate?  
2. De ce ușa nu trece prin toată casa?  
3. La ce înălțime stă casa și de ce?  
4. Cu cât e ușa garajului mai lată decât mașina?  
5. Ce rămâne gol până în lecția 5?

## Temă (opțional)
- Dacă ai doar Minim: acasă copiezi casa și îi schimbi acoperișul.  
- Dacă ai Complet: desenezi pe foaie șirul, cu distanța măsurată.  
- Dacă ai terminat și Bonusul: un al patrulea acoperiș, doar în `_B`.

## Ce urmează
În lecția 3 se ridică **blocurile** din centru: mai înalte decât casele, cu rânduri de ferestre copiate în sus.
