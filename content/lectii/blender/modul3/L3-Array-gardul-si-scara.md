# LECȚIA 3 — Ceasul de perete
### Array
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Array** repetă un obiect de câte ori îi spui. Azi faci un **ceas de perete**: un singur semn de oră se înmulțește de 12 ori în jurul cadranului.  
> Proiect: **„Ceasul de perete”** · `Prenume_Nume_B3_L03.blend`

---

## Ce facem azi
La finalul orei ai un ceas rotund, cu 12 semne și două limbi. Semnele vin din **un singur** cub și un **Empty** rotit cu 30°. Modificatorul rămâne în listă: nu apeși **Apply**.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L2: Solidify, Offset −1, fără Apply |
| 10–35 | Cadranul |
| 35–70 | Array: cele 12 semne |
| 70–95 | Limbile |
| 95–110 | Ora ta |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Add Modifier → Generate → Array** | Repetă obiectul | 12 semne dintr-unul singur |
| **Count** | De câte ori se repetă | 12 |
| **Relative Offset** debifat | Oprește repetarea în linie | semnele nu mai fug în dreapta |
| **Object Offset** + un **Empty** | Repetă în jurul unui punct | cercul de pe ceas |
| *Recap:* mutarea în **Edit Mode** | Mută forma, originea rămâne pe loc | semnul stă pe margine, originea în centru |

---

## Pas cu pas

![Schița ceasului de perete, văzut din față: cadran, semn, oră, minut și capac](/blender/ceas-m3-l3-schita.png)

### 1) Cadranul
1. **File → New → General**. Selectează cubul și apasă **X**.  
2. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 1**, **Depth = 0.12**.  
3. **R X 90 Enter**: discul se vede din față (**1**).  
4. **F2**: `Cadran`. Click dreapta → **Shade Smooth**.  
5. Material aproape alb. **Roughness = 0.4**.

**Încearcă tu — cadranul (3 min)**  
- [ ] Din față vezi un disc, nu un tub  
- [ ] Numele este `Cadran`  
- [ ] Stă în centrul scenei  

### 2) Un singur semn, cu originea în centru
1. **Shift + S → Cursor to World Origin**.  
2. **Shift + A → Mesh → Cube**. **F2**: `Cifra`.  
3. În Object Mode: **S X 0.06 Enter**, **S Y 0.02 Enter**, **S Z 0.16 Enter**.  
4. **Ctrl + A → Scale**. Scala revine la 1, forma rămâne mică.  
5. **Tab**. **G Z 0.78 Enter**. **Tab**.  
6. Originea (punctul portocaliu) rămâne în centrul ceasului. Semnul stă sus, la ora 12.

**Încearcă tu — semnul (3 min)**  
- [ ] Semnul este pe marginea cadranului, sus  
- [ ] Punctul portocaliu este în centru, nu în semn  
- [ ] Ai anulat cu **Ctrl + Z** dacă ai mutat semnul în Object Mode  

### 3) Array în cerc
1. **Shift + A → Empty → Plain Axes**. **F2**: `Centru`. La proprietățile lui (iconița verde), **Size = 2**: axele se văd mai lungi. Nu apăsa **S**. Scala lui rămâne 1.  
2. Selectează `Cifra`. **Modifiers → Add Modifier → Generate → Array**.  
3. **Count = 12**.  
4. Debifează **Relative Offset**.  
5. Bifează **Object Offset** și alege obiectul `Centru`.  
6. Selectează `Centru`. **R Y 30 Enter**.

Apar 12 semne, egal depărtate. Rotirea lui `Centru` le așază pe cerc. Dacă rotești cubul în loc de Empty, cercul se strică.

> Nu apăsa **Apply**. Cu modificatorul în listă poți schimba **Count** oricând.

**Încearcă tu — cercul (5 min)**  
- [ ] Sunt 12 semne, unul sus  
- [ ] **Relative Offset** este debifat  
- [ ] Schimbi rotirea lui `Centru` la **15**, vezi golurile, apoi revii la **30**  

### 4) Limbile
1. **Shift + A → Mesh → Cube**. **S X 0.04 Enter**, **S Y 0.02 Enter**, **S Z 0.45 Enter**. **Ctrl + A → Scale**.  
2. **Tab**. **G Z 0.4 Enter**. **Tab**. **F2**: `Ora`.  
3. **Shift + D**, click dreapta. **Tab**. **S Z 1.3 Enter**. **Tab**. **F2**: `Minut`.  
4. Selectează `Ora`. **R Y −60 Enter**. Selectează `Minut`. **R Y −150 Enter**.  
5. **Shift + A → Mesh → Cylinder**. **Vertices = 16**, **Radius = 0.06**, **Depth = 0.04**. **R X 90 Enter**. **F2**: `Capac`.  
6. Culori: `Cifra` negru, `Ora` albastru închis, `Minut` roșu închis, `Capac` negru. **Roughness = 0.4**.

Limbile pornesc din centru, pentru că originea a rămas acolo. `Minut` este mai lungă decât `Ora`.

