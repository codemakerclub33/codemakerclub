# LECȚIA 5 — Cheia veche
### Boolean
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> **Boolean** taie un obiect cu alt obiect. Azi faci o **cheie veche**: tija și capul sunt o singură piesă, iar dinții și gaura sunt tăieturi.  
> Proiect: **„Cheia veche”** · `Prenume_Nume_B3_L05.blend`

---

## Ce facem azi
La finalul orei ai o cheie de alamă, cu trei dinți și o gaură în cap. Tăietorii rămân în scenă, ascunși cu **H**. Modificatorul rămâne în listă: nu apeși **Apply**. Dacă muți un dinte, tăietura se mută după el.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L4: Bevel, Ctrl+A Scale, fără Apply |
| 10–35 | Tija și capul |
| 35–70 | Boolean: dinții |
| 70–95 | Gaura și alama |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Add Modifier → Generate → Boolean** | Taie sau unește două obiecte | dintele mușcă din tijă |
| **Difference** | Scoate forma tăietorului | gaura din cap |
| **Solver: Exact** | Tăietura iese curată | muchiile găurii se văd |
| **H** | Ascunde tăietorul | gaura rămâne goală |
| **Alt + H** | Aduce înapoi obiectele ascunse | ca să muți un dinte |
| *Recap:* **Ctrl + A → Scale** | Scala revine la 1 | Boolean nu se strâmbă |

---

## Pas cu pas

### 1) Tija și capul
1. **File → New → General**. Cubul devine tija.  
2. **N**: **Dimensions X = 0.35**, **Y = 1.8**, **Z = 0.08**. **Location Y = 0.4**. **Ctrl + A → Scale**. **F2**: `Cheie`.  
3. **Shift + A → Mesh → Cylinder**. **Vertices = 32**, **Radius = 0.42**, **Depth = 0.08**. **G Y −0.55 Enter**. Capul se suprapune peste capătul tijei.  
4. Selectează cilindrul, apoi **Shift + click** pe `Cheie`. **Ctrl + J**. Rămâne un singur obiect, `Cheie`.

**Încearcă tu — forma (3 min)**  
- [ ] Din față (**1**) vezi o tijă lungă și un cap rotund  
- [ ] Capul intră puțin în tijă, nu plutește lângă ea  
- [ ] În listă este un singur obiect, `Cheie`  

### 2) Dinții
1. **Shift + A → Mesh → Cube**. **Dimensions X = 0.16**, **Y = 0.12**, **Z = 0.2**. **Location X = 0.2**, **Y = 0.3**. **Ctrl + A → Scale**. **F2**: `Dinti`.  
2. **Shift + D**, **G Y 0.4 Enter**. **Shift + D**, **G Y 0.4 Enter**. Trei cuburi.  
3. Selectează cele trei, **Ctrl + J**. Numele rămâne `Dinti`. Cuburile trebuie să intre în marginea tijei și să treacă prin ea, de sus până jos.  
4. Selectează `Cheie`. **Modifiers → Add Modifier → Generate → Boolean**. **Operation = Difference**. **Solver = Exact**. **Object = Dinti**.  
5. Selectează `Dinti` și apasă **H**.

Apar trei crestături. Tăietorul este tot acolo, doar că nu se vede.

**Încearcă tu — tăietura (4 min)**  
- [ ] Sunt trei dinți, pe aceeași margine  
- [ ] **Alt + H**, muți un cub cu **G Y**, tăietura se mută. **H** îl ascunde la loc  
- [ ] Nu ai apăsat **Apply**  

### 3) Gaura și alama
1. **Shift + A → Mesh → Cylinder**. **Vertices = 24**, **Radius = 0.18**, **Depth = 0.25**. **G Y −0.55 Enter**. **F2**: `Gaura`.  
2. Pe `Cheie`, încă un **Boolean**: **Difference**, **Exact**, **Object = Gaura**.  
3. Selectează `Gaura`, **H**.  
4. Material pe `Cheie`: galben închis, spre maro. **Metallic = 1**. **Roughness = 0.45**.

**Gata când:**  
- [ ] Prin cap se vede o gaură, nu un cilindru  
- [ ] `Dinti` și `Gaura` sunt ascunse, iar modificatorii stau în listă  
- [ ] Numele fișierului este `Prenume_Nume_B3_L05`  

### 4) Creează tu — dinții tăi
Cu **Alt + H**, mută dinții mai sus sau mai jos pe tijă. Verifici pe ecran ce s-a schimbat la cheie. Apoi ascunde tăietorii la loc, cu **H**.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Nu apare nicio tăietură | Cubul stă lângă tijă, nu în ea | **Alt + H**, **G X** până intră în margine |
| Crestătura e o groapă, nu trece prin cheie | Tăietorul e prea scurt pe Z | **Dimensions Z = 0.2**, mai înalt decât tija |
| Gaura e plină | Cilindrul `Gaura` este vizibil | Selectează-l și apasă **H** |
| Tăietura e zdrențuită | Solver este Float | **Solver = Exact** |
| Formele ies strâmb | Scala nu e aplicată | **Ctrl + A → Scale** pe cheie și pe tăietori, înainte de Boolean |
| Nu mai poți muta dinții | Ai apăsat **Apply** | **Ctrl + Z**. Modificatorul rămâne în listă |

