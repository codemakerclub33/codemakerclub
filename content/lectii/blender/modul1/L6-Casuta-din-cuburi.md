# LECȚIA 6 — Căsuța din cuburi
### Dimensiuni și snap
**Modulul 1 · Primii pași în Blender**  
**Code Maker Club · Blender Starter**

> Azi construiești o **căsuță** cu pereți, acoperiș, ușă și ferestre, folosind forme simple, duplicare și lipire pe grilă (**snap**).  
> Proiect: **„Căsuța din cuburi”** · `Prenume_Nume_B1_L06.blend`

---

## Ce facem azi
La finalul orei ai o căsuță cu proporții bune, cu piesele așezate exact. Clădirile din jocuri și filme se fac exact așa: **forme simple**, așezate precis. Snap-ul te ajută să nu pierzi timp cu mutări „din ochi”.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L5 |
| 10–35 | Corpul și acoperișul |
| 35–70 | Ușa și ferestrele |
| 70–95 | Snap și duplicare |
| 95–120 | Coș de fum, pământ, recap, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · scena de start

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| Panoul **N → Dimensions** | Arată și schimbă mărimea reală | ușa: X 0.8, Y 0.1, Z 1.6 |
| **Snap** (magnetul) | Lipește mutarea pe grilă | piesele se așază exact |
| *Recap:* **R Z 45** | Rotește cu 45° pe axa Z | con cu 4 laturi = acoperiș |
| *Recap:* **Shift + D** | Duplică obiectul selectat | încă o fereastră identică |

---

## Pas cu pas

![Schița căsuței, văzută din față: acoperiș, corp, ușă, ferestre, coș de fum și pământ](/blender/casuta-l6-schita.png)

### 1) Corpul casei
Cubul de start e mare de **2×2×2**. Îl transformi într-o căsuță mai lată:

1. Selectează cubul.  
2. **S X 1.5 Enter** (mai lat), **S Y 1.2 Enter** (mai adânc).  
3. **G Z 1 Enter** — acum **sta pe podea** (Z = 1, jumătate din înălțime).  
4. În **N → Item → Dimensions** vezi dimensiunile (X = 3, Y = 2.4, Z = 2).

**Încearcă tu — corpul casei (2 min)**  
- [ ] **Dimensions** arată X = 3, Y = 2.4, Z = 2  
- [ ] Casa stă pe podea, nu plutește  

### 2) Acoperișul — un con cu 4 laturi
1. **Shift + A → Mesh → Cone.**  
2. În panoul din stânga-jos: **Vertices = 4**, **Radius = 2.2**, **Depth = 1.6**.  
3. Un con cu 4 laturi e o **piramidă**, dar e rotită cu 45°. Rotește conul: **R Z 45 Enter**, apoi **Ctrl + A → Rotation** (ca rotirea să fie „aplicată”), apoi îngustează conul în adâncime: **S Y 0.8 Enter**.  
4. Așază acoperișul deasupra casei: **Location Z = 2 + 0.8 = 2.8**.  
5. Dacă acoperișul e prea mic sau mare, scalează acoperișul cu **S**.

> **Truc:** vezi dimensiunea acoperișului în **N → Dimensions** și fă acoperișul puțin **mai mare** decât corpul, ca streașina să iasă în afară.

**Încearcă tu — acoperișul (3 min)**  
- [ ] Acoperișul e o piramidă cu laturile paralele cu ale casei  
- [ ] Streașina iese puțin în afara pereților  

### 3) Ușa
1. **Shift + A → Mesh → Cube**. În **N → Item → Dimensions** scrie: X 0.8, Y 0.1, Z 1.6.  
2. Așază ușa pe fața din față a casei: **Location X = 0, Y = −1.25, Z = 0.8** (peretele din față e la Y = −1.2).  
3. Vezi din față (**1**): ușa e centrată pe casă?

**Încearcă tu — ușa (2 min)**  
- [ ] Ușa e centrată pe peretele din față, văzută cu **1**  
- [ ] Iese puțin în afara peretelui  

### 4) Ferestrele
- Un cub mic: Dimensions X 0.6, Y 0.1, Z 0.6, la **X = 0.9**, **Y = −1.25**, **Z = 1.3**.  
- **Shift + D → click dreapta** și apoi **G X −1.8 Enter**: a doua fereastră, simetrică.  
- Ținem ferestrele **puțin ieșite** din perete, ca să se vadă.

