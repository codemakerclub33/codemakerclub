# Lecția 5 — Cutie cu balama
**Modulul 5 · Avansat și proiectare tehnică**  
**Code Maker Club · Design Pro**  
**Public:** recomandat **10+**

> Școala din oraș primește o **cutie de scrisori**: capacul se învârte pe un știft, fără să fie lipit de el, ca la o printare dintr-o bucată.  
> Proiect: **„Cutia cu balama”** · `Prenume_Nume_T5_L05`

---

## Obiectiv
La finalul orei ai o **cutie** și un **capac** legate de o **balama cu joc**: știftul trece prin capac fără să îl atingă.  
**Minim:** cutie **50·40·20** cu pereți **2,4 mm** · capac **50·39,5·3** · balama pe latura din spate: 2 articulații fixe **Ø8·13** pe cutie, o articulație **Ø8·23** pe capac cu gaură **Ø5**, știft **Ø4·50** · între ele **0,5 mm** joc *(pe lături, în spate și deasupra cutiei)* · cele două părți (cutie și capac) rămân **grupuri separate**.  
**Complet:** Minim + o **adâncitură pentru deget** în capac (Hole **Ø12**) + nume pe capac.

## De ce contează
Imprimantele pot face **piese care se mișcă**, deja montate, dacă între ele lași **joc** (L3). Balamaua e cel mai bun exemplu: știftul trece prin articulația capacului cu **0,5 mm** de aer pe fiecare parte.

**Lecția cere atenție la numere.** Lucrează încet: fiecare piesă are un loc exact. Dacă te încurci, folosește **Ruler** și compară cu tabelul.

**Notă:** imprimanta 3D **nu** e folosită la oră — doar design.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Schema balamalei: ce e fix, ce se mișcă · numerele din tabel |
| 10–30 | Cutia · capacul |
| 30–75 | Balamaua: articulații · știft · punți · verificare |
| 75–90 | Complet: adâncitura și numele |
| 90–110 | **Bonus ★★★** — cutia de scrisori, 6 trepte |
| 110–120 | Recap, salvare |

**Unelte azi:** **Box** · **Cylinder** · **Hole** · **Text** · mărimi cu numere *(zecimale cu punct: 45.2)* · mutare cu **săgețile** și cu conul negru · **rotire (săgeți curbe, 90° = 4 pași)** · **Snap Grid 0.5 / 5** · **Align** (**L**) · **Ctrl+D** · **Ctrl+G** · **View Cube** (Top, Front, Right) · **Ruler**

---

## Schema balamalei
Privești cutia **din lateral**: în spate, la înălțimea capacului, un cerc mare (articulația Ø8) și în el unul mic (știftul Ø4). Reții: **știftul ține de cutie**, **articulația din mijloc ține de capac**.

| Piesă | Mărime | Loc *(de la colțul din față-stânga-jos al cutiei)* |
|-------|--------|----------------------------------------------------|
| Cutie | 50·40·20 | 0 |
| Capac | 50·39,5·3 | z = 20,5 *(0,5 mm de aer peste cutie)* |
| Axa balamalei | — | 44 mm în spate, la înălțimea 21,5 |
| Articulație capac | Ø8·23 | x de la 13,5 până la 36,5 |
| Articulații cutie | Ø8·13 | x de la 0 la 13 și de la 37 la 50 |
| Știft | Ø4·50 | x de la 0 la 50 |
| Gaura din capac | Ø5·25 | x de la 12,5 la 37,5 |

---

## Pas cu pas

### 1) Proiect nou
1. `Prenume_Nume_T5_L05` · Snap Grid **0.5 mm**

**Gata când:**  
- [ ] Proiectul e creat și redenumit `Prenume_Nume_T5_L05`  

### 2) Cutia
1. **Box** → **50 · 40 · 20**  
2. **Box** → **45,2 · 35,2 · 19** → **Hole** *(50 − 2·2,4 = 45,2; 40 − 2·2,4 = 35,2)*  
3. **L** cu cutia → mijloc pe stânga–dreapta și pe față–spate; gaura ridicată la **2 mm** *(fund de 2 mm; sus iese peste cutie)*  
4. **Ctrl+G** → „cutia”

**Gata când:**  
- [ ] Cutia (**50 · 40 · 20**) are gol cu fund de **2 mm** și e grupată  

### 3) Capacul
1. **Box** → **50 · 39,5 · 3**  
2. **L** cu cutia: marginea din stânga și marginea din față  
3. Îl ridici la **20,5 mm** *(0,5 mm de aer peste cutie, ca să nu se lipească la printare)* — rămâne un singur obiect, deocamdată

**Gata când:**  
- [ ] Capacul (**50 · 39,5 · 3**) e la **20,5 mm**, cu **0,5 mm** de aer deasupra cutiei  

