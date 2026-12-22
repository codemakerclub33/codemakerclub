# LECȚIA 4 — Cavalerul
### Părinte
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Personajul se termină azi, într-o singură oră: corp, cap, coif, brațe. **Ctrl + P** lipește coiful de cap. Muți capul, coiful vine după el.  
> Proiect: **„Cavalerul”** · `Prenume_Nume_B4_L04.blend`

---

## Ce facem azi
La finalul orei ai un cavaler din forme simple, simetric, cu coif și o sabie scurtă în mână. Coiful este copilul capului. Culorile despart armura de haină.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L3: Mirror, Clipping, Merge |
| 10–40 | Corp și cap, cu Mirror |
| 40–70 | Coif, parent, sabie scurtă |
| 70–95 | O mână ridicată |
| 95–110 | Culori, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Ctrl + P → Object** | Obiectul ales primul urmează obiectul activ | coiful urmează capul |
| **Alt + P → Clear Parent** | Desface legătura | dacă ai legat piesa greșită |
| **Outliner** | Lista obiectelor, arată cine e copil | Coif sub Cap |
| *Recap:* **Mirror pe X** | O jumătate de corp | brațul stâng apare singur |

---

## Pas cu pas

![Schița cavalerului, văzut din față: corp, cap, coif, braț, picior, sabie și gardă](/blender/cavalerul-m4-l4-schita.png)

### 1) Corpul
1. **File → New → General**. Șterge cubul.  
2. **Cube**. **F2**: `Corp`. Vedere din față (**1**). **Tab**. Ca la sabie: **Ctrl + R** pe mijloc, ștergi vârfurile din stânga. Fața din dreapta: **G X −0.85**. Mijlocul rămâne pe X = 0.  
3. **Tab**. Mirror pe **X**, **Clipping**, **Merge**.  
4. **S Z 1.4**, **S X 0.7**, **S Y 0.45**. **Ctrl + A → Scale**.  
5. **Tab**. Extruzezi fața de jos într-un picior: **E Z −0.7**. Fața laterală într-un braț: **E X 0.15**, apoi **E Z −0.55**. Mirror face și celălalt picior și celălalt braț. **Tab**.  
6. **G Z** până tălpile ating grila. **UV Sphere**, **S 0.35**, pe gât. **F2**: `Cap`.

**Încearcă tu — corpul (5 min)**  
- [ ] Două picioare și două brațe, dintr-o singură jumătate  
- [ ] Tălpile ating grila  
- [ ] Capul stă pe trunchi, nu în el  

### 2) Coiful și sabia
1. **Shift + D** pe `Cap`, click dreapta. **S 1.08**. **F2**: `Coif`.  
2. **Tab** pe `Coif`, modul Face. Ștergi fețele din jumătatea din față-jos, ca să rămână o vizieră deschisă. **Tab**. **Shade Smooth**.  
3. Selectezi **întâi** `Coif`, apoi `Cap` (capul rămâne portocaliu deschis, activ). **Ctrl + P → Object**.  
4. În Outliner, `Coif` stă sub `Cap`. Muți `Cap` cu **G**: coiful îl urmează. **Ctrl + Z** până revine pe gât.  
5. Sabia scurtă: un cub **S X 0.04**, **S Y 0.04**, **S Z 0.45**, lipit de un braț. **F2**: `Sabie`. Un cub mic, **S 0.08**, la mâner. **F2**: `Garda`.

**Încearcă tu — parent (4 min)**  
- [ ] În Outliner, Coif este copilul lui Cap  
- [ ] Coiful acoperă capul și are o deschidere  
- [ ] Sabia atinge mâna, nu plutește  

### 3) Brațul ridicat
1. `Corp`, **Tab**, modul Face. Selectezi fețele brațului din dreapta (cele pe care le-ai extrudat tu).  
2. Selectezi muchia umărului. **Shift + S → Cursor to Selected**.  
3. **.** (punct) → **3D Cursor**. **R Y −70 Enter**. Dacă brațul nu se ridică, continui cu **R Y** până urcă.  
4. **.** → **Median Point** la loc. **Tab**.  
5. Dacă sabia a rămas jos, o muți cu **G** în mâna ridicată și o rotești cu **R** ca să stea în lungul brațului.

