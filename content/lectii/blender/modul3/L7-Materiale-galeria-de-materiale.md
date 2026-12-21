# LECȚIA 7 — Ochelarii
### Sticlă
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Sticla** lasă lumina să treacă prin obiect. Azi faci **ochelari**: două rame, două lentile și brațele prinse de ele. Lentila nu este albă. Are **Transmission Weight**.  
> Proiect: **„Ochelarii”** · `Prenume_Nume_B3_L07.blend`

---

## Ce facem azi
La finalul orei ai o pereche de ochelari. Ramele, podul și brațele sunt plastic. Lentilele sunt sticlă. Ca să vezi sticla, treci viewport-ul în **Material Preview** (tasta **Z**). Modificatorul Mirror rămâne în listă. Nu apeși **Apply**.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L6: curbă, Bevel Object, Radius |
| 10–35 | Ramele, cu Mirror |
| 35–70 | Lentilele de sticlă |
| 70–95 | Podul și brațele |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Transmission Weight = 1** | Obiectul lasă lumina să treacă | lentila |
| **Roughness** mic | Suprafața rămâne lucioasă | 0.05 la sticlă |
| **IOR** | Cât de tare se îndoaie lumina | 1.5 pentru sticlă |
| **Z → Material Preview** | Arată materialul în viewport | fără el, sticla pare plastic |
| *Recap:* **Mirror** | Dublează jumătatea | a doua ramă și al doilea braț |

Originea obiectului rămâne în centrul scenei. Forma se mută în **Edit Mode**, ca la ceas. Altfel Mirror o dublează peste ea însăși.

---

## Pas cu pas

![Schița ochelarilor, văzuți din față: ramă, lentilă, pod și braț](/blender/ochelari-m3-l7-schita.png)

### 1) Ramele
1. **File → New → General**. Șterge cubul cu **X**.  
2. **Shift + A → Mesh → Torus**. **Major Radius = 0.45**, **Minor Radius = 0.04**. **R X 90 Enter**. **F2**: `Rama`.  
3. **Tab**. **G X −0.55 Enter**. **Tab**. Punctul portocaliu rămâne în centru. Rama stă în stânga.  
4. **Modifiers → Add Modifier → Generate → Mirror**. Axa **X** este bifată. Apare rama din dreapta.  
5. Click dreapta → **Shade Smooth**. Material negru, **Roughness = 0.35**. **Transmission Weight** rămâne **0**.

**Încearcă tu — ramele (4 min)**  
- [ ] Sunt două rame, cu un gol între ele  
- [ ] Originea este în centru, nu în rama stângă  
- [ ] Ai încercat **G X** în Object Mode, ramele se strâng greșit. **Ctrl + Z**  

### 2) Lentilele de sticlă
1. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 0.4**, **Depth = 0.03**. **R X 90 Enter**. **F2**: `Lentila`.  
2. **Tab**. **G X −0.55 Enter**. **Tab**.  
3. **Mirror**, axa **X**.  
4. Material nou. Numele lui: `Sticla`. **Base Color** aproape alb, cu puțin albastru. **Transmission Weight = 1**. **Roughness = 0.05**. **IOR = 1.5**.  
5. **Z → Material Preview**. Prin lentilă se vede fundalul. În **Solid** lentila arată ca plasticul.

**Încearcă tu — sticla (4 min)**  
- [ ] În Material Preview lentilele sunt transparente  
- [ ] Pui **Transmission Weight** pe **0**: devin opace. Îl lași pe **1**  
- [ ] Ramele rămân negre, fără transmisie  

### 3) Podul și brațele
1. **Shift + A → Mesh → Cube**. **N**: **Dimensions X = 0.24**, **Y = 0.03**, **Z = 0.04**. **Ctrl + A → Scale**. **F2**: `Pod`. Stă în golul dintre rame. Același negru ca rama.  
2. Încă un cub. **Dimensions X = 0.05**, **Y = 0.9**, **Z = 0.04**. **Ctrl + A → Scale**. **F2**: `Brat`.  
3. **Tab**. **G X −1 Enter**. **G Y −0.45 Enter**. Un capăt atinge rama din stânga, restul merge în spate. **Tab**.  
4. **Mirror**, axa **X**. Apare și brațul drept. Același material negru.

**Gata când:**  
- [ ] Două lentile de sticlă stau în rame  
- [ ] Podul leagă ramele, brațele pornesc din marginea exterioară  
- [ ] În Material Preview se vede diferența dintre plastic și sticlă  
- [ ] Numele fișierului este `Prenume_Nume_B3_L07`  