---

## De făcut azi — „Cheia veche”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O tijă cu cap rotund și 3 dinți tăiați cu Boolean, Difference |
| **Complet** | Minim + gaură în cap, tăietori ascunși, material de alamă |

### Pasul 1 — Minim
- [ ] `Cheie` este un singur obiect  
- [ ] Boolean are **Difference** și **Exact**  
- [ ] Se văd trei crestături  

**→ Minim când:** pe ecran se citește „cheie”, fără explicații.

### Pasul 2 — Complet
- [ ] Gaura trece prin cap  
- [ ] `Dinti` și `Gaura` sunt ascunse cu **H**  
- [ ] Alama are **Metallic = 1**  

---

## Bonus ★★★ — Provocare: Cheia și lacătul
*Doar dacă ai terminat Complet. Lucrezi pe aceeași cheie.*

1. **Alt + H**. Selectează `Dinti`, **Tab**. Cu mouse-ul pe un cub, apasă **L**: se selectează doar cubul acela. **G X 0.06 Enter**. Al doilea cub rămâne cum este. La al treilea, **L**, apoi **G X −0.04 Enter**. Un dinte e lung, unul mediu, unul scurt. Dacă unul dispare, **G X** înapoi până mușcă din tijă. **Tab**.  
2. Cub pentru gaura de yală: **Dimensions X = 0.12**, **Y = 0.32**, **Z = 0.25**. **Location Y = −0.38**. **Ctrl + A → Scale**. Se suprapune peste partea de jos a cilindrului `Gaura` și iese spre tijă.  
3. Selectează cubul, apoi **Shift + click** pe `Gaura`. **Ctrl + J**. Numele rămâne `Gaura`, iar Boolean-ul de pe cheie taie acum un cerc cu o fantă. **H**.  
4. Selectează `Dinti` și `Gaura`, apoi **Shift + click** pe `Cheie`. **Ctrl + P → Object**. Tăietorii se lipesc de cheie. **H** pe tăietori.  
5. Plăcuța: un cub, **Dimensions X = 1.2**, **Y = 0.08**, **Z = 1.2**, **Location Y = 1.55**. **Ctrl + A → Scale**. **F2**: `Placa`. Material gri închis, **Metallic = 1**, **Roughness = 0.4**.  
6. **Alt + H**. Ascunde din nou `Dinti` cu **H**. Selectează `Gaura`, **Shift + D**, click dreapta. **F2**: `GauraPlaca`. **Alt + P → Clear Parent**: copia se desprinde de cheie. **G** până stă în mijlocul plăcuței. **Tab**, **S 3 Enter**, **Tab**. Fanta trebuie să fie mai lată decât tija.  
7. Pe `Placa`, **Boolean**, **Difference**, **Exact**, **Object = GauraPlaca**. Ascunde `GauraPlaca` cu **H**.  
8. Selectează `Cheie`. **G Y** până când vârful trece prin plăcuță, iar capul rămâne în afară. Dacă vârful nu intră, mărești `GauraPlaca` cu **S** în Edit Mode.  
9. **Torus**, **Major Radius = 0.32**, **Minor Radius = 0.04**. **R X 90 Enter**. Mută-l cu **G** până trece prin gaura din cap și atârnă. **F2**: `Inel`. Alamă, ca cheia. Selectează `Inel`, **Shift + click** pe `Cheie`, **Ctrl + P → Object**.

- [ ] Cei trei dinți au lungimi diferite  
- [ ] Gaura din cap este un cerc cu fantă, nu doar un cerc  
- [ ] Vârful cheii trece prin plăcuță, capul rămâne afară  
- [ ] Inelul stă în gaura din cap  
- [ ] Tăietorii sunt ascunși, iar Boolean nu este aplicat  

---

## Recapitulare pe scurt
1. **Boolean Difference** scoate un obiect din altul.  
2. Tăietorul trebuie să intre în piesă și să treacă prin ea.  
3. **Solver Exact** ține tăietura curată.  
4. **H** ascunde tăietorul. Tăietura rămâne.  
5. **Apply** nu se apasă: dinții se mai pot muta.

## Mai departe *(opțional)*
Privește o cheie din casă și numără dinții de pe fiecare margine.

## Quiz scurt
- Ce face Difference?  
- De ce tăietorul trebuie să treacă prin cheie?  
- Ce face tasta H?  
- De ce nu apăsăm Apply?

## Temă
Alege o cheie din casă și **refă-o în Blender**, cu **Boolean**.
- În Blender faci mai întâi o machetă simplă: capul, tija și dinții. Marchezi ce este tăiat.  
- Construiește cheia dintr-o tijă și un cap. Taie dinții și gaura cu **Difference** și **Solver Exact**.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L05_Tema.blend`.
