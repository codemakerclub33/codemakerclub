# LECȚIA 9 — Castelul
### Duplicat legat
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> **Shift + D** face o copie independentă. **Alt + D** face un duplicat legat: schimbi un turn și se schimbă și celălalt. Azi castelul are două turnuri legate, o poartă și creneluri.  
> Proiect: **„Castelul”** · `Prenume_Nume_B4_L09.blend`

---

## Ce facem azi
La finalul orei ai un castel văzut noaptea. Două turnuri sunt același obiect, legat. Între ele e un zid cu poartă. În ferestre stă o lumină caldă. Cerul rămâne întunecat.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L8: crease, Ctrl + 2 |
| 10–35 | Un turn și crenelurile |
| 35–65 | Alt + D, al doilea turn |
| 65–90 | Zidul și poarta |
| 90–110 | Noapte și ferestre |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Alt + D** | Copie legată: aceeași formă în două locuri | al doilea turn |
| **Outliner**, două nume | Vezi că obiectele împart forma | `Turn` și `Turn.001` |
| **Shift + D** | Copie liberă, când vrei ceva diferit | zidul nu e un turn |
| *Recap:* **World 0.05** | Noaptea din lecția focului | ferestrele rămân lumina |

---

## Pas cu pas

![Schița castelului, văzut din față: turn, crenel, zid, poartă și fereastră](/blender/castelul-m4-l9-schita.png)

### 1) Turnul
1. **File → New → General**. Șterge cubul și lumina implicită.  
2. **Cylinder**: **Vertices = 12**, **Radius = 0.6**, **Depth = 2.2**. **G Z 1.1**. **F2**: `Turn`.  
3. **Empty → Plain Axes**. **G Z 2.2 Enter**. **F2**: `CentruTurn`. Stă pe axa turnului, la vârf.  
4. **Cube**. **G Z 2.2 Enter**. **S 0.12**. **Ctrl + A → Scale**. **F2**: `Crenel`. Originea lui stă lângă Empty.  
5. **Tab**, **G X 0.45 Enter**, **Tab**. Crenelul iese pe marginea de sus. Originea rămâne pe axă.  
6. Array pe `Crenel`: **Count = 8**, Relative Offset oprit, Object Offset = `CentruTurn`. **R Z 45** pe Empty.  
7. Material piatră gri. **Roughness = 0.85**, pe turn și pe crenel.

**Încearcă tu — turnul (4 min)**  
- [ ] Turnul stă pe grilă  
- [ ] 8 creneluri stau în cerc, pe vârful turnului  
- [ ] Nu plutesc lângă turn, în lateralul scenei  

### 2) Al doilea turn
1. Selectezi `CentruTurn`. **Alt + D**, **G X 2.4 Enter**. **F2**: `CentruTurn2`. Rotația de 45° vine odată cu el.  
2. Selectezi `Turn` și `Crenel`. **Alt + D**, **G X 2.4 Enter**.  
3. În Outliner apar `Turn.001` și `Crenel.001`.  
4. Selectezi `Crenel.001`. La Array, Object Offset îl treci de pe `CentruTurn` pe `CentruTurn2`. Crenelurile stau acum pe turnul din dreapta.  
5. Proba: selectezi `Turn`, **Tab**, **S X 1.1**, **Tab**. Se îngroașă ambele turnuri. **Ctrl + Z**: le lași egale. Proba a arătat că sunt legate.

**Încearcă tu — legătura (4 min)**  
- [ ] Sunt două turnuri  
- [ ] O schimbare pe primul turn se vede și la al doilea  
- [ ] Crenelurile stau pe fiecare turn  

### 3) Zidul și poarta
1. **Cube**. **S X 0.7**, **S Y 0.18**, **S Z 0.8**. **G X 1.2 Enter**, **G Z 0.8 Enter**: stă între turnuri, cu baza pe grilă. **F2**: `Zid`. E un cub nou, deci nu e legat de turn.  
2. Poarta: **Cube**, **S X 0.35**, **S Y 0.25**, **S Z 0.45**. **G X 1.2 Enter**, **G Z 0.45 Enter**. **F2**: `Gaura`. Baza ei stă pe grilă și trece prin zid.  
3. Selectezi `Zid`, **Add Modifier → Boolean**, **Difference**, Object = `Gaura`.  
4. Pe `Gaura`, în Outliner: stingi ochiul și iconița de cameră. **H** o ascunde doar în viewport. La **F12** cubul ar mai apărea.

Dacă zidul dispare, Boolean e pe Intersect. Îl pui pe **Difference**.

