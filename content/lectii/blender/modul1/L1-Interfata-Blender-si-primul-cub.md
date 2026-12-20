# LECȚIA 1 — Primul fișier 3D
### Interfață și primul cub
**Modulul 1 · Primii pași în Blender**  
**Code Maker Club · Blender Starter**

> Azi deschizi **Blender**, programul gratuit cu care se fac filme de animație, jocuri și modele 3D. Înveți unde e fiecare lucru și îți faci primul „obiect” 3D.  
> Proiect: **„Primul fișier 3D”** · `Prenume_Nume_B1_L01.blend`

---

## Ce facem azi
La finalul orei știi să recunoști părțile ecranului Blender și ai salvat primul tău fișier. Blender are multe butoane, dar le folosești doar pe câteva. Dacă știi **unde ești** pe ecran, nu te mai pierzi. Aceeași aplicație e folosită de studiouri adevărate, iar tu o ai **gratis**.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Ce e 3D · instalare și pornire |
| 15–40 | Cele 4 zone mari ale ecranului |
| 40–70 | Primele acțiuni: selectăm, mutăm, rotim, scalăm, anulăm |
| 70–85 | Maimuța Suzanne și numele ei |
| 85–105 | Creezi tu: o scenă pentru maimuță |
| 105–120 | Salvare, recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** un calculator cu **Blender 4.2 LTS** (blender.org → Download, gratuit) · de preferat un **mouse cu rotiță** · puțin spațiu pe disc

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Shift + A** | Adaugă un obiect nou în scenă | Shift + A → Mesh → Monkey |
| **G** | Mută obiectul selectat | G, mișcă mouse-ul, click |
| **R** | Rotește obiectul selectat | R, mișcă mouse-ul, click |
| **S** | Mărește sau micșorează obiectul selectat | S, mișcă mouse-ul, click |
| **F2** | Redenumește obiectul | F2 → `Maimuta_Alex` |
| **Ctrl + Z** | Anulează ultima acțiune | după o mutare greșită |
| **Ctrl + S** | Salvează fișierul | `Prenume_Nume_B1_L01.blend` |

---

## Pas cu pas

### 1) Pornim Blender
1. Deschizi Blender. Dacă nu e instalat, îl descarci de pe blender.org.  
2. La pornire apare o fereastră de bun venit: alege **General**.  
3. Vezi o scenă cu **un cub**, **o lumină** și **o cameră**. Asta e „scena de start”.

**Încearcă tu — pornirea (2–3 min)**  
- [ ] Vezi pe ecran un cub, o lumină și o cameră  
- [ ] Ai ales **General** în fereastra de bun venit  

### 2) Pregătirea mouse-ului (doar dacă nu ai rotiță)
Blender folosește des **butonul din mijloc** al mouse-ului. Pe laptop fără mouse:

1. **Edit → Preferences → Input**.  
2. Bifează **Emulate 3 Button Mouse** (acum **Alt + click stânga** = buton din mijloc).  
3. Bifează și **Emulate Numpad** (tastele de sus 1, 2, 3… fac ce fac cele de la numpad).

**Încearcă tu — mouse-ul (2 min)**  
- [ ] În **Preferences → Input** sunt bifate **Emulate 3 Button Mouse** și **Emulate Numpad**  
- [ ] Cu **Alt + click stânga** și mișcare, vederea se rotește  

### 3) Cele 4 zone ale ecranului

| Zona | Unde e | La ce folosește |
|------|--------|-----------------|
| **3D Viewport** | mijloc, mare | aici vezi și faci modelul |
| **Outliner** | dreapta sus | lista obiectelor din scenă |
| **Properties** | dreapta jos | setările obiectului selectat |
| **Timeline** | jos | pentru animații (nu îl folosim încă) |

În partea de sus ai meniurile **File, Edit, Render, Window, Help**, iar sub ele, **Layout, Modeling, Sculpting…** (spațiile de lucru).

