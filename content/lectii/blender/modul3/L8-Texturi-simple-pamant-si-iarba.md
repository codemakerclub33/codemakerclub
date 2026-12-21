# LECȚIA 8 — Acvariul
### Sticlă și apă
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> Sticla și apa se fac la fel, cu **Transmission Weight**, și se deosebesc prin **IOR**. Sticla are **1.5**. Apa are **1.33**. Azi le pui pe același acvariu: pereți de sticlă, apă înăuntru, nisip și un pește.  
> Proiect: **„Acvariul”** · `Prenume_Nume_B3_L08.blend`

---

## Ce facem azi
La finalul orei ai un acvariu deschis sus. Pereții au grosime. Apa nu dă pe dinafară și nu ajunge până la buză. Peștele stă în apă, nu în aer. Vezi diferența în **Material Preview**. Solidify rămâne în listă. Nu apeși **Apply**.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L7: Transmission Weight, IOR 1.5, Material Preview |
| 10–35 | Vasul de sticlă |
| 35–70 | Apa |
| 70–95 | Nisipul și peștele |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **IOR = 1.33** | Lumina se îndoaie ca în apă | cubul din interior |
| **IOR = 1.5** | Lumina se îndoaie ca în sticlă | pereții |
| **Solidify**, **Offset −1** | Grosimea crește spre interior | pereții nu îngroașă vasul pe dinafară |
| *Recap:* **Transmission Weight = 1** | Obiectul lasă lumina să treacă | și sticla, și apa |
| *Recap:* **Z → Material Preview** | Arată cele două materiale | în Solid par la fel |

---

## Pas cu pas

![Schița acvariului, văzut din față: acvariu, apă, nisip, pește, coadă și ochi](/blender/acvariu-m3-l8-schita.png)

### 1) Vasul
1. **File → New → General**. Cubul rămâne.  
2. **N**: **Dimensions X = 2**, **Y = 1**, **Z = 1.2**. **Location Z = 0.6**. **Ctrl + A → Scale**. **F2**: `Acvariu`.  
3. **Tab**, modul **Face** (**3**). Selectează fața de sus. **X → Faces**. **Tab**.  
4. **Solidify**, **Thickness = 0.04**, **Offset = −1**.  
5. Material `Sticla`. **Transmission Weight = 1**. **Roughness = 0.02**. **IOR = 1.5**. **Base Color** aproape alb.  
6. **Z → Material Preview**.

**Încearcă tu — vasul (4 min)**  
- [ ] Lipsește doar capacul, fundul a rămas  
- [ ] Grosimea se vede spre interior  
- [ ] În Material Preview pereții sunt limpezi  

### 2) Apa
1. **Shift + A → Mesh → Cube**. **Dimensions X = 1.84**, **Y = 0.84**, **Z = 0.7**. **Location Z = 0.51**. **Ctrl + A → Scale**. **F2**: `Apa`.  
2. Material nou, `Apa`. **Transmission Weight = 1**. **Roughness = 0.02**. **IOR = 1.33**. **Base Color** albastru deschis.  
3. Din față (**1**): apa stă pe fund, mai jos decât buza. Între apă și sticlă rămâne un spațiu subțire, ca să nu se lipească fețele.

**Încearcă tu — apa (4 min)**  
- [ ] Din lateral, linia apei este sub buză  
- [ ] Schimbi **IOR** la **1.5**: apa arată ca sticla. Îl lași la **1.33**  
- [ ] Apa nu iese prin pereți  

### 3) Nisipul și peștele
1. **Shift + A → Mesh → Cube**. **Dimensions X = 1.84**, **Y = 0.84**, **Z = 0.12**. **Location Z = 0.1**. **Ctrl + A → Scale**. **F2**: `Nisip`. Galben spre maro, **Roughness = 0.85**, **Transmission Weight = 0**.  
2. **Shift + A → Mesh → UV Sphere**. **S X 0.22 Enter**, **S Y 0.1 Enter**, **S Z 0.1 Enter**. **Ctrl + A → Scale**. **G Z 0.45 Enter**. **F2**: `Peste`.  
3. **Shift + A → Mesh → Cone**. **Radius 1 = 0.08**, **Depth = 0.12**. **R Y 90 Enter**. Mută-l la coada peștelui, cu **G**. **F2**: `Coada`.  
4. O sferă mică, **Radius = 0.025**, pe cap. **F2**: `Ochi`. Neagră.  
5. Peștele și coada: portocaliu, **Roughness = 0.4**. Din față, corpul este în întregime în cubul de apă.

**Gata când:**  
- [ ] Vasul are IOR **1.5**, apa are IOR **1.33**  
- [ ] Nisipul este opac și stă pe fund  
- [ ] Peștele nu iese din apă și nu trece prin sticlă  
- [ ] Numele fișierului este `Prenume_Nume_B3_L08`  