**Gata când:**  
- [ ] Cavalerul are corp, cap, coif, două picioare, două brațe și o sabie  
- [ ] Coiful e copilul capului  
- [ ] Numele din fișier este `Prenume_Nume_B4_L04`  

### 4) Culorile
1. `Corp`: albastru închis. **Roughness = 0.5**.  
2. `Cap`: piersică. **Roughness = 0.6**.  
3. `Coif` și `Sabie`: gri. **Metallic = 1**. **Roughness = 0.25**.  
4. `Garda`: auriu. **Metallic = 1**.

### 5) Creează tu — cavalerul tău
Schimbă culoarea hainei sau cât de sus stă brațul. Verifici pe ecran ce ai schimbat. Coiful rămâne copilul capului.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Se mișcă doar jumătate de corp | Mirror e oprit sau ai șters axa greșită | Mirror **X**, Merge, Clipping |
| Coiful nu urmează capul | Parentul e invers | Întâi Coif, apoi Cap, **Ctrl + P** |
| Brațul se rotește din burtă | Pivotul e Median, nu cursorul | Cursor pe umăr, apoi **.** → 3D Cursor |
| Picioarele intră în grilă | Trunchiul e prea jos | **G Z** până tălpile ating grila |
| Două coifuri | Ai dat Shift + D și ai uitat de copie | Ștergi copia în plus |

---

## De făcut azi — „Cavalerul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Corp cu Mirror, cap, coif legat cu Ctrl + P |
| **Complet** | Minim + un braț ridicat, sabie în mână, culori de armură și haină |

### Pasul 1 — Minim
- [ ] Cavalerul stă pe grilă și e simetric  
- [ ] Coiful e copilul capului  
- [ ] Capul se vede prin vizieră  

**→ Minim când:** pe ecran se citește „cavaler”, fără explicații.

### Pasul 2 — Complet
- [ ] Un braț e ridicat, celălalt atârnă  
- [ ] Sabia stă în mâna ridicată  
- [ ] Fișierul este `Prenume_Nume_B4_L04`  

---

## Bonus ★★★ — Provocare: Pana de pe coif
*Doar dacă ai terminat Complet. Lucrezi pe același cavaler.*

1. **Cone**, **Radius 1 = 0.04**, **Depth = 0.35**, **Vertices = 6**. **R X 70**. Îl pui în creștet. **F2**: `Pana`.  
2. Selectezi `Pana`, apoi `Coif`. **Ctrl + P → Object**.  
3. Material roșu. Muți `Cap`: pana și coiful vin împreună.

- [ ] Pana e copilul coifului, coiful e copilul capului  
- [ ] Pana atinge coiful  
- [ ] Brațul și sabia au rămas  

---

## Recapitulare pe scurt
1. Corpul se modelează pe jumătate, cu Mirror.  
2. Întâi copilul, apoi părintele, **Ctrl + P**.  
3. Outliner arată legătura.  
4. Brațul se rotește în jurul umărului, cu cursorul pus acolo.  
5. **Alt + P** desface o legătură greșită.

## Mai departe *(opțional)*
Spune trei piese de pe cavaler care trebuie să se miște împreună.

## Quiz scurt
- În ce ordine selectezi la Ctrl + P?  
- Unde vezi că Coif este copil?  
- De ce pui cursorul pe umăr?  
- Ce face Alt + P?

## Temă
Construiește un **robot** cu același parent.
- Fișier nou. Cub-trunchi, fără Mirror. Două cilindri-picioare, două cilindri-brațe.  
- Cap: un cub mai mic. Antenă: un cilindru subțire. Antena e copilul capului (**Ctrl + P**).  
- Nume: `Trunchi`, `Cap`, `Antena`. Mută capul: antena îl urmează.  
- Salvează `Prenume_Nume_B4_L04_Tema.blend`.