### 4) Creează tu — nuanța ta
Fă o copie a materialului `Sticla` și schimbă puțin culoarea, spre gri sau spre verde. Pune-o pe lentile. Verifici pe ecran ce nuanță se vede.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| O singură ramă, sau două una peste alta | Ai mutat torul în Object Mode | **Ctrl + Z**. Mutarea este în Edit Mode, originea rămâne în centru |
| Lentila pare albă, ca plasticul | Ești în Solid, sau Transmission Weight este 0 | **Z → Material Preview**, **Transmission Weight = 1** |
| Sticla e mată, lăptoasă | Roughness e mare | **Roughness = 0.05** |
| Lentila iese din ramă | Raza e mai mare decât gura ramei | **Radius = 0.4**, rama are raza mare **0.45** |
| Brațul nu atinge rama | E prea spre centru sau prea în față | **G X** și **G Y** în Edit Mode |
| Nu mai poți schimba o jumătate | Ai apăsat **Apply** pe Mirror | **Ctrl + Z**. Mirror rămâne în listă |

---

## De făcut azi — „Ochelarii”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Două rame cu Mirror și două lentile cu **Transmission Weight = 1**, văzute în Material Preview |
| **Complet** | Minim + podul dintre rame și două brațe prinse de marginea exterioară |

### Pasul 1 — Minim
- [ ] `Rama` are Mirror pe X  
- [ ] `Lentila` are materialul `Sticla`  
- [ ] În Material Preview se vede prin lentile  

**→ Minim când:** pe ecran se citește „ochelari”, fără explicații.

### Pasul 2 — Complet
- [ ] `Pod` umple golul dintre rame  
- [ ] `Brat` are Mirror și atinge ramele  
- [ ] Plasticul are transmisia 0, sticla o are 1  

---

## Bonus ★★★ — Provocare: Două nuanțe și un lanț
*Doar dacă ai terminat Complet. Lucrezi pe aceeași pereche.*

1. Selectează `Lentila`. **Shift + D**, click dreapta. **F2**: `LentilaDreapta`.  
2. La `Lentila`, șterge modificatorul **Mirror** (butonul **X** de pe el). Rămâne doar lentila stângă, cu `Sticla`.  
3. La `LentilaDreapta`, șterge și acolo **Mirror**. **Tab**, **A**, **G X 1.1 Enter**, **Tab**. Lentila ajunge în rama dreaptă.  
4. Material nou pe `LentilaDreapta`: `SticlaFum`. **Base Color** gri închis. **Transmission Weight = 1**. **Roughness = 0.12**. **IOR = 1.5**. În Material Preview, una este limpede și una este fumurie.  
5. Pe ambele lentile: **Solidify**, **Thickness = 0.02**, **Offset = 0**. Marginea prinde o dungă de lumină. Dacă lentila iese din ramă, scazi **Thickness** la **0.01**.  
6. **Shift + A → Mesh → Torus**. **Major Radius = 0.08**, **Minor Radius = 0.015**. **R Y 90 Enter**. **F2**: `Inel`. **Tab**. **G X −1 Enter**. **G Y −0.9 Enter**. **Tab**. **Mirror** pe X. Inelele stau la capătul brațelor. Metal gri, **Metallic = 1**, **Roughness = 0.3**.  
7. **Shift + A → Curve → Bezier**. **F2**: `Lant`. **Tab**. Așezi un punct prin inelul stâng și pe celălalt prin inelul drept. Click dreapta → **Subdivide**. Mijlocul: **G Z −0.6 Enter**. **Tab**.  
8. La `Lant`: **Depth = 0.012**, **Resolution = 3**. Același metal. Șnurul trebuie să treacă prin ambele inele. Dacă le taie pe deasupra, muți punctele până intră în gaură.

- [ ] Lentilele sunt două obiecte, cu materiale diferite  
- [ ] Ambele au Solidify și rămân în rame  
- [ ] Lanțul trece prin cele două inele, nu atârnă în aer  
- [ ] Mirror a rămas pe rame și pe brațe, nu pe lentile  

---

## Recapitulare pe scurt
1. **Transmission Weight = 1** face sticla.  
2. **Roughness** mic o ține limpede. **IOR 1.5** este sticla obișnuită.  
3. **Material Preview** este vederea în care se vede diferența.  
4. Mirror dublează jumătatea doar dacă originea stă în centru.  
5. **Apply** nu se apasă.

## Mai departe *(opțional)*
Privește o fereastră și o lentilă de ochelari. Spune care ți se pare mai limpede și care prinde mai multă reflexie.

## Quiz scurt
- Ce câmp face obiectul transparent?  
- De ce nu se vede sticla în modul Solid?  
- Ce valoare are Roughness la lentilă?  
- De ce mutăm rama în Edit Mode?

## Temă
Alege un obiect transparent din casă, altul decât ochelarii: o lupă, un glob de lampă sau o bilă de sticlă. **Refă-l în Blender**, cu sticlă.
- În Blender faci mai întâi o machetă simplă și marchezi, cu nume în Outliner, ce este sticlă și ce este opac.  
- Pune **Transmission Weight = 1** și **Roughness** mic pe părțile de sticlă. Verifică în **Material Preview**.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L07_Tema.blend`.
