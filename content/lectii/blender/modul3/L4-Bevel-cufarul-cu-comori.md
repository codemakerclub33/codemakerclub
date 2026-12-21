# LECȚIA 4 — Cufărul cu comori
### Bevel
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Bevel** rotunjește muchiile. Lumina prinde colțul și obiectul arată făcut, nu tăiat din calculator. Azi faci un **cufăr**: corp, capac rotund, benzi și câteva monede.  
> Proiect: **„Cufărul cu comori”** · `Prenume_Nume_B3_L04.blend`

---

## Ce facem azi
La finalul orei ai un cufăr cu capac de semicilindru. Muchiile sunt rotunde pentru că **Bevel** stă în listă. Nu apeși **Apply**. Înainte de Bevel apeși **Ctrl + A → Scale**, altfel rotunjirea iese ovală.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L3: Array, Empty, fără Apply |
| 10–35 | Corpul și Bevel |
| 35–70 | Capacul rotund |
| 70–95 | Benzi, lacăt, monede |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Add Modifier → Generate → Bevel** | Rotunjește muchiile | colțurile cufărului |
| **Width** | Cât de lată e rotunjirea | 0.04 pe corp |
| **Segments** | Cât de netedă e | 1 = tăiată, 3 = rotundă |
| **Limit Method: Angle** | Rotunjește doar muchiile ascuțite | fețele netede rămân |
| **Metallic** | Face materialul metal | aurul de pe monede |
| *Recap:* **Ctrl + A → Scale** | Scala revine la 1, forma rămâne | Bevel-ul iese egal |

**Affect** rămâne pe **Edges**. Dacă este pe Vertices, se rotunjesc doar colțurile și muchiile rămân ascuțite.

---

## Pas cu pas

![Schița cufărului cu comori, văzut din față: cufăr, capac, bandă, lacăt și monedă](/blender/cufar-m3-l4-schita.png)

### 1) Corpul
1. **File → New → General**. Cubul rămâne: el este corpul.  
2. Apasă **N**. La **Dimensions**: **X = 2**, **Y = 1.2**, **Z = 1**. La **Location**, **Z = 0.5**: fundul stă pe grilă.  
3. **Ctrl + A → Scale**.  
4. **F2**: `Cufar`.  
5. **Modifiers → Add Modifier → Generate → Bevel**. **Affect = Edges**. **Width = 0.04**. **Segments = 3**. **Limit Method = Angle**.  
6. Click dreapta → **Shade Smooth**. Material maro, **Roughness = 0.7**.

**Încearcă tu — corpul (4 min)**  
- [ ] Colțurile sunt rotunde, nu tăiate într-o singură linie  
- [ ] **Segments = 1** face o teșitură. Revii la **3**  
- [ ] Ai apăsat **Ctrl + A → Scale** înainte de Bevel  

### 2) Capacul
1. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 0.6**, **Depth = 2**.  
2. **R Y 90 Enter**: lungimea capacului merge de-a lungul cufărului.  
3. **Tab**. Vedere din dreapta (**3**). **Alt + Z**. **B** pe vârfurile din jumătatea de jos. **X → Vertices**. Rămâne o boltă. **Tab**.  
4. **G Z 1 Enter**: muchia dreaptă stă pe capacul corpului. **F2**: `Capac`.  
5. **Solidify**, **Thickness = 0.04**, **Offset = 1**. Apoi **Bevel**, **Width = 0.02**, **Segments = 2**, **Angle**. În listă, **Solidify** stă deasupra lui **Bevel**.  
6. Shade Smooth. Același maro ca la corp.

**Încearcă tu — capacul (5 min)**  
- [ ] Capacul este o boltă, nu un cilindru întreg  
- [ ] Din dreapta, bolta acoperă corpul și nu plutește  
- [ ] Bevel este sub Solidify  

### 3) Benzi, lacăt, monede
1. **Shift + A → Mesh → Cube**. **N**: **Dimensions X = 0.1**, **Y = 1.28**, **Z = 1.02**. **Location X = −0.55**, **Z = 0.5**. **Ctrl + A → Scale**. **F2**: `Banda`.  
2. Bevel, **Width = 0.015**, **Segments = 2**. **Shift + D**, **G X 1.1 Enter**. A doua bandă ajunge pe partea cealaltă.  
3. Lacătul: un cub, **Dimensions X = 0.22**, **Y = 0.08**, **Z = 0.28**. **Location Y = 0.66**, **Z = 0.5**. **Ctrl + A → Scale**. **F2**: `Lacat`. Bevel, **Width = 0.02**, **Segments = 3**.  
4. O monedă: **Cylinder**, **Vertices = 24**, **Radius = 0.12**, **Depth = 0.03**. Bevel, **Width = 0.008**, **Segments = 2**. **F2**: `Moneda`.  
5. **Shift + D** de încă **2** ori. Așază cele trei monede în fața cufărului. Rotește-le puțin, cu **R**, ca să nu stea toate la fel.  
6. Culori: benzile și lacătul gri închis, **Metallic = 1**, **Roughness = 0.35**. Monedele galbene, **Metallic = 1**, **Roughness = 0.25**.

