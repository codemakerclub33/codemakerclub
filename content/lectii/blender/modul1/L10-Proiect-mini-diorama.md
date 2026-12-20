# LECȚIA 10 — Mini-diorama
### Proiect final
**Modulul 1 · Primii pași în Blender**  
**Code Maker Club · Blender Starter**

> Proiectul modulului: construiești o **mini-diorama**, o scenă mică, de sine stătătoare, cu casă, pomi, personaj și lumină. Folosești tot ce ai învățat.  
> Proiect: **„Mini-diorama”** · `Prenume_Nume_B1_L10.blend` + `.png`

---

## Ce facem azi
La finalul orei ai o scenă completă, colorată, luminată și randată. Un proiect complet leagă toți pașii: modelare, culoare, lumină, cameră, randare. Dioramele sunt folosite în jocuri, filme și arhitectură pentru a arăta o idee.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap modul · alegem tema |
| 10–35 | Planul și baza scenei |
| 35–80 | Modelăm obiectele |
| 80–105 | Materiale, lumini, cameră |
| 105–120 | Randare și verificare singur |

**Ce ai nevoie:** Blender 4.2 · piesele tale din L4–L9 (rachetă, omuleț, casă, tabără, tort)

---

## Ce folosești azi

Azi nu înveți nimic nou. Folosești tot ce știi din Modulul 1:

| Din lecția | Ce folosești |
|-----------|--------------|
| L1–L3 | interfața, navigarea, **G R S**, `Shift + A`, `F2` |
| L4–L6 | forme de bază, `Shift + D`, `Ctrl + P`, Snap |
| L7 | materiale: Base Color, Roughness, Metallic |
| L8–L9 | lumini, cameră, randare cu `F12` |
| Ajutoare | `Pivot` (L4), `Shade Smooth` (L5), `Ctrl + L → Link Materials` (L7), `Film → Transparent` (L9) |

---

## Pas cu pas

### 1) Alege o temă
| Temă | Ce poți pune |
|------|--------------|
| **Iarna** | casă, omuleț, brazi, zăpadă |
| **Parcul** | bancă, copaci, felinar, fântână |
| **Spațiul** | rachetă, planete, stele, antenă |
| **Ferma** | hambar, gard, copac, vacă simplificată |
| **Tabăra de noapte** | cort, foc, bușteni, brazi, lună |

În Blender așezi un plan scurt: **ce obiecte**, **unde stau**.

**Încearcă tu — tema (2 min)**  
- [ ] Ai ales o temă și ai un plan: ce obiecte și unde stau  
- [ ] Planul e așezat în Blender  

### 2) Baza
O diorama arată bine pe o **bază** care „ține” scena:

1. **Shift + A → Mesh → Cylinder** (Vertices 64, Radius 6, Depth 0.5), sau un **Cube** aplatizat. Valorile `Vertices`, `Radius` și `Depth` apar în panoul mic din stânga-jos, imediat după ce adaugi forma.  
2. Așază piesa la **Z = −0.25**, ca fața de sus să fie exact la nivelul 0.  
3. Pe baza aceasta pui totul.

**Încearcă tu — baza (2 min)**  
- [ ] Baza are fața de sus exact la nivelul 0  
- [ ] Poți așeza un obiect pe ea fără să plutească  

### 3) Obiecte din lecțiile trecute
Poți **copia** obiecte din alte fișiere:

1. **File → Append**.  
2. Alege fișierul `.blend` → folderul **Object** → obiectul dorit.  
3. Click **Append**.  
Sau refă piesele simplu, direct în scenă.

**Pomul (din forme simple)**

| Piesă | Formă | Idee |
|-------|-------|------|
| Trunchi | Cylinder (Radius 0.15, Depth 1) | maro |
| Coroană | Cone sau Ico Sphere | verde |
| Brad | 3 conuri suprapuse | verde închis |

**Încearcă tu — obiectele (4 min)**  
- [ ] Ai cel puțin 3 obiecte pe bază, făcute simplu sau aduse cu **File → Append**  
- [ ] Fiecare obiect stă pe bază  

