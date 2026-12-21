# LECȚIA 2 — Scutul
### Bevel pe muchiile ascuțite
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> La cufăr ai teșit muchiile cu **Ctrl + B**, una câte una. Azi modificatorul **Bevel** le găsește singur: doar muchiile ascuțite, ca la un **scut** de metal.  
> Proiect: **„Scutul”** · `Prenume_Nume_B4_L02.blend`

---

## Ce facem azi
La finalul orei ai un scut rotund, cu o umflătură în mijloc, o cruce și o mâner pe spate. Marginile prinzătoare sunt rotunjite de modificator. Fețele mari rămân plate.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L1: Array în cerc, Empty |
| 10–30 | Discul scutului |
| 30–60 | Umflătura și crucea |
| 60–85 | Bevel după unghi |
| 85–110 | Mâner, metal, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Bevel modifier → Angle** | Teșește doar muchiile mai ascuțite decât un unghi | marginea scutului |
| **Angle = 30** | Pragul, în grade | fețele plate nu se umflă |
| **I** | Inset: o față mai mică în interior | locul crucii |
| *Recap:* **E** | Extrude | umflătura din mijloc |

---

## Pas cu pas

![Schița scutului, văzut din față: scut, umflătură și cruce](/blender/scutul-m4-l2-schita.png)

### 1) Discul
1. **File → New → General**. Șterge cubul.  
2. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 1**, **Depth = 0.08**.  
3. **R X 90 Enter**, apoi **G Z 1 Enter**. Discul stă în picioare, iar marginea de jos atinge grila.  
4. **F2**: `Scut`. Click dreapta → **Shade Auto Smooth**.

**Încearcă tu — discul (3 min)**  
- [ ] Scutul e subțire și stă pe grilă  
- [ ] Din față (**1**) se vede un disc  
- [ ] Numele este `Scut`  

### 2) Mijlocul și crucea
1. **Tab**, modul Face (**3**). Apeși **1**. Selectezi fața lată care te privește, nu marginea subțire.  
2. **I**, apoi **0.35 Enter**: apare un cerc mai mic.  
3. **E**, apoi **0.06 Enter**: umflătura iese în afară. **Tab**.  
4. Crucea e făcută din două cuburi, pentru că fața cilindrului e un singur poligon și nu se taie în brațe.  
5. Selectezi `Scut`. **Shift + S → Cursor to Selected**. **Cube**. Apare în centrul scutului. **S X 0.08**, **S Y 0.04**, **S Z 0.55**. **G Y** până stă pe umflătură, nu în metal. **F2**: `Cruce`.  
6. **Shift + D**, **R Y 90 Enter**. Brațul stă culcat, de-a latul scutului. **G Y** până se lipește și el de umflătură.  
7. Selectezi ambele cuburi, apoi `Scut` (scutul rămâne activ). **Ctrl + J**: crucea intră în scut, ca Bevel să prindă și muchiile ei.

Dacă un braț plutește în fața scutului, **G** pe axa adâncimii până intră puțin în umflătură.

**Încearcă tu — relieful (4 min)**  
- [ ] Mijlocul iese din disc  
- [ ] Crucea se citește din față  
- [ ] Spatele discului a rămas plat  

### 3) Bevel după unghi
În Object Mode, pe `Scut`:

| Pas | Cum |
|-----|-----|
| 1 | **Add Modifier → Bevel** |
| 2 | **Width = 0.015** |
| 3 | **Segments = 2** |
| 4 | **Limit Method = Angle** |
| 5 | **Angle = 30** |

Muchia discului și crucea se rotunjesc. Fața mare rămâne netedă. Dacă tot discul se umflă, Angle este prea mare: îl lași la **30**.

**Încearcă tu — muchiile (3 min)**  
- [ ] Marginea discului e rotunjită  
- [ ] Mijlocul feței nu e bombat  
- [ ] Modificatorul stă în listă, fără Apply  

