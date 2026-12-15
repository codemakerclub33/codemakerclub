# LECȚIA 1 — Brațul lui Milo
### Senzorul de mișcare și floarea
**Modulul 2 · Robotică LEGO WeDo 2.0**  
**Code Maker Club · Robot Inventor**

> Azi pleci de la **Milo**, construit în Modulul 1. Îi pui **brațul cu ochii**, floarea în față, apoi **capul** care privește de sus. Milo merge până vede floarea și se oprește.  
> Proiect: **„Brațul lui Milo”** · Salvezi programele ca `Prenume_Nume_R2_L01`

---

## Ce facem azi
La finalul orei Milo are două construcții, una după alta. **Fișa 1** îi pune brațul cu senzorul de mișcare și floarea. **Fișa 2** mută ochii pe un cap, deasupra hub-ului. Înveți că senzorul de mișcare spune cât de **aproape** este un obiect. Programele din aplicație sunt aceleași pentru toți, iar **suplimentul** îl face pe Milo să pornească și să se oprească de trei ori, cu lumină și sunet.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap Milo · locul de lucru și hub-ul conectat |
| 10–45 | **Fișa 1** · brațul, ochii, floarea și programul **A** (pașii 1–11) |
| 45–90 | **Fișa 2** · capul cu senzorul și programul **B** (pașii 1–16) |
| 90–110 | **Suplimentul** · programul **C** și tabelul cu distanțe |
| 110–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| 🔵 **Senzorul de mișcare** | Măsoară cât de aproape este un obiect de ochii lui | Floarea din fața brațului |
| 🟡 **Wait For Distance** | Așteaptă până senzorul vede ceva **aproape** sau **departe**, apoi programul merge mai departe | Aproape = se oprește |
| 🟢 **Motor This Way** / 🟢 **Motor Off** | Pornește roțile, apoi le oprește | Merge până la floare |
| 🟢 **Hub Light**, 🔴 **Play Sound** | Culoare și sunet | Galben când vede floarea |

---

## Culorile blocurilor
Blocurile din aplicație au culori: 🟡 **galbene** (pornesc și conduc programul), 🟢 **verzi** (motor și lumina hub-ului), 🔴 **roșii** (ecran și sunet), 🔵 **albastre** (senzori). Azi senzorul de mișcare este un bloc 🔵: se prinde **dedesubt**, în crestătura lui 🟡 **Wait For Distance**.

Le pui în rând, de la stânga la dreapta, lipite unul de altul. Programul se citește în aceeași ordine.

```
  [🟡 Start] → [🟢 Motor This Way] → [🟡 Wait For Distance] → [🟢 Motor Off]
                                              │
                                   [🔵 senzor de mișcare]   ← se prinde dedesubt
```

---

## Pas cu pas

### 1) Milo și locul
Pe masă îl ai pe **Milo** gata din Modulul 1: hub, motor, roți. Dacă brațul vechi sau floarea veche mai sunt prinse, le dai jos înainte de fișa 1. Ai nevoie de un drum liber în fața lui, cam cât o riglă, ca să pui floarea.

Pornești aplicația **WeDo 2.0**, apeși butonul verde de pe hub și alegi hub-ul tău din listă. Lumina nu mai clipește.

**Încearcă tu — locul (4 min)**  
- [ ] Milo stă pe masă, cu drum liber în față  
- [ ] Hub-ul e conectat la aplicație  

### 2) Fișa 1 — Brațul, ochii și floarea
Fișa 1 are **11 pași**. Pasul 1 este poza gata: brațul cu ochii în față. Construiești de la **pasul 2**. Pe fiecare pas iei doar piesele desenate, în numărul scris.

**Etapa 1 · brațul (pașii 2–6)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **2–3** | Piesa albastră deschisă, apoi placa **portocalie** pe hub | Placa stă dreaptă, peste hub |
| **4–5** | Axa lungă, cu câte o **bilă portocalie** la fiecare capăt, trecută prin piesa albastră | Brațul se mișcă sus și jos |
| **6** | Prinzi brațul în **fața** lui Milo, cum arată săgeata | Brațul nu atinge roțile |

**Etapa 2 · ochii și floarea (pașii 7–11)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **7** | Prinzi **senzorul de mișcare** (ochii, cu cablul) de capătul brațului | Cablul intră în portul **liber** al hub-ului, nu în cel al motorului |
| **8–10** | Floarea, separat: două discuri albastre, piesa rotundă albastră deschisă, frunza verde, floarea roșie și două tulpini | Floarea stă dreaptă |
| **11** | Pui floarea în fața ochilor | Ochii privesc spre floare |

