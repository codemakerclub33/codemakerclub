# LECȚIA 2 — Ghiveciul cu cactus
### Solidify
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Solidify** dă grosime unei suprafețe subțiri, ca o foaie. Azi faci un **ghiveci** gol pe dinăuntru și pui în el un **cactus**.  
> Proiect: **„Ghiveciul cu cactus”** · `Prenume_Nume_B3_L02.blend`

---

## Ce facem azi
La finalul orei ai un ghiveci cu pereți groși, pământ și un cactus cu două brațe. Cilindrul pornește fără capac. **Solidify** îi face pereții și fundul. Modificatorul rămâne în listă: nu apeși **Apply**.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L1: Subdivision, Shade Smooth, fără Apply |
| 10–35 | Ghiveciul gol |
| 35–70 | Pământul și cactusul |
| 70–95 | Brațele și culorile |
| 95–110 | Țepii |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Add Modifier → Generate → Solidify** | Dă grosime suprafeței | pereții ghiveciului |
| **Thickness** | Cât de groși sunt pereții | 0.1 |
| **Offset −1** | Grosimea crește spre interior | gura rămâne la fel pe dinafară |
| **Alt + N → Recalculate Outside** | Întoarce fețele care arată negru | dacă un perete e întunecat |
| *Recap:* **X → Faces** | Șterge o față | capacul cilindrului |

---

## Pas cu pas

![Schița ghiveciului cu cactus, văzut din față: ghiveci, pământ, cactus, braț și țep](/blender/ghiveci-m3-l2-schita.png)

### 1) Cilindrul deschis
1. **File → New → General**. Selectează cubul și apasă **X**.  
2. **Shift + A → Mesh → Cylinder**. În panoul din stânga-jos: **Vertices = 24**, **Radius = 1**, **Depth = 1.2**.  
3. **G Z 0.6 Enter**: fundul stă pe grilă.  
4. **F2**: numele `Ghiveci`.  
5. **Tab**, modul **Face** (tasta **3**). Click pe fața de sus. **X → Faces**.  
6. Modul **Edge** (tasta **2**). **Alt + click** pe buza de sus. **S 1.2 Enter**: gura e mai largă.  
7. **Alt + click** pe inelul de jos. **S 0.85 Enter**: fundul e mai îngust. **Tab**.

**Încearcă tu — cilindrul (3 min)**  
- [ ] Lipsește doar fața de sus, fundul a rămas  
- [ ] Gura este mai largă decât fundul  
- [ ] Numele este `Ghiveci`  

### 2) Solidify
În **Object Mode**, cu ghiveciul selectat:

| Pas | Cum |
|-----|-----|
| 1 | **Modifiers → Add Modifier → Generate → Solidify** |
| 2 | **Thickness = 0.1** |
| 3 | **Offset = −1** |
| 4 | Click dreapta → **Shade Smooth** |

Pereții au grosime spre interior. Gaura de sus primește o margine, pentru că modificatorul umple grosimea. În Edit Mode vezi încă cilindrul subțire: aceea este cușca. Grosimea o vezi în Object Mode.

> Nu apăsa **Apply**. Dacă o faci, nu mai poți schimba grosimea dintr-un număr.

**Încearcă tu — grosimea (4 min)**  
- [ ] Din față se văd pereți, nu o foaie  
- [ ] Offset **−1** ține grosimea înăuntru. Încearcă **1**, apoi revino la **−1**  
- [ ] Schimbi **Thickness** la **0.05** și la **0.2**, apoi îl lași la **0.1**  

### 3) Pământul și cactusul
1. **Shift + A → Mesh → Cylinder**. **Vertices = 24**, **Radius = 0.9**, **Depth = 0.08**.  
2. **G Z 1.05 Enter**. **F2**: `Pamant`.  
3. **Shift + A → Mesh → Cylinder**. **Vertices = 8**, **Radius = 0.2**, **Depth = 1**.  
4. **G Z 1.55 Enter**. **F2**: `Cactus`. Click dreapta → **Shade Flat**, ca să se vadă cele 8 laturi.  
5. Cactusul intră puțin în pământ. Dacă plutește, **G Z** în jos.

**Încearcă tu — cactusul (4 min)**  
- [ ] Pământul stă în ghiveci, sub buză, fără să iasă prin pereți  
- [ ] Cactusul are 8 laturi și stă în pământ  
- [ ] Ghiveciul își păstrează Solidify  

### 4) Brațele
1. **Shift + A → Mesh → Cylinder**. **Vertices = 8**, **Radius = 0.11**, **Depth = 0.45**.  
2. **R X 65 Enter**. Mută-l cu **G** până când un capăt intră în cactus, în treimea de sus. **F2**: `Brat`.  
3. **Shift + D**. **R Z 180 Enter**. Mută copia pe partea cealaltă, tot cu un capăt în cactus.  
4. Selectează ambele brațe, apoi **Shift + click** pe `Cactus`. **Ctrl + J**: un singur obiect, cu numele `Cactus`.  
5. Culori: `Ghiveci` portocaliu, **Roughness = 0.6**. `Pamant` maro închis, **Roughness = 0.8**. `Cactus` verde, **Roughness = 0.5**.

