# Lecția 5 — Străzi și intersecții
### Asfaltul, trecerea și sensul giratoriu
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Până azi, golul dintre zone era strada doar pe plan. Azi o umpli: **asfalt**, **trotuare** și **treceri**. La intersecție, un sens giratoriu. Mașinile din lecția 8 vor sta pe acest asfalt, nu pe iarbă.  
> Proiect: **„Străzile”**  
> Fișier: `Prenume_Nume_T4_L05` și `Prenume_Nume_T4_L05_B` (o bucată de stradă pe care probezi dungile)

---

## Obiectiv
La finalul orei orașul are **intersecția**.  
**Minim:** **Obiectul 1:** două străzi de asfalt `150 × 12 × 1`, una pe lung și una pe lat, centrate pe placă, ridicate la **3** (fața la `4`, la fel ca zonele). **Două treceri** pe strada orizontală, câte **6 dungi** `6 · 1 · 0,4`. **Obiectul 2:** o bucată de probă `40 × 12 × 1` cu o singură trecere de 6 dungi, la distanțe egale, măsurate. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** treceri și pe strada verticală, **8 trotuare** `67 × 2 × 2` și un **sens giratoriu** care stă pe asfalt (inel exterior `Ø12`, gaură `Ø8`, insulă `Ø6`). Un inel de `Ø20` ar acoperi `4` mm din fiecare zonă.

## De ce contează
Golul dintre zone are `16` mm. Asfaltul are `12` mm. Rămân `2` mm de fiecare parte: acolo stă trotuarul, mai înalt decât asfaltul, ca în oraș.  
Dungile unei treceri trebuie să aibă **același** gol între ele. Altfel nu se citește ca o trecere, ci ca niște zgârieturi.

**Notă:** imprimanta nu e la oră. Asfaltul nu se grupează cu zonele: rămâne o piesă pe care o poți măsura.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap golul de 16 mm · asfalt 12, trotuar 2 de fiecare parte |
| 10–40 | **Obiectul 1** — cele două străzi și o trecere |
| 40–70 | **Obiectul 2** — proba cu 6 dungi egale |
| 70–85 | **Complet** — trotuare, a doua direcție, giratoriu |
| 85–110 | **Bonus ★★★** — banda de biciclete |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 24 min (în 30), obiectul 2 = 8 min (în 30), Complet = 15 min (în 15).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#1E90FF;font-weight:700">Tube</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#D400D4;font-weight:700">Top</span> · <span style="color:#E65722;font-weight:700">Ruler</span>

Dacă nu ai <span style="color:#1E90FF;font-weight:700">Tube</span>, inelul giratoriului este un `Cylinder` `Ø12` cu un Hole `Ø8` în centru, grupate. Insula `Ø6` rămâne în gaură, negrupată cu inelul.

---

## Pas cu pas

**Obiectul 1 — Intersecția**

### 1) Copia orașului
1. Duplicate `T4_L04` → `Prenume_Nume_T4_L05`  
2. Snap Grid **1.0 mm**  
3. <span style="color:#D400D4;font-weight:700">Top</span>: vezi crucea goală dintre zone

**Încearcă tu — Copia (3 min)**  
- [ ] Golul în cruce se vede și numele e `T4_L05`  

### 2) Două străzi
1. <span style="color:#1E90FF;font-weight:700">Box</span> **150 · 12 · 1**, culoare asfalt  
2. Îl centrezi pe placă cu <span style="color:#E65722;font-weight:700">Align (L)</span>: mijloc pe cele două direcții de pe plan  
3. <span style="color:#E65722;font-weight:700">conul negru</span> → **3**  
4. <span style="color:#DC143C;font-weight:700">Ctrl+D</span>, rotești copia **90°** (patru pași de 22,5°), o centrezi la fel, tot la **3**  
5. Din <span style="color:#D400D4;font-weight:700">Top</span>: crucea acoperă golul și lasă câte o fâșie de zonă pe margini

**Încearcă tu — Asfaltul (8 min)**  
- [ ] Două străzi **150 · 12 · 1**, centrate, la **3**  
- [ ] Se încrucișează la mijlocul plăcii  

### 3) O trecere
1. Dungă albă: `Box` **6 · 1 · 0,4**  
2. O pui pe strada orizontală, lângă intersecție, spre stânga, ridicată la **4** (stă pe asfalt)  
3. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> de **5** ori, mutând de fiecare dată **2 mm** pe lungimea străzii: **6 dungi**

**Încearcă tu — Trecerea (8 min)**  
- [ ] **6** dungi **6 · 1 · 0,4**, pas de **2 mm**, la **4**, pe asfalt, nu pe zonă  

### 4) Trecerea pereche
1. Selectezi cele 6 dungi → <span style="color:#DC143C;font-weight:700">Ctrl+D</span>  
2. Muți copia de cealaltă parte a intersecției, pe aceeași stradă  
3. Nu acoperi centrul unde se vor întâlni mașinile

**Încearcă tu — Două treceri (5 min)**  
- [ ] Două treceri, câte una de fiecare parte a intersecției, pe strada orizontală  

**Obiectul 2 — Proba**

### 5) Bucata de stradă
1. Proiect `Prenume_Nume_T4_L05_B`  
2. `Box` **40 · 12 · 1**  
3. Șase dungi **6 · 1 · 0,4** la **4**, cu pas **2 mm**, centrate pe bucată  
4. <span style="color:#E65722;font-weight:700">Ruler</span>: de la prima dungă la a șasea notezi distanța. Cu pas de 2 mm și dungi de 1 mm, cinci intervale fac `10` mm între **aceleași** margini ale primei și ultimei, dacă ai mutat dunga întreagă cu 2 mm. Scrii ce îți arată Ruler, nu ce speri

