# LECȚIA 1 — Coroana
### Array în cerc
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> La ceas, Array a repetat semnele pe o linie. Azi un **Empty** rotește repetiția: opt pietre stau în cerc pe o **coroană**.  
> Proiect: **„Coroana”** · `Prenume_Nume_B4_L01.blend`

---

## Ce facem azi
La finalul orei ai o coroană de aur, cu o bandă rotunjită și opt pietre verzi, așezate egal. Pietrele sunt un singur con, copiat de modificator. Rotiți Empty-ul și se mișcă toate.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap Modul 3: Array, Bevel, materiale |
| 10–35 | Banda coroanei |
| 35–70 | O piatră și Empty-ul |
| 70–95 | Array în cerc |
| 95–110 | Aur, pietre, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + A → Empty → Plain Axes** | Un punct care nu se randează | centrul coroanei |
| **Array → Object Offset** | Repetă obiectul după rotația Empty-ului | 8 pietre în cerc |
| **Relative Offset** debifat | Oprește copierea pe linie | pietrele nu mai fug în șir |
| *Recap:* **Ctrl + B** | Rotunjește o muchie | marginea de aur |

---

## Pas cu pas

![Schița coroanei, văzută din față: bandă și piatră](/blender/coroana-m4-l1-schita.png)

### 1) Banda
1. **File → New → General**. Selectează cubul și apasă **X**.  
2. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 1**, **Depth = 0.28**.  
3. **G Z 0.14 Enter**. **F2**: `Banda`.  
4. **Tab**, modul Edge (tasta **2**). **Alt + click** pe muchia de sus. **Ctrl + B**, apoi **0.04 Enter**. Rotița: **2** segmente.  
5. La fel pe muchia de jos. **Tab**.

**Încearcă tu — banda (3 min)**  
- [ ] Banda stă pe grilă, cu numele `Banda`  
- [ ] Ambele margini sunt rotunjite  
- [ ] Din față se vede un inel, nu un disc plin  

### 2) Piatra și centrul
1. **Shift + A → Empty → Plain Axes**. **F2**: `Centru`. Rămâne în origine.  
2. **Shift + A → Mesh → Cone**. **Vertices = 8**, **Radius 1 = 0.1**, **Radius 2 = 0.04**, **Depth = 0.16**.  
3. **Tab**. **G X 1 Enter**, apoi **G Z 0.36 Enter**. **Tab**. Conul stă pe marginea de sus. Punctul portocaliu rămâne în centru, lângă `Centru`. Mutarea în Object Mode ar lua centrul după el și cercul s-ar strica.  
4. **F2**: `Piatra`.

**Încearcă tu — o piatră (3 min)**  
- [ ] `Centru` este în mijlocul benzii  
- [ ] Piatra stă pe bandă, nu în aer și nu în aur  
- [ ] Din sus (**7**) piatra este pe cerc, nu în centru  

### 3) Opt pietre
Cu `Piatra` selectată, în modificatori:

| Pas | Cum |
|-----|-----|
| 1 | **Add Modifier → Array** |
| 2 | **Count = 8** |
| 3 | Debifezi **Relative Offset** |
| 4 | Bifezi **Object Offset** și alegi `Centru` |
| 5 | Selectezi `Centru`. **R Z 45 Enter** |

45 de grade × 8 = un cerc întreg. Pietrele se așază egal. Dacă se suprapun, verifică că Relative Offset este oprit.

**Încearcă tu — cercul (4 min)**  
- [ ] Sunt 8 pietre, nu un șir  
- [ ] Distanța dintre ele este egală  
- [ ] Dacă rotești `Centru` cu **R Z**, se mișcă toate. **Ctrl + Z** înapoi la **45**  

### 4) Culorile
1. `Banda`: material nou, galben-auriu. **Metallic = 1**. **Roughness = 0.25**.  
2. `Piatra`: material nou, verde. **Metallic = 0**. **Roughness = 0.15**.  
3. Toate pietrele iau culoarea, pentru că sunt copii ale aceluiași obiect.

