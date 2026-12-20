# LECȚIA 5 — Roverul
### Baza cu ajutor, corpul după poze
**Modulul 2 · Robotică LEGO WeDo 2.0**  
**Code Maker Club · Robot Inventor**

> Azi construiești **Roverul**. Prima jumătate o faci **cu ajutor**: baza, pas cu pas, după fișa de pe calculator. A doua jumătate o faci **fără pași scriși**: te uiți doar la pozele de pe calculator și potrivești modelul după ele. Apoi îl pui să meargă și să se oprească.  
> Proiect: **„Roverul”** · Salvezi programele ca `Prenume_Nume_R2_L05`

---

## Ce facem azi
În bibliotecă, **2. Drive** este baza. Fișa bazei are **16 pași**. **2b. Rover** este Roverul, construit pe aceeași bază. La Rover apeși **VIEW**: pe calculator apar pozele, din mai multe părți. Motorul învârte o roată cu șanț, cureaua duce mișcarea la a doua roată cu șanț, iar roțile merg.

Ora are două jumătăți:

| Jumătatea | Ce construiești | Cum lucrezi |
|-----------|-----------------|-------------|
| **Prima** | Baza, pașii **1–16** | Ai ajutorul scris aici. Între opriri urmezi fișa de pe calculator |
| **A doua** | Corpul Roverului | Nu ai pași scriși. Te uiți la pozele din VIEW, pe calculator |

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Demontezi Delfinul · hub-ul conectat · deschizi biblioteca |
| 10–50 | **Prima jumătate, cu ajutor:** baza, pașii **1–16** |
| 50–65 | Programul **A**: baza merge și se oprește |
| 65–100 | **A doua jumătate, fără pași scriși:** Roverul, doar după pozele de pe calculator |
| 100–115 | Programul **B** (șirul Roverului) · programul **C** (dus-întors) |
| 115–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

Pe fiecare pas al bazei iei doar piesele desenate, în numărul scris. Pașii de mai jos sunt opririle. Între ele urmezi fișa. La corp nu mai numeri pași: compari modelul tău cu poza de pe calculator.

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| Roata cu șanț și **cureaua** | Duc mișcarea de la motor la axa roților | Dacă învârți o roată cu șanț, se învârte și cealaltă |
| 🟢 **Motor This Way** / 🟢 **Motor That Way** | Învârte motorul într-o parte sau în cealaltă | Roverul merge înainte, apoi înapoi |
| 🟢 **Motor Power** | Alege viteza. La Rover, puterea **10** stă sub primul bloc de motor | Roverul merge vioi |
| 🟡 **Wait For Tilt** | Așteaptă să miști senzorul de înclinare, apoi programul merge mai departe | Roverul se oprește după ce înclini |
| 🟢 **Motor Off** | Oprește motorul | Roverul stă |

---

## Culorile blocurilor
Blocurile din aplicație au culori: 🟡 **galbene** (pornesc și conduc programul), 🟢 **verzi** (motor și lumina hub-ului), 🔴 **roșii** (ecran și sunet), 🔵 **albastre** (senzori). Senzorul de înclinare se prinde **dedesubt**.

```
  [🟡 Start] → [🟢 Motor This Way] → [🟢 Motor That Way] → [🟡 Wait For Tilt] → [🟢 Motor Off]
                         │                                         │
                    puterea 10                          [🔵 senzor de înclinare]
```

---

## Pas cu pas

### 1) Piesele libere
Delfinul din lecția 4 folosește hub-ul și motorul. Îl demontezi și pui piesele pe culori. Hub-ul și motorul rămân întregi.

Pornești aplicația **WeDo 2.0**, apeși butonul verde de pe hub și alegi hub-ul tău din listă. Lumina nu mai clipește.

Apeși becul din bara de sus. Aceea este **Model Library**. Găsești **2. Drive**.

**Încearcă tu — locul (4 min)**  
- [ ] Delfinul e demontat  
- [ ] Hub-ul e conectat  
- [ ] Biblioteca e deschisă la **2. Drive**  

### 2) Prima jumătate — baza, cu ajutor
Deschizi **2. Drive**. Apeși **BUILD**. Fișa are **16 pași**. Urmezi poza de pe calculator și verifici cu tabelul.

**Etapa 1 · șasiul (pașii 1–6)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **1–2** | Placa verde și cele patru piese verzi înclinate. Prima grindă verde cu găuri | Grinda stă pe o parte |
| **3–4** | Axa lungă 6, bucșele, tubul gri. A doua grindă verde, pe partea cealaltă | Axa se învârte liber |
| **5–6** | A doua axă lungă 6 și bucșa gri | Ambele axe ies în afară |