> **Regulă de aur:** scurtăturile de la tastatură merg doar când **mouse-ul e deasupra zonei** în care vrei să lucrezi.

**Încearcă tu — zonele (2 min)**  
- [ ] Poți arăta cu degetul: **3D Viewport**, **Outliner**, **Properties**, **Timeline**  
- [ ] Mouse-ul stă deasupra zonei în care vrei să lucrezi  

### 4) Primele acțiuni
Mouse-ul peste **3D Viewport**:

| Acțiune | Cum |
|---------|-----|
| Selectezi un obiect | **click stânga** pe el (apare conturul portocaliu) |
| Muți obiectul | apeși **G**, miști mouse-ul, **click** ca să confirmi |
| Rotești obiectul | apeși **R**, miști mouse-ul, **click** ca să confirmi |
| Mărești sau micșorezi obiectul | apeși **S**, miști mouse-ul, **click** ca să confirmi |
| Anulezi o mutare, rotire sau scalare | **Esc** sau **click dreapta** |
| Anulezi ce ai făcut | **Ctrl + Z** |
| Refaci | **Ctrl + Shift + Z** |
| Ascunzi / arăți bara de unelte | **T** |
| Ascunzi / arăți panoul din dreapta | **N** |

**G**, **R** și **S** merg la fel: apeși tasta, miști mouse-ul, confirmi cu click. Poți și să scrii o valoare exactă: **S**, apoi `2`, apoi **Enter** face obiectul de două ori mai mare, iar **R**, apoi `45`, apoi **Enter** îl rotește cu 45 de grade.

Încearcă: selectează cubul, apasă **G**, mută cubul, confirmă; apoi **R** și **S**, pe rând; apoi **Ctrl + Z** de câteva ori și vezi cum se întoarce.

**Încearcă tu — mutare, rotire, scalare (5 min)**  
- [ ] Cubul se selectează (contur portocaliu) și se mută cu **G**  
- [ ] Cubul se rotește cu **R** și se mărește sau se micșorează cu **S**  
- [ ] După **Ctrl + Z**, cubul revine la locul lui  

### 5) Complet — maimuța Suzanne
1. Selectează cubul și apasă **X** → **Delete** (șterge).  
2. Apasă **Shift + A** (meniul „Add”) → **Mesh → Monkey**. Apare **Suzanne**, mascota Blender!  
3. Cu mouse-ul peste viewport apasă **F2** și scrie numele: `Maimutica`. Enter.  
4. Verifică în **Outliner**: numele a apărut acolo.

**Încearcă tu — maimuța (3 min)**  
- [ ] Cubul e șters și în scenă apare maimuța  
- [ ] În **Outliner** apare numele pe care i l-ai dat cu **F2**  

### 6) Creează tu — „Maimuța are nevoie de o scenă”
De aici nu mai urmezi pași scriși: alegi tu ce construiești.
1. Adaugă **cel puțin 3 obiecte** noi cu **Shift + A → Mesh**, în jurul maimuței. De exemplu: un cub mare ca **masă**, o sferă ca **minge**, un con ca **pălărie**.  
2. Mută obiectele cu **G**, ca să formeze o scenă care are sens (maimuța lângă masă, mingea pe jos etc.). Fă masa mai mare și mingea mai mică cu **S**, iar pălăria înclinată cu **R**.  
3. Dă fiecărui obiect un **nume clar** cu **F2** (`Masa`, `Mingea`, `Palaria`). Nu lăsa nume ca `Cube.001`.  
4. Apasă **Home** și verifică: se văd toate obiectele împreună și nu se acoperă între ele?

**Gata când:**  
- [ ] Scena are maimuța și cel puțin 3 obiecte  
- [ ] Un obiect e scalat cu **S** și unul e rotit cu **R**  
- [ ] Fiecare obiect are nume în **Outliner**  
- [ ] Pe ecran se citește ce scenă ai făcut  