**Programul A — Merge până vede floarea**

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** → 🟡 **Wait For Distance** (aproape, cu 🔵 senzorul de mișcare dedesubt) → 🟢 **Motor Off** | Milo merge și se oprește când floarea e aproape |

Schema programului:

```
  [🟡 Start] → [🟢 Motor This Way] → [🟡 Wait For Distance] → [🟢 Motor Off]
                                              │
                                   [🔵 senzor de mișcare]
```

**Încearcă tu — fișa 1 (16 min)**  
- [ ] Modelul seamănă cu pasul 11  
- [ ] Cele două cabluri sunt în porturi diferite  
- [ ] Programul A: Milo se oprește lângă floare  

### 3) Fișa 2 — Capul care privește
Fișa 2 are **16 pași**. Pasul 1 este Milo cu capul senzorului dat jos: îl muți de pe brațul din fișa 1 pe noul cap. Construiești de la **pasul 2**.

**Etapa 1 · locul de pe hub (pașii 2–4)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **2** | Placa gri, cu gaură la mijloc, pe hub | Stă lipită |
| **3** | Patru **pante verzi** în jurul plăcii | Pantele privesc în afară |
| **4** | Piesa neagră unghiulară, între pante | Gaura ei e liberă |

**Etapa 2 · capul, construit separat (pașii 5–13)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **5–8** | Placa portocalie, trei cărămizi verzi, cuiul negru și cărămida gri | Stiva stă dreaptă pe masă |
| **9–10** | **Senzorul de mișcare** pe stivă, apoi piesa rotundă albastră deschisă | Cablul pleacă în lateral, nu e îndoit brusc |
| **11–12** | Axa scurtă, bucșa gri și **bila portocalie** deasupra | Bila se poate învârti |
| **13** | Piesa neagră unghiulară dedesubt; săgeata galbenă spune să o **întorci** | Piesa e prinsă, nu atârnă |

**Etapa 3 · capul urcă pe Milo (pașii 14–16)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **14** | Săgeata: pui capul pe locul verde de pe hub | Capul nu cade când ridici Milo |
| **15** | Piesa roșie de legătură, unde arată săgeata | E împinsă până la capăt |
| **16** | Modelul gata | Seamănă cu poza din pasul 16; ochii privesc înainte |

Cablul senzorului rămâne în portul liber. Cablul motorului rămâne în celălalt port.

**Programul B — Același drum, ochi noi**

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** → 🟡 **Wait For Distance** (aproape, cu 🔵 senzorul de mișcare dedesubt) → 🟢 **Motor Off** | Cu ochii pe cap, Milo se oprește când floarea e aproape |

Floarea stă pe același drum, în fața ochilor.

**Încearcă tu — fișa 2 (18 min)**  
- [ ] Capul e prins și bila portocalie se învârte  
- [ ] Programul B: Milo se oprește lângă floare  
- [ ] Dacă treci mâna prin fața ochilor, se oprește și fără floare  

### 4) Suplimentul — programul C și distanțele
Aplicația te învață să oprești motorul când senzorul vede ceva aproape. Aici îl faci pe Milo să repete drumul și notezi de la ce distanță se oprește.

**Programul C — Trei opriri**

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟡 **Loop** 3 ori [ 🟢 **Motor This Way** → 🟡 **Wait For Distance** aproape → 🟢 **Motor Off** → 🟢 **Hub Light** galben → 🔴 **Play Sound** → 🟡 **Wait** 2 s → 🟢 **Hub Light** verde ] | De trei ori: merge, vede floarea, se oprește, face semn, apoi e gata de un drum nou |

Schema programului (blocurile din paranteze stau **în** 🟡 **Loop**):

```
  [🟡 Start] → [🟡 Loop 3 ori]
                    │
                    └─ în Loop:
                       [🟢 Motor This Way] → [🟡 Wait For Distance]
                                                    │
                                         [🔵 senzor de mișcare]
                       → [🟢 Motor Off] → [🟢 Hub Light galben]
                       → [🔴 Play Sound] → [🟡 Wait 2 s] → [🟢 Hub Light verde]
```

