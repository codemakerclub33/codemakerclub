# LECȚIA 3 — Alarma vulcanului
### Acul, culorile și scuturarea
**Modulul 2 · Robotică LEGO WeDo 2.0**  
**Code Maker Club · Robot Inventor**

> Azi construiești o **alarmă de vulcan**. Scuturi senzorul, acul pornește un timp **ales la întâmplare** și se oprește în fața unei culori: verde, galben sau roșu. Tu citești culoarea și dai semnalul potrivit.  
> Proiect: **„Alarma vulcanului”** · Salvezi programele ca `Prenume_Nume_R2_L03`

---

## Ce facem azi
Fișa are **69 de pași**. La final ai patru lucruri pe masă, ca în poza de la început: alarma cu acul, omul de știință, drona și roverul. Motorul învârte doar **acul**. Drona, omul și roverul nu au motor: îi muți tu, după culoarea la care s-a oprit acul. Hub-ul nu vede culoarea. Tu ești cel care o citește.

Cei care urmăresc un vulcan folosesc culori ca să spună cât de liniștit este:

| Culoarea | Ce înseamnă la noi | Ce faci |
|----------|--------------------|---------|
| **Verde** | Liniștit | Lumina verde. Roverul stă departe |
| **Galben** | De urmărit | Lumina galbenă și un sunet. Aduci roverul mai aproape |
| **Roșu** | Alarmă | Lumina roșie și un sunet. Duci drona lângă turn |

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Discuție scurtă despre culori · demontat cleștele, hub-ul conectat |
| 10–50 | Alarma: pașii **1–43** și programul **A** (acul și întoarcerea la start) |
| 50–80 | Omul, drona și roverul: pașii **44–69** |
| 80–110 | Programele **B** și **C** · tabelul cu 6 scuturări |
| 110–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

Pe fiecare pas iei doar piesele desenate, în numărul scris. Pașii de mai jos sunt opririle. Între ele urmezi fișa.

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| 🟡 **Wait For Tilt**, pe 🔵 alegi **scuturarea** | Programul așteaptă să scuturi senzorul de înclinare | Acul nu pornește dacă doar stai cu mâna pe masă |
| 🟢 **Motor On For** cu 🔵 **număr aleatoriu** dedesubt | Motorul merge un timp diferit la fiecare pornire | Acul se oprește la altă culoare |
| 🟢 **Motor That Way** | Aduce acul înapoi la semnul de start | Îl măsori în secunde și îl notezi |
| 🟢 **Hub Light**, 🔴 **Play Sound** | Semnalul pentru culoarea citită de tine | Roșu = lumină roșie și sunet |

---

## Culorile blocurilor
Blocurile din aplicație au culori: 🟡 **galbene** (pornesc și conduc programul), 🟢 **verzi** (motor și lumina hub-ului), 🔴 **roșii** (ecran și sunet), 🔵 **albastre** (senzori și numărul aleatoriu). Se prind **dedesubt**.

```
  [🟡 Start] → [🟡 Wait For Tilt] → [🟢 Motor On For] → [🟢 Motor Off]
                        │                    │
             [🔵 scuturare]         [🔵 număr aleatoriu]
```

---

## Pas cu pas

### 1) Piesele libere
Cleștele din lecția 2 folosește hub-ul și motorul. Îl demontezi și pui piesele pe culori. Hub-ul și motorul rămân întregi.

Pornești aplicația **WeDo 2.0**, apeși butonul verde de pe hub și alegi hub-ul tău din listă.

**Încearcă tu — locul (4 min)**  
- [ ] Cleștele e demontat  
- [ ] Hub-ul e conectat  

### 2) Alarma și acul
**Etapa 1 · baza (pașii 1–19)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **1–7** | Baza verde cu hub-ul, plăcile portocalii și cărămizile albastre | Hub-ul stă fix, butonul verde e liber |
| **8–15** | Cutia cu roata dințată și discul albastru | Discul se poate învârti cu degetul |
| **16–19** | Discul albastru urcă pe suport, cum arată săgeata | Nu atinge hub-ul |

