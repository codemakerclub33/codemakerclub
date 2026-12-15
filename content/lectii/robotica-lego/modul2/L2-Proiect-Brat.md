# LECȚIA 2 — Cleștele
### Prinde floarea și o lasă
**Modulul 2 · Robotică LEGO WeDo 2.0**  
**Code Maker Club · Robot Inventor**

> Azi demontezi modelul din lecția 1 și construiești **cleștele**: un motor, o curea și două fălci. Cleștele prinde floarea și o lasă jos, fără să o răstoarne.  
> Proiect: **„Cleștele”** · Salvezi programele ca `Prenume_Nume_R2_L02`

---

## Ce facem azi
Fișa are **82 de pași**. La final ai patru lucruri pe masă, ca în pasul 82: cleștele, floarea pe suport, poarta și obiectul mic cu două axe. Motorul nu ridică un braț. El **închide și deschide** fălcile, prin curea. Înveți să oprești motorul înainte să bâzâie, când fălcile au ajuns la capăt.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Demontat Milo · piesele sortate, hub-ul conectat |
| 10–50 | Cleștele: pașii **1–55** și programul **A** |
| 50–80 | Senzorul, floarea, poarta și obiectul mic: pașii **56–82** |
| 80–110 | Programele **B** și **C** · tabelul cu viteze |
| 110–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

Pe fiecare pas iei doar piesele desenate, în numărul scris. Pașii de mai jos sunt opririle. Între ele urmezi fișa.

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| 🟢 **Motor This Way** / 🟢 **Motor That Way** | Închide fălcile sau le deschide. Direcția o afli tu, la programul A | O secundă e de ajuns |
| 🟢 **Motor Power** | Schimbă viteza, de la 1 la 9 | 5 ține floarea fără să bâzâie |
| 🟢 **Motor Off** | Oprește motorul imediat | Când auzi bâzâit |
| 🟡 **Wait For Distance** | Așteaptă până ochii văd floarea **aproape** | Cleștele pornește singur |
| 🔵 **Senzorul de mișcare** | Se prinde dedesubtul lui Wait For Distance | Cablul în portul liber |

---

## Culorile blocurilor
Blocurile din aplicație au culori: 🟡 **galbene** (pornesc și conduc programul), 🟢 **verzi** (motor și lumina hub-ului), 🔴 **roșii** (ecran și sunet), 🔵 **albastre** (senzori). Senzorul de mișcare se prinde **dedesubt**, în crestătura lui 🟡 **Wait For Distance**.

```
  [🟡 Start] → [🟡 Wait For Distance] → [🟢 Motor This Way] → [🟡 Wait 1 s] → [🟢 Motor Off]
                        │
             [🔵 senzor de mișcare]
```

---

## Pas cu pas

### 1) Piesele libere
Modelul din lecția 1 folosește aceleași piese. Îl demontezi și le pui pe culori, ca să le găsești repede. Hub-ul și motorul rămân întregi. Cablurile nu se îndoaie brusc.

Pornești aplicația **WeDo 2.0**, apeși butonul verde de pe hub și alegi hub-ul tău din listă.

**Încearcă tu — locul (4 min)**  
- [ ] Milo din lecția 1 e demontat, piesele sunt pe masă  
- [ ] Hub-ul e conectat  

### 2) Cleștele, până la ambele fălci
**Etapa 1 · prima falcă (pașii 1–19)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **1–6** | Baza verde și axa **7**, trecută prin cărămida gri | Axa iese dreaptă |
| **7–14** | Placa portocalie, piesele verzi și cărămida gri cu cruce | Săgeata neagră arată unde se împinge piesa |
| **15–19** | Cele două **cremaliere albe** și placa portocalie de deasupra | Cremalierele stau paralele, nu una peste alta |

**Etapa 2 · motorul și cureaua (pașii 20–26)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **20** | Tubul verde între cele două piese negre, cum arată caseta 1 apoi 2 | Tubul se poate roti |
| **21–25** | Motorul pe suport și roata transparentă | Cablul motorului e liber |
| **26** | **Cureaua galbenă**, de pe roata motorului pe roata transparentă | Cureaua stă în șanț, nu e răsucită și nu atârnă |

**Etapa 3 · hub-ul (pașii 27–40)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **27–30** | Cele două bare verzi lungi. La 30 întorci piesa cu bila gri, cum arată săgeata galbenă | Bila privește în afară |
| **31–35** | Motorul se prinde de baza cu hub-ul, pe săgeata roșie | Hub-ul stă fix, cureaua nu a sărit |
| **36–40** | Axa 7 cu două bucșe galbene, apoi piesa neagră de la capătul cremalierei | Piesa neagră e împinsă până la capăt |