Între opriri muți floarea un pas mai departe și o aduci la loc doar când începe drumul următor. Măsori cu rigla, de la ochi până la floare, în clipa în care se oprește.

| Încercarea | Unde stă floarea la început | La câți cm s-a oprit |
|------------|-----------------------------|----------------------|
| 1 | lipită de ochi, apoi o îndepărtezi încet | ___ |
| 2 | la 15 cm | ___ |
| 3 | la 30 cm | ___ |

Pornești programul înainte de fiecare încercare. Schimbi doar locul florii.

**Încearcă tu — supliment (14 min)**  
- [ ] Programul C face **3** opriri, cu lumină galbenă și un sunet  
- [ ] Tabelul are toate cele 3 rânduri  
- [ ] Spui care floare, cea de aproape sau cea de departe, l-a oprit mai sigur  

---

## Greșeli frecvente
1. **Milo nu pornește** — hub-ul nu e conectat sau cablul motorului a ieșit din port.  
2. **Merge și nu se oprește** — senzorul de mișcare e în portul greșit, sau 🔵 nu e prins dedesubtul lui 🟡 **Wait For Distance**. Ochii trebuie să privească floarea, nu tavanul.  
3. **Se oprește imediat** — floarea sau mâna ta e deja în fața ochilor când apeși Start. Dai floarea mai în spate și pornești din nou.  
4. **Cablul se prinde în roată** — îl treci pe deasupra, nu pe lângă anvelopă.  
5. **Capul cade** — pașii 14 și 15 nu sunt împinși până la capăt.

---

## De făcut azi — „Brațul lui Milo”
Salvat: `Prenume_Nume_R2_L01`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | **Fișa 1:** brațul, ochii și floarea, pașii 1–11 · programul **A** oprește Milo lângă floare |
| **Complet** | Minim + **Fișa 2:** capul, pașii 1–16 · programul **B** · programul **C** și tabelul cu 3 distanțe |

Dacă rămâi în urmă: lasă fișa 1 gata și programul **A** pornit.

### Pasul 1 — Milo conectat
- [ ] Hub-ul e conectat, drumul din față e liber  

### Pasul 2 — Fișa 1 *(Minim)*
- [ ] Modelul seamănă cu pasul 11  
- [ ] Programul **A** oprește Milo lângă floare  

**→ Minim când:** fără să pui mâna pe el, Milo se oprește singur la floare.

### Pasul 3 — Fișa 2 și suplimentul *(Complet)*
- [ ] Capul e pe Milo și seamănă cu pasul 16  
- [ ] Programul **B** merge  
- [ ] Programul **C** și tabelul cu 3 distanțe sunt gata  

**Gata Complet când:** tabelul tău spune la câți centimetri s-a oprit în fiecare încercare.

---

## Bonus ★★★ — Provocare: „Florile pe rând”
*Doar dacă ai terminat Complet.*

Pui **două** flori pe drum, una la 10 cm și una la 25 cm. Faci un program care se oprește la prima, așteaptă 2 secunde cu lumina galbenă, apoi merge până la a doua și se oprește de tot, cu lumina verde.

Ți-a ieșit să se oprească la **ambele**, nu doar la prima?

---

## Recapitulare pe scurt
1. Senzorul de mișcare are **ochii**: spune dacă un obiect e aproape  
2. 🟡 **Wait For Distance** așteaptă semnul lui, cu blocul 🔵 prins dedesubt  
3. Fișa 1 pune ochii pe braț și floarea în față  
4. Fișa 2 mută ochii pe capul de deasupra hub-ului  
5. Un cablu stă în portul motorului, celălalt în portul senzorului

---

## Quiz scurt
1. Ce măsoară senzorul de mișcare?  
2. Unde se prinde blocul 🔵 al senzorului?  
3. Ce face programul A când floarea e aproape?  
4. De ce floarea din pasul 11 stă în fața ochilor?  
5. Ce s-a schimbat la fișa 2 față de fișa 1?

---

## Temă
- Scrii pe foaie, într-o propoziție, la ce distanță s-a oprit Milo cel mai sigur.  
- Gândești un obiect din clasă pe care l-ar putea „vedea” în locul florii.  
- Nu demontezi capul: Milo rămâne pregătit pentru lecția următoare.

---

## Ce urmează — Lecția 2
Construim **cleștele**: motorul închide fălcile pe floare și le deschide la loc, fără să bâzâie.