### 4) Organizare
- **Redenumește** fiecare obiect (**F2**): `Casa`, `Pom1`, `Omulet`…  
- **Grupează** (Ctrl + P) piesele care merg împreună.  
- Păstrează **câte puțin spațiu între obiecte**, ca să nu fie aglomerat.

**Încearcă tu — organizarea (3 min)**  
- [ ] Fiecare obiect are nume clar, nu `Cube.001`  
- [ ] Piesele care merg împreună sunt legate cu **Ctrl + P**  

### 5) Culori, lumini, cameră
1. **Materiale:** minim 5 culori diferite (L7).  
2. **Sun** (caldă) + **Area** (rece, mică) ca lumină de umplere (L8).  
3. **Camera** din colț, 35–50 mm, regula treimilor.  
4. **Randare:** EEVEE (fila `Render`), 1920 × 1080, 100% (fila `Output`, imprimanta), **PNG** (L9).

**Încearcă tu — culori, lumini, cameră (4 min)**  
- [ ] Ai cel puțin 5 culori diferite și o scenă cu umbre  
- [ ] Camera vede subiectul principal, iar poza e randată în PNG  

### 6) Lista de verificare

- [ ] Fiecare obiect e pe bază, nimic nu „plutește”
- [ ] Obiectele au nume
- [ ] Cel puțin 5 culori
- [ ] Se văd umbre
- [ ] Subiectul principal e vizibil din cameră
- [ ] Imaginea PNG e salvată

**Încearcă tu — lista de verificare (2 min)**  
- [ ] Ai bifat toate punctele din listă  
- [ ] Fișierul `.blend` și PNG-ul sunt salvate  

### 7) Verificare finală Modul 1

Bifează ce poți face **singur**:

- [ ] mă deplasez în 3D
- [ ] folosesc **G, R, S** și axe
- [ ] adaug și reglez forme de bază
- [ ] dau culori și materiale
- [ ] așez lumini și cameră
- [ ] randez și salvez o imagine

---

## Greșeli frecvente
1. **Prea multe obiecte, prea puțin timp** — fă mai puține, dar bine finisate.  
2. **Obiecte care se ating și se intersectează** — verifică din față și de sus.  
3. **Toate obiectele au aceeași culoare** — creează materiale separate.  
4. **Lumina prea slabă** — mărește Strength / Power.  
5. **Ai uitat să salvezi** — **Ctrl + S**, des!

---

## De făcut azi — „Mini-diorama”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Bază + 3 obiecte colorate + lumină + cameră + randare |
| **Complet** | Minim + 6 obiecte + 5 materiale + 2 lumini + nume + compoziție |

### Pasul 1 — Minim
- [ ] Baza și 3 obiecte  
- [ ] Randare salvată  

**→ Minim când:** recunoști pe ecran ce ai făcut, fără explicații.  

### Pasul 2 — Complet
- [ ] 6 obiecte, 5 materiale, 2 lumini  
- [ ] Piese denumite  
- [ ] Verificarea finală completată  
- [ ] Numele `B1_L10` e corect

---

## Bonus ★★★ — Provocare: Povestea dioramei
*Doar dacă ai terminat Complet.*

Dă viață dioramei cu o poveste.

- [ ] Un personaj mic și un detaliu de poveste (foc, steag, felinar)
- [ ] 2 randări din unghiuri diferite (ex. din față și de sus)
- [ ] Scrii 3 propoziții: cine e în diorama ta și ce se întâmplă
- [ ] O verificare de 1 minut, singur, pe ecran

## Recapitulare pe scurt — tot Modulul 1
1. Interfață, navigare, **G R S**  
2. Forme de bază, personaje, casă  
3. Materiale, lumini, cameră  
4. Randare și proiect complet

## Mai departe *(opțional)*
Deschizi randarea ta și spui un lucru care îți place. În Modulul 2 intri în **Edit Mode** și poți modela forme mult mai libere.

## Quiz scurt
- Care sunt cele trei tipuri de transformări?  
- Ce motor de randare e mai rapid?  
- Cum faci un obiect să se miște împreună cu alte piese?

## Temă
Fă o a doua diorama mică, pe altă temă din tabel, la altă oră a zilei (zi sau noapte), și randeaz-o ca `Prenume_Nume_B1_L10_Tema.png`. Lumina schimbată o verifici în Properties.