**Etapa 2 · motorul și cureaua (pașii 20–35)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **20–27** | Motorul pe bază. Cablul intră în primul port | Roata motorului e liberă |
| **28–31** | Axa, bucșa galbenă și **cureaua galbenă** | Cureaua stă în șanț, nu e răsucită |
| **32–35** | Stâlpul acului, deasupra discului | Acul încă nu are culori. Dacă învârți discul cu mâna, stâlpul se mișcă |

**Etapa 3 · culorile (pașii 36–43)**

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **36–39** | Turnul alb-negru de lângă ac | Stă drept |
| **40–41** | Placa verde, cu trei cilindri: **verde**, **galben**, **roșu** | Sunt trei culori, nu două |
| **42–43** | Placa se prinde în fața acului, cum arată săgeata | Acul poate trece prin fața celor trei cilindri |

Senzorul de înclinare **nu are pas în fișă**. Îl pui pe bază, lângă hub, și cablul intră în portul **liber**. Cablul motorului rămâne în celălalt port.

**Programul A — Acul și semnul de start**

Pui acul cu mâna **înaintea** cilindrului verde. Acela este semnul de start.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟢 **Motor This Way** → 🟡 **Wait** 1 secundă → 🟢 **Motor Off** | Acul se mișcă o secundă |

Notezi în fața cărei culori s-a oprit. Apoi schimbi 🟢 **Motor This Way** cu 🟢 **Motor That Way** și cauți câte secunde îl aduc **înapoi la start**. Scrii numărul pe foaie. Acela este timpul de întoarcere.

Dacă motorul bâzâie, apeși Motor Off. Cureaua a ajuns la capăt sau e sărită din șanț.

**Încearcă tu — acul (8 min)**  
- [ ] Modelul are cei trei cilindri și cureaua stă în șanț  
- [ ] Știi câte secunde aduc acul la start  
- [ ] Senzorul de înclinare e în portul liber  

### 3) Omul, drona și roverul
Sunt trei modele **separate**. Nu se prind de alarmă.

| Pași | Ce construiești | Verifici |
|------|-----------------|----------|
| **44–55** | Omul de știință: picioare albastre, corp, brațe verzi, ochi | Stă în picioare, separat |
| **56–60** | Drona: placa gri, discurile și antena | Antena stă vertical |
| **61–69** | Roverul verde, cu patru roți și antenă | Roțile se învârt. Modelul seamănă cu pasul 69 |

Pui alarma în mijloc. Omul stă într-o parte, roverul departe, drona lângă om. Nu îi lipești de cureaua acului.

**Programul B — Scuturi și acul alege**

Acul e la semnul de start.

| Blocurile | Ce se întâmplă |
|-----------|----------------|
| 🟡 **Start** → 🟡 **Wait For Tilt** (scuturare, cu 🔵 senzorul de înclinare dedesubt) → 🟢 **Motor On For** (cu 🔵 numărul aleatoriu dedesubt) → 🟢 **Motor Off** | După scuturare, acul merge un timp nou și se oprește la o culoare |

Schema programului:

```
  [🟡 Start] → [🟡 Wait For Tilt] → [🟢 Motor On For] → [🟢 Motor Off]
                        │                    │
             [🔵 scuturare]         [🔵 număr aleatoriu]
```

Scuturi senzorul, citești culoarea, aduci acul la start cu timpul notat la programul A, apoi scuturi din nou. De șase ori.

| Scuturarea | Culoarea la care s-a oprit |
|------------|----------------------------|
| 1 | ___ |
| 2 | ___ |
| 3 | ___ |
| 4 | ___ |
| 5 | ___ |
| 6 | ___ |

**Încearcă tu — cele patru modele (8 min)**  
- [ ] Pe masă sunt alarma, omul, drona și roverul  
- [ ] Programul B pornește doar după scuturare  
- [ ] Tabelul are 6 rânduri, iar acul a fost adus la start între ele  

### 4) Suplimentul — programul C, trei semnale
Faci **trei programe scurte**, fiecare cu 🟡 **Start** al lui. Le pornești tu, după ce ai citit culoarea. Hub-ul nu alege singur.

| Culoarea citită | Programul pe care îl pornești | Ce muți pe masă |
|-----------------|-------------------------------|-----------------|
| Verde | 🟡 **Start** → 🟢 **Hub Light** verde | Roverul rămâne departe. Omul stă |
| Galben | 🟡 **Start** → 🟢 **Hub Light** galben → 🔴 **Play Sound** | Aduci roverul mai aproape de turn |
| Roșu | 🟡 **Start** → 🟢 **Hub Light** roșu → 🔴 **Play Sound** | Duci **drona** lângă turn. Omul face un pas în spate |