### 4) Articulația capacului *(prima piesă a balamalei)*
1. **Cylinder** → **8 · 8 · 23**  
2. Îl rotești cu **4 pași** *(90°)* pe săgeata curbă care îl răstoarnă într-o parte, ca să stea **culcat**, cu lungimea pe stânga–dreapta — din **Top** trebuie să fie un dreptunghi lung de 23 × 8 *(dacă e lung pe față–spate, ai folosit cealaltă săgeată: anulezi cu Ctrl+Z)*  
3. Îl lași pe plan, lângă cutie · **L** cu cutia: marginea din stânga, din față și de jos → acum e în colțul cutiei  
4. Îl muți: **13,5 mm spre dreapta** · **40 mm spre spate** *(Snap 5: 8 apăsări de săgeată)* · **17,5 mm în sus** *(conul negru, Snap 0.5)*  
   *Verifici cu Ruler: marginea din spate a articulației e la 48 mm și cea de sus la 25,5 — deci centrul e la 44 mm în spate și 21,5 sus.*

**Gata când:**  
- [ ] Articulația capacului (**Ø8 · 23**) stă culcată, în colțul din spate  

### 5) Știftul
1. Articulația → **Ctrl+D** *(copia apare exact deasupra și e deja selectată)*  
2. Copiei îi tastezi mărimile: **50 · 4 · 4** *(lungime · lățime · înălțime)*  
3. **L** cu articulația Ø8 *(cea mare)*: mijloc pe față–spate și mijloc pe verticală *(articulația mare rămâne pe loc, știftul se centrează în ea)*  
4. **L** cu cutia: marginea din stânga → știftul începe de la 0 și se termină la 50

**Gata când:**  
- [ ] Știftul (**50 · 4 · 4**) trece prin articulația mare, de la **0** la **50 mm**  

### 6) Articulațiile cutiei
1. Articulația capacului → **Ctrl+D** → mărimi **13 · 8 · 8**  
2. **L** cu cutia: doar marginea din stânga *(pe înălțime și pe față–spate rămâne pe loc)* → x de la 0 la 13  
3. **Ctrl+D** → o muți **37 mm spre dreapta** *(Snap 1)* → x de la 37 la 50

**Gata când:**  
- [ ] Cele **2** articulații ale cutiei (**13 · 8 · 8**) sunt la 0–13 și la 37–50 mm  

### 7) Punțile
1. **Box** **13 · 6 · 6** *(puntea articulației din stânga)* → **L** cu cutia: marginea din stânga și din față → o muți **39 mm spre spate** *(1 mm intră în peretele din spate, 5 mm ies în afară, spre articulație)* și o ridici la **14 mm** *(de la 14 la 20)*  
2. **Ctrl+D** → o muți **37 mm spre dreapta** *(puntea din dreapta)*  
3. **Box** **23 · 6 · 3** *(puntea capacului)* → **L** cu cutia: marginea din față → o muți **38 mm spre spate** *(ajunge până la 44, adică 1,5 mm peste capac și până la axa articulației)* și o ridici la **20,5 mm**; **L** cu articulația capacului: doar marginea din stânga *(x de la 13,5 la 36,5)*

**Gata când:**  
- [ ] Cele **3** punți sunt la locul lor  

### 8) Gaura din capac
1. Știftul → **Ctrl+D** → mărimi **25 · 5 · 5** → **Hole**  
2. **L** cu articulația capacului Ø8: mijloc pe toate cele trei axe *(gaura Ø5 în articulația Ø8)*

**Gata când:**  
- [ ] Gaura (**25 · 5 · 5**, Hole) e în articulația capacului  

### 9) Grupurile *(foarte important)*
1. **Capacul:** selectezi capacul, articulația Ø8·23, puntea capacului și gaura Ø5 → **Ctrl+G**  
2. **Cutia:** selectezi cutia (grupul), cele 2 articulații Ø8·13, cele 2 punți și **știftul** → **Ctrl+G**  
3. Rămân **două obiecte**: cutia (cu știftul) și capacul. **Nu** le grupezi între ele!

**Gata când:**  
- [ ] Ai **două** obiecte: cutia (cu știftul) și capacul  
- [ ] Cele două **nu** sunt grupate între ele  

### 10) Verificarea balamalei
1. **View Cube → Right**: vezi cercul mare (articulația capacului), în el gaura de Ø5 și, în gaură, știftul de Ø4 *(un inel de aer între ele)*  
2. **Top**: între articulația capacului și cele ale cutiei e un spațiu de **0,5 mm** de fiecare parte  
3. Între spatele capacului și articulațiile cutiei rămâne **0,5 mm** *(capacul are 39,5 mm, cutia 40)*  
4. Din **Front**: între cutie și capac e un strat de aer de **0,5 mm** *(capacul e la 20,5)*