**Etapa 2 · hub-ul (pașii 7–10)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **7–9** | A doua placă verde deasupra. Două plăci albe mici. Două piese portocalii înclinate | Placa de sus stă dreaptă |
| **10** | Hub-ul pe plăcile portocalii | Butonul verde e liber |

**Etapa 3 · motorul, cureaua și roțile (pașii 11–16)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **11–13** | Motorul lângă hub. Axa scurtă 3 în motor. Roata cu șanț și bucșa galbenă | Roata cu șanț se învârte cu axa motorului |
| **14–15** | Două roți cu șanț pe axa de jos. **Cureaua** trece peste cele două roți cu șanț | Cureaua stă în șanț, nu e răsucită |
| **16** | Două jante și două cauciucuri. Cablul motorului intră într-un port. Baza e gata, ca în VIEW | Dacă învârți o roată cu mâna, se învârte și cealaltă. Butonul verde al hub-ului e liber |

Pui baza pe masă, cu loc liber în față și în spate. Cureaua nu trebuie să atingă masa.

**Programul A — Baza merge**

Deschizi **PROGRAM** la **2. Drive**. Construiești același șir ca pe calculator. Apeși Start. Te uiți dacă baza merge înainte sau înapoi. Apoi schimbi direcția și pornești din nou.

Dacă programul de pe calculator are un număr de viteză, îl schimbi cu un număr mai mic și pornești din nou. Spui care mers a fost mai iute.

**Încearcă tu — baza (8 min)**  
- [ ] Pasul 16: două roți, curea în șanț, motor, hub, cablu în port  
- [ ] Programul **A** mișcă baza  
- [ ] Ai văzut mersul într-o parte și în cealaltă  

**→ Prima jumătate e gata când:** baza merge cu programul A.

### 3) A doua jumătate — Roverul, doar din pozele de pe calculator
Păstrezi baza. Motorul, cureaua și cele două roți rămân.

Ieși din **2. Drive**. În bibliotecă apeși **2b. Rover**. Apeși **VIEW**. Pe calculator ai pozele, din mai multe părți.

De aici nu mai ai pași scriși. Te uiți la poza de pe calculator, alegi piese din cutie și le pui până modelul tău arată ca poza. Apoi treci la poza următoare. La final, modelul trebuie să semene cu toate pozele din VIEW.

Lucrezi așa:
1. Te uiți la prima poză de pe calculator. Potrivești hub-ul, motorul și roțile pe care le vezi.  
2. Treci la poza următoare. Verifici câte roți are Roverul și unde stă cureaua.  
3. Treci la celelalte poze. Verifici piesele de deasupra și din față.  
4. Învârți modelul tău pe masă și îl compari din nou cu pozele de pe calculator.

Cablul motorului rămâne în port. Hub-ul rămâne prins în corp, cu butonul verde liber. Toate roțile trebuie să se poată învârti. Senzorul de înclinare îl pui cum se vede în poza de pe calculator. Cablul lui intră în portul **liber**.

Dacă o piesă nu stă, o scoți și te uiți din nou la poza de pe calculator. Treci la program când modelul seamănă cu pozele.

**Încearcă tu — Roverul din poze (10 min)**  
- [ ] Baza a rămas întreagă sub corp  
- [ ] Modelul seamănă cu pozele de pe calculator  
- [ ] Roțile se învârt, cablurile sunt în porturi diferite  

### 4) Programul B — șirul Roverului
Deschizi **PROGRAM** la **2b. Rover**. Construiești șirul de pe calculator.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** (cu **10** dedesubt) → 🟢 **Motor That Way** → 🟡 **Wait For Tilt** (cu 🔵 senzorul de înclinare dedesubt) → 🟢 **Motor Off** | Roverul merge într-o parte, apoi în cealaltă. După ce miști senzorul, se oprește |

Apeși Start. Lași Roverul să meargă. Apoi miști senzorul de înclinare, cum cere blocul de pe calculator. Roverul se oprește.

Dacă motorul merge, dar roțile stau, cureaua a sărit din șanț. O pui la loc.

**Încearcă tu — programul B (6 min)**  
- [ ] Șirul e același ca pe calculator  
- [ ] Roverul merge  
- [ ] După ce miști senzorul, Roverul se oprește  