### 7) Salvarea
- **File → Save As** (sau **Ctrl + Shift + S**).  
- Numește fișierul `Prenume_Nume_B1_L01.blend`.  
- De acum, **Ctrl + S** salvează rapid. Fă asta des!

**Încearcă tu — salvarea (2 min)**  
- [ ] Fișierul e salvat cu numele `Prenume_Nume_B1_L01.blend`  
- [ ] Știi că **Ctrl + S** salvează rapid  

---

## Greșeli frecvente
1. **Scurtătura nu merge** — mouse-ul nu e deasupra viewport-ului.  
2. **Nu găsești obiectul** — ai mutat obiectul departe; apasă **Home** (arată tot).  
3. **Ai apăsat altă tastă și a apărut o schimbare** — **Ctrl + Z**.  
4. **Ai pierdut fișierul** — nu ai salvat fișierul; folosește **Ctrl + S** des.  
5. **Obiectul a devenit uriaș, minuscul sau a dispărut** — ai ținut mouse-ul departe când ai apăsat **S**; apasă **Ctrl + Z** sau **Esc** și încearcă din nou.  
6. **Click dreapta nu face ce crezi** — în Blender 4, click **stânga** selectează; click dreapta deschide un meniu.

---

## De făcut azi — „Primul fișier 3D”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Mută cubul + salvează fișierul |
| **Complet** | Minim + maimuța, redenumită, scena ta cu 3 obiecte cu nume (unul scalat cu **S**, unul rotit cu **R**), salvată cu numele corect |

### Pasul 1 — Minim
- [ ] Știu numele celor 4 zone  
- [ ] Am mutat cubul cu **G** și l-am rotit cu **R**  
- [ ] Fișierul e salvat  

**→ Minim când:** recunoști pe ecran ce ai făcut, fără explicații.  

### Pasul 2 — Complet
- [ ] Am șters cubul cu **X**  
- [ ] Am adăugat Suzanne  
- [ ] Am dat un nume cu **F2**  
- [ ] Am făcut o scenă cu cel puțin 3 obiecte, fiecare cu nume  
- [ ] Am scalat un obiect cu **S** și am rotit unul cu **R**  
- [ ] Numele fișierului `B1_L01` e corect

---

## Bonus ★★★ — Provocare: Omulețul din cuburi
*Doar dacă ai terminat Complet.*

Fă un omuleț complet, ca în jocurile cu blocuri, doar din cuburi.

- [ ] 6 piese: cap, corp, 2 brațe și 2 picioare, fiecare un cub scalat cu **S** (corpul mai înalt, brațele și picioarele lungi și subțiri)
- [ ] Piesele se ating, fără goluri între ele (verifici cu **Home**)
- [ ] Un braț ridicat cu **R**: omulețul salută
- [ ] Fiecare piesă are nume în Outliner (`Cap`, `Corp`, `Brat_stang`…)
- [ ] Pe ecran se recunoaște imediat că e un omuleț

*Ajutor:* scalezi un braț și îl duplici cu **Shift + D**, apoi îl muți cu **G** în partea cealaltă. La fel faci cu piciorul.

## Recapitulare pe scurt
1. Scena de start: **cub + lumină + cameră**  
2. Zone: **Viewport, Outliner, Properties, Timeline**  
3. **G** mută · **R** rotește · **S** scalează · **Esc** anulează · **Ctrl+Z** dă înapoi  
4. **Shift+A** adaugă obiecte · **F2** redenumește

## Mai departe *(opțional)*
Pe blender.org găsești filme scurte făcute în Blender (de ex. „Big Buck Bunny”). Uită-te la unul și caută ce obiecte ai putea face tu.

## Quiz scurt
- Cum se numește lista obiectelor din dreapta sus?  
- Ce face **Shift + A**?  
- Ce fac tastele **G**, **R** și **S**?  
- Cum anulezi ultima acțiune?  
- De ce dăm nume clare obiectelor (nu `Cube.001`)?

## Temă
Fotografiază sau fă un screenshot al ecranului Blender și scrie numele celor 4 zone pe el.
