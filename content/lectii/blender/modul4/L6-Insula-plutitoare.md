# LECȚIA 6 — Insula plutitoare
### Displace
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Un plan rămâne plat. **Displace** îl umflă după un nor: ies dealuri și o vale. Azi insula e gata într-o oră: pământ, iarbă, un copac și apă dedesubt.  
> Proiect: **„Insula plutitoare”** · `Prenume_Nume_B4_L06.blend`

---

## Ce facem azi
La finalul orei ai o insulă care plutește. Relieful vine dintr-un modificator, nu din sculptură. Sub ea stă un vârf de stâncă. Copacul e pe cel mai înalt loc. Apa e un plan albastru, mai jos.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L5: Lattice pe o zonă |
| 10–40 | Planul, tăieturile, Displace |
| 40–70 | Stânca de dedesubt și iarba |
| 70–95 | Copacul |
| 95–110 | Apa, culori, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Subdivide**, Cuts **30** | Pune destule vârfuri | displace are ce muta |
| **Displace** | Mută vârfurile după o textură | dealurile |
| **Texture → Clouds** | Norul care dă forma | nu un desen de mână |
| **Strength** și **Midlevel 0.5** | Cât de înalte sunt dealurile | insula nu explodează |

---

## Pas cu pas

### 1) Relieful
1. **File → New → General**. Șterge cubul. Șterge și lumina dacă vrei scena curată; o poți lăsa.  
2. **Plane**. **S 3 Enter**. **Ctrl + A → Scale**. **Tab**. Click dreapta → **Subdivide**. **Number of Cuts = 30**. **Tab**. **F2**: `Sol`.  
3. **Add Modifier → Displace**. **Strength = 0.45**. **Midlevel = 0.5**.  
4. La **Texture** apeși **New**. Treci la tabul de textură (tabla de șah). **Type = Clouds**. **Size = 0.55**.  
5. Click dreapta pe `Sol` → **Shade Smooth**.

Din lateral vezi dealuri. Dacă solul e aproape plat, Strength e prea mic. Dacă un vârf sare foarte sus, îl cobori spre **0.3**.

**Încearcă tu — dealurile (4 min)**  
- [ ] Planul are multe pătrate, nu unul singur  
- [ ] Se văd denivelări  
- [ ] Displace e în listă, fără Apply  

### 2) Stânca și iarba
1. **Cone**: **Vertices = 8**, **Radius 1 = 1.4**, **Radius 2 = 0.15**, **Depth = 1.6**.  
2. **R X 180**: vârful privește în jos. **G Z −0.3**, ca baza lată să intre puțin în sol. **F2**: `Stanca`.  
3. `Sol`: material verde închis. **Roughness = 0.85**.  
4. `Stanca`: gri-maro. **Roughness = 0.9**.

**Încearcă tu — plutirea (3 min)**  
- [ ] Stânca iese sub insulă, cu vârful în jos  
- [ ] Baza stâncii intră în sol, nu lasă un gol  
- [ ] Din față insula arată că plutește  

### 3) Copacul
1. **Cylinder**: **Vertices = 8**, **Radius = 0.12**, **Depth = 0.7**. Îl pui pe cel mai înalt deal, cu baza în pământ. **F2**: `Trunchi`. Maro.  
2. **Cone**: **Radius 1 = 0.45**, **Depth = 0.9**, **Vertices = 8**. Deasupra trunchiului. **F2**: `Coroana`. Verde mai deschis decât solul.  
3. **Shift + D** pe coroană, **G Z 0.35**, **S 0.75**: a doua coroană, mai mică. **F2**: `Varf`.

Dacă piciorul copacului plutește, **G Z** în jos până intră în deal.

### 4) Apa
1. **Plane**, **S 8**. **G Z −1.3**. **F2**: `Apa`.  
2. Material albastru. **Roughness = 0.05**.  
3. Insula rămâne deasupra apei. Stânca poate atinge apa cu vârful.

**Gata când:**  
- [ ] Solul are dealuri din Displace, Clouds  
- [ ] Copacul stă pe un deal, stânca atârnă dedesubt  
- [ ] Numele din fișier este `Prenume_Nume_B4_L06`  

### 5) Creează tu — insula ta
Schimbă **Size** la nori între **0.3** și **0.9** și spune dacă dealurile sunt mai multe sau mai line. Copacul rămâne pe un vârf.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Solul rămâne plat | Ai uitat Subdivide, sau Strength e 0 | Cuts **30**, Strength **0.45** |
| Un singur țep uriaș | Strength e prea mare | Îl cobori spre 0.3–0.45 |
| Textura nu se schimbă | Ești pe material, nu pe textura Displace | Tabul cu tabla de șah, Type Clouds |
| Copacul plutește | Dealul de sub el e mai jos | **G Z** până trunchiul intră în sol |
| Apa taie insula | Planul de apă e prea sus | **G Z −1.3** și verifici din lateral |

---

## De făcut azi — „Insula plutitoare”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Sol cu 30 de tăieturi, Displace Clouds, stâncă cu vârful în jos |
| **Complet** | Minim + copac cu două coroane pe un deal, apă dedesubt |

### Pasul 1 — Minim
- [ ] Se văd dealuri  
- [ ] Stânca atârnă sub insulă  
- [ ] Modificatorul nu e aplicat  

**→ Minim când:** pe ecran se citește „insulă plutitoare”, fără explicații.

### Pasul 2 — Complet
- [ ] Copacul stă pe un deal, nu în apă  
- [ ] Apa e mai jos decât iarba  
- [ ] Fișierul este `Prenume_Nume_B4_L06`  

---

## Bonus ★★★ — Provocare: Podul de piatră
*Doar dacă ai terminat Complet. Lucrezi pe aceeași insulă.*

1. **Cube**, **S X 0.8**, **S Y 0.18**, **S Z 0.08**. **F2**: `Pod`.  
2. Îl așezi între două dealuri, sau de pe marginea insulei spre exterior, la înălțimea ierbii.  
3. Material gri, ca stânca.  
4. Un al doilea cub mai mic, **Shift + D**, continuă podul. Ambele ating pământul la capete.

- [ ] Podul nu plutește  
- [ ] Copacul și apa au rămas  
- [ ] Displace e tot în listă  

---

## Recapitulare pe scurt
1. Displace are nevoie de multe vârfuri.  
2. Clouds dă dealuri neregulate.  
3. Midlevel 0.5 ține solul în jurul grilei.  
4. Stânca de sub insulă arată că plutește.  
5. Copacul se așază după relief, nu înainte.

## Mai departe *(opțional)*
Privește o insulă dintr-un desen și spune unde e dealul și unde e stânca de dedesubt.

## Quiz scurt
- De ce Subdivide înainte de Displace?  
- Unde schimbi norul în Clouds?  
- Ce face Strength?  
- De ce vârful conului-stâncă privește în jos?

## Temă
Construiește un **deal** simplu, același Displace, fără apă.
- Fișier nou. Plane, **S 2**, **Ctrl + A → Scale**, Subdivide **Cuts = 20**. Displace Strength **0.3**, Midlevel **0.5**, Clouds Size **0.7**. Nume: `Deal`.  
- Un singur copac: cilindru și un con. Verde și maro.  
- Salvează `Prenume_Nume_B4_L06_Tema.blend`.