**Gata când:**  
- [ ] 12 semne stau pe cerc, dintr-un singur Array  
- [ ] Două limbi de lungimi diferite arată o oră  
- [ ] Numele fișierului este `Prenume_Nume_B3_L03`  

### 5) Creează tu — ora ta
Schimbă rotirea celor două limbi, astfel încât ceasul să arate ora ta preferată. Citești ora pe ecran, din față.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Semnele stau în linie, nu în cerc | **Relative Offset** a rămas bifat | Debifează-l. Rămâne doar **Object Offset** |
| Semnele sar departe de cadran | Ai mutat `Cifra` în Object Mode, sau ai apăsat **S** pe Empty | **Ctrl + Z**. Forma se mută în Edit Mode. La Empty schimbi doar **Size** |
| Sunt 12 semne, dar cu goluri | `Centru` nu este rotit cu 30° | **R Y 30** |
| Array nu face nimic | Object Offset nu are obiectul ales | Alege `Centru` |
| Limbile nu pornesc din centru | Le-ai mutat în Object Mode | Mută forma în Edit Mode, cu **G Z** |
| Nu mai poți schimba Count | Ai apăsat **Apply** | **Ctrl + Z**. Modificatorul rămâne în listă |

---

## De făcut azi — „Ceasul de perete”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un cadran și 12 semne pe cerc, făcute cu **Array** și un Empty |
| **Complet** | Minim + două limbi de lungimi diferite și un capac în centru |

### Pasul 1 — Minim
- [ ] `Cifra` are Array, **Count = 12**  
- [ ] **Relative Offset** este oprit, **Object Offset** este `Centru`  
- [ ] `Centru` este rotit cu **30°** pe Y  

**→ Minim când:** pe ecran se citește „ceas”, fără explicații.

### Pasul 2 — Complet
- [ ] `Ora` este mai scurtă decât `Minut`  
- [ ] Ambele pornesc din centru  
- [ ] `Capac` acoperă mijlocul  

---

## Bonus ★★★ — Provocare: Ceasul cu ramă
*Doar dacă ai terminat Complet. Lucrezi pe același ceas.*

1. Selectează `Cifra`. **Shift + D**, click dreapta. **F2**: `MinutMic`.  
2. **Tab**. **S Z 0.55 Enter**. **Tab**. Semnele noi sunt mai scurte.  
3. **Shift + A → Empty → Plain Axes**. **F2**: `CentruMinut`. La iconița verde, **Size = 2**. Nu apăsa **S**.  
4. La Array-ul lui `MinutMic`: **Count = 60**, **Object Offset** = `CentruMinut`. **Relative Offset** rămâne debifat.  
5. Selectează `CentruMinut`. **R Y 6 Enter**. La fiecare a cincea poziție semnul mic cade peste semnul de oră. Semnul de oră rămâne mai lung.  
6. Copiază din nou `Cifra`. **F2**: `OraMare`. **Tab**. **S Z 1.45 Enter**. **Tab**.  
7. Încă un Empty, `CentruOra`, tot cu **Size = 2**, fără **S**. La Array: **Count = 4**, **Object Offset** = `CentruOra`. **R Y 90 Enter**. Semnele lungi cad la 12, la 3, la 6 și la 9.  
8. **Shift + A → Mesh → Torus**. **Major Radius = 1.08**, **Minor Radius = 0.05**. **R X 90 Enter**. **F2**: `Rama`. Shade Smooth. Culoare închisă.  
9. Încă un Torus: **Major Radius = 0.16**, **Minor Radius = 0.025**. **R X 90 Enter**. **Tab**, vedere din față (**1**), **Alt + Z**, **B** pe jumătatea de jos, **X → Vertices**. **Tab**. **G Z 1.2 Enter**. **F2**: `Carlig`.  
10. Din față, citești ora pe ecran. Dacă nu se citește, rotești `Ora` și `Minut` cu **R Y**.

- [ ] Semnele de minut sunt scurte și dese, iar la 12, 3, 6 și 9 iese câte un semn mai lung  
- [ ] Rama înconjoară discul, iar cârligul stă sus  
- [ ] Cele 12 semne, limbile și capacul au rămas  
- [ ] Din față, ora se citește pe ecran  

---

## Recapitulare pe scurt
1. **Array** repetă un obiect.  
2. Pentru un cerc, originea rămâne în centru, iar forma se mută în Edit Mode.  
3. **Relative Offset** se oprește. **Object Offset** folosește un Empty.  
4. 12 semne înseamnă **Count = 12** și Empty rotit cu **30°**.  
5. **Apply** nu se apasă.

## Mai departe *(opțional)*
Privește un ceas de perete și spune câte lungimi de semne are: mici, de oră și de sfert.

## Quiz scurt
- Ce face Array?  
- De ce mutăm semnul în Edit Mode?  
- Ce obiect rotești ca să așezi semnele pe cerc?  
- De ce oprim Relative Offset?

## Temă
Alege un ceas rotund din casă (de perete, deșteptător sau de mână) și **refă-l în Blender**, cu **Array**.
- În Blender faci mai întâi o machetă simplă: cadranul și locul pieselor care se repetă.  
- Construiește-l: un disc și un Array în jurul centrului, cu un Empty.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L03_Tema.blend`.