**Gata când:**  
- [ ] Coroana are bandă de aur și 8 pietre verzi  
- [ ] Array folosește `Centru`, fără Relative Offset  
- [ ] Numele din fișier este `Prenume_Nume_B4_L01`  

### 5) Creează tu — coroana ta
Schimbă **Count** la **6** sau **10** și rotește Empty-ul cu **360 ÷ numărul de pietre**. La 6 pietre: **R Z 60**. Numeri pe ecran câte pietre sunt.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Pietrele pleacă într-un șir | Relative Offset e bifat | Îl debifezi. Rămâne doar Object Offset |
| Toate pietrele sunt în același loc | Empty-ul nu e rotit | `Centru`: **R Z 45** |
| Pietrele stau în aer | Conul e prea sus | **Tab**, **G Z** în jos, **Tab**. Originea rămâne în centru |
| Culoarea se schimbă doar la una | Ai copiat piatra cu Shift + D | Lucrezi pe obiectul care are Array |
| Banda e un cilindru înalt | Depth a rămas mare | **Depth = 0.28**, apoi **G Z 0.14** |

---

## De făcut azi — „Coroana”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Bandă pe grilă și 8 pietre în cerc, prin Array și Empty |
| **Complet** | Minim + margini teșite, aur metalic, pietre verzi |

### Pasul 1 — Minim
- [ ] Banda este un cilindru scund  
- [ ] Pietrele sunt 8 și stau pe cerc  
- [ ] Relative Offset este oprit  

**→ Minim când:** pe ecran se citește „coroană”, fără explicații.

### Pasul 2 — Complet
- [ ] Muchiile benzii au Bevel  
- [ ] Aurul are Metallic 1, pietrele sunt verzi  
- [ ] Numele din fișier este `Prenume_Nume_B4_L01`  

---

## Bonus ★★★ — Provocare: Al doilea rând
*Doar dacă ai terminat Complet. Lucrezi pe aceeași coroană.*

1. **Shift + D** pe `Piatra`, click dreapta. **F2**: `PiatraJos`.  
2. Ștergi modificatorul Array de pe copie.  
3. **Tab**, **G Z −0.28 Enter**, **Tab**. Al doilea rând coboară pe muchia de jos. Originea rămâne lângă `Centru`.  
4. Array nou: **Count = 8**, Relative Offset oprit, Object Offset = `Centru`.  
5. Material roșu. **Roughness = 0.15**.

- [ ] Sunt două rânduri, 8 + 8  
- [ ] Rândul de jos atinge banda  
- [ ] Ambele folosesc același `Centru`  

---

## Recapitulare pe scurt
1. Empty-ul stă în centrul obiectului.  
2. Object Offset repetă după rotația Empty-ului.  
3. Relative Offset se oprește, altfel apare un șir.  
4. **360 ÷ numărul de copii** dă unghiul. La 8 copii: 45°.  
5. Culoarea se pune o dată: o iau toate copiile.

## Mai departe *(opțional)*
Numără pietrele de pe o coroană dintr-o poză și spune ce unghi ai folosi.

## Quiz scurt
- De ce debifăm Relative Offset?  
- Unde stă Empty-ul?  
- Cum afli unghiul pentru 6 pietre?  
- De ce o singură piatră are material, dar se văd opt?

## Temă
Construiește o **brățară**: același cerc, mai mic.
- Fișier nou. Cylinder: **Vertices = 24**, **Radius = 0.7**, **Depth = 0.12**. **G Z 0.06**. Nume: `Bratara`. Bevel **0.02** pe ambele muchii.  
- Empty `Centru`. Cone: **Radius 1 = 0.06**, **Depth = 0.1**. **Tab**, **G X 0.7**, **G Z 0.16**, **Tab**. Originea rămâne în centru.  
- Array **Count = 10**, doar Object Offset. Empty: **R Z 36**.  
- Aur pe bandă, albastru pe pietre. Salvează `Prenume_Nume_B4_L01_Tema.blend`.