**Încearcă tu — Proba (8 min)**  
- [ ] 6 dungi egale pe bucata **40 · 12 · 1**  
- [ ] Ai scris măsura de pe Ruler  

**Complet**

### 6) Treceri pe verticală, trotuare, giratoriu
1. În `T4_L05`, copiezi o trecere și o rotești **90°**. O pui pe strada verticală, de o parte a intersecției. Încă o copie, de partea cealaltă  
2. Trotuar: `Box` **67 · 2 · 2**. Îl lipești de o latură a unei zone, spre stradă, ridicat la **3** (fața la `5`, mai sus decât asfaltul de la `4`)  
3. Îl copiezi până ai **8** trotuare: câte două pe fiecare zonă, pe laturile care dau spre stradă. Nu astupă asfaltul de `12` mm  
4. Giratoriu: <span style="color:#1E90FF;font-weight:700">Tube</span> sau cilindru cu gaură, exterior **Ø12** (cât asfaltul, nu mai lat), gaură **Ø8**, la înălțimea **4**, în centrul intersecției. Insulă verde: `Cylinder` **Ø6 · 1**, la **4**, în mijlocul găurii. Inelul are `(12 − 8) / 2 = 2` mm grosime  
5. <span style="color:#D400D4;font-weight:700">Top</span>: insula nu acoperă trecerile

**Încearcă tu — Complet (15 min)**  
- [ ] Treceri pe **ambele** străzi  
- [ ] **8** trotuare, fața la **5**  
- [ ] Inel **Ø12** și insulă **Ø6**, pe asfalt, nu pe zone  

---

## Greșeli frecvente
1. **Asfaltul e pe lângă gol** — nu l-ai centrat pe placă. Refă Align pe mijloc.  
2. **Dungile stau pe zonă** — le ridici la `4` și le muți până stau pe fâșia de `12` mm.  
3. **Trotuarul e la fel de jos ca asfaltul** — trotuarul are grosimea `2` și baza la `3`, deci fața la `5`.  
4. **Giratoriul acoperă zona** — exteriorul e `Ø12`, cât fâșia de asfalt. Un `Ø20` iese `4` mm pe zone. Trecerile stau pe brațele crucii, în afara inelului.  
5. **Ai grupat asfaltul cu o casă** — Undo. Strada rămâne separată.

---

## De făcut azi — „Străzile”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–5** — crucea de asfalt, două treceri, proba măsurată |
| **Complet** | Minim + pasul **6** — încă două treceri, 8 trotuare, giratoriu |

### Pasul 1 — Asfaltul *(Minim)*
- [ ] Două străzi **150 · 12 · 1** la **3**, centrate  
- [ ] Două treceri a câte **6** dungi, la **4**  

### Pasul 2 — Proba *(Minim)*
- [ ] Bucată **40 · 12 · 1** cu 6 dungi și măsura scrisă de pe Ruler  

**→ Ai Minim când:** din Top se vede crucea și cele două treceri, iar casele nu sunt acoperite.

### Pasul 3 — Complet
- [ ] 4 treceri · **8** trotuare cu fața la **5** · inel **Ø12** · insulă **Ø6**  

**Gata Complet când:** spui de ce trotuarul e mai înalt decât asfaltul.

---

## Bonus ★★★ — Provocare: Banda de biciclete
*Doar dacă ai terminat Complet. În `T4_L05`.*

- [ ] **Treapta 1 — O dungă.** Un `Box` `150 · 0,6 · 0,3`, culoare deschisă, pe o margine a străzii orizontale, la `4`. Nu iese de pe asfalt.  
- [ ] **Treapta 2 — Perechea.** `Ctrl+D` și o muți pe cealaltă margine a aceleiași străzi.  
- [ ] **Treapta 3 — Verticala.** Încă două dungi, rotite `90°`, pe strada verticală, tot pe margini.  
- [ ] **Treapta 4 — Întreruperea.** La intersecție, scurtezi dungile (sau le lași să se oprească înainte de inel) ca să nu treacă peste giratoriu.  
- [ ] **Treapta 5 — Săgeata.** Un `Wedge` `4 · 2 · 0,3` pe bandă, vârful în sensul de mers, la `4`.  
- [ ] **Treapta 6 — Ruler.** Măsori lățimea rămasă pentru mașini între cele două dungi ale străzii orizontale. O scrii. Trebuie să rămână loc pentru o mașină de `4` mm lățime.  

**Verificare:** colegul vede banda pe ambele străzi și locul liber din mijloc.

---

## Recapitulare rapidă
1. Asfaltul are `12` mm și stă în golul de `16` mm  
2. Trotuarul e mai înalt: fața la `5`, asfaltul la `4`  
3. Trecerea are 6 dungi cu același pas  
4. Giratoriul stă în centru și nu acoperă trecerile  
5. Strada rămâne o piesă separată de case

## Quiz scurt
1. De ce asfaltul are 12 mm, nu 16?  
2. La ce înălțime e fața trotuarului?  
3. Câte dungi are o trecere?  
4. Ce diametru are insula verde?  
5. De ce nu grupezi strada cu o casă?

## Temă (opțional)
- Dacă ai doar Minim: acasă adaugi trotuarele pe o singură zonă.  
- Dacă ai Complet: numeri câte treceri ai și scrii numărul.  
- Dacă ai terminat și Bonusul: a doua săgeată, în celălalt sens.

## Ce urmează
În lecția 6 tăiem **râul** prin parc și îl trecem cu un **pod**. Barca din Modulul 1 se întoarce, la scara orașului.