### 4) Creează tu — peștele tău
Rotește peștele cu **R Z** sau mută-l în apă. Verifici pe ecran încotro înoată. Dacă iese din apă, îl aduci înapoi.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Vasul nu are grosime | Lipsește Solidify sau Thickness este 0 | **Thickness = 0.04**, **Offset = −1** |
| Apa și sticla arată la fel | Ambele au IOR 1.5, sau ești în Solid | Apa: **IOR = 1.33**. **Material Preview** |
| Apa trece prin pereți | Cubul de apă e prea lat | **X = 1.84**, **Y = 0.84** |
| Apa dă pe dinafară pe sus | Location Z e prea mare | **Z = 0.51**, înălțimea **0.7** |
| Peștele plutește deasupra apei | E prea sus | **G Z** până intră în cubul albastru |
| Fețe negre pe vas | Normalele sunt inversate | **Alt + N → Recalculate Outside** |
| Nu mai poți schimba grosimea | Ai apăsat **Apply** | **Ctrl + Z** |

---

## De făcut azi — „Acvariul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un vas de sticlă, deschis sus, și apă cu **IOR 1.33**, sub buză |
| **Complet** | Minim + nisip opac pe fund și un pește în apă |

### Pasul 1 — Minim
- [ ] `Acvariu` are Solidify spre interior și IOR **1.5**  
- [ ] `Apa` are IOR **1.33** și nu iese din vas  
- [ ] Diferența se vede în Material Preview  

**→ Minim când:** pe ecran se citește „acvariu”, fără explicații.

### Pasul 2 — Complet
- [ ] `Nisip` este opac  
- [ ] `Peste`, `Coada` și `Ochi` sunt în apă  
- [ ] Nicio piesă nu trece prin sticlă  

---

## Bonus ★★★ — Provocare: Borcanul din apă
*Doar dacă ai terminat Complet. Lucrezi în același acvariu.*

1. Alt pește, construit din nou. **UV Sphere**, **S X 0.28 Enter**, **S Y 0.06 Enter**, **S Z 0.08 Enter**. **Ctrl + A → Scale**. **G X −0.45 Enter**, **G Z 0.55 Enter**. **F2**: `Peste2`. Galben.  
2. Coada lui: **Cone**, **Radius 1 = 0.12**, **Depth = 0.18**. **R Y −90 Enter**. O lipești de corpul plat. **F2**: `Coada2`. Mai mare decât coada primului pește.  
3. Borcanul: **Cylinder**, **Vertices = 24**, **Radius = 0.18**, **Depth = 0.35**. **G X 0.45 Enter**, **G Z 0.34 Enter**. **F2**: `Borcan`. **Tab**, ștergi fața de sus. **Tab**. **Solidify**, **Thickness = 0.02**, **Offset = −1**. Materialul `Sticla`, **IOR = 1.5**.  
4. Aerul din borcan: un cilindru, **Radius = 0.14**, **Depth = 0.26**. **G X 0.45 Enter**, **G Z 0.32 Enter**. **F2**: `Aer`. **Transmission Weight = 1**, **Roughness = 0**, **IOR = 1**, alb.  
5. Patru sfere, **Radius = 0.03**. **F2**: `Bula`. Același material ca `Aer`. Le pui deasupra borcanului, între gura lui și linia apei. Nu intră în borcan și nu ies din apă.  
6. Din lateral (**3**): întâi sticla vasului, apoi apa, apoi sticla borcanului. Borcanul este complet sub linia apei. Primul pește și nisipul au rămas.

- [ ] `Peste2` are corpul mai plat și coada mai mare decât primul  
- [ ] Borcanul este sub apă, cu sticlă la IOR **1.5** și aer la IOR **1**  
- [ ] Bulele stau între borcan și linia apei  
- [ ] Din lateral se văd cele două sticle, cu apa între ele  

---

## Recapitulare pe scurt
1. Sticla și apa au amândouă **Transmission Weight = 1**.  
2. Le deosebește **IOR**: **1.5** sticla, **1.33** apa.  
3. Apa este mai mică decât interiorul și se oprește sub buză.  
4. Ce este în acvariu stă în cubul de apă.  
5. **Apply** nu se apasă.

## Mai departe *(opțional)*
Privește un pahar cu apă și spune unde este linia apei față de buză.

## Quiz scurt
- Ce număr are IOR la apă?  
- Ce număr are IOR la sticlă?  
- De ce cubul de apă este mai îngust decât vasul?  
- Unde trebuie să stea peștele?

## Temă
Alege un borcan sau un castron din casă și **pune în el apă**, în Blender.
- În Blender faci mai întâi o machetă simplă: vasul, linia apei și un obiect mic dinăuntru: o bilă, o scoică, o pietricică.  
- Vasul are **IOR 1.5**. Apa are **IOR 1.33** și se oprește sub buză. Obiectul mic stă în apă.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L08_Tema.blend`.
