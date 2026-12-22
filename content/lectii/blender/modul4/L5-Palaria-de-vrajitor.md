# LECȚIA 5 — Pălăria de vrăjitor
### Lattice
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Un con rămâne drept. **Lattice** îi îndoaie vârful, fără să muți fiecare vârf. Azi pălăria de vrăjitor are bor, bandă și un vârf aplecat.  
> Proiect: **„Pălăria de vrăjitor”** · `Prenume_Nume_B4_L05.blend`

---

## Ce facem azi
La finalul orei ai o pălărie violet, cu bor lat, bandă de aur și vârful îndoit într-o parte. Îndoirea stă într-o cușcă. Muți un punct din cușcă și vârful se mută.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L4: Ctrl + P, Outliner |
| 10–35 | Conul și borul |
| 35–70 | Lattice pe vârf |
| 70–95 | Banda și steaua |
| 95–110 | Culori, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + A → Lattice** | O cușcă de puncte care deformează | vârful pălăriei |
| **Modifier → Lattice** | Leagă obiectul de cușcă | conul urmează punctele |
| **Resolution U V W = 3** | Câte puncte are cușca | destule ca să îndoi doar vârful |
| *Recap:* **Ctrl + P** | Steaua urmează pălăria | se mișcă împreună |

---

## Pas cu pas

![Schița pălăriei de vrăjitor, văzută din față: pălărie, bor, bandă, vârf și stea](/blender/palaria-m4-l5-schita.png)

### 1) Conul și borul
1. **File → New → General**. Șterge cubul.  
2. **Shift + A → Mesh → Cone**. **Vertices = 24**, **Radius 1 = 0.7**, **Radius 2 = 0.04**, **Depth = 1.8**.  
3. **G Z 0.9 Enter**. **F2**: `Palaria`. Click dreapta → **Shade Smooth**.  
4. **Cylinder**: **Vertices = 32**, **Radius = 1.15**, **Depth = 0.06**. **G Z 0.03**. **F2**: `Bor`.  
5. Bevel pe `Bor`: **Width = 0.01**, **Segments = 2**, **Angle = 30**.

**Încearcă tu — forma (3 min)**  
- [ ] Conul stă cu baza pe bor  
- [ ] Borul e mai lat decât baza conului  
- [ ] Din lateral se vede o pălărie dreaptă  

### 2) Vârful îndoit
1. **Shift + A → Lattice**. **F2**: `Cusca`.  
2. În datele lattice (iconița portocalie de grilă): **Resolution U = 3**, **V = 3**, **W = 3**.  
3. **S X 0.5**, **S Y 0.5**, **S Z 0.7**. **G Z 1.7**: cușca acoperă treimea de sus a conului, nu borul. **Ctrl + A → Scale**.  
4. Selectezi `Palaria`. **Add Modifier → Lattice**. La **Object** alegi `Cusca`.  
5. Selectezi `Cusca`, **Tab**. Selectezi punctele din partea de sus. **G X 0.45 Enter**. **Tab**.

Vârful conului se apleacă. Borul rămâne pe grilă. Dacă se îndoaie toată pălăria, cușca e prea mare: o scalezi mai mic pe Z și o urci.

**Încearcă tu — îndoirea (4 min)**  
- [ ] Doar vârful e aplecat  
- [ ] Borul a rămas orizontal  
- [ ] Modificatorul Lattice e pe `Palaria`, fără Apply  

### 3) Banda și steaua
1. **Torus**: **Major Radius = 0.55**, **Minor Radius = 0.06**. **G Z 0.35**, ca să încingă conul deasupra borului. **F2**: `Banda`. Dacă rămâne prea larg sau prea îngust, **S** până atinge conul.  
2. **UV Sphere**, **S 0.08**, pe vârful aplecat. **F2**: `Stea`.  
3. Selectezi `Stea`, apoi `Palaria`. **Ctrl + P → Object**.

