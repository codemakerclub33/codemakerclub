# LECȚIA 4 — Delfinul
### Baza cu ajutor, corpul după poze
**Modulul 2 · Robotică LEGO WeDo 2.0**  
**Code Maker Club · Robot Inventor**

> Azi construiești **Delfinul**. Prima jumătate o faci **cu ajutor**: baza, pas cu pas, după fișa de pe calculator. A doua jumătate o faci **fără pași scriși**: te uiți doar la pozele de pe calculator și potrivești modelul după ele. Apoi îi dai sunet și miști coada.  
> Proiect: **„Delfinul”** · Salvezi programele ca `Prenume_Nume_R2_L04`

---

## Ce facem azi
În bibliotecă, **1. Wobble** este baza. Fișa bazei are **13 pași**. **1b. Dolphin** este Delfinul, construit pe aceeași bază. La Delfin apeși **VIEW**: pe calculator apar **trei poze**, din trei părți. Motorul învârte roțile dințate, iar roțile din spate se leagănă. După ce pui corpul, aceeași mișcare arată ca o coadă care înoată.

Ora are două jumătăți:

| Jumătatea | Ce construiești | Cum lucrezi |
|-----------|-----------------|-------------|
| **Prima** | Baza, pașii **1–13** | Ai ajutorul scris aici. Între opriri urmezi fișa de pe calculator |
| **A doua** | Corpul Delfinului | Nu ai pași scriși. Te uiți la cele trei poze din VIEW, pe calculator |

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Demontezi alarma vulcanului · hub-ul conectat · deschizi biblioteca |
| 10–45 | **Prima jumătate, cu ajutor:** baza, pașii **1–13** |
| 45–60 | Programul **A**: baza se leagănă și se oprește |
| 60–95 | **A doua jumătate, fără pași scriși:** corpul Delfinului, doar după pozele de pe calculator |
| 95–110 | Programul **B** (sunet și o mișcare) · programul **C** (înot) |
| 110–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

Pe fiecare pas al bazei iei doar piesele desenate, în numărul scris. Pașii de mai jos sunt opririle. Între ele urmezi fișa. La corp nu mai numeri pași: compari modelul tău cu poza de pe calculator.

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| 🟢 **Motor This Way** / 🟢 **Motor That Way** | Învârte motorul într-o parte sau în cealaltă | Roțile se leagănă, apoi coada |
| 🟢 **Motor Power** | Alege viteza. Azi, la programul A, puterea **8** stă sub primul bloc de motor | Baza se mișcă vioi |
| 🟡 **Wait** | Lasă motorul să meargă un timp | 2 secunde |
| 🟢 **Motor Off** | Oprește motorul | Baza stă |
| 🔴 **Play Sound** | Cântă un sunet din listă. Azi sunetul **4** | Delfinul fluieră, apoi mișcă |

---

## Culorile blocurilor
Blocurile din aplicație au culori: 🟡 **galbene** (pornesc și conduc programul), 🟢 **verzi** (motor și lumina hub-ului), 🔴 **roșii** (ecran și sunet), 🔵 **albastre** (senzori). Azi nu folosești senzor. Lucrezi cu motor, așteptare și sunet.

```
  [🟡 Start] → [🟢 Motor This Way] → [🟢 Motor That Way] → [🟡 Wait 2] → [🟢 Motor Off]
                         │
                      puterea 8
```

---

## Pas cu pas

### 1) Piesele libere
Alarma vulcanului din lecția 3 folosește hub-ul și motorul. O demontezi și pui piesele pe culori. Hub-ul și motorul rămân întregi.

Pornești aplicația **WeDo 2.0**, apeși butonul verde de pe hub și alegi hub-ul tău din listă. Lumina nu mai clipește.

Apeși becul din bara de sus. Aceea este **Model Library**. Găsești **1. Wobble**.

**Încearcă tu — locul (4 min)**  
- [ ] Alarma e demontată  
- [ ] Hub-ul e conectat  
- [ ] Biblioteca e deschisă la **1. Wobble**  

### 2) Prima jumătate — baza, cu ajutor
Deschizi **1. Wobble**. Apeși **BUILD**. Fișa are **13 pași**. Urmezi poza de pe calculator și verifici cu tabelul.

**Etapa 1 · motorul (pașii 1–5)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **1–2** | Cărămida portocalie, cărămida verde cu găuri și doi pini negri | Pinii ies în ambele părți |
| **3–4** | Motorul pe bază, cărămida verde mică, axa și roata dințată mică, gri | Roata gri se învârte cu axa. Cablul iese în spate |
| **5** | Grinda verde cu găuri, în față. Cărămida neagră deasupra | Cărămida neagră stă pe mijloc |

