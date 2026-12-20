# LECȚIA 1 — Gogoașa
### Subdivision Surface
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Subdivision Surface** rotunjește o formă făcută din puține fețe. Azi pornești de la un inel colțuros și îl transformi într-o **gogoașă** netedă, cu glazură deasupra.  
> Proiect: **„Gogoașa”** · `Prenume_Nume_B3_L01.blend`

---

## Ce facem azi
La finalul orei ai o gogoașă pe o farfurie. Inelul pornește cu puține segmente, ca să vezi colțurile. **Ctrl + 2** îl rotunjește. Glazura este același inel, tăiat pe jumătate și pus deasupra. Modificatorul rămâne în listă: nu apeși **Apply**, ca să poți reveni la forma simplă.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap Modul 2: Edit Mode, Extrude, Loop Cut |
| 10–35 | Torus cu puține segmente |
| 35–70 | Subdivision Surface |
| 70–95 | Glazura |
| 95–110 | Farfurie, culori, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + A → Mesh → Torus** | Adaugă un inel | aluatul gogoșii |
| **Major Segments** și **Minor Segments** | Câte bucăți are inelul | 12 și 8, ca să se vadă colțurile |
| **Ctrl + 2** | Subdivision Surface, nivelul 2 | inelul devine neted |
| **Shade Smooth** | Ascunde trecerea dintre fețe | gogoașa nu mai e fațetată |
| *Recap:* **Shift + D** | Copiază obiectul | glazura pornește din gogoașă |

---

## Pas cu pas

### 1) Inelul colțuros
1. **File → New → General**. Selectează cubul și apasă **X**.  
2. **Shift + A → Mesh → Torus**. În panoul din stânga-jos: **Major Radius = 1**, **Minor Radius = 0.35**, **Major Segments = 12**, **Minor Segments = 8**.  
3. **G Z 0.35 Enter**: inelul stă pe grilă, nu o taie.  
4. **F2**: numele `Gogoasa`.  
5. Privește din față (**1**). Inelul are colțuri. Așa trebuie, înainte de modificator.

**Încearcă tu — inelul (3 min)**  
- [ ] Inelul are 12 segmente mari și 8 mici  
- [ ] Stă pe grilă, cu numele `Gogoasa`  
- [ ] Din față se văd colțurile  

### 2) Subdivision Surface
În **Object Mode**, cu gogoașa selectată:

| Pas | Cum |
|-----|-----|
| 1 | **Ctrl + 2** |
| 2 | În dreapta, la modificatori, apare **Subdivision** |
| 3 | **Levels Viewport = 2**. **Render = 2** |
| 4 | Click dreapta → **Shade Smooth** |

Colțurile dispar. Inelul arată ca o gogoașă. Dacă intri cu **Tab** în Edit Mode, vezi din nou rețeaua rară: aceea este cușca. Forma netedă o vezi în Object Mode.

> Nu apăsa **Apply** pe modificator. Dacă o faci, rețeaua devine foarte deasă și nu mai poți lucra ușor pe ea.

**Încearcă tu — rotunjirea (4 min)**  
- [ ] În Object Mode gogoașa este netedă  
- [ ] În Edit Mode vezi încă puține fețe  
- [ ] Ai încercat **Ctrl + 1**: forma e mai colțuroasă. Revii cu **Ctrl + 2**  

### 3) Glazura
1. Object Mode. **Shift + D**, apoi **click dreapta**: copia stă în același loc.  
2. **F2**: `Glazura`.  
3. **Tab**, modul **Face** (tasta **3**), apoi **Alt + Z** ca să vezi și prin obiect.  
4. Vedere din față (**1**). **B** și selectezi fețele din **jumătatea de jos**. **X → Faces**.  
5. **Tab**. **G Z 0.08 Enter**: glazura se așază pe partea de sus a gogoșii.  
6. Click dreapta → **Shade Smooth**.

Glazura are deja Subdivision, pentru că ai copiat gogoașa după modificator.

**Încearcă tu — glazura (5 min)**  
- [ ] Glazura acoperă doar partea de sus  
- [ ] Nu plutește deasupra gogoșii și nu intră până în farfurie  
- [ ] Ai anulat cu **Ctrl + Z** și ai tăiat din nou, dacă ai șters prea multe fețe  

### 4) Farfuria și culorile
1. **Shift + A → Mesh → Plane**. **S 3 Enter**. Nume: `Farfurie`.  
2. Selectează `Gogoasa`. La materiale: **New**. **Base Color** maro. **Roughness = 0.5**.  
3. Selectează `Glazura`. **New**. **Base Color** roz. **Roughness = 0.15**.  
4. Farfuria: un material deschis, aproape alb. **Roughness = 0.4**.

