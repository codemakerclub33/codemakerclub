# LECȚIA 8 — Dragonul
### Crease
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Subdivision rotunjește tot. **Crease** ține o muchie ascuțită: aripa rămâne aripă, nu o minge. Azi dragonul e întreg: cap, corp, aripi, coadă.  
> Proiect: **„Dragonul”** · `Prenume_Nume_B4_L08.blend`

---

## Ce facem azi
La finalul orei ai un dragon mic, dintr-o singură jumătate oglindită. Corpul e neted. Muchia aripii rămâne tăioasă, pentru că are crease 1. Stă pe grilă, cu coada în spate.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L7: World, Emission, Point |
| 10–40 | Corpul, cu Mirror |
| 40–70 | Aripa și crease |
| 70–95 | Subdivision și capul |
| 95–110 | Culori, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + E**, apoi **1** | Crease: muchia nu se rotunjește | marginea aripii |
| **Shift + E**, apoi **0** | Anulează crease | muchia intră la loc în forma moale |
| **Ctrl + 2** | Subdivision, nivelul 2 | corpul devine neted |
| *Recap:* **Mirror X** | Jumătatea face dragonul întreg | o aripă desenată, două văzute |

---

## Pas cu pas

### 1) Corpul
1. **File → New → General**. Șterge cubul.  
2. **Cube**. **F2**: `Dragon`. Vedere din față (**1**). **Tab**. Ca la sabie: **Ctrl + R** pe mijloc, ștergi vârfurile din stânga. Fața din dreapta: **G X −0.85**. Mijlocul rămâne pe X = 0.  
3. **Tab**. Mirror **X**, Clipping, Merge.  
4. **S Y 0.6**, **S Z 0.7**, **S X 0.8**. **Ctrl + A → Scale**.  
5. **Tab**. Fața din față, spre −Y: **E Y −0.35**, **S 0.7**: gâtul. Încă o dată **E Y −0.25**, **S 0.6**: capul.  
6. Fața de sus a capului: **E Z 0.12** pentru o creastă mică.  
7. Fața din spate: **E Y 0.5**, **S 0.4**: coada. Încă **E Y 0.35**, **S 0.5**. **Tab**. **G Z** până burta atinge grila.

**Încearcă tu — silueta (4 min)**  
- [ ] Din lateral se văd cap, corp și coadă  
- [ ] În Object Mode dragonul e întreg, deși lucrezi pe jumătate  
- [ ] Burta e deasupra grilei sau o atinge  

### 2) Aripa
1. Tot în Edit Mode, pe jumătatea ta. Selectezi fața de deasupra corpului, spre umăr.  
2. **E Z 0.05**, apoi **E X 0.7**: aripa iese în lateral. **S Z 0.15**: o subțiezi.  
3. Muchia din spatele aripii (spre coadă): o selectezi. **Shift + E**, tastezi **1**, **Enter**. Muchia devine roz, semn că are crease.  
4. Muchia din față a aripii: **Shift + E**, **0.4**, **Enter**. Rămâne mai moale decât spatele.  
5. **Tab**. **Ctrl + 2**. Click dreapta → **Shade Smooth**.

Corpul se rotunjește. Muchia roz a aripii rămâne colț. Dacă toată aripa e o picătură, crease a rămas 0: o selectezi din nou și pui **1**.

**Încearcă tu — aripa (4 min)**  
- [ ] Sunt două aripi  
- [ ] Marginea din spate e mai ascuțită decât corpul  
- [ ] În Edit Mode, muchia cu crease e marcată  

### 3) Culorile
1. Un material verde. **Roughness = 0.45**.  
2. **Tab**, selectezi fețele burții (cele de jos). **+** la materiale, un material nou crem. **Assign**.  
3. Ochii: două sfere mici, **S 0.05**, galbene, pe cap. **F2**: `Ochi`. Le legi de dragon: selectezi ochii, apoi `Dragon`, **Ctrl + P**.

