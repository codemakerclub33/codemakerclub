# Lecția 1 — Planul orașului
### Scara, placa și cele patru zone
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Insula din Modulul 1 crește. Azi pui **planul cartierului**: o placă pe care, lecție de lecție, se ridică orașul întreg. Toți colegii folosesc **aceeași placă și aceeași scară**, ca la final plăcile să se lipească una de alta.  
> Proiect: **„Cartierul meu”**  
> Fișier: `Prenume_Nume_T4_L01` (placa) și `Prenume_Nume_T4_L01_B` (legenda)

---

## Obiectiv
La finalul orei ai **două piese**: **Placa cartierului** și **Legenda**.  
**Minim:** **Obiectul 1:** placă `150 × 150 × 3`, textul scării `1 m = 2 mm`, **4 zone** `67 × 67 × 1` în colțuri, cu un gol de `16` mm între ele, fiecare de altă culoare, așezate la înălțimea `3`. **Obiectul 2:** o plăcuță-legendă `60 × 36 × 2`, cu 4 pătrățele și numele zonelor. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** numele cartierului pe placă, săgeata **N** și distanțele verificate cu <span style="color:#E65722;font-weight:700">Ruler</span>.

## De ce contează
Fără o scară comună, casa ta și casa colegului nu au aceeași mărime, iar străzile nu se întâlnesc.  
**1 m real = 2 mm** în model. Placa de `150` mm înseamnă `75` m în oraș. Golul de `16` mm dintre zone este strada: `8` m lățime.

| Colț, privit de sus | Zonă | Culoare |
|---------------------|------|---------|
| Stânga-spate | Locuințe | verde |
| Dreapta-spate | Parc | verde deschis |
| Stânga-față | Centru | gri |
| Dreapta-față | Clădiri publice | bej |

**Notă:** imprimanta 3D **nu** e folosită la oră — doar design. Piesele noi le faci **lângă** placă, pe plan. Dacă le scapi pe placă, se așază la `3` mm.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap insula din M1 · calcul: casa de 12 m, strada de 8 m, placa de 150 mm |
| 10–42 | **Obiectul 1** — placa și cele 4 zone (Minim) |
| 42–72 | **Obiectul 2** — legenda (Minim) |
| 72–85 | **Complet** — numele cartierului, săgeata N, Ruler |
| 85–110 | **Bonus ★★★** — poarta și grila, pe trepte |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 26 min (în 32), obiectul 2 = 15 min (în 30), Complet = 13 min (în 13).

**Uneltele de azi:**

| Unealtă | Ce face |
|---------|---------|
| <span style="color:#1E90FF;font-weight:700">Box</span>, <span style="color:#1E90FF;font-weight:700">Text</span>, <span style="color:#1E90FF;font-weight:700">Wedge</span> | placa, scrisul, săgeata |
| <span style="color:#E65722;font-weight:700">mărimi cu numere</span> | scrii `150`, `67`, `16` în pătrățelul alb |
| <span style="color:#E65722;font-weight:700">Align (L)</span> | lipește zonele de colțurile plăcii |
| <span style="color:#E65722;font-weight:700">conul negru</span> | ridică zona la `3` mm, ca să stea pe placă |
| <span style="color:#DC143C;font-weight:700">Ctrl+D</span> | copiază o zonă |
| <span style="color:#00A600;font-weight:700">Color</span> | o culoare pe zonă |
| <span style="color:#D400D4;font-weight:700">Top</span> | vezi golul de 16 mm |
| <span style="color:#E65722;font-weight:700">Ruler</span> | măsoară golul și placa |

---

## Pas cu pas

**Obiectul 1 — Placa cartierului**

### 1) Proiect nou și scara
1. **Create new design** · nume `Prenume_Nume_T4_L01`  
2. <span style="color:#E65722;font-weight:700">Snap Grid</span>: **1.0 mm**  
3. Pe o foaie: `12 m × 2 = 24 mm` (casa), `8 m × 2 = 16 mm` (strada), `150 ÷ 2 = 75 m` (placa)

**Încearcă tu — Proiect nou (4 min)**  
- [ ] Proiectul se numește `Prenume_Nume_T4_L01`  
- [ ] Ai scris cele trei calcule  

### 2) Placa
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **150 · 150 · 3**  
2. <span style="color:#00A600;font-weight:700">Color</span>: gri închis  
3. <span style="color:#E65722;font-weight:700">D</span> — stă pe plan  

**Încearcă tu — Placa (3 min)**  
- [ ] Placa are **150 · 150 · 3** și stă pe plan  

