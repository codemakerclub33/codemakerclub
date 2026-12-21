# LECȚIA 3 — Sabia
### Mirror
**Modulul 4 · Proiecte 3D complete**  
**Code Maker Club · Blender Creator**

> Modelezi o singură jumătate. **Mirror** o oglindește și lipește mijlocul. Azi jumătatea este o **sabie**: lamă, gardă și mâner.  
> Proiect: **„Sabia”** · `Prenume_Nume_B4_L03.blend`

---

## Ce facem azi
La finalul orei ai o sabie dreaptă, simetrică. Lama pornește dintr-un cub tăiat pe jumătate. Gardă și mânerul stau pe aceeași axă. Muchiile lamei sunt teșite.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L2: Bevel cu Angle |
| 10–40 | Jumătatea lamei și Mirror |
| 40–70 | Vârful, garda, mânerul |
| 70–95 | Bevel pe lamă |
| 95–110 | Metal, piele, nume |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Mirror**, axa **X** | Oglindește peste mijloc | lama are două tăișuri |
| **Clipping** | Nu lasă vârfurile să treacă de mijloc | cusătura rămâne închisă |
| **Merge** | Lipește vârfurile de pe axă | lama nu are gaură la mijloc |
| *Recap:* **Bevel Angle** | Teșește muchiile ascuțite | tăișul |

---

## Pas cu pas

![Schița sabiei, văzută din față: vârf, lamă, gardă, mâner și pom](/blender/sabia-m4-l3-schita.png)

### 1) Jumătatea
1. **File → New → General**. Șterge cubul. **Shift + A → Mesh → Cube**. **F2**: `Lama`.  
2. Vedere din față (**1**). **Tab**. **Ctrl + R**. Linia galbenă desparte stânga de dreapta. Click, apoi **Enter**, fără să o muți din mijloc.  
3. Modul Vertex (**1**). **B** pe vârfurile din stânga, cele cu X mai mic decât 0. **X → Vertices**.  
4. Tăietura rămâne pe X = 0. Selectezi fața din dreapta. **G X −0.85 Enter**: fața vine de la X = 1 la X = 0.15. Mijlocul nu se mută. Lama are grosime.  
5. **Tab**. **Add Modifier → Mirror**. Axă **X**. Bifezi **Clipping** și **Merge**.

Din față, lama arată întreagă. În Edit Mode lucrezi doar pe jumătatea din dreapta. Cealaltă se desenează singură.

**Încearcă tu — oglinda (4 min)**  
- [ ] În Edit Mode vezi o jumătate  
- [ ] În Object Mode lama arată întreagă  
- [ ] Clipping și Merge sunt bifate  

### 2) Lama, garda, mânerul
1. `Lama`, **Tab**. **S Z 1.4 Enter**, **S Y 0.2 Enter**. Nu scala pe X: mijlocul ar pleca de pe oglindă. Lama e lungă și subțire.  
2. Selectezi fața de sus (Z mare). **E Z 0.35 Enter**, apoi **S 0.2 Enter**: vârful se îngustează.  
3. **Tab**. Bevel modifier: **Width = 0.01**, **Segments = 2**, **Limit Method = Angle**, **Angle = 30**. Îl lași sub Mirror.  
4. Garda: **Cube**, **S X 0.7**, **S Y 0.1**, **S Z 0.08**. **G Z −1.4 Enter**. Dacă nu atinge baza, o lipești cu **G Z**. **F2**: `Garda`.  
5. Mâner: **Cylinder**, **Vertices = 12**, **Radius = 0.06**, **Depth = 0.45**. Îl pui sub gardă, pe axa Z. **F2**: `Maner`.  
6. Pom: **UV Sphere**, **S 0.08**, la capătul mânerului. **F2**: `Pom`.

Dacă garda nu atinge lama, nu schimbi cifrele la întâmplare: o muți cu **G Z** până se lipește.

**Încearcă tu — piesele (5 min)**  
- [ ] Vârful e mai îngust decât baza  
- [ ] Garda, mânerul și pomul sunt pe aceeași linie  
- [ ] Nimic nu plutește între piese  