### 5) Suplimentul — programul C, dus-întors
Programul de pe calculator schimbă direcția o dată, apoi așteaptă senzorul. Ca să meargă înainte și să se întoarcă, alegi tu timpul. Folosești aceleași blocuri ca la Milo.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** → 🟡 **Wait** 2 → 🟢 **Motor That Way** → 🟡 **Wait** 2 → 🟢 **Motor Off** | Roverul merge 2 secunde, se întoarce 2 secunde și se oprește |

Schema:

```
  [🟡 Start] → [🟢 Motor This Way] → [🟡 Wait 2]
            → [🟢 Motor That Way] → [🟡 Wait 2] → [🟢 Motor Off]
```

Pui Roverul pe o linie de start. Apeși Start. Te uiți unde se oprește. Apoi schimbi **Wait 2** cu **Wait 1** și pornești din nou, de la aceeași linie. Spui care drum a fost mai lung.

**Încearcă tu — dus-întors (8 min)**  
- [ ] Programul **C** merge înainte, se întoarce și se oprește  
- [ ] Ai pornit de două ori de la aceeași linie  
- [ ] Ai văzut drumul cu Wait 2 și cu Wait 1  

---

## Greșeli frecvente
1. **Baza nu se mișcă** — hub-ul nu e conectat sau cablul motorului a ieșit din port.  
2. **Motorul merge, dar roțile stau** — cureaua a sărit din șanț. O pui la loc, fără să o răsucești.  
3. **Cureaua cade** — nu stă în ambele șanțuri. Verifici pașii 14 și 15.  
4. **Roverul nu seamănă cu poza** — te uiți din nou la toate pozele de pe calculator, pe rând.  
5. **Programul B nu se oprește** — senzorul de înclinare nu e în port, sau blocul 🔵 nu e prins dedesubtul lui 🟡 **Wait For Tilt**.  
6. **Roverul merge strâmb** — o roată nu e împinsă până la capăt.  
7. **Motorul bâzâie** — o piesă ține roata pe loc. Apeși Motor Off și eliberezi roțile.

---

## De făcut azi — „Roverul”
Salvat: `Prenume_Nume_R2_L05`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Prima jumătate: baza la pasul **16** · programul **A** mișcă baza |
| **Complet** | Minim + a doua jumătate: Roverul după pozele de pe calculator · programul **B** · programul **C** dus-întors |

Dacă rămâi în urmă: lași baza gata și programul **A** pornit. Corpul Roverului poate aștepta până termini baza.

### Pasul 1 — Piesele
- [ ] Delfinul e demontat, hub-ul e conectat  

### Pasul 2 — Baza *(Minim)*
- [ ] Pașii 1–16 sunt făcuți  
- [ ] Programul **A** merge  

**→ Minim când:** baza merge, iar cureaua stă în șanț.

### Pasul 3 — Roverul din poze *(Complet)*
- [ ] Modelul seamănă cu pozele de pe calculator  
- [ ] Programul **B**: merge, apoi se oprește după senzor  
- [ ] Programul **C**: înainte, înapoi, stop  

**Gata Complet când:** poți arăta pe poza de pe calculator roțile, hub-ul și cureaua, apoi pornești drumul dus-întors.

---

## Bonus ★★★ — Provocare: „Aceeași linie”
*Doar dacă ai terminat Complet.*

La programul **C** schimbi **un singur lucru**: timpul. Cauți secundele la care Roverul, după dus-întors, se oprește din nou pe linia de start.

Ți-a ieșit de **3 ori** la rând?

---

## Recapitulare pe scurt
1. **2. Drive** este baza. **2b. Rover** este Roverul, pe aceeași bază  
2. Cureaua duce mișcarea de la motor la roți  
3. Prima jumătate se face cu pași scriși, după fișa de pe calculator. A doua jumătate se face după pozele de pe calculator  
4. Programul B merge, apoi se oprește după senzorul de înclinare  
5. Programul C merge înainte, se întoarce și se oprește

---

## Quiz scurt
1. Câți pași are baza?  
2. Ce duce mișcarea de la motor la roți?  
3. După bază, după ce construiești Roverul?  
4. Ce așteaptă programul B înainte să oprească motorul?  
5. Ce face programul C după cele 2 secunde de mers?

---

## Temă
- Spui într-o propoziție ce s-a schimbat la drum când Wait a scăzut de la 2 la 1.  
- Te uiți încă o dată la pozele de pe calculator și spui o piesă pe care ai potrivit-o greu.  
- La începutul lecției următoare demontezi Roverul: hub-ul și motorul trec mai departe.

---

## Ce urmează — Lecția 6
Construim un robot care folosește **doi senzori**.