**Etapa 4 · fălcile (pașii 41–55)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **41–48** | Prima falcă: cremaliera albă, piesa albastră și panta portocalie. La 48 o prinzi de braț | Fălca alunecă, nu e înțepenită |
| **49–55** | A doua falcă, la fel, în partea cealaltă | Modelul seamănă cu pasul 55: două fălci, cureaua pe loc |

**Programul A — Care direcție închide**

Fălcile stau **deschise** înainte să pornești. Floarea nu e încă între ele.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** → 🟡 **Wait** 1 secundă → 🟢 **Motor Off** | Fălcile se mișcă o secundă, apoi se opresc |

Dacă s-au **deschis** și mai tare, schimbi 🟢 **Motor This Way** cu 🟢 **Motor That Way**. Direcția care le apropie este „închide”. O notezi pe foaie. Cealaltă este „deschide”.

Dacă auzi **bâzâit**, apeși Motor Off. Fălcile au ajuns la capăt. Nu lași motorul să bâzâie.

**Încearcă tu — cleștele (8 min)**  
- [ ] Modelul seamănă cu pasul 55 și cureaua nu sare  
- [ ] Știi care bloc închide și care deschide  
- [ ] Motorul nu rămâne pornit când fălcile sunt la capăt  

### 3) Senzorul, floarea, poarta și obiectul mic
**Etapa 5 · senzorul (pașii 56–61)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **56–60** | Restul fălcii, cum arată fișa | Fălcile tot alunecă |
| **61** | **Senzorul de mișcare**. Săgeata galbenă spune să îl întorci | Ochii privesc spre locul unde va sta floarea. Cablul intră în portul **liber**, nu în cel al motorului |

**Etapa 6 · floarea (pașii 62–68)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **62–64** | Discul albastru și placa gri cu gaură la mijloc | Discul se poate roti |
| **65–68** | Turnul negru, frunza verde și floarea roșie | Floarea stă dreaptă, **separat** de clește |

**Etapa 7 · poarta (pașii 69–78)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **69–74** | Placa neagră lungă și cei doi stâlpi albaștri cu gri | Stâlpii sunt la fel de înalți |
| **75–78** | Bara verde deasupra și cele două discuri gri | Poarta seamănă cu pasul 78 și stă singură pe masă |

**Etapa 8 · obiectul mic (pașii 79–82)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **79–81** | Placa portocalie, piesele rotunde transparente și două axe de lungime **4**, împinse în sus | Axele stau verticale |
| **82** | Toate pe masă: cleștele, floarea, poarta, obiectul mic | Seamănă cu poza din pasul 82 |

**Programul B — Prinde și lasă**

Pui floarea **între fălci**, în picioare, înainte de Start. Folosești direcția notată la programul A.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor** (închide) → 🟡 **Wait** 1 s → 🟢 **Motor Off** → 🟢 **Hub Light** galben → 🟡 **Wait** 2 s → 🟢 **Motor** (deschide) → 🟡 **Wait** 1 s → 🟢 **Motor Off** → 🟢 **Hub Light** verde | Ține floarea două secunde, apoi o lasă |

Schema programului:

```
  [🟡 Start] → [🟢 Motor închide] → [🟡 Wait 1 s] → [🟢 Motor Off]
       → [🟢 Hub Light galben] → [🟡 Wait 2 s]
       → [🟢 Motor deschide] → [🟡 Wait 1 s] → [🟢 Motor Off] → [🟢 Hub Light verde]
```

**Încearcă tu — modelul gata (10 min)**  
- [ ] Pe masă sunt cele patru lucruri din pasul 82  
- [ ] Cele două cabluri sunt în porturi diferite  
- [ ] Programul B ține floarea și o lasă în picioare  

### 4) Suplimentul — programul C și viteza
Aplicația te învață să pornești motorul cu mâna. Aici cleștele pornește când **vede** floarea, iar tu cauți viteza la care nu bâzâie.

**Programul C — Pornește când vede floarea**

Fălcile stau deschise. Floarea e lângă ochi, nu încă între fălci. O apropii după ce ai apăsat Start.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟡 **Wait For Distance** (aproape, cu 🔵 senzorul de mișcare dedesubt) → 🟢 **Motor** (închide) → 🟡 **Wait** 1 s → 🟢 **Motor Off** → 🔴 **Play Sound** → 🟢 **Hub Light** galben → 🟡 **Wait** 2 s → 🟢 **Motor** (deschide) → 🟡 **Wait** 1 s → 🟢 **Motor Off** → 🟢 **Hub Light** verde | Când floarea e aproape, cleștele o prinde, face un sunet și o lasă |

Schema programului:

```
  [🟡 Start] → [🟡 Wait For Distance] → [🟢 Motor închide] → [🟡 Wait 1 s] → [🟢 Motor Off]
                        │
             [🔵 senzor de mișcare]
       → [🔴 Play Sound] → [🟢 Hub Light galben] → [🟡 Wait 2 s]
       → [🟢 Motor deschide] → [🟡 Wait 1 s] → [🟢 Motor Off] → [🟢 Hub Light verde]
```

Apoi lași programul B și schimbi doar 🟢 **Motor Power**. Aceeași floare, aceeași secundă.

| Încercarea | Motor Power | S-a închis pe floare? | A bâzâit motorul? |
|------------|-------------|------------------------|-------------------|
| 1 | 3 | ___ | ___ |
| 2 | 5 | ___ | ___ |
| 3 | 8 | ___ | ___ |

Pornești de fiecare dată cu fălcile deschise. Dacă bâzâie, Motor Off și scrii „da”.

**Încearcă tu — supliment (12 min)**  
- [ ] Programul C pornește doar când apropii floarea de ochi  
- [ ] Tabelul are toate cele 3 rânduri  
- [ ] Spui care viteză a prins floarea fără bâzâit  

---

## Greșeli frecvente
1. **Fălcile nu se mișcă** — cureaua a sărit din șanț sau cablul motorului a ieșit din port.  
2. **Se mișcă invers** — ai rămas pe This Way, deși la programul A închide That Way. Schimbi blocul, nu construcția.  
3. **Motorul bâzâie** — fălcile sunt deja la capăt, iar programul mai cere mișcare. Scurtezi 🟡 **Wait** la 1 secundă și apeși Motor Off.  
4. **Nu pornește la floare** — senzorul e în portul motorului, sau 🔵 nu e prins dedesubtul lui 🟡 **Wait For Distance**. Ochii trebuie să privească floarea.  
5. **Floarea cade** — stă prea în față sau prea în spate. O pui între fălci, în picioare, și o lași acolo înainte de Start.

---

## De făcut azi — „Cleștele”
Salvat: `Prenume_Nume_R2_L02`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–55**, cureaua pe loc · programul **A**: știi direcția care închide și cea care deschide, fără bâzâit |
| **Complet** | Minim + pașii **56–82** · programul **B** ține floarea și o lasă · programul **C** și tabelul cu 3 viteze |

Dacă rămâi în urmă: lași cleștele la pasul 55 și programul **A** pornit. Floarea, poarta și obiectul mic pot aștepta.

### Pasul 1 — Piesele
- [ ] Modelul din lecția 1 e demontat, hub-ul e conectat  

### Pasul 2 — Cleștele *(Minim)*
- [ ] Modelul seamănă cu pasul 55  
- [ ] Programul **A** închide și, cu celălalt bloc, deschide  

**→ Minim când:** fălcile se apropie o secundă și se opresc singure, fără bâzâit.

### Pasul 3 — Floarea și senzorul *(Complet)*
- [ ] Pasul 82: cleștele, floarea, poarta și obiectul mic  
- [ ] Programul **B** ține floarea și o lasă în picioare  
- [ ] Programul **C** și tabelul cu vitezele 3, 5 și 8 sunt gata  

**Gata Complet când:** spui care viteză a prins floarea fără să bâzâie motorul.

---

## Bonus ★★★ — Provocare: „Trei prinderi”
*Doar dacă ai terminat Complet.*

Pui într-un 🟡 **Loop** de 3 ori programul care închide, așteaptă 2 secunde și deschide. Viteza este cea aleasă în tabel, cea fără bâzâit. Între repetări pui floarea la loc, în picioare.

Ți-a ieșit de **3 ori** la rând, cu floarea tot în picioare?

---

## Recapitulare pe scurt
1. Cureaua duce mișcarea de la motor la cele două cremaliere  
2. O direcție închide fălcile, cealaltă le deschide  
3. O secundă e de ajuns. Dacă motorul bâzâie, fălcile sunt la capăt  
4. 🟢 **Motor Power** schimbă viteza. Prea mare înseamnă bâzâit  
5. 🟡 **Wait For Distance**, cu 🔵 dedesubt, pornește cleștele când floarea e aproape

---

## Quiz scurt
1. Ce mișcă cureaua galbenă?  
2. De ce oprim motorul când bâzâie?  
3. Ce bloc schimbă viteza?  
4. Unde stă floarea înainte de programul B?  
5. Ce face programul C când apropii floarea de ochi?

---

## Temă
- Scrii pe foaie viteza la care cleștele a prins floarea fără bâzâit.  
- Gândești un obiect din clasă, ușor, pe care l-ar putea ține fălcile în locul florii.  
- La începutul lecției următoare demontezi cleștele: hub-ul și motorul trec la alarma vulcanului.

---

## Ce urmează — Lecția 3
Construim **alarma vulcanului**: acul pornește când scuturi senzorul și se oprește la o culoare.