**Etapa 2 · roțile dințate (pașii 6–9)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **6–7** | Axa lungă, roata dințată mare, bej, conectorul albastru și bucșele | Roata bej atinge roata gri și nu cade de pe axă |
| **8–9** | A doua grindă verde, a doua cărămidă neagră și al doilea conector albastru | Un conector e în stânga, unul în dreapta. Axele trec prin găuri |

**Etapa 3 · roțile și hub-ul (pașii 10–13)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **10–11** | Două axe scurte, două jante și două cauciucuri | Roțile se învârt odată cu axa |
| **12–13** | Hub-ul lângă bază. Cablul motorului intră într-un port. Baza e gata, ca în VIEW | Dacă învârți o roată cu mâna, se învârte și cealaltă. Butonul verde al hub-ului e liber |

Pui baza pe masă, cu loc liber în jur. Roțile trebuie să se poată mișca fără să lovească hub-ul.

**Programul A — Baza se leagănă**

Deschizi **PROGRAM** la **1. Wobble**. Construiești același șir ca pe calculator.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** (cu **8** dedesubt) → 🟢 **Motor That Way** → 🟡 **Wait** 2 → 🟢 **Motor Off** | Roțile se mișcă într-o parte, apoi în cealaltă, și se opresc |

Apeși Start. Te uiți la roți. Apoi schimbi **8** cu **4** și pornești din nou. Spui care mers a fost mai iute.

**Încearcă tu — baza (8 min)**  
- [ ] Pasul 13: două roți, motor, hub, cablu în port  
- [ ] Programul **A** mișcă roțile și le oprește  
- [ ] Ai văzut diferența dintre puterea 8 și puterea 4  

**→ Prima jumătate e gata când:** baza merge cu programul A, fără ajutor.

### 3) A doua jumătate — Delfinul, doar din pozele de pe calculator
Păstrezi baza. Motorul, roțile dințate și cele două roți rămân.

Ieși din **1. Wobble**. În bibliotecă apeși **1b. Dolphin**. Apeși **VIEW**. Pe calculator ai **trei poze**, din trei părți.

De aici nu mai ai pași scriși. Te uiți la poza de pe calculator, alegi piese din cutie și le pui până modelul tău arată ca poza. Apoi treci la poza următoare. La final, modelul trebuie să semene cu toate trei.

Lucrezi așa:
1. Te uiți la prima poză de pe calculator. Potrivești botul, hub-ul și aripioarele pe care le vezi.  
2. Te uiți la a doua poză. Verifici spatele, planta verde și piesa portocalie de deasupra.  
3. Te uiți la a treia poză. Verifici burta, ochiul și că roata din spate încă se vede.  
4. Învârți modelul tău pe masă și îl compari din nou cu cele trei poze de pe calculator.

Cablul motorului rămâne în port. Hub-ul rămâne prins în corp, cu butonul verde liber. Roțile din spate trebuie să se poată mișca: ele sunt coada.

Dacă o piesă nu stă, o scoți și te uiți din nou la poza de pe calculator. Treci la program când modelul seamănă cu pozele.

**Încearcă tu — Delfinul din poze (10 min)**  
- [ ] Baza a rămas întreagă sub corp  
- [ ] Modelul seamănă cu toate cele trei poze de pe calculator  
- [ ] Roțile din spate se mișcă, cablul e în port  

### 4) Programul B — sunetul Delfinului
Deschizi **PROGRAM** la **1b. Dolphin**. Construiești șirul de pe calculator.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🔴 **Play Sound** 4 → 🟢 **Motor That Way** → 🟡 **Wait** 2 | Întâi se aude sunetul, apoi coada se mișcă 2 secunde |

Apeși Start. Dacă motorul merge, dar coada stă, o roată dințată nu atinge cealaltă roată. Te uiți la baza de sub corp.

**Încearcă tu — sunetul (5 min)**  
- [ ] Se aude sunetul 4  
- [ ] După sunet, coada se mișcă  

### 5) Suplimentul — programul C, Delfinul înoată
Programul de pe calculator mișcă motorul **o singură dată**, într-o parte. Ca să înoate, coada trebuie să meargă într-o parte **și** în cealaltă, de mai multe ori. Folosești aceleași blocuri ca la broscuța din Modulul 1.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🔴 **Play Sound** 4 → 🟡 **Loop** | După sunet, mișcarea se repetă |
| În **Loop**: 🟢 **Motor This Way** → 🟡 **Wait** 1 → 🟢 **Motor That Way** → 🟡 **Wait** 1 | Coada bate într-o parte, apoi în cealaltă |