**Gata când:**  
- [ ] Am parcurs toate punctele din verificare  
- [ ] Am corectat ce nu se potrivea  

### 11) Complet — adâncitura și numele
1. **Cylinder** **12 · 12 · 5** → **Hole** · **L** cu capacul: mijloc pe stânga–dreapta și marginea din **față** · îl muți **6 mm spre față** *(centrul pe marginea capacului: taie o jumătate de cerc)* · ridicat la **19 mm** *(trece prin capac, care e între 20,5 și 23,5)* → **Ctrl+G** cu **capacul**  
2. **Text** cu numele tău *(lungime cel mult 30 mm)* → **Hole** · înălțime **2 mm** · **L** cu capacul: mijloc pe stânga–dreapta · îl muți la mijlocul capacului pe față–spate · ridicat la **22,5 mm** *(taie 1 mm din capac, care are 3)* → **Ctrl+G** cu capacul

**Gata când:**  
- [ ] Ai adâncitura pentru deget și numele ca Hole în capac  

---

## Greșeli frecvente
1. **Capacul și cutia sunt lipite** — ai dat Group între ele. Desface și regrupează separat.  
2. **Știftul e lipit de capac** — gaura din capac nu e Hole sau nu e Ø5.  
3. **Articulațiile nu sunt culcate** — din Top se vede un cerc. Rotește 90°.  
4. **Articulațiile se ating** — golul între ele trebuie să fie 0,5 mm (13,5 față de 13).  
5. **Capacul atinge articulațiile cutiei** — capacul are 39,5 mm, nu 40.  
6. **Balamaua e jos** — axa trebuie la 21,5 mm în sus *(în capac)*.  
7. **Punțile nu ating cutia** — puntea trebuie să se lipească de peretele din spate.  
8. **Pereți subțiri** — 2,4 mm e bine; sub 1,2 mm nu se printează.

---

## De făcut azi — „Cutia cu balama”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Cutie 50·40·20 (pereți 2,4) · capac 50·39,5·3 · balama: 3 articulații + știft + punți · jocuri 0,5 · cutie și capac = grupuri separate |
| **Complet** | + adâncitură Ø12 + nume pe capac |

### Pasul 1 — Minim
- [ ] Cutie goală cu fund de 2 mm  
- [ ] Capac 50·39,5·3, la 20,5 mm  
- [ ] Articulația capacului Ø8·23 · știft Ø4·50 · 2 articulații Ø8·13  
- [ ] Punți · gaura Ø5 în articulația capacului  
- [ ] Două grupuri separate · verificat din **Right** și **Top**  

### Pasul 2 — Complet
- [ ] Adâncitura pentru deget  
- [ ] Numele pe capac  
- [ ] **Color** · numele `T5_L05` e corect  

---

## Bonus ★★★ — Provocare: Cutia de scrisori
*Doar dacă ai terminat Complet. Cutia stă la școala din oraș. Capacul se deschide pe balama și nu atinge limba.*

- [ ] **Treapta 1 — Limba.** Un `Box` **8 · 2 · 4** pe fața din față. Între limbă și capac rămân **0,5 mm**.  
- [ ] **Treapta 2 — Peretele.** Un compartiment: perete **2 · 35 · 15** în cutie. Nu atinge capacul.  
- [ ] **Treapta 3 — Fanta.** Un Hole **20 · 2 · 8** pe capac sau pe fața de sus, ca gura cutiei de scrisori.  
- [ ] **Treapta 4 — Fereastra.** Un Hole **10 · 10** pe o latură, adânc **1 mm**, doar cât să se vadă, nu cât să străpungă dacă peretele e subțire. Dacă peretele are sub **2 mm**, nu îl străpunge: lași o adâncitură de **0,5**.  
- [ ] **Treapta 5 — Deschiderea.** Rotești capacul pe balama. Nu lovește limba și nu iese din știft.  
- [ ] **Treapta 6 — Așezarea.** Fundul e pe plan, balamaua e culcată. Spui colegului de ce așa s-ar printa, nu în picioare.

## Recapitulare rapidă
1. Balama = știft + articulații cu **joc 0,5**  
2. Capacul și cutia = **două grupuri separate**  
3. Articulațiile sunt cilindri **culcați** (rotiți 90°)  
4. Verifici din **Right** și **Top**

**Quiz scurt:**  
- De ce știftul e Ø4 și gaura Ø5?  
- De ce capacul are 39,5 și nu 40?  
- Ce se întâmplă dacă grupezi capacul cu cutia?

## Temă
Opțional, acasă, într-un proiect nou `T5_L05_B`: o balama pentru o ușă de dulap. Ce mărimi alegi pentru știft și joc?