### 4) Ferestrele și noaptea
1. World: albastru închis, **Strength = 0.05**.  
2. **Cube** mic, **S 0.12**, **S Z 0.18**, pe fața unui turn. **F2**: `Fereastra`. Emission portocaliu, **Strength = 4**.  
3. **Alt + D**, **G Z 0.4**: a doua fereastră pe același turn.  
4. Încă un **Alt + D** pe celălalt turn.  
5. **Point**, portocaliu, **Power = 40**, în poartă. **F2**: `LuminaPortii`.  
6. **Z → Rendered**. Ferestrele se văd. Zidul nu e zi.

**Gata când:**  
- [ ] Două turnuri legate cu Alt + D, creneluri pe amândouă  
- [ ] Zid cu poartă Boolean  
- [ ] Numele din fișier este `Prenume_Nume_B4_L09`  

### 5) Creează tu — castelul tău
Adaugă încă o fereastră cu **Alt + D** sau schimbă înălțimea turnului. Pentru că sunt legate, măsori o dată. Numeri pe ecran câte ferestre luminoase se văd.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Al doilea turn nu se schimbă odată cu primul | Ai folosit Shift + D | **Ctrl + Z**, apoi **Alt + D** |
| Crenelurile stau între turnuri | Empty-ul a rămas la primul | Empty propriu pe fiecare turn, rotit 45° |
| Zidul dispare | Boolean Intersect sau gaura nu atinge zidul | Difference. Gaura intră în zid |
| Poarta e un cub vizibil | Tăietorul încă se randează | În Outliner stingi ochiul și camera la `Gaura` |
| Scena e zi | World Strength 1 | **0.05**, lumina implicită ștearsă |

---

## De făcut azi — „Castelul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un turn cu 8 creneluri și al doilea turn făcut cu Alt + D |
| **Complet** | Minim + zid, poartă Boolean, două ferestre Emission, noapte |

### Pasul 1 — Minim
- [ ] Două turnuri, aceeași formă  
- [ ] Crenelurile stau pe vârf  
- [ ] O modificare pe unul se vede la amândoi  

**→ Minim când:** pe ecran se citește „castel”, fără explicații.

### Pasul 2 — Complet
- [ ] Zidul dintre turnuri are o poartă goală  
- [ ] În Rendered, ferestrele sunt aprinse și cerul e noapte  
- [ ] Fișierul este `Prenume_Nume_B4_L09`  

---

## Bonus ★★★ — Provocare: Steagul
*Doar dacă ai terminat Complet. Lucrezi pe același castel.*

1. **Cylinder** subțire: **Radius = 0.03**, **Depth = 0.8**. Pe crenelul din față al unui turn. **F2**: `Catarg`.  
2. **Plane**, **S 0.2**. **R X 90**. Lângă catarg, sus. **F2**: `Steag`. Roșu.  
3. Selectezi `Steag`, apoi `Catarg`. **Ctrl + P**.  
4. **Alt + D** pe catarg și pe steag, **G X 2.4**, pe al doilea turn. Steagurile sunt legate: schimbi culoarea unuia, se schimbă și celălalt.

- [ ] Fiecare turn are un steag  
- [ ] Steagul atinge catargul  
- [ ] Porțile și ferestrele au rămas  

---

## Recapitulare pe scurt
1. Alt + D leagă forma. Shift + D o desparte.  
2. Crenelurile folosesc Array în cerc, ca pietrele de la coroană.  
3. Fiecare turn are Empty-ul lui.  
4. Boolean Difference sapă poarta. Tăietorul se ascunde.  
5. Ferestrele sunt Emission, World rămâne noapte.

## Mai departe *(opțional)*
Spune două piese din castel care merită Alt + D și una care trebuie să rămână unică.

## Quiz scurt
- Prin ce diferă Alt + D de Shift + D?  
- De ce fiecare turn are propriul Empty?  
- Ce operație Boolean sapă poarta?  
- De ce ascunzi cubul-gaură?

## Temă
Construiește un **turn de veghe**: un singur turn, aceleași creneluri.
- Fișier nou. Cylinder **Radius = 0.5**, **Depth = 2.6**, **Vertices = 12**. **G Z 1.3**.  
- 6 creneluri. Empty și cubul au originea pe axa turnului, la vârf. În Edit Mode muți cubul spre margine. Array, doar Object Offset, **R Z 60**.  
- O fereastră Emission. World **0.05**. Fără al doilea turn.  
- Salvează `Prenume_Nume_B4_L09_Tema.blend`.
