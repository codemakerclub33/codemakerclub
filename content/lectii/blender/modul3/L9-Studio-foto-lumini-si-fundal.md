# LECȚIA 9 — Lanterna
### Lumină
**Modulul 3 · Modificatori și materiale**  
**Code Maker Club · Modifier Maker**

> Flacăra se vede pentru că materialul are **Emission**. Masa se luminează pentru că lângă flacără stă o lumină **Point**. În Blender, una nu o înlocuiește pe cealaltă. Azi le pui într-o **lanternă** de sticlă.  
> Proiect: **„Lanterna”** · `Prenume_Nume_B3_L09.blend`

---

## Ce facem azi
La finalul orei ai o lanternă pe o masă, noaptea. Flacăra este portocalie și în **Material Preview**. În **Rendered**, masa de sub lanternă este luminoasă, iar restul scenei rămâne întunecat. Geamul este sticla de la lecția 7.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap L8: IOR 1.5 și 1.33, Material Preview |
| 10–35 | Noaptea și masa |
| 35–70 | Flacăra și lumina Point |
| 70–95 | Geamul și toarta |
| 95–110 | Creezi tu |
| 110–120 | Recap, quiz, verifici lucrarea singur |

**Ce ai nevoie:** Blender 4.2 · fișier nou, General

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Emission Strength** | Materialul strălucește singur | flacăra |
| **Light → Point** | Luminează obiectele din jur | masa de sub lanternă |
| **Power** | Cât de tare luminează Point | 40 |
| **World → Strength** | Cât de luminoasă este camera goală | 0.05, ca noaptea |
| **Z → Rendered** | Arată lumina pe obiecte | masa se aprinde |
| *Recap:* **Transmission Weight** și **IOR 1.5** | Geamul lasă flacăra să se vadă | cilindrul din mijloc |

În **Material Preview** vezi flacăra. În **Rendered** vezi dacă Point chiar luminează masa. Emission, singur, nu aprinde masa.

---

## Pas cu pas

![Schița lanternei, văzută din față: masă, bază, geam, flacără, capac și mâner](/blender/lanterna-m3-l9-schita.png)

### 1) Noaptea și masa
1. **File → New → General**. Șterge cubul și lumina din scenă.  
2. La proprietățile **World** (iconița roșie): **Strength = 0.05**. Culoarea, albastru foarte închis.  
3. **Shift + A → Mesh → Plane**. **S 4 Enter**. **F2**: `Masa`. Maro închis, **Roughness = 0.7**.  
4. **Z → Rendered**. Masa abia se vede. Așa trebuie, înainte de lanternă.

**Încearcă tu — noaptea (3 min)**  
- [ ] În Rendered scena este întunecată  
- [ ] Pui Strength pe **1**: se face zi. Îl lași la **0.05**  
- [ ] Masa este un singur plan, pe grilă  

### 2) Flacăra și Point
1. **Shift + A → Mesh → Cone**. **Radius 1 = 0.07**, **Depth = 0.2**. **G Z 0.45 Enter**. **F2**: `Flacara`.  
2. Material nou. **Base Color** portocaliu. **Emission Color** portocaliu. **Emission Strength = 20**. În Material Preview conul strălucește.  
3. **Shift + A → Light → Point**. **G Z 0.42 Enter**. **F2**: `Bec`.  
4. Culoarea luminii: portocaliu. **Power = 40**. **Radius = 0.05**.  
5. **Z → Rendered**. Masa capătă o pată caldă în jurul flăcării. Dacă pata lipsește, urci **Power** până apare, apoi îl lași cât vezi pata fără să albești toată masa.

**Încearcă tu — lumina (5 min)**  
- [ ] În Material Preview flacăra strălucește  
- [ ] În Rendered masa are o pată portocalie  
- [ ] Oprești becul din ochiul lui, în listă: pata dispare, flacăra rămâne. Îl pornești la loc  

### 3) Geamul și toarta
1. **Shift + A → Mesh → Cylinder**. **Vertices = 16**, **Radius = 0.28**, **Depth = 0.64**. **G Z 0.4 Enter**. **F2**: `Geam`.  
2. Material `Sticla`: **Transmission Weight = 1**, **Roughness = 0.02**, **IOR = 1.5**, aproape alb. Shade Smooth.  
3. Baza: un cilindru, **Radius = 0.36**, **Depth = 0.08**, **G Z 0.04**. **F2**: `Baza`. Metal gri închis, **Metallic = 1**, **Roughness = 0.4**.  
4. Capacul: **Shift + D** pe bază, **G Z 0.72**. **F2**: `Capac`.  
5. **Shift + A → Mesh → Torus**. **Major Radius = 0.16**, **Minor Radius = 0.02**. **R X 90 Enter**. **G Z 0.95 Enter**. **F2**: `Maner`. Același metal. Jumătatea de jos intră în capac: rămâne o toartă.