Dacă Assign nu schimbă nimic, fața nu era selectată. O selectezi și apeși Assign din nou.

**Gata când:**  
- [ ] Dragonul are cap, corp, două aripi și coadă  
- [ ] Muchia aripii are crease 1, corpul are Ctrl + 2  
- [ ] Numele din fișier este `Prenume_Nume_B4_L08`  

### 4) Creează tu — dragonul tău
Mai extrudezi coada o dată sau schimbi crease între **0.6** și **1**. Verifici pe ecran dacă aripa e mai ascuțită sau mai moale.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Aripa e o minge | Crease e 0 | **Shift + E**, **1** pe muchia din spate |
| Doar o aripă | Mirror e oprit | Mirror pe X |
| Crease nu se vede după Ctrl + 2 | Ai apăsat Apply pe Subdivision | **Ctrl + Z**. Modificatorul rămâne |
| Burta are aceeași culoare | Ai uitat Assign | Selectezi fețele, al doilea material, **Assign** |
| Dragonul e pe jumătate îngropat | E prea jos | **G Z** până burta atinge grila |

---

## De făcut azi — „Dragonul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Corp cu Mirror, două aripi, Ctrl + 2, crease 1 pe muchia aripii |
| **Complet** | Minim + coadă, creastă, burtă de altă culoare, ochi |

### Pasul 1 — Minim
- [ ] Din lateral se recunoaște un dragon  
- [ ] Corpul e neted, muchia aripii e ascuțită  
- [ ] E simetric  

**→ Minim când:** pe ecran se citește „dragon”, fără explicații.

### Pasul 2 — Complet
- [ ] Coada și creasta sunt extrudate  
- [ ] Burta e crem, spatele e verde  
- [ ] Fișierul este `Prenume_Nume_B4_L08`  

---

## Bonus ★★★ — Provocare: Ghearele
*Doar dacă ai terminat Complet. Lucrezi pe același dragon.*

1. **Cone**, **Vertices = 6**, **Radius 1 = 0.03**, **Depth = 0.1**. **F2**: `Gheara`.  
2. Îl pui la capătul aripii sau sub burtă, ca o gheară care atinge grila. **R** până vârful privește în jos.  
3. **Shift + D** de încă două ori pe aceeași labă.  
4. Pentru laba cealaltă te bazezi pe Mirror doar dacă ghearele sunt în același obiect. Aici sunt obiecte separate: le copiezi și le muți pe partea cealaltă cu **G X** și semnul schimbat.  
5. Le legi de `Dragon` cu **Ctrl + P**.

- [ ] Ghearele ating grila sau laba  
- [ ] Aripa își păstrează muchia ascuțită  
- [ ] Ochii rămân pe cap  

---

## Recapitulare pe scurt
1. Mirror face a doua aripă.  
2. Ctrl + 2 înmoaie corpul.  
3. Shift + E, 1 ține muchia tare.  
4. Shift + E, 0 o lasă moale.  
5. Al doilea material ajunge pe față doar cu Assign.

## Mai departe *(opțional)*
Arată cu degetul, pe o jucărie, o muchie care ar avea crease și una care ar rămâne moale.

## Quiz scurt
- Ce face crease 1 când ai Subdivision?  
- Cum revii la o muchie moale?  
- De ce lucrezi pe jumătate?  
- Cum pui a doua culoare doar pe burtă?

## Temă
Construiește o **coadă de dragon** separată, ca să exersezi crease.
- Fișier nou. Cub, **S X 0.3**, **S Y 0.8**, **S Z 0.2**. Extruzezi fața din față de trei ori, de fiecare dată **S 0.7**. Nume: `Coada`.  
- Muchiile de sus: **Shift + E**, **1**. Apoi **Ctrl + 2** și Shade Smooth.  
- Verde. Salvează `Prenume_Nume_B4_L08_Tema.blend`.
