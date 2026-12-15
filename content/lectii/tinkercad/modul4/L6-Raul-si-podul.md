# Lecția 6 — Râul și podul
### O tăietură, o barcă și un pod care se ridică
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Parcul e încă o zonă plată. Azi tai un **râu** doar în zona de parc, pui apa și un pod. Barca din Modulul 1 se întoarce, mică, la scara orașului. La bonus, podul se **ridică** pe un ax, ca podul mobil din fortăreața de la Modulul 3, dar trebuie să încapă peste râul de `12` mm.  
> Proiect: **„Râul”**  
> Fișier: `Prenume_Nume_T4_L06` și `Prenume_Nume_T4_L06_B` (barca)

---

## Obiectiv
La finalul orei parcul are **râu, apă și pod**, iar barca stă pe apă.  
**Minim:** **Obiectul 1:** Hole `67 × 12 × 2` grupat **doar** cu zona de parc, apa `67 × 12 × 0,5` albastră în șanț, podul: platformă `8 × 20 × 2` și **2 parapete** `1 × 20 × 1,5`. **Obiectul 2:** barcă (corp `10 × 4 × 2`, catarg `Ø0,6 × 6`, pânză `4 × 0,4 × 3`), pe apă, negrupată cu podul. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** **4 stâlpi** `Ø1,5 × 4` la capetele parapetelor.

## De ce contează
Dacă grupezi gaura cu toată placa, tai și străzile, și casele. Gaura se grupează **doar** cu zona verde deschis.  
Podul e mai lat decât râul (`20` mm față de `12` mm), ca să aibă câte `4` mm pe fiecare mal.

**Notă:** imprimanta nu e la oră. Copia plăcii din L5. Râul trece prin parc, nu prin intersecție.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap strada · parcul e dreapta-spate. Unde încape un râu fără să taie asfaltul? |
| 10–42 | **Obiectul 1** — tăietura, apa, podul |
| 42–70 | **Obiectul 2** — barca |
| 70–85 | **Complet** — patru stâlpi |
| 85–110 | **Bonus ★★★** — podul care se ridică |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 23 min (în 32), obiectul 2 = 12 min (în 28), Complet = 8 min (în 15).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#1E90FF;font-weight:700">Wedge</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#D400D4;font-weight:700">Top</span> · <span style="color:#D400D4;font-weight:700">Front</span>

---

## Pas cu pas

**Obiectul 1 — Râul și podul fix**

### 1) Copia orașului
1. Duplicate `T4_L05` → `Prenume_Nume_T4_L06`  
2. Snap Grid **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Străzile sunt pe placă și numele e `T4_L06`  

### 2) Tăietura, doar în parc
1. <span style="color:#1E90FF;font-weight:700">Box</span> **67 · 12 · 2** → <span style="color:#00A600;font-weight:700">Hole</span>  
2. Zona stă între `3` și `4`. Gaura lăsată pe plan (`0–2`) nu o atinge. O ridici la **3** (ocupă `3–5`) înainte de Group  
3. O centrezi pe zona de **parc** (dreapta-spate), pe direcția care taie zona în două, **fără** să atingă asfaltul  
4. Selectezi **doar** zona de parc și gaura → <span style="color:#DC143C;font-weight:700">Ctrl+G</span>  
5. <span style="color:#D400D4;font-weight:700">Top</span>: zona e în două maluri. Casele și strada sunt întregi

**Încearcă tu — Tăietura (8 min)**  
- [ ] Râul are **67 · 12** și a tăiat **doar** parcul  
- [ ] Asfaltul e întreg  

### 3) Apa
1. <span style="color:#1E90FF;font-weight:700">Box</span> **67 · 12 · 0,5**, albastru  
2. Îl pui în șanț, cu fața puțin **sub** fața zonei, ca malul să se vadă. Dacă zona are fața la `4`, apa stă cu baza la `3` și grosimea `0,5`  
3. Nu o grupezi cu zona

**Încearcă tu — Apa (4 min)**  
- [ ] Apa **67 · 12 · 0,5** stă în șanț și e o piesă separată  

### 4) Podul
1. Platformă `Box` **8 · 20 · 2**. Cota `20` trece râul de `12`  
2. O așezi peste râu, la înălțimea **4**, centrată  
3. Două parapete `Box` **1 · 20 · 1,5** pe marginile lungi, deasupra platformei  
4. Grupezi platforma cu parapetele. Nu le grupezi cu apa

**Încearcă tu — Podul (8 min)**  
- [ ] Podul are **8 · 20 · 2** și **2** parapete  
- [ ] Din Front, capetele stau pe maluri  

**Obiectul 2 — Barca**

### 5) Corpul, catargul, pânza
1. Proiect `Prenume_Nume_T4_L06_B`  
2. Corp: <span style="color:#1E90FF;font-weight:700">Wedge</span> sau `Box` **10 · 4 · 2**  
3. Catarg: `Cylinder` **0,6 · 0,6 · 6** pe corp  
4. Pânză: `Box` **4 · 0,4 · 3** lângă catarg  
5. <span style="color:#DC143C;font-weight:700">Ctrl+G</span>

