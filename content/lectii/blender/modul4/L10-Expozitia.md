# LECȚIA 10 — Expoziția
### Scena modulului
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Fiecare proiect stă în fișierul lui. Azi aduci în **expoziție** cinci lucrări: coroana, scutul, cavalerul, dragonul și castelul, noaptea, pe trei postamente.  
> Proiect: **„Expoziția”** · `Prenume_Nume_B4_L10.blend` + `.png`

---

## Ce facem azi
La finalul orei ai o sală cu trei postamente și cinci lucrări din modul. Le aduci cu **Append**, nu le modelezi din nou. O lumină de sală și focul, dacă l-ai adus, țin noaptea. Salvezi și poza.

> Îți lipsește un fișier? Refaci repede varianta **Minim** din lecția respectivă.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L9: Alt + D, World, Boolean |
| 10–30 | Sala: podea, perete, trei postamente |
| 30–65 | Append: cinci lucrări |
| 65–90 | Mărime, așezare, lumini |
| 90–110 | Cameră și randare |
| 110–120 | Recapitularea modulului, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișierele tale din L1, L2, L4, L8 și L9

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **File → Append → Object** | Aduce obiecte dintr-un alt `.blend` | coroana din lecția 1 |
| **N → Dimensions** | Controlezi cât de mari sunt | sabia încape pe postament |
| **Ctrl + Alt + Numpad 0** | Pune camera pe vederea ta | cadrul pozei |
| **Output → PNG**, **F12** | Salvează poza expoziției | `Prenume_Nume_B4_L10.png` |

---

## Pas cu pas

### 1) Sala
1. **File → New → General**. Șterge cubul și lumina din scenă.  
2. World: albastru închis, **Strength = 0.08**.  
3. **Plane**, **S 4**. **F2**: `Podea`. Gri închis. **Roughness = 0.8**.  
4. Încă un **Plane**, **S 4**, **R X 90**, **G Y 4**, **G Z 4**. **F2**: `Perete`. Aceeași culoare, puțin mai deschisă.  
5. Postament: **Cube**, **Dimensions X = 0.7**, **Y = 0.7**, **Z = 0.8**. **Location X = −1.6**, **Z = 0.4**. **F2**: `Postament1`.  
6. **Alt + D**, **G X 1.6**: `Postament2` în centru. Încă **Alt + D**, **G X 1.6**: `Postament3`.  
7. Material lemn închis pe toate trei. Pentru că sunt legate, îl pui o dată.

**Încearcă tu — sala (4 min)**  
- [ ] Trei postamente egale, pe podea, în fața peretelui  
- [ ] În Rendered sala e întunecată  
- [ ] În Edit Mode, **S** pe un postament le schimbă pe toate. În Object Mode, **S** schimbă doar unul. **Ctrl + Z** dacă le-ai stricat  

### 2) Append
Pentru fiecare fișier: **File → Append**, deschizi `.blend`, intri în **Object**, selectezi piesele, **Append**.

Imediat după Append, piesele sunt selectate. Le muți cu **G** și le scalezi cu **S** înainte să dai click în gol.

| De unde | Ce aduci | Unde stă | Cât de mare |
|---------|----------|----------|-------------|
| L4 | cavalerul, cu coiful și sabia | pe postamentul din centru | înălțime cam **1.1** |
| L1 | coroana, cu pietrele | pe postamentul din stânga | lățime cam **0.45** |
| L2 | scutul | pe același postament, în spatele coroanei, rezemat | înălțime cam **0.5** |
| L8 | dragonul | pe postamentul din dreapta | lungime cam **0.7** |
| L9 | castelul | pe podea, lângă perete, în spate | înălțime cam **1.4** |

Verifici în **N → Dimensions**. Dacă un obiect vine uriaș, **S** până se așază pe postament. Nu plutește și nu intră în tăblie.

Dacă aduci și Empty-ul coroanei, îl lași în fișier: fără el, pietrele își pierd cercul. Îl muți odată cu coroana. La castel, la fel cu Empty-ul crenelurilor.

**Încearcă tu — așezarea (5 min)**  
- [ ] Cinci proiecte sunt în sală  
- [ ] Coroana și scutul stau pe postamentul din stânga  
- [ ] Cavalerul stă pe postamentul din centru, cu tălpile pe tăblie  