### 3) Prima zonă, în colț
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **67 · 67 · 1**, **lângă** placă  
2. O tragi peste colțul **stânga-spate** al plăcii → <span style="color:#E65722;font-weight:700">L</span> → punctul din **stânga** și punctul din **spate**  
3. <span style="color:#E65722;font-weight:700">conul negru</span> → **3** — zona stă pe placă, fața de sus e la `4` mm  
4. <span style="color:#00A600;font-weight:700">Color</span>: verde. Aceasta e zona de **locuințe**

**Încearcă tu — Prima zonă (6 min)**  
- [ ] Zona are **67 · 67 · 1**, e în colțul stânga-spate și e ridicată la **3**  

### 4) Celelalte trei zone
1. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> pe zonă. O aliniezi în colțul **dreapta-spate** (dreapta + spate). Culoare verde deschis: **parcul**  
2. Încă o copie, colțul **stânga-față**: gri, **centrul**  
3. Încă o copie, colțul **dreapta-față**: bej, **clădiri publice**  
4. <span style="color:#D400D4;font-weight:700">Top</span>: între zone se vede un gol în cruce, de **16 mm**

**Încearcă tu — Patru zone (8 min)**  
- [ ] Sunt **4** zone, câte una în fiecare colț, culori diferite  
- [ ] Golul dintre ele e o cruce de **16 mm**  

### 5) Textul scării
1. <span style="color:#1E90FF;font-weight:700">Text</span> → `1 m = 2 mm` · înălțime **4** · lungime cam **40**  
2. Îl pui pe zona de centru, ridicat la **4** (stă pe fața zonei)  
3. Din <span style="color:#D400D4;font-weight:700">Top</span> citești textul: nu e în oglindă  

**Încearcă tu — Textul scării (5 min)**  
- [ ] Pe centru scrie `1 m = 2 mm` și se citește normal  

**Obiectul 2 — Legenda**

### 6) Plăcuța
1. **Create new design** · `Prenume_Nume_T4_L01_B` · Snap Grid **1.0 mm**  
2. <span style="color:#1E90FF;font-weight:700">Box</span> → **60 · 36 · 2**  

**Încearcă tu — Plăcuța (3 min)**  
- [ ] Legenda are **60 · 36 · 2**  

### 7) Patru pătrățele
1. <span style="color:#1E90FF;font-weight:700">Box</span> → **8 · 8 · 1**, ridicat la **2**  
2. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> de **3** ori. Le așezi într-o coloană, la **8 mm** una de alta (Snap Grid **1.0**, săgeți)  
3. Aceleași 4 culori ca zonele: verde, verde deschis, gri, bej  

**Încearcă tu — Pătrățele (6 min)**  
- [ ] Sunt **4** pătrățele **8 · 8 · 1**, la **8 mm** una de alta, pe plăcuță  

### 8) Numele zonelor
1. Patru <span style="color:#1E90FF;font-weight:700">Text</span>, înălțime **3**: `Case`, `Parc`, `Centru`, `Public`  
2. Fiecare text stă în dreptul pătrățelului lui, ridicat la **2**  
3. <span style="color:#DC143C;font-weight:700">Ctrl+A</span> → <span style="color:#DC143C;font-weight:700">Ctrl+G</span>

**Încearcă tu — Numele (6 min)**  
- [ ] Fiecare pătrățel are numele lui și legenda e grupată  

**Complet**

### 9) Numele cartierului și nordul
*Deschizi din nou `Prenume_Nume_T4_L01`.*

1. <span style="color:#1E90FF;font-weight:700">Text</span> cu numele cartierului tău, înălțime **6**, pe zona de locuințe, la **4**  
2. Săgeata N: <span style="color:#1E90FF;font-weight:700">Wedge</span> **8 · 4 · 1**, vârful spre **spate** (acela e nordul), pe zona de parc, la **4**. Lângă ea, textul `N`  
3. <span style="color:#E65722;font-weight:700">Ruler</span>: placa `150`, golul dintre două zone `16`, o zonă `67`

**Încearcă tu — Complet (13 min)**  
- [ ] Numele cartierului se citește de sus  
- [ ] Săgeata arată spre spate și are litera **N**  
- [ ] Ruler confirmă **150**, **16** și **67**  

---