### 3) Culorile
1. `Lama` și `Garda`: gri deschis. **Metallic = 1**. **Roughness = 0.2**.  
2. `Maner`: maro. **Roughness = 0.7**.  
3. `Pom`: auriu. **Metallic = 1**. **Roughness = 0.25**.

**Gata când:**  
- [ ] Sabia e simetrică și are vârf, gardă, mâner, pom  
- [ ] Mirror are Clipping și Merge  
- [ ] Numele din fișier este `Prenume_Nume_B4_L03`  

### 4) Creează tu — sabia ta
Lungește vârful cu încă un **E Z** sau schimbă lățimea gărzii. Verifici pe ecran ce e diferit. Mirror rămâne pornit.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Se văd două jumătăți cu gol la mijloc | Tăietura nu e pe X = 0, sau ai scalat pe X | **Ctrl + R** pe mijloc. Nu apeși **S X**. Merge rămâne bifat |
| Oglinda nu apare | Ești în Edit Mode și privești doar jumătatea | **Tab**. Object Mode arată sabia întreagă |
| Vârfurile sar peste mijloc | Clipping e oprit | Bifezi **Clipping** |
| Lama e un cub | Nu ai scalat Z și Y | **S Z 1.4**, **S Y 0.2**, fără **S X** |
| Garda plutește | Z nu cade pe baza lamei | **G Z** până se atinge |

---

## De făcut azi — „Sabia”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Lamă din jumătate, cu Mirror pe X, Clipping și Merge |
| **Complet** | Minim + vârf îngust, gardă, mâner, pom, Bevel pe lamă |

### Pasul 1 — Minim
- [ ] Lucrezi pe o jumătate, vezi două  
- [ ] Mijlocul e lipit  
- [ ] Lama e lungă și subțire  

**→ Minim când:** pe ecran se citește „sabie”, fără explicații.

### Pasul 2 — Complet
- [ ] Vârful, garda, mânerul și pomul sunt pe axă  
- [ ] Metal pe lamă, piele pe mâner  
- [ ] Fișierul este `Prenume_Nume_B4_L03`  

---

## Bonus ★★★ — Provocare: Șanțul lamei
*Doar dacă ai terminat Complet. Lucrezi pe aceeași sabie.*

1. `Lama`, **Tab**, modul Face. Pe jumătatea ta, selectezi două fețe din mijlocul lamei, una sub alta.  
2. **I 0.02 Enter**, apoi **E −0.01 Enter**: un șanț. Mirror îl copiază pe cealaltă față.  
3. **Tab**. Bevel rămâne. Șanțul se citește din lateral (**3**).

- [ ] Șanțul e pe ambele fețe ale lamei  
- [ ] Nu străpunge lama  
- [ ] Garda și mânerul au rămas  

---

## Recapitulare pe scurt
1. **Ctrl + R** lasă tăietura pe mijloc. Jumătatea din stânga se șterge.  
2. Mirror pe X desenează cealaltă parte.  
3. Clipping și Merge închid cusătura.  
4. Vârful se face cu Extrude și Scale.  
5. Bevel stă sub Mirror, fără Apply.

## Mai departe *(opțional)*
Privește o sabie de jucărie și spune care piese sunt simetrice.

## Quiz scurt
- De ce modelezi o singură jumătate?  
- Ce fac Clipping și Merge?  
- Pe ce axă stă Mirror la sabia asta?  
- Cum îngustezi vârful?

## Temă
Construiește un **pumnal**, aceeași oglindă, mai scurt.
- Fișier nou. Cub tăiat la fel: **Ctrl + R** pe mijloc, ștergi stânga, **G X −0.85** pe fața din dreapta. Mirror X, Clipping, Merge.  
- **S Z 0.8**, **S Y 0.12**. Fără **S X**. Vârf: **E Z 0.2**, **S 0.2**. Nume: `Pumnal`.  
- Garda mai scurtă și un cilindru-mâner. Fără pom. Metal pe lamă, maro pe mâner.  
- Salvează `Prenume_Nume_B4_L03_Tema.blend`.
