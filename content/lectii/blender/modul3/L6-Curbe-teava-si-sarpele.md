# LECȚIA 6 — Bărcuța
### Curbe
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Curba** este o linie pe care o îndoi din mânere. Azi corpul bărcii nu este un cub: o curbă dă lungimea, alta dă forma de U, iar Blender le ține împreună.  
> Proiect: **„Bărcuța”** · `Prenume_Nume_B3_L06.blend`

---

## Ce facem azi
La finalul orei ai o bărcuță cu carenă ascuțită la capete, catarg și o pânză. Dacă muți un punct de pe curbă, carena se schimbă. Nu apeși **Apply** și nu o transformi în mesh.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L5: Boolean, tăietor ascuns, fără Apply |
| 10–35 | Profilul în U |
| 35–70 | Carena de-a lungul curbei |
| 70–95 | Catarg, pânză, apă |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + A → Curve → Bezier** | O linie cu două puncte și mânere | profilul bărcii |
| **E** în Edit Mode | Adaugă un punct la capăt | mai multe coturi |
| Click dreapta → **Subdivide** | Pune un punct la mijloc | fundul lui U |
| **V → Aligned** | Mânerele rămân în linie, curba e netedă | fundul rotund |
| **Radius** | Cât de lată e curba în punctul acela | 0 închide prova |
| **Bevel → Object** | Îmbracă o curbă cu forma alteia | U-ul devine carenă |
| **Shape → 2D** | Umple o curbă închisă | pânza |

---

## Pas cu pas

![Schița bărcuței, văzută din față: carenă, catarg, pânză și apă](/blender/barcuta-m3-l6-schita.png)

### 1) Profilul în U
Profilul stă în planul de sus. Doar **X** și **Y** contează. **Z** rămâne 0.

1. **File → New → General**. Șterge cubul cu **X**.  
2. **Shift + A → Curve → Bezier**. **F2**: `Profil`. Vedere de sus (**7**).  
3. **Tab**. Mută cele două puncte: unul la stânga, unul la dreapta, ca niște margini de barcă.  
4. Selectează amândouă. Click dreapta → **Subdivide**. Punctul nou este fundul. **G Y** până coboară și curba seamănă cu un **U**, nu cu o linie.  
5. Selectează fundul. **V → Aligned**. Trage de mânere până când fundul e rotund, iar marginile rămân sus.  
6. **N**, la fiecare punct: **Z = 0**. Curba nu se închide.

**Încearcă tu — profilul (4 min)**  
- [ ] Din sus vezi un U  
- [ ] Toate punctele au **Z = 0**  
- [ ] Curba este deschisă sus  

### 2) Carena
1. **Shift + A → Curve → Bezier**. **F2**: `Carena`. Vedere din față (**1**).  
2. **Tab**. Cele două puncte sunt prova și pupa. Click dreapta → **Subdivide**.  
3. Punctul din mijloc: **G Z −0.2 Enter**. Carena se lasă la mijloc și urcă la capete.  
4. Selectează punctul din prova. În **N**, **Radius = 0**. La pupa, tot **Radius = 0**. La mijloc, **Radius = 1**.  
5. **Tab**. La datele curbei (iconița verde): **Shape → Twist Method = Z-Up**. **Resolution Preview = 16**.  
6. **Geometry → Bevel → Object** și alegi `Profil`.  
7. Mută `Profil` deoparte, cu **G**, ca să vezi barca. Poziția lui nu schimbă carena. Nu îl roti.

Capetele se subțiază până se închid. Mijlocul rămâne un U deschis.

**Încearcă tu — carena (5 min)**  
- [ ] Prova și pupa sunt ascuțite, mijlocul e lat  
- [ ] **Tab** pe `Carena`, muți mijlocul cu **G Z**, forma se schimbă. **Ctrl + Z**  
- [ ] `Profil` nu are Bevel propriu și nu este închis  

### 3) Catarg, pânză, apă
1. **Shift + A → Mesh → Cylinder**. **Vertices = 12**, **Radius = 0.04**, **Depth = 1.4**. **G Z 0.7 Enter**. **F2**: `Catarg`.  
2. **Shift + A → Curve → Bezier**. **F2**: `Panza`. **Tab**, **E** ca să ai trei puncte. **Alt + C** (sau **Curve → Toggle Cyclic**): curba se închide.  
3. Aranjează cele trei puncte într-un triunghi, lângă catarg. **Tab**.  
4. La `Panza`: **Shape → 2D**. **Geometry → Extrude = 0.02**. Pânza capătă grosime și se umple.  
5. **Shift + A → Mesh → Plane**. **S 5 Enter**. **G Z −0.35 Enter**. **F2**: `Apa`.  
6. Culori: `Carena` maro, **Roughness = 0.6**. `Catarg` maro închis. `Panza` aproape albă. `Apa` albastră, **Roughness = 0.15**.