## Greșeli frecvente
1. **Zona a intrat în placă** — ai uitat conul negru la `3`. Ridic-o.  
2. **Golul nu e 16 mm** — zona nu e lipită de colț. Refă <span style="color:#E65722;font-weight:700">L</span> pe colț.  
3. **Textul e în oglindă** — rotește-l `180°` pe săgeata curbă de pe plan.  
4. **Zonele au culori amestecate** — verifică tabelul înainte de a construi pe ele.  
5. **Ai grupat zona cu placa** — <span style="color:#DC143C;font-weight:700">Ctrl+Shift+G</span>. Placa rămâne separată, ca să o măsori.

---

## De făcut azi — „Cartierul meu”

| | Ce trebuie |
|--|------------|
| **Minim** | **Pașii 1–8** — placa, 4 zone, textul scării și legenda, cu cel puțin **8 unelte diferite** |
| **Complet** | Minim + **Pasul 9** — numele, săgeata N, Ruler |

Dacă rămâi în urmă: **oprește-te la Minim**. Placa asta e baza pentru tot modulul.

### Pasul 1 — Placa *(Minim)*
- [ ] **150 · 150 · 3**  
- [ ] 4 zone **67 · 67 · 1** în colțuri, la înălțimea **3**, culori diferite  
- [ ] Gol de **16 mm** · text `1 m = 2 mm`  

### Pasul 2 — Legenda *(Minim)*
- [ ] Plăcuță **60 · 36 · 2**, 4 pătrățele, 4 nume, grupată  

**→ Ai Minim când:** un coleg spune, doar uitându-se, care colț e parcul și cât de lată e strada.

### Pasul 3 — Complet
- [ ] Numele cartierului · săgeata **N** · Ruler pe **150**, **16**, **67**  

**Gata Complet când:** spui câți metri reali are placa (`75`) și strada (`8`).

---

## Bonus ★★★ — Provocare: Poarta cartierului
*Doar dacă ai terminat Complet. Lucrezi în `Prenume_Nume_T4_L01`, pe trepte. Treapta următoare începe după ce ai încheiat-o pe cea dinainte.*

- [ ] **Treapta 1 — Grila.** Două <span style="color:#1E90FF;font-weight:700">Box</span> `150 · 0,4 · 0,4`, ridicate la `4`, una pe mijlocul lung și una pe mijlocul lat. Din `Top` se încrucișează în centrul străzii.  
- [ ] **Treapta 2 — Doi stâlpi.** Doi <span style="color:#1E90FF;font-weight:700">Box</span> `4 · 4 · 12`, de o parte și de alta a străzii de pe marginea din **față**, la `2` mm de asfaltul viitor (golul de 16 mm). Ridicați la `3`.  
- [ ] **Treapta 3 — Buiandrugul.** Un `Box` `24 · 4 · 3` pe cei doi stâlpi, la înălțimea `15`. Nu atinge placa.  
- [ ] **Treapta 4 — Omul la scară.** Un `Cylinder` `1 · 1 · 3` (un om de `1,5` m). Îl pui lângă poartă, la `3`. E mult mai mic decât stâlpul.  
- [ ] **Treapta 5 — Copacul de probă.** Trunchi `Cylinder` `2 · 2 · 6` și coroană `Cone` `6 · 6 · 6`, grupate, în parcul gol, la `3`.  
- [ ] **Treapta 6 — Verificarea.** Cu `Ruler`: poarta lasă liber golul de `16` mm, iar omul are `3` mm înălțime. Spui colegului câți metri are stâlpul în realitate (`6` m).  

**Verificare:** colegul trece cu degetul prin poartă fără să atingă stâlpii și vede golul de stradă liber.

---

## Recapitulare rapidă
1. Scara orașului: **1 m = 2 mm**  
2. Placa **150 × 150 × 3** e aceeași pentru toți  
3. Patru zone în colțuri, gol de **16 mm** pentru străzi  
4. Legenda spune ce culoare e fiecare zonă  
5. Nordul e spre **spatele** plăcii

## Quiz scurt
1. Câți mm are o casă de 12 m?  
2. Câți metri reali are placa?  
3. De ce toate plăcile au aceleași mărimi?  
4. La ce înălțime stă o zonă și de ce?  
5. Care colț este parcul?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi numele și săgeata N.  
- Dacă ai Complet: măsori o stradă din orașul tău și calculezi câți mm ar avea pe placă.  
- Dacă ai terminat și Bonusul: într-un proiect nou `T4_L01_D`, un al doilea om și un al doilea copac, la aceeași scară.

## Ce urmează
În lecția 2 construim **casele** pe zona verde: un șablon pe care îl copiezi, cu acoperișuri diferite.