### 4) Mânerul și metalul
1. Selectezi `Scut`. **Shift + S → Cursor to Selected**. **Cube**. **S X 0.12**, **S Y 0.08**, **S Z 0.35**.  
2. **G Y** până se lipește de spate, pe fața opusă crucii. **F2**: `Maner`.  
3. `Scut`: material gri-albastru. **Metallic = 1**. **Roughness = 0.3**.  
4. `Maner`: maro. **Metallic = 0**. **Roughness = 0.6**.

**Gata când:**  
- [ ] Scutul are disc, umflătură, cruce și mâner  
- [ ] Bevel are Limit Method Angle și Angle 30  
- [ ] Numele din fișier este `Prenume_Nume_B4_L02`  

### 5) Creează tu — scutul tău
Schimbă **Width** între **0.008** și **0.03** și alege o culoare de metal. Verifici pe ecran dacă muchiile sunt mai ascuțite sau mai moi.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Tot scutul e umflat | Angle e prea mare sau Limit e None | **Angle**, **30** |
| Nu se rotunjește nimic | Width e 0 sau ești în Edit Mode | Object Mode, **Width = 0.015** |
| Crucea plutește în fața discului | Cuburile nu intră în umflătură | **G** până intră puțin, apoi **Ctrl + J** |
| Mânerul plutește | Nu atinge spatele | **G** până se lipește |
| Discul e înalt ca o cutie | Depth a rămas 2 | **Depth = 0.08** |

---

## De făcut azi — „Scutul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Disc subțire, umflătură în mijloc, Bevel cu Angle 30 |
| **Complet** | Minim + cruce, mâner pe spate, metal |

### Pasul 1 — Minim
- [ ] Scutul se recunoaște din față  
- [ ] Muchiile ascuțite sunt teșite, fețele mari nu  
- [ ] Stă pe grilă  

**→ Minim când:** pe ecran se citește „scut”, fără explicații.

### Pasul 2 — Complet
- [ ] Crucea se citește pe umflătură  
- [ ] `Maner` stă pe spate  
- [ ] Metalul are Metallic 1  

---

## Bonus ★★★ — Provocare: Niturile
*Doar dacă ai terminat Complet. Lucrezi pe același scut.*

1. Selectezi `Scut`. **Shift + S → Cursor to Selected**. **Empty → Plain Axes**. **F2**: `CentruNit`.  
2. Tot cu cursorul pe scut: **UV Sphere**, **Segments = 8**, **Rings = 6**. În panoul din stânga-jos, **Radius = 0.05**. **F2**: `Nit`.  
3. **Tab**, **G X 0.75 Enter**. **G Y** până iese pe fața din față. **Tab**. Originea rămâne în centrul scutului.  
4. Array, **Count = 8**, Relative Offset oprit, Object Offset = `CentruNit`.  
5. `CentruNit`: **R Y 45 Enter**. Scutul stă în picioare, deci cercul se rotește pe Y, ca semnele de la ceas. Material galben, **Metallic = 1**, **Roughness = 0.2**.

- [ ] Sunt 8 nituri pe cerc  
- [ ] Stau pe fața scutului, nu în metal  
- [ ] Scutul și mânerul au rămas  

---

## Recapitulare pe scurt
1. Bevel cu Angle caută muchiile ascuțite.  
2. Angle 30 lasă fețele plate în pace.  
3. **I** face locul din mijloc, **E** îl scoate afară.  
4. Modificatorul rămâne în listă.  
5. Mânerul este un obiect separat, pe spate.

## Mai departe *(opțional)*
Privește o monedă și spune care muchie ar prinde Bevel cu Angle.

## Quiz scurt
- Ce face Limit Method Angle?  
- De ce Width mic, 0.015?  
- Cu ce scurtătură faci fața interioară?  
- De ce nu apăsăm Apply?

## Temă
Construiește o **monedă** cu același Bevel.
- Fișier nou. Cylinder: **Vertices = 32**, **Radius = 0.6**, **Depth = 0.04**. **G Z 0.02**. Nume: `Moneda`.  
- Fața de sus: **I 0.15**, **E 0.01**.  
- Bevel: **Width = 0.008**, **Segments = 2**, **Angle = 30**.  
- Aur: **Metallic = 1**, **Roughness = 0.25**. Salvează `Prenume_Nume_B4_L02_Tema.blend`.
