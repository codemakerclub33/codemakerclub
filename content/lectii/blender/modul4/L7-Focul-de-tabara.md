# LECȚIA 7 — Focul de tabără
### Lumea, noaptea
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Lanterna aprindea un colț. Azi noaptea vine din **World**: cerul e slab și albastru închis, iar focul e singura lumină caldă.  
> Proiect: **„Focul de tabără”** · `Prenume_Nume_B4_L07.blend`

---

## Ce facem azi
La finalul orei ai un foc văzut noaptea: pietre în cerc, trei bușteni, flăcări care strălucesc și o lumină portocalie. În Rendered, iarba din jur rămâne întunecată.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L6: Displace, copacul pe deal |
| 10–30 | Noaptea din World |
| 30–60 | Pietre și bușteni |
| 60–85 | Flăcări și lumina Point |
| 85–110 | Rendered, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **World → Strength** | Cât de tare e lumina cerului | noaptea, 0.05 |
| **World → Color** | Culoarea cerului | albastru închis |
| **Emission** pe flacără | Obiectul se vede și pe întuneric | conul portocaliu |
| *Recap:* **Point**, Power | Lumina care cade pe pietre | pata caldă din jurul focului |

---

## Pas cu pas

### 1) Noaptea
1. **File → New → General**. Șterge cubul. Șterge lumina care vine cu fișierul.  
2. **World** (globul roșu). **Color**: albastru foarte închis. **Strength = 0.05**.  
3. **Z** → **Rendered**. Ecranul e aproape negru. Așa trebuie, înainte de foc.  
4. **Plane**, **S 4**. **F2**: `Pamant`. Maro închis. **Roughness = 0.9**.

**Încearcă tu — noaptea (3 min)**  
- [ ] În Rendered, fără alte lumini, scena e întunecată  
- [ ] Strength este 0.05, nu 1  
- [ ] Pământul e pe grilă  

### 2) Pietrele și buștenii
1. **Empty → Plain Axes**, în origine. **F2**: `Centru`.  
2. **UV Sphere**, **Segments = 8**, **Rings = 6**. În panoul din stânga-jos, **Radius = 0.18**. **F2**: `Piatra`. Originea rămâne lângă `Centru`.  
3. **Tab**, **G X 0.55 Enter**, **G Z 0.18 Enter**, **Tab**. Piatra stă pe pământ, pe cerc. Originea nu se mută.  
4. Array pe `Piatra`: **Count = 8**, Relative Offset oprit, Object Offset = `Centru`. **R Z 45** pe Empty.  
5. **Cylinder**, **Vertices = 6**, **Radius = 0.08**, **Depth = 0.7**. **R Y 90**, **R Z 20**. Îl pui în mijlocul cercului, puțin ridicat. **F2**: `Bustean`. Maro.  
6. **Shift + D** de două ori. Rotești copiile cu **R Z 60** și **R Z −60**, ca buștenii să se încrucișeze.

**Încearcă tu — vatra (4 min)**  
- [ ] 8 pietre stau în cerc, pe pământ  
- [ ] 3 bușteni se încrucișează în mijloc  
- [ ] Nu ies din cercul de pietre  

### 3) Flacăra și lumina
1. **Cone**, **Vertices = 8**, **Radius 1 = 0.12**, **Depth = 0.45**. Deasupra buștenilor. **F2**: `Flacara`.  
2. **Shift + D**, **S 0.7**, **G Z 0.15**. **F2**: `Flacara2`.  
3. Material pe `Flacara`: **Surface = Emission**. **Color** portocaliu. **Strength = 4**.  
4. `Flacara2`: Emission galben, **Strength = 6**.  
5. **Shift + A → Light → Point**. În mijlocul flăcărilor. **Color** portocaliu. **Power = 80**. **F2**: `Jar`.  
6. **Z → Rendered**. Pietrele și buștenii se citesc. Iarba de la marginea planului rămâne închisă. Dacă toată scena e zi, cobori Power. Dacă focul nu se vede, urci Power până la **120**, nu mai mult.

**Gata când:**  
- [ ] World este noapte, focul este lumina  
- [ ] Două flăcări au Emission  
- [ ] Numele din fișier este `Prenume_Nume_B4_L07`  

### 4) Creează tu — focul tău
Schimbă Power între **40** și **120** și alege valoarea la care vezi pietrele, iar colțurile pământului rămân întunecate. Verifici pe ecran dacă e prea zi sau prea beznă.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Scena e ziua | World Strength a rămas 1, sau lumina implicită e în scenă | Strength **0.05**. Ștergi lumina veche |
| Flacăra e neagră în Rendered | Materialul e Principled, nu Emission | Surface = **Emission** |
| Pietrele fac un șir | Relative Offset e bifat | Doar Object Offset, Empty rotit 45° |
| Buștenii plutesc | Sunt prea sus | **G Z** până ating pământul |
| Tot planul e portocaliu | Power e prea mare | Îl cobori spre 80 |

---

## De făcut azi — „Focul de tabără”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | World 0.05, pietre în cerc, un buștean, o flacără Emission și un Point |
| **Complet** | Minim + încă doi bușteni încrucișați și a doua flacără |

### Pasul 1 — Minim
- [ ] În Rendered e noapte  
- [ ] Focul luminează pietrele  
- [ ] Flacăra se vede și ea, nu doar lumina  

**→ Minim când:** pe ecran se citește „foc de tabără”, fără explicații.

### Pasul 2 — Complet
- [ ] Trei bușteni și opt pietre  
- [ ] Două flăcări, portocaliu și galben  
- [ ] Fișierul este `Prenume_Nume_B4_L07`  

---

## Bonus ★★★ — Provocare: Scânteia
*Doar dacă ai terminat Complet. Lucrezi pe același foc.*

1. **UV Sphere**, **S 0.03**. **F2**: `Scanteie`. Emission galben, **Strength = 8**.  
2. **G Z 0.7**, deasupra flăcării.  
3. **Shift + D** de încă **4** ori. Le împrăștii cu **G** în sus și în lateral, toate deasupra focului.  
4. În Rendered se văd puncte mici. Nu mărești World.

- [ ] Scânteile sunt deasupra flăcării, nu în pământ  
- [ ] Noaptea rămâne noapte  
- [ ] Pietrele rămân în cerc  

---

## Recapitulare pe scurt
1. World Strength mic înseamnă noapte.  
2. Emission face flacăra vizibilă.  
3. Point pune lumina pe pietre și pe bușteni.  
4. Power se oprește când colțurile rămân întunecate.  
5. Cercul de pietre e Array cu Empty, ca la coroană.

## Mai departe *(opțional)*
Stinge lumina din cameră și spune ce obiect din casă joacă rolul focului.

## Quiz scurt
- Unde setezi noaptea?  
- Prin ce diferă Emission de un material portocaliu obișnuit?  
- De ce ștergi lumina care vine cu fișierul nou?  
- Ce vezi dacă Power e prea mare?

## Temă
Construiește o **lumânare** în aceeași noapte.
- Fișier nou. World Strength **0.05**, albastru închis. Ștergi lumina implicită.  
- Cylinder mâner: **Radius = 0.08**, **Depth = 0.4**, alb-gălbui. **G Z 0.2**.  
- Cone mic deasupra, Emission galben, Strength **5**. Point portocaliu, Power **30**.  
- Nume: `Lumanare`, `Flacara`, `Lumina`. Salvează `Prenume_Nume_B4_L07_Tema.blend`.
