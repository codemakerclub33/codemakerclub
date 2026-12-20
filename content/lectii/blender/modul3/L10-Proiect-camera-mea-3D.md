# LECȚIA 10 — Dormitorul
### Proiect final Modulul 3
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> Gogoașa, ghiveciul, ceasul, cufărul, cheia, barca, ochelarii, acvariul și lanterna stau acum în fișiere separate. Azi le aduci într-un **dormitor**, noaptea, și lanterna luminează camera.  
> Proiect: **„Dormitorul”** · `Prenume_Nume_B3_L10.blend` + `.png`

---

## Ce facem azi
La finalul orei ai o cameră cu pat, noptieră și cinci lucruri făcute în modul. Le aduci cu **Append**, nu le modelezi din nou. În **Rendered**, lanterna aprinde noptiera. Restul camerei rămâne întunecat. Salvezi și o poză.

> Îți lipsește un fișier? Refaci repede varianta **Minim** din lecția respectivă.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L9: Emission, Point, Rendered |
| 10–30 | Camera: podea, pereți, pat, noptieră |
| 30–60 | Append: cinci obiecte |
| 60–85 | Mărime, așezare, lumina lanternei |
| 85–105 | Cameră și randare |
| 105–120 | Recapitularea modulului, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișierele tale din L2, L3, L4, L7 și L9

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **File → Append** | Aduce obiecte dintr-un alt `.blend` | ceasul din lecția 3 |
| **N → Dimensions** | Controlezi cât de mari sunt | ceasul încape pe perete |
| **Numpad 0** | Vezi prin cameră | cadrul pozei |
| **F12** | Randează poza | imaginea dormitorului |
| *Recap:* **World Strength** mic | Ține noaptea | lanterna rămâne sursa de lumină |

---

## Pas cu pas

### 1) Camera
1. **File → New → General**. Șterge cubul și lumina din scenă.  
2. **World → Strength = 0.08**. Culoare albastru închis.  
3. **Plane**, **S 3 Enter**. **F2**: `Podea`. Gri închis, **Roughness = 0.8**.  
4. Încă un **Plane**, **S 3**, **R X 90**, **G Y 3**, **G Z 3**. **F2**: `PereteSpate`.  
5. Încă un **Plane**, **S 3**, **R Y 90**, **G X −3**, **G Z 3**. **F2**: `PereteStanga`. Aceeași culoare ca spatele.  
6. Patul: un cub, **Dimensions X = 2**, **Y = 1.3**, **Z = 0.45**. **Location X = 0.4**, **Y = 1.6**, **Z = 0.22**. **Ctrl + A → Scale**. **F2**: `Pat`. Albastru închis.  
7. Perna: un cub, **X = 0.7**, **Y = 0.35**, **Z = 0.12**, pe capătul patului dinspre perete. **F2**: `Perna`.  
8. Noptiera: un cub, **X = 0.55**, **Y = 0.45**, **Z = 0.6**. **Location X = −1.15**, **Y = 1.5**, **Z = 0.3**. **F2**: `Noptiera`. Maro. **Bevel**, **Width = 0.02**, **Segments = 2**.

**Încearcă tu — camera (4 min)**  
- [ ] Din față vezi podea, doi pereți, pat și noptieră  
- [ ] Patul și noptiera stau pe podea  
- [ ] În Rendered camera este întunecată  

### 2) Append
Pentru fiecare fișier: **File → Append**, deschizi `.blend`, intri în **Object**, selectezi piesele proiectului, **Append**.

Imediat după Append, piesele sunt selectate. Le muți cu **G** și le scalezi cu **S** înainte să dai click în gol.

| De unde | Ce aduci | Unde stă | Cât de mare |
|---------|----------|----------|-------------|
| L9 | lanterna, cu becul | pe noptieră | înălțime cam **0.45** |
| L7 | ochelarii | pe noptieră, lângă lanternă | lățime cam **0.3** |
| L3 | ceasul | pe peretele din spate, deasupra patului | cam **0.5** |
| L2 | ghiveciul | pe podea, lângă peretele stâng | înălțime cam **0.5** |
| L4 | cufărul | la picioarele patului | lungime cam **0.7** |

Verifici în **N → Dimensions**. Dacă un obiect vine uriaș, **S** până se așază pe mobilă, nu plutește și nu intră în perete.

**Încearcă tu — așezarea (5 min)**  
- [ ] Cinci proiecte sunt în cameră  
- [ ] Ochelarii și lanterna stau pe noptieră  
- [ ] Nimic nu plutește  

### 3) Lumina și poza
1. Becul lanternei rămâne **Point**, portocaliu. În **Rendered**, pata cade pe noptieră. Dacă toată camera se aprinde, cobori **Power**. Dacă noptiera e neagră, urci **Power** doar până se citește tăblia.  
2. **View → Align View → Align Active Camera to View**, sau **Ctrl + Alt + Numpad 0**, când cadrul îți place. Verifici cu **Numpad 0**.  
3. La **Output**: format **PNG**. **F12**. **Image → Save As** → `Prenume_Nume_B3_L10.png`.