**Încearcă tu — ferestrele (2 min)**  
- [ ] A doua fereastră e simetrică cu prima  
- [ ] Ferestrele ies puțin din perete  

### 5) Snap — lipire exactă
Snap = „magnet” care te ajută să muți exact pe grilă sau pe alte obiecte.

| Ce faci | Cum |
|---------|-----|
| Pornești / oprești snap | **Shift + Tab** (sau butonul cu magnet din bara de sus) |
| Meniul magnetului | mica săgeată de lângă magnet, în bara de sus a viewport-ului |
| Snap pe **grilă** | alege „Increment” în meniul magnetului |
| Snap pe **muchii / vârfuri** | alege „Vertex” și mută obiectul spre un vârf |

Încearcă: pornește snap-ul, apasă **G** pe fereastră și apropie fereastra de colțul unui perete.

**Încearcă tu — snap-ul (2–3 min)**  
- [ ] Pornești și oprești snap-ul cu **Shift + Tab**  
- [ ] Cu snap, fereastra se lipește exact de colțul peretelui  

### 6) Complet — coș de fum și pământ
- **Coș de fum:** un cub (Dimensions X 0.4, Y 0.4, Z 1.0) pe acoperiș, **X = 0.8**, **Z = 3**.  
- **Pământ:** **Shift + A → Mesh → Plane**, **S 8 Enter**. Se așază la **Z = 0**.  
- Verifică casa din toate vederile (**1, 3, 7**).

**Încearcă tu — coșul de fum și pământul (2 min)**  
- [ ] Coșul de fum e pe acoperiș și nu intră în el prea adânc  
- [ ] Casa se vede completă din **1**, **3** și **7**  

---

## Greșeli frecvente
1. **Casa „plutește”** — corpul nu e la **Z = jumătate din înălțime**.  
2. **Acoperișul e „în romb”** — lipsește rotația de 45°.  
3. **Ușa intră în perete** — Y trebuie să iasă puțin în afara peretelui.  
4. **Ferestrele nu sunt simetrice** — verifică valorile X (+0.9 și −0.9).  
5. **Snap-ul sare unde nu vrei** — oprește snap-ul cu **Shift + Tab**.

---

## De făcut azi — „Căsuța din cuburi”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Corp, acoperiș, ușă, o fereastră |
| **Complet** | Minim + ferestre duplicate + coș de fum + pământ + snap |

### Pasul 1 — Minim
- [ ] Casa stă pe podea  
- [ ] Acoperișul e centrat  

**→ Minim când:** recunoști pe ecran ce ai făcut, fără explicații.  

### Pasul 2 — Complet
- [ ] 2–4 ferestre simetrice  
- [ ] Coș de fum pe acoperiș  
- [ ] Pământ  
- [ ] Numele `B1_L06` e corect

---

## Bonus ★★★ — Provocare: Casa cu două etaje
*Doar dacă ai terminat Complet.*

Mărește casa: două etaje și un balcon.

- [ ] Etajul doi stă exact peste parter (verifici în `Dimensions`)
- [ ] Ușă la parter și cel puțin 4 ferestre
- [ ] Balcon: o placă și 4 stâlpișori (Snap pornit)
- [ ] Acoperișul stă pe etajul de sus

## Recapitulare pe scurt
1. Dimensions (N) arată mărimea reală  
2. Con cu 4 vertices + **R Z 45** = acoperiș  
3. **Shift + D** duplică, **G** mută  
4. **Snap** ajută la precizie

## Mai departe *(opțional)*
Fotografiază o casă din cartierul tău și încearcă să o refaci simplu, cu aceleași proporții.

## Quiz scurt
- De ce rotim acoperișul cu 45°?  
- Cum faci o fereastră identică?  
- Ce face Snap?

## Temă
Dacă ai terminat casa repede, construiește **Castelul cavalerilor**:
- 4 turnuri din cilindri înalți, fiecare cu un con ca acoperiș.
- 4 ziduri din plăci scalate, între turnuri, cu `Snap` pornit; zidurile au aceeași înălțime (verifici în `Dimensions`).
- O poartă: un gol în zid sau o placă subțire.
- Piesele au nume (`Turn_1`, `Zid_1`, `Poarta`).