**Încearcă tu — semnalele (10 min)**  
- [ ] Ai trei programe, nu unul singur amestecat  
- [ ] La roșu, drona ajunge lângă turn și lumina e roșie  
- [ ] Spui de ce hub-ul nu poate citi singur culoarea cărămizii  

---

## Greșeli frecvente
1. **Acul nu se mișcă** — cureaua a sărit din șanț sau cablul motorului a ieșit din port.  
2. **Pornește fără scuturare** — pe 🔵 nu e aleasă scuturarea, sau ai apăsat un program care nu are 🟡 **Wait For Tilt**.  
3. **Se oprește mereu la aceeași culoare** — 🔵 numărul aleatoriu nu e prins dedesubtul lui 🟢 **Motor On For**. Ai lăsat un timp fix.  
4. **Nu mai ajunge la start** — timpul de întoarcere e prea scurt sau ai schimbat direcția. Îl cauți din nou și îl scrii pe foaie.  
5. **Drona nu „știe” să meargă** — nu are motor. La roșu o muți tu.

---

## De făcut azi — „Alarma vulcanului”
Salvat: `Prenume_Nume_R2_L03`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–43** · programul **A**: acul se mișcă și îl poți aduce la start. Timpul de întoarcere e scris pe foaie |
| **Complet** | Minim + pașii **44–69** · programul **B** și tabelul cu 6 scuturări · programul **C**: verde, galben și roșu, iar la roșu drona e lângă turn |

Dacă rămâi în urmă: lași alarma la pasul 43 și programul **A** pornit. Omul, drona și roverul pot aștepta.

### Pasul 1 — Piesele
- [ ] Cleștele e demontat, hub-ul e conectat  

### Pasul 2 — Acul *(Minim)*
- [ ] Cei trei cilindri sunt pe placă și cureaua stă în șanț  
- [ ] Programul **A** mișcă acul, iar tu îl aduci la start  

**→ Minim când:** spui câte secunde îi trebuie acului ca să revină în fața semnului de start.

### Pasul 3 — Scuturarea și semnalele *(Complet)*
- [ ] Pasul 69: alarma, omul, drona și roverul  
- [ ] Programul **B** și tabelul cu 6 culori  
- [ ] La roșu, lumina e roșie și drona e lângă turn  

**Gata Complet când:** după o scuturare citești culoarea și pornești semnalul potrivit, fără să te uiți pe fișă.

---

## Bonus ★★★ — Provocare: „Oprește-l pe roșu”
*Doar dacă ai terminat Complet.*

Scoți 🔵 numărul aleatoriu și pui la 🟢 **Motor On For** un timp **fix**, ales de tine. Cauți secundele la care acul se oprește în fața cilindrului **roșu**, pornind de la același semn.

Ți-a ieșit de **3 ori** la rând, tot pe roșu?

---

## Recapitulare pe scurt
1. Cureaua duce mișcarea de la motor la ac  
2. 🟡 **Wait For Tilt** pe scuturare pornește alarma  
3. 🔵 numărul aleatoriu schimbă timpul, deci și culoarea  
4. Hub-ul nu vede cărămida. Culoarea o citești tu  
5. Verde = stai departe, galben = urmărești, roșu = drona merge la turn

---

## Quiz scurt
1. Ce învârte cureaua galbenă?  
2. De ce acul nu se oprește mereu la aceeași culoare?  
3. Cine citește culoarea, hub-ul sau tu?  
4. Ce muți pe masă când acul s-a oprit la roșu?  
5. La ce folosește timpul de întoarcere notat pe foaie?

---

## Temă
- Scrii pe foaie timpul de întoarcere la start și de câte ori, din 6, acul a nimerit roșul.  
- Gândești încă un semnal pentru roșu, în afară de lumină și sunet.  
- La începutul lecției următoare demontezi alarma: hub-ul și motorul trec mai departe.

---

## Ce urmează — Lecția 4
Construim **Delfinul**. Prima jumătate este baza, cu ajutor. A doua jumătate este corpul, doar după pozele de pe calculator.