**Gata când:**  
- [ ] Prin geam se vede flacăra, în Rendered  
- [ ] Masa este luminată doar lângă lanternă  
- [ ] World a rămas întunecat  
- [ ] Numele fișierului este `Prenume_Nume_B3_L09`  

### 4) Creează tu — flacăra ta
Schimbă **Emission Strength** între **5** și **40**. Verifici pe ecran dacă flacăra pare un tăciune sau un foc. **Power** al becului îl lași pe valoarea la care masa se citește.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Flacăra e portocalie, masa e neagră | Ai doar Emission, becul lipsește sau e oprit | Un **Point** lângă flacără, privit în **Rendered** |
| Toată scena e zi | World Strength este mare | **Strength = 0.05** |
| Masa e albă, fără pată | Power este prea mare | Coboară **Power** până pata are margine |
| Nu se vede flacăra prin geam | Geamul nu are transmisie, sau ești în Solid | **Transmission Weight = 1**, **Rendered** |
| Umbra e o linie tare | Radius al becului este 0 | **Radius = 0.05** |
| Lanterna plutește | Baza nu stă pe plan | **G Z** până atinge masa |

---

## De făcut azi — „Lanterna”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | O flacără cu Emission și un Point care aprinde masa, într-o scenă întunecată |
| **Complet** | Minim + geam de sticlă, bază, capac și toartă |

### Pasul 1 — Minim
- [ ] World este întunecat  
- [ ] `Flacara` are **Emission Strength** mare  
- [ ] `Bec` aprinde masa în Rendered  

**→ Minim când:** pe ecran se citește „lanternă”, fără explicații.

### Pasul 2 — Complet
- [ ] `Geam` are IOR **1.5** și flacăra se vede prin el  
- [ ] `Baza` stă pe masă, `Maner` iese din capac  
- [ ] Pata de lumină rămâne în jurul lanternei  

---

## Bonus ★★★ — Provocare: Fasciculul
*Doar dacă ai terminat Complet. Lucrezi pe aceeași lanternă.*

1. Trei cartonașe albe. Fiecare este un **Plane**, **S 0.35**.  
2. `CartonasFata`: **R X 90**, apoi **G Y −1.4**. Stă în fața lanternei. `CartonasStanga`: **R Y 90**, **G X −1.4**. `CartonasDreapta`: **R Y 90**, **G X 1.4**. **Roughness = 0.8**.  
3. **Shift + A → Light → Spot**. **F2**: `Fascicul`. Îl pui la gura lanternei, în față, la înălțimea flăcării. **Power = 80**. Culoare galben cald.  
4. **R X 90 Enter**. Dacă fasciculul pleacă în spate, **Ctrl + Z** și **R X −90**. **Spot Size = 25**. **Blend = 0.15**.  
5. În Rendered, rotești `Fascicul` cu **R** până când **doar** cartonașul din față este aprins. Cele din lateral rămân în întuneric.  
6. Dacă se aprind și lateralele, scazi **Spot Size**. Dacă fața rămâne neagră, mărești puțin **Spot Size** sau corectezi rotația. `Bec` rămâne slab, doar pentru masa de sub lanternă. Nu urca World.

- [ ] Un singur cartonaș este luminat  
- [ ] Celelalte două stau în întuneric  
- [ ] Flacăra se vede în continuare prin geam  
- [ ] World a rămas la **0.05**  

---

## Recapitulare pe scurt
1. **Emission** face obiectul să strălucească.  
2. **Point** luminează ce este în jur.  
3. **Rendered** este vederea în care verifici pata de pe masă.  
4. **World** mic ține scena pe noapte.  
5. **Spot** cu **Spot Size** mic aprinde un loc, nu toată camera.

## Mai departe *(opțional)*
Stinge becul din ochiul lui și lasă doar Emission. Spune ce se vede la flacără și ce dispare de pe masă. Apoi aprinde becul la loc.

## Quiz scurt
- De ce flacăra strălucește, dar masa rămâne neagră?  
- În ce vedere vezi pata de pe masă?  
- Ce face Power?  
- Ce face Spot Size?

## Temă
Alege o lumânare din casă și **aprinde cu ea un obiect mic**, în Blender.
- În Blender faci mai întâi o machetă simplă: lumânarea, obiectul și unde cade lumina. Marchezi și umbra, în Rendered.  
- Flacăra are **Emission**. Un **Point** portocaliu stă lângă ea. World rămâne întunecat. În **Rendered**, obiectul are o parte luminată și o parte în umbră.  
- Dă fiecărei piese un nume (`F2`) și salvează fișierul `Prenume_Nume_B3_L09_Tema.blend`.