**Gata când:**  
- [ ] Două benzi țin corpul, lacătul stă pe față  
- [ ] Trei monede au marginea rotunjită  
- [ ] Lemnul este mat, metalul și aurul au **Metallic = 1**  
- [ ] Numele fișierului este `Prenume_Nume_B3_L04`  

### 4) Creează tu — comoara ta
Mută monedele sau schimbă **Width** pe corp între **0.02** și **0.06**. Verifici pe ecran ce s-a schimbat.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Rotunjirea e ovală, mai lată pe o parte | Nu ai aplicat scala | **Ctrl + A → Scale**, apoi Bevel |
| Se rotunjesc doar colțurile | **Affect** este Vertices | **Affect = Edges** |
| Capacul e un tub închis | Ai șters fețe, nu vârfurile de jos | **X → Vertices** pe jumătatea de jos |
| Bevel nu se vede pe capac | Bevel stă deasupra lui Solidify | Trage **Bevel** sub **Solidify** |
| Muchiile par zdrobite | Width e prea mare | Scazi **Width**. Bifează **Clamp Overlap** |
| Monedele nu par de aur | Metallic este 0 | **Metallic = 1** |
| Nu mai poți schimba Width | Ai apăsat **Apply** | **Ctrl + Z**. Modificatorul rămâne în listă |

---

## De făcut azi — „Cufărul cu comori”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un corp și un capac boltă, ambele cu Bevel, după **Ctrl + A → Scale** |
| **Complet** | Minim + două benzi, un lacăt și 3 monede de aur |

### Pasul 1 — Minim
- [ ] Corpul stă pe grilă și are colțurile rotunde  
- [ ] Capacul este jumătate de cilindru, cu Solidify și Bevel  
- [ ] Niciun modificator nu este aplicat  

**→ Minim când:** pe ecran se citește „cufăr”, fără explicații.

### Pasul 2 — Complet
- [ ] Benzile și lacătul sunt metal  
- [ ] Monedele sunt galbene și au marginea teșită  
- [ ] Piesele se numesc `Cufar`, `Capac`, `Banda`, `Lacat`, `Moneda`  

---

## Bonus ★★★ — Provocare: Cufărul deschis
*Doar dacă ai terminat Complet. Lucrezi pe același cufăr.*

1. Selectează `Capac`. **Tab**, **Alt + Z**. Selectează vârfurile de pe muchia din spate, cea care stă pe corp. **Shift + S → Cursor to Selected**. **Tab**.  
2. **Object → Set Origin → Origin to 3D Cursor**. Punctul portocaliu sare pe balama.  
3. **R X −50 Enter**. Capacul se deschide spre față. Dacă se deschide înapoi, **Ctrl + Z** și **R X 50 Enter**.  
4. Selectează `Moneda`. **Array**, **Count = 8**. Debifează **Relative Offset**. Bifează **Constant Offset**, **Z = 0.032**. Mută stiva înăuntrul cufărului. **F2**: `Stiva`.  
5. Încă două monede libere, culcate printre cele din stivă, cu **R**.  
6. Două benzi pe boltă. **Torus**, **Major Radius = 0.64**, **Minor Radius = 0.035**. **R Y 90 Enter**. Ștergi jumătatea de jos, ca la capac. **G Z 1 Enter**, apoi **G X −0.55**. Bevel mic, **Width = 0.01**. Copie la **X = 0.55**. Metal, ca benzile de jos.  
7. **Shift + A → Mesh → Ico Sphere**. **S 0.1 Enter**. O pui pe lacăt. **Shade Flat**. Culoare roșie, **Roughness = 0.15**. **F2**: `Piatra`.

- [ ] Capacul este deschis și se rotește din muchia din spate  
- [ ] Înăuntru este o stivă de 8 monede, plus monede culcate  
- [ ] Bolțile au benzi, iar lacătul are o piatră  
- [ ] Corpul, capacul și lacătul de la oră au rămas  

---

## Recapitulare pe scurt
1. **Bevel** rotunjește muchiile. **Segments = 3** le face rotunde.  
2. **Ctrl + A → Scale** vine înainte de Bevel.  
3. **Angle** lasă fețele netede și prinde doar muchiile ascuțite.  
4. **Metallic = 1** face aurul și fierul.  
5. **Apply** nu se apasă.

## Mai departe *(opțional)*
Privește o cutie din casă și spune care muchii sunt rotunjite și care au rămas ascuțite.

## Quiz scurt
- Ce face Bevel?  
- De ce aplicăm scala înainte?  
- Ce schimbă Segments?  
- Ce valoare are Metallic la o monedă de aur?

## Temă
Alege un recipient cu capac bombat din casă (o cutie de biscuiți rotundă, un bol cu capac sau o caserolă) și **refă-l în Blender**, cu modificatorul **Bevel**.
- În Blender faci mai întâi o machetă simplă: recipientul și capacul. Marchezi muchiile rotunjite.  
- Construiește corpul și capacul. **Ctrl + A → Scale**, apoi Bevel cu **Segments** cel puțin **2**.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L04_Tema.blend`.