**Gata când:**  
- [ ] Gogoașa e netedă și maro, glazura e roz și stă deasupra  
- [ ] Ambele au modificatorul Subdivision, fără **Apply**  
- [ ] Stau pe farfurie, cu numele `Gogoasa`, `Glazura`, `Farfurie`  

### 5) Creează tu — gogoașa ta
Schimbă grosimea inelului (**Minor Radius**, pe o copie, înainte de Subdivision) sau culoarea glazurii. Verifici pe ecran ce ai schimbat.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Inelul e deja neted, înainte de **Ctrl + 2** | Segmentele sunt prea multe | **Major Segments = 12**, **Minor Segments = 8** |
| **Ctrl + 2** nu schimbă nimic | Ești în Edit Mode | **Tab**, apoi **Ctrl + 2** |
| Forma rămâne colțuroasă | Lipsește Shade Smooth | Click dreapta → **Shade Smooth** |
| Glazura e o gogoașă întreagă | Nu ai șters jumătatea de jos | **X → Faces** pe fețele de jos |
| Glazura plutește | E prea sus | **G Z** în jos, puțin |
| Fișierul se mișcă greu | Ai apăsat **Apply** | **Ctrl + Z**. Modificatorul rămâne în listă |

---

## De făcut azi — „Gogoașa”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un torus cu 12 și 8 segmente, **Ctrl + 2**, Shade Smooth, pe o farfurie |
| **Complet** | Minim + glazură roz, tăiată pe jumătate, așezată deasupra |

### Pasul 1 — Minim
- [ ] Inelul pornește colțuros  
- [ ] După **Ctrl + 2** este neted  
- [ ] Stă pe farfurie  

**→ Minim când:** pe ecran se citește „gogoașă”, fără explicații.

### Pasul 2 — Complet
- [ ] `Glazura` acoperă doar partea de sus  
- [ ] Culorile sunt diferite: aluat maro, glazură roz  
- [ ] Numele din fișier este `Prenume_Nume_B3_L01`  

---

## Bonus ★★★ — Provocare: Glazura care picură
*Doar dacă ai terminat Complet. Lucrezi pe aceeași gogoașă.*

1. Selectează `Glazura`, **Tab**, modul Face.  
2. Alege **4 fețe** de pe marginea de jos a glazurii, din locuri diferite.  
3. **E**, apoi **Z −0.12 Enter**: patru picături. **Tab**, Shade Smooth.  
4. **Shift + A → Mesh → Cylinder**. **Vertices = 6**, **Radius = 0.03**, **Depth = 0.12**.  
5. **R X 70 Enter**. Mută cilindrul pe glazură. **Shift + D** de încă **5** ori și împrăștie-le pe glazură. Culori diferite. Numele încep cu `Bomboa`.

- [ ] Picăturile sunt ale glazurii, nu obiecte separate  
- [ ] Bomboanele stau pe glazură, nu în aer  
- [ ] Gogoașa, glazura și farfuria au rămas  

---

## Recapitulare pe scurt
1. Torus cu puține segmente arată colțurile.  
2. **Ctrl + 2** pune Subdivision la nivelul 2.  
3. **Shade Smooth** face suprafața continuă.  
4. Glazura este o copie tăiată pe jumătate.  
5. **Apply** nu se apasă: modificatorul rămâne în listă.

## Mai departe *(opțional)*
Privește o gogoașă adevărată și spune unde este glazura mai groasă.

## Quiz scurt
- Ce scurtătură pune Subdivision la nivelul 2?  
- De ce folosim puține segmente la început?  
- Ce face Shade Smooth?  
- De ce nu apăsăm Apply?

## Temă
Construiește un **covrig**: tot un inel, tot cu Subdivision.
- Fișier nou. Torus: **Major Radius = 1**, **Minor Radius = 0.28**, **Major Segments = 12**, **Minor Segments = 8**. **G Z 0.28**. **Ctrl + 2**, Shade Smooth.  
- **S X 1.3 Enter**: inelul devine oval.  
- **Shift + D**, **R Z 60 Enter**, **S 0.85 Enter**: al doilea inel se încrucișează cu primul.  
- Un singur material maro. Nume: `Covrig` și `Covrig2`.  
- Salvează `Prenume_Nume_B3_L01_Tema.blend`.