**Gata când:**  
- [ ] Poza arată patul, noptiera și măcar trei obiecte  
- [ ] Lanterna este lumina scenei  
- [ ] Fișierul este `Prenume_Nume_B3_L10`  

### 4) Creează tu — colțul tău
Mută ghiveciul sau cufărul într-un colț care se vede în cameră. Verifici pe ecran ce ai schimbat. Lumina rămâne pe noptieră.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| După Append nu apare nimic | Ai intrat în Mesh, nu în Object | **Append → Object**, selectezi piesele |
| Obiectul umple camera | A venit la scara lui veche | **S**, apoi verifici **Dimensions** |
| Plutește sau intră în pat | L-ai lăsat în origine | **G** până stă pe mobilă sau pe podea |
| Toată camera e zi | World e tare sau Power e prea mare | World **0.08**. Coboară **Power** |
| Noptiera e neagră | Becul nu a venit odată cu lanterna | Append și la lumina **Point**, sau o pui din nou |
| Poza e goală | Camera privește în altă parte | **Numpad 0**, apoi aliniezi camera la vedere |

---

## De făcut azi — „Dormitorul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Podea, doi pereți, pat, noptieră și 3 obiecte aduse cu Append |
| **Complet** | Minim + încă 2 obiecte, lanterna aprinde noptiera, poză PNG |

### Pasul 1 — Minim
- [ ] Camera se recunoaște: pat și noptieră  
- [ ] Trei proiecte din modul sunt în scenă  
- [ ] Stau pe o suprafață  

**→ Minim când:** pe ecran se citește „dormitor”, fără explicații.

### Pasul 2 — Complet
- [ ] Sunt cinci proiecte: lanternă, ochelari, ceas, ghiveci, cufăr  
- [ ] În Rendered, noptiera este luminată și camera rămâne noapte  
- [ ] `Prenume_Nume_B3_L10.png` este salvat  

---

## Bonus ★★★ — Provocare: Noptiera aprinsă
*Doar dacă ai terminat Complet. Lucrezi în același dormitor.*

1. **Append** din L5: cheia, cu tăietorii dacă sunt în fișier. O așezi pe noptieră, lângă ochelari, culcată. Lățime cam **0.25**. Nu plutește.  
2. **Shift + A → Light → Spot**. **F2**: `Fascicul`. Îl pui deasupra noptierei, puțin în față. **Power = 40**. **Spot Size = 20**. **Blend = 0.2**.  
3. Îl rotești până când fasciculul cade pe tăblia noptierei. În **Rendered** se văd ochelarii și cheia.  
4. Patul și cufărul rămân în întuneric. Dacă se aprind, scazi **Spot Size** și **Power**. Dacă tăblia e neagră, corectezi rotația, nu World.  
5. Point-ul din lanternă rămâne slab, doar o pată mică. World rămâne **0.08**.

- [ ] Cheia este pe noptieră, lângă ochelari  
- [ ] Doar tăblia noptierei este în fascicul  
- [ ] Patul și cufărul stau în umbră  
- [ ] Poza nouă arată diferența. O salvezi tot ca PNG  

---

## Recapitulare pe scurt — tot Modulul 3
1. **Subdivision** rotunjește o cușcă: gogoașa.  
2. **Solidify** dă grosime: ghiveciul.  
3. **Array** repetă în cerc: ceasul.  
4. **Bevel** înmoaie muchiile: cufărul.  
5. **Boolean** taie: cheia.  
6. **Curbele** fac carena: barca.  
7. **Transmission** face sticla: ochelarii.  
8. **IOR** deosebește sticla de apă: acvariul.  
9. **Emission** strălucește, **Point** și **Spot** luminează: lanterna.  
10. **Append** aduce piesele într-o singură scenă: dormitorul.

## Mai departe *(opțional)*
Alege un obiect din dormitorul tău. Cu ce unealtă din modul l-ai face?

## Quiz scurt
- Cum aduci ceasul din fișierul lui?  
- De ce un obiect poate umple toată camera după Append?  
- Ce lumină aprinde doar noptiera?  
- În ce vedere verifici că patul rămâne întunecat?

## Temă
Alege noptiera din camera ta și **refă-o în Blender**, cu o lampă și un obiect mic de pe ea.
- În Blender faci mai întâi o machetă simplă: noptiera, lampa și obiectul. Marchezi unde cade lumina, în Rendered.  
- Lampa are un **Point** sau un **Spot**. World rămâne întunecat. În **Rendered**, obiectul mic este luminat.  
- Dă fiecărei piese un nume (`F2`). Salvează `Prenume_Nume_B3_L10_Tema.blend` și poza `Prenume_Nume_B3_L10_Tema.png`.