### 3) Luminile și poza
1. **Point**, alb-cald, **Power = 60**, deasupra postamentului din centru. **F2**: `SpotSala`. În Rendered se citește cavalerul. Colțurile sălii rămân închise.  
2. Încă un **Point**, **Power = 25**, deasupra dragonului.  
3. Încadrezi sala din față, puțin dintr-o parte. **Ctrl + Alt + Numpad 0**. Verifici cu **Numpad 0**.  
4. **Output**: rezoluție **1920 × 1080**, format **PNG**. **F12**. **Image → Save As** → `Prenume_Nume_B4_L10.png`.

**Gata când:**  
- [ ] Poza arată trei postamente și măcar trei lucrări  
- [ ] Sala rămâne noapte  
- [ ] Fișierul este `Prenume_Nume_B4_L10`  

### 4) Creează tu — sala ta
Mai aduci o lucrare, pălăria sau sabia, pe un postament care se vede în cameră. Verifici pe ecran ce ai adăugat. Luminile rămân două.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| După Append nu apare nimic | Ai intrat în Mesh, nu în Object | **Append → Object** |
| Pietrele coroanei au dispărut | Nu ai adus Empty-ul | Append și la `Centru`, apoi îl lași lângă coroană |
| Obiectul umple sala | A venit la scara lui veche | **S**, apoi **Dimensions** |
| Plutește deasupra postamentului | A rămas în originea celuilalt fișier | **G** până stă pe tăblie |
| Toată sala e zi | World e tare sau Power e prea mare | World **0.08**. Coboară Power |
| Poza e goală | Camera privește în altă parte | **Numpad 0**, apoi **Ctrl + Alt + Numpad 0** |

---

## De făcut azi — „Expoziția”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Podea, perete, 3 postamente și 3 lucrări aduse cu Append |
| **Complet** | Minim + încă 2 lucrări, două lumini, poză PNG |

### Pasul 1 — Minim
- [ ] Sala se recunoaște: trei postamente  
- [ ] Trei proiecte din modul sunt în scenă  
- [ ] Stau pe postament sau pe podea  

**→ Minim când:** pe ecran se citește „expoziție”, fără explicații.

### Pasul 2 — Complet
- [ ] Sunt cinci proiecte: cavaler, coroană, scut, dragon, castel  
- [ ] În Rendered, lucrările se citesc și sala rămâne noapte  
- [ ] `Prenume_Nume_B4_L10.png` este salvat  

---

## Bonus ★★★ — Provocare: Focul din sală
*Doar dacă ai terminat Complet. Lucrezi în aceeași expoziție.*

1. **Append** din L7: pietrele, buștenii, flăcările și lumina `Jar`, dacă e în fișier.  
2. Le scalezi până vatra are cam **0.6** lățime. O așezi pe podea, între postamente, în fața cavalerului. Nu plutește.  
3. În Rendered, focul aprinde podeaua din jur. Postamentele din margine rămân mai întunecate.  
4. Dacă toată sala se aprinde, cobori Power la `Jar`. Dacă focul nu se vede, urci Power, nu World.

- [ ] Focul stă pe podea  
- [ ] Cavalerul rămâne pe postament  
- [ ] Poza nouă se salvează cu același nume, sau cu `_bonus` la final  

---

## Recapitulare pe scurt
1. Append aduce Object, nu Mesh.  
2. Empty-urile și cuștile vin odată cu obiectul care le folosește.  
3. Dimensions spune dacă lucrarea încape pe postament.  
4. World mic și două Point țin sala în noapte.  
5. F12 salvează expoziția.

## Mai departe *(opțional)*
Alege lucrarea de care ești cel mai mulțumit și spune ce unealtă din modul a făcut-o posibilă.

## Quiz scurt
- De ce Append, nu modelezi din nou?  
- Ce se întâmplă dacă uiți Empty-ul coroanei?  
- Cum pui camera pe ce vezi tu?  
- Unde salvezi PNG-ul?

## Temă
Nu mai faci un obiect nou. Deschizi expoziția și aduci **sabia** din L3, rezemată de postamentul cavalerului.
- Append doar lama, garda, mânerul și pomul.  
- Înălțime cam **0.8**. Baza mânerului atinge tăblia.  
- Salvezi din nou `Prenume_Nume_B4_L10.png`.