**Gata când:**  
- [ ] Pălăria are bor, bandă și vârf aplecat  
- [ ] Cușca acoperă doar vârful  
- [ ] Numele din fișier este `Prenume_Nume_B4_L05`  

### 4) Culorile
1. `Palaria` și `Bor`: violet. **Roughness = 0.45**.  
2. `Banda`: auriu. **Metallic = 1**. **Roughness = 0.25**.  
3. `Stea`: galben. **Roughness = 0.3**.

### 5) Creează tu — pălăria ta
Mută punctele de sus ale cuștii și pe **Y**, nu doar pe X. Steaua e legată de pălărie, nu de vârful deformat: dacă rămâne în urmă, o lipești din nou cu **G**. Verifici pe ecran în ce parte cade vârful.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Conul nu se îndoaie | Modifierul nu are Object | Lattice → Object = `Cusca` |
| Se îndoaie și borul | Cușca e prea joasă sau prea mare | `Cusca` doar pe treimea de sus |
| Cușca se vede în poză | Lattice nu e de randat, dar e selectat mare | Îl lași; la randare lattice-ul nu apare ca suprafață |
| Steaua rămâne în aer când muți pălăria | Nu are parent | **Ctrl + P** către `Palaria` |
| Steaua nu urmează vârful când muți cușca | Parentul ține obiectul, nu vârful îndoit | O lipești la loc cu **G**, pe vârful nou |
| Banda plutește în jurul conului | Raza e prea mare | **S** până atinge conul |

---

## De făcut azi — „Pălăria de vrăjitor”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Con pe un bor, cu vârful îndoit de Lattice |
| **Complet** | Minim + bandă de aur, stea pe vârf, legată de pălărie |

### Pasul 1 — Minim
- [ ] Pălăria se recunoaște din lateral  
- [ ] Vârful e aplecat, borul e drept  
- [ ] Cușca nu acoperă borul  

**→ Minim când:** pe ecran se citește „pălărie de vrăjitor”, fără explicații.

### Pasul 2 — Complet
- [ ] Banda atinge conul  
- [ ] Steaua e pe vârf și e copilul pălăriei  
- [ ] Fișierul este `Prenume_Nume_B4_L05`  

---

## Bonus ★★★ — Provocare: Steluțe pe bor
*Doar dacă ai terminat Complet. Lucrezi pe aceeași pălărie.*

1. **Cylinder**, **Vertices = 5**, **Radius = 0.05**, **Depth = 0.02**. **F2**: `Steluta`. O lipești de bor.  
2. Empty în centrul borului. **F2**: `CentruBor`.  
3. Array pe `Steluta`: **Count = 6**, Relative Offset oprit, Object Offset = `CentruBor`.  
4. `CentruBor`: **R Z 60**. Material galben.

- [ ] 6 steluțe stau pe bor  
- [ ] Vârful rămâne aplecat  
- [ ] Steaua din creștet a rămas  

---

## Recapitulare pe scurt
1. Lattice este o cușcă, nu o pălărie.  
2. Modifierul de pe con spune care cușcă îl îndoaie.  
3. Cușca acoperă doar zona pe care vrei să o schimbi.  
4. Muți punctele cuștii, nu vârfurile conului.  
5. Steaua e copilul pălăriei.

## Mai departe *(opțional)*
Caută o pălărie cu vârful căzut și spune unde ai pune cușca.

## Quiz scurt
- Ce obiect deformează, conul sau lattice-ul?  
- De ce Resolution 3, nu 2?  
- Ce se întâmplă dacă cușca acoperă tot conul?  
- Cum legi steaua de pălărie?

## Temă
Construiește o **pălărie de petrecere**: con drept, fără lattice.
- Fișier nou. Cone: **Radius 1 = 0.45**, **Radius 2 = 0.02**, **Depth = 1.2**, **Vertices = 16**. **G Z 0.6**. Nume: `Petrecere`.  
- O bandă subțire, torus, la bază. Fără bor lat și fără cușcă.  
- Dungi: două materiale, sau un singur material viu. Salvează `Prenume_Nume_B4_L05_Tema.blend`.