**Gata când:**  
- [ ] Carena vine din `Carena` plus `Profil`, nu dintr-un cub  
- [ ] Pânza este o curbă închisă, umplută  
- [ ] Barca stă deasupra apei  
- [ ] Numele fișierului este `Prenume_Nume_B3_L06`  

### 4) Creează tu — forma ta
Ridică sau coboară mijlocul carenei. Verifici pe ecran dacă barca s-a făcut mai adâncă sau mai plată.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Nu apare nicio carenă | Bevel Object este gol | Alegi `Profil` |
| Carena e un tub închis | `Profil` este închis cu **Alt + C** | Îl deschizi din nou. U-ul rămâne cu gura în sus |
| U-ul stă culcat | Punctele profilului au **Z** diferit de 0 | **Z = 0** la toate, forma se desenează din sus |
| Capetele rămân late | **Radius** nu este 0 | Prova și pupa: **Radius = 0**. Mijlocul: **1** |
| Carena se răsucește | Twist Method a rămas Minimum | **Z-Up** |
| Pânza e goală, doar un contur | Curba este 3D sau nu e închisă | **2D**, apoi **Alt + C** |
| Ai pierdut curba | Ai convertit-o în mesh | **Ctrl + Z**. Curba rămâne curbă |

---

## De făcut azi — „Bărcuța”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O carenă din două curbe: drumul `Carena` și profilul `Profil`, cu capetele închise |
| **Complet** | Minim + catarg, o pânză dintr-o curbă închisă și apa |

### Pasul 1 — Minim
- [ ] `Profil` este un U deschis, desenat din sus  
- [ ] Prova și pupa au **Radius = 0**  
- [ ] Bevel Object al carenei este `Profil`  

**→ Minim când:** pe ecran se citește „barcă”, fără explicații.

### Pasul 2 — Complet
- [ ] `Panza` este 2D, închisă și are grosime  
- [ ] Catargul stă în mijloc  
- [ ] Apa este sub carenă  

---

## Bonus ★★★ — Provocare: Bărcuța cu două pânze
*Doar dacă ai terminat Complet. Lucrezi pe aceeași barcă.*

1. Copiază `Panza` cu **Shift + D**. **S 0.65 Enter**. Mută-o în fața catargului, spre prova. **F2**: `Trinchet`. Tot albă.  
2. **Shift + A → Curve → Bezier**. **F2**: `Funie`. **Tab**. Un punct îl pui în vârful catargului, pe celălalt în prova. Trage de un mâner ca funia să atârne puțin. **Tab**.  
3. La `Funie`: **Geometry → Bevel → Depth = 0.02**, **Resolution = 3**. Funia devine un șnur, nu o linie. Nu pune aici un Object.  
4. **Shift + A → Curve → Bezier**. **F2**: `Carma`. Trei puncte, **Alt + C**, **Shape → 2D**, **Extrude = 0.02**. O așezi la pupa, pe jumătate în apă. Culoare maro, ca carena.  
5. Dacă funia taie pânza, mută punctele ei. Carena, catargul și pânza mare rămân.

- [ ] Sunt două pânze, de mărimi diferite  
- [ ] Funia este o curbă îngroșată cu **Depth**, prinsă de catarg și de prova  
- [ ] Cârma este o curbă închisă, la pupa  
- [ ] `Carena` și `Profil` au rămas curbe  

---

## Recapitulare pe scurt
1. O curbă se îndoaie din puncte și din mânere.  
2. **Bevel Object** îmbracă o curbă cu forma alteia.  
3. **Radius 0** închide capătul. **Radius 1** îl lasă lat.  
4. O curbă **2D** închisă se umple. **Extrude** îi dă grosime.  
5. **Depth** îngroașă o curbă deschisă într-un șnur. Curba nu se transformă în mesh.

## Mai departe *(opțional)*
Privește o barcă, într-o poză sau la mal, și spune unde este mai lată și unde se închide.

## Quiz scurt
- Ce este un mâner de curbă?  
- Ce curbă dă forma de U și ce curbă dă lungimea?  
- Ce face Radius 0?  
- Cum se umple pânza?

## Temă
Alege o bărcuță de jucărie sau o barcă dintr-o poză și **refă-o în Blender**, cu **curbe**.
- În Blender faci mai întâi o machetă simplă: carena din lateral și pânza.  
- Construiește carena din două curbe: un drum și un profil. Pânza este o curbă închisă.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L06_Tema.blend`.