Schema:

```
  [🟡 Start] → [🔴 Play Sound 4] → [🟡 Loop]
                                      │
                    [🟢 Motor This Way] → [🟡 Wait 1]
                    [🟢 Motor That Way] → [🟡 Wait 1]
```

Apeși Start. Numeri **șase** bătăi. O bătaie este o mișcare într-o parte **și** una în cealaltă. Apoi apeși pătratul roșu, ca să oprești.

Schimbi **Wait 1** cu **Wait 0,5**. Numeri din nou șase bătăi. Spui care înot a fost mai iute.

**Încearcă tu — înotul (10 min)**  
- [ ] Programul **C** are sunet, apoi Loop  
- [ ] Ai numărat șase bătăi  
- [ ] Ai văzut înotul și cu Wait 1, și cu Wait 0,5  

---

## Greșeli frecvente
1. **Baza nu se mișcă** — hub-ul nu e conectat sau cablul motorului a ieșit din port.  
2. **O roată se învârte, cealaltă stă** — roata bej nu atinge roata gri. Verifici pașii 6 și 7.  
3. **Roțile lovesc hub-ul** — hub-ul e prea aproape. La programul A îl lași lângă bază, nu peste roți.  
4. **Delfinul nu seamănă cu poza** — te uiți din nou la toate trei pozele de pe calculator, pe rând.  
5. **Se aude sunetul, dar coada stă** — corpul a blocat roțile sau o axă a ieșit. Eliberezi roțile din spate.  
6. **Programul C merge o dată și se oprește** — blocurile de motor nu sunt **în** Loop. Le tragi înăuntru.  
7. **Motorul bâzâie** — o piesă ține roata pe loc. Apeși Motor Off și eliberezi coada.

---

## De făcut azi — „Delfinul”
Salvat: `Prenume_Nume_R2_L04`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Prima jumătate: baza la pasul **13** · programul **A** mișcă roțile și le oprește |
| **Complet** | Minim + a doua jumătate: Delfinul după cele **trei poze** de pe calculator · programul **B** · programul **C** cu șase bătăi |

Dacă rămâi în urmă: lași baza gata și programul **A** pornit. Corpul Delfinului poate aștepta până termini baza.

### Pasul 1 — Piesele
- [ ] Alarma e demontată, hub-ul e conectat  

### Pasul 2 — Baza *(Minim)*
- [ ] Pașii 1–13 sunt făcuți  
- [ ] Programul **A** merge  

**→ Minim când:** baza se leagănă și se oprește singură.

### Pasul 3 — Delfinul din poze *(Complet)*
- [ ] Modelul seamănă cu cele trei poze de pe calculator  
- [ ] Programul **B**: sunet, apoi o mișcare  
- [ ] Programul **C**: șase bătăi, apoi oprire  

**Gata Complet când:** poți arăta pe poza de pe calculator botul, spatele și coada, apoi pornești înotul.

---

## Bonus ★★★ — Provocare: „Șase bătăi, alt ritm”
*Doar dacă ai terminat Complet.*

La programul **C** schimbi **un singur lucru**: puterea motorului. Pui 🟢 **Motor Power** înainte de Loop, întâi **3**, apoi **9**. La fiecare putere numeri tot **șase** bătăi.

Care putere a mișcat coada mai clar, fără să bâzâie motorul?

---

## Recapitulare pe scurt
1. **1. Wobble** este baza. **1b. Dolphin** este Delfinul, pe aceeași bază  
2. Prima jumătate se face cu pași scriși, după fișa de pe calculator. A doua jumătate se face după pozele de pe calculator  
3. Programul A leagănă baza și o oprește  
4. Programul B cântă sunetul 4, apoi mișcă motorul o dată  
5. Programul C repetă dus-întors: Delfinul înoată

---

## Quiz scurt
1. Câți pași are baza?  
2. După bază, după ce construiești corpul Delfinului?  
3. Ce face numărul 8 din programul A?  
4. Ce se aude la programul B, înainte să se miște coada?  
5. De ce programul C are nevoie de Loop?

---

## Temă
- Spui într-o propoziție ce s-a schimbat la înot când Wait a scăzut de la 1 la 0,5.  
- Te uiți încă o dată la cele trei poze de pe calculator și spui o piesă pe care ai potrivit-o greu.  
- La începutul lecției următoare demontezi Delfinul: hub-ul și motorul trec mai departe.

---

## Ce urmează — Lecția 5
Construim **Roverul**. Prima jumătate este baza, cu ajutor. A doua jumătate este corpul, doar după pozele de pe calculator.