**Încearcă tu — Barca (8 min)**  
- [ ] Barca are corp, catarg și pânză, într-un singur grup  

### 6) Pe apă
1. Copiezi barca în `T4_L06`, pe apa albastră, nu pe pod  
2. O lași **separată**  
3. Din <span style="color:#D400D4;font-weight:700">Top</span> se vede și podul, și barca

**Încearcă tu — Pe râu (4 min)**  
- [ ] Barca stă pe apă și nu e grupată cu podul  

**Complet**

### 7) Patru stâlpi
1. `Cylinder` **1,5 · 1,5 · 4**  
2. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> până ai **4**, câte unul la fiecare capăt de parapet  
3. Stâlpii urcă de pe platformă, nu din apă  
4. Îi grupezi cu podul

**Încearcă tu — Stâlpii (8 min)**  
- [ ] **4** stâlpi **Ø1,5**, la capete, grupați cu podul  

---

## Greșeli frecvente
1. **Ai tăiat și strada** — Undo. Grupezi gaura doar cu zona de parc.  
2. **Râul e mai lat decât zona** — lățimea tăieturii e `12`, lungimea `67`, cât zona.  
3. **Podul cade în apă** — lungimea de `20` mm trece de maluri și baza e la `4`.  
4. **Barca e în pod** — o muți pe un mal al apei, lângă pod, nu sub platformă.  
5. **Apa e deasupra malului** — grosimea `0,5` și baza la `3`.

---

## De făcut azi — „Râul”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–6** — râu doar în parc, apă, pod cu 2 parapete, barcă pe apă |
| **Complet** | Minim + pasul **7** — 4 stâlpi |

### Pasul 1 — Râul și podul *(Minim)*
- [ ] Hole **67 · 12 · 2** doar cu parcul  
- [ ] Apă **67 · 12 · 0,5**  
- [ ] Pod **8 · 20 · 2** + 2 parapete  

### Pasul 2 — Barca *(Minim)*
- [ ] Corp, catarg, pânză, pe apă, separată  

**→ Ai Minim când:** din Top se văd două maluri, podul și barca, iar strada e întreagă.

### Pasul 3 — Complet
- [ ] **4** stâlpi la capetele parapetelor  

**Gata Complet când:** spui de ce gaura nu se grupează cu placa.

---

## Bonus ★★★ — Provocare: Podul care se ridică
*Doar dacă ai terminat Complet. În `T4_L06`. Podul fix îl lași. Acesta e al doilea pod, pe aceeași apă, mai spre un capăt, ca piesă separată. Jocul e ca la fortăreața din Modulul 3: axul e mai subțire decât gaura.*

- [ ] **Treapta 1 — Doi umeri.** Două `Box` `4 · 4 · 3` pe maluri, față în față, la `4`. Între ele rămâne râul de `12` mm.  
- [ ] **Treapta 2 — Axul.** Un `Cylinder` **Ø2 · 20**, **culcat** (rotit `90°`). Râul are `12` mm, iar fiecare umăr are `4` mm: `12 + 4 + 4 = 20`, deci axul intră în ambii umeri. Baza axului e la **4,5** (umerii urcă de la `4` la `7`; axul de `Ø2` trece prin mijloc). Îl grupezi cu umerii.  
- [ ] **Treapta 3 — Tablierea.** Un `Box` `6 · 12 · 1`, cu două găuri `Cylinder` Hole `Ø3` la capete, pe ax. Găurile sunt mai largi decât axul: **0,5 mm** joc pe rază.  
- [ ] **Treapta 4 — Liberă.** Tablierea **nu** e grupată cu axul. O poți roti pe săgeata curbă și se ridică. O lași jos, peste apă.  
- [ ] **Treapta 5 — Un parapet.** Un `Box` `1 · 12 · 1` pe o margine a tablierei, grupat **doar** cu ea.  
- [ ] **Treapta 6 — Proba.** Rotești tablierea circa `45°`. Nu atinge umerii. O aduci la loc. Cu `Ruler` confirmi că axul are `Ø2` și gaura `Ø3`.  

**Verificare:** colegul ridică tablierea și o lasă jos, fără să mute umerii.

---

## Recapitulare rapidă
1. Gaura râului se grupează doar cu parcul  
2. Podul e mai lung decât râul, ca să prindă malurile  
3. Barca stă pe apă și e separată  
4. La podul mobil, gaura e mai largă decât axul  
5. Strada rămâne netăiată

## Quiz scurt
1. De ce nu grupezi Hole-ul cu toată placa?  
2. Cât e râul și cât e podul, pe direcția care trece apa?  
3. Unde stă barca?  
4. Ce joc are axul față de gaură?  
5. Ce piesă ai voie să rotești la bonus?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi stâlpii.  
- Dacă ai Complet: desenezi pe foaie cele două maluri și podul.  
- Dacă ai terminat și Bonusul: un al doilea parapet pe tabliere.

## Ce urmează
În lecția 7 umplem parcul: copaci, bancă, alee, fântână. Caruselul din Modulul 3 se întoarce, mic, lângă fântână.