**Gata când:**  
- [ ] Ghiveciul are pereți groși, fără **Apply**  
- [ ] Cactusul are două brațe și stă în pământ  
- [ ] Cele trei culori sunt diferite  

### 5) Creează tu — cactusul tău
Schimbă înălțimea cactusului sau lățimea gurii. Verifici pe ecran ce ai schimbat.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Ghiveciul e o foaie, fără grosime | Lipsește Solidify sau Thickness e 0 | **Thickness = 0.1** |
| Ghiveciul se îngroașă pe dinafară | Offset este 1 | **Offset = −1** |
| O față arată negru | Normalele sunt inversate | **Alt + N → Recalculate Outside** |
| Nu are fund | Ai șters și fața de jos | **Ctrl + Z**. Ștergi doar fața de sus |
| Pământul iese prin pereți | Raza e prea mare | **Radius = 0.9** |
| Cactusul plutește | E prea sus | **G Z** până intră în pământ |
| Fișierul se mișcă greu | Ai apăsat **Apply** | **Ctrl + Z**. Modificatorul rămâne în listă |

---

## De făcut azi — „Ghiveciul cu cactus”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Ghiveci deschis sus, **Solidify** cu grosime spre interior, pământ și un cactus simplu |
| **Complet** | Minim + două brațe unite cu cactusul și cel puțin 6 țepi |

### Pasul 1 — Minim
- [ ] Gura e mai largă decât fundul  
- [ ] Pereții au grosime, Offset **−1**  
- [ ] Cactusul stă în pământ  

**→ Minim când:** pe ecran se citește „ghiveci cu cactus”, fără explicații.

### Pasul 2 — Complet
1. **Shift + A → Mesh → Cone**. **Vertices = 6**, **Radius 1 = 0.02**, **Depth = 0.07**.  
2. **R X 90 Enter**. Mută-l pe cactus, cu vârful spre exterior. **F2**: `Tep`.  
3. **Shift + D** de încă **5** ori. Rotește fiecare țep puțin, ca să iasă din cactus, nu să stea paralel.  
4. Numele fișierului este `Prenume_Nume_B3_L02`.

- [ ] Sunt cel puțin 6 țepi, pe corp sau pe brațe  
- [ ] Țepii nu plutesc lângă cactus  

---

## Bonus ★★★ — Provocare: Cactusul mare, înflorit
*Doar dacă ai terminat Complet. Lucrezi în același ghiveci.*

1. Selectează `Cactus`. **Shift + D**, apoi **click dreapta**. **S 1.4 Enter**.  
2. **G X 0.35 Enter**. **G Z** până când baza intră în pământ. Dacă un braț iese prin perete, **R Z** până rămâne în ghiveci. **F2**: `Cactus2`.  
3. Încă două brațe, mai jos și mai sus decât cele de la copie. Cylinder: **Vertices = 8**, **Radius = 0.14**, **Depth = 0.55**. **R X 65**, apoi **G** până intră în `Cactus2`. **Shift + D** pentru al doilea braț, pe altă parte.  
4. Selectează brațele noi, **Shift + click** pe `Cactus2`, **Ctrl + J**.  
5. Floarea: **Shift + A → Mesh → UV Sphere**. **S 0.12 Enter**. Mută-o pe vârful lui `Cactus2`. **F2**: `Floare`. Culoare galbenă.  
6. **Shift + A → Mesh → Cone**. **Vertices = 8**, **Radius 1 = 0.05**, **Depth = 0.14**. **R X 80 Enter**. Așază conul lângă sferă, cu vârful spre exterior. **Shift + D** de încă **5** ori și pune petalele în jurul sferei. Culoare roz. Numele încep cu `Petala`.

- [ ] `Cactus2` este mai mare decât primul și are mai multe brațe  
- [ ] Floarea stă pe vârful lui, cu cel puțin 6 petale  
- [ ] Ghiveciul, pământul și primul cactus au rămas  

---

## Recapitulare pe scurt
1. Ștergi doar fața de sus: ghiveciul rămâne cu fund.  
2. **Solidify** dă grosime. **Offset −1** o trimite spre interior.  
3. În Edit Mode vezi cușca subțire. Grosimea apare în Object Mode.  
4. **Apply** nu se apasă.  
5. Cactusul stă în pământ, nu în aer.

## Mai departe *(opțional)*
Schimbă **Thickness** la **0.2** și spune dacă în ghiveci mai încape planta. Apoi îl lași la **0.1**.

## Quiz scurt
- Ce face Solidify?  
- Ce înseamnă Offset −1?  
- De ce ștergem doar fața de sus?  
- De ce nu apăsăm Apply?

## Temă
Privește un ghiveci cu o plantă din casă și fă-l în același fel.
- Fișier nou. Ghiveciul se face ca la oră: cilindru, fără fața de sus, gura mai largă decât fundul, **Solidify** cu **Offset −1**, Shade Smooth.  
- Un disc de pământ înăuntru.  
- Planta se face din cilindri și din conuri: tulpina, frunzele sau brațele, detaliile. Un cactus are brațe. O floare are tulpină și câteva petale.  
- Nume: `Ghiveci`, `Pamant`, apoi numele plantei, de exemplu `Floare` sau `Cactus`.  
- Salvează `Prenume_Nume_B3_L02_Tema.blend`.
