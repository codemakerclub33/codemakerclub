# Lecția 9 — Detalii urbane
### Felinare, semafor și indicatoare
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> Orașul se vede de departe: case, blocuri, râu, mașini. De aproape îi lipsesc lucrurile mici. Azi le pui pe un **pas fix**, ca un șir de felinare să nu arate întâmplător. Semaforul stă la colțul intersecției, nu în mijlocul benzii.  
> Proiect: **„Detaliile”**  
> Fișier: `Prenume_Nume_T4_L09` și `Prenume_Nume_T4_L09_B` (indicatorul, făcut separat)

---

## Obiectiv
La finalul orei străzile au **mobilier**.  
**Minim:** **Obiectul 1:** un felinar (stâlp `0,8 · 0,8 · 8` + cap `3 · 1,2 · 1`) copiat până la **4 felinare**, la **20 mm** unul de altul, pe trotuar. Un **semafor** (stâlp `Ø0,8 · 9`, cutie `2 · 2 · 5`, 3 sfere `Ø1,5`) la un colț al intersecției. **Obiectul 2:** un indicator (stâlp `Ø0,6 · 7` + placă `3 · 0,3 · 3`). Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** **8 felinare** (ambele părți ale unei străzi), **4 semafoare** (câte un colț) și **3 indicatoare**.

## De ce contează
La scara `1 m = 2 mm`, un felinar de `4` m are `8` mm. E subțire. Dacă îl pui din ochi, șirul se strâmbă. Pasul de `20` mm înseamnă `10` m între stâlpi, o distanță pe care o poți spune cu voce tare.  
Semaforul are trei culori în **aceeași** ordine, sus în jos: roșu, galben, verde.

**Notă:** imprimanta nu e la oră. Copia din L8. Piesele mici le faci lângă placă, le grupezi, apoi le muți. Altfel le pierzi pe asfalt.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap trotuarul · `4 m = 8 mm` |
| 10–40 | **Obiectul 1** — 4 felinare și un semafor |
| 40–68 | **Obiectul 2** — indicatorul |
| 68–85 | **Complet** — șirul întreg și cele 4 colțuri |
| 85–110 | **Bonus ★★★** — mobilierul de colț |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 23 min (în 30), obiectul 2 = 9 min (în 28), Complet = 14 min (în 17).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#1E90FF;font-weight:700">Sphere</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#E65722;font-weight:700">Ruler</span> · <span style="color:#D400D4;font-weight:700">Top</span>

---

## Pas cu pas

**Obiectul 1 — Felinare și semafor**

### 1) Copia orașului
1. Duplicate `T4_L08` → `Prenume_Nume_T4_L09`  
2. Snap Grid **1.0 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Mașinile sunt pe asfalt, numele e `T4_L09`  

### 2) Un felinar
1. Stâlp `Box` **0,8 · 0,8 · 8**  
2. Cap `Box` **3 · 1,2 · 1** în vârful stâlpului, ieșit într-o parte, ca o lampă de stradă  
3. <span style="color:#DC143C;font-weight:700">Ctrl+G</span>  
4. Îl pui pe trotuar, baza la **5**

**Încearcă tu — Felinarul (6 min)**  
- [ ] Stâlp **0,8 · 0,8 · 8**, cap **3 · 1,2 · 1**, pe trotuar  

### 3) Patru, la pas egal
1. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> și muți copia **20 mm** de-a lungul trotuarului  
2. Încă de **2** ori: **4 felinare**  
3. <span style="color:#E65722;font-weight:700">Ruler</span> între primele două: **20**  
4. Niciunul nu stă în bandă și niciunul nu intră într-o clădire

**Încearcă tu — Șirul (6 min)**  
- [ ] **4** felinare, pas **20 mm**, toate pe trotuar  

### 4) Semaforul
1. Stâlp `Cylinder` **0,8 · 0,8 · 9**  
2. Cutie `Box` **2 · 2 · 5** în vârf  
3. Trei sfere **Ø1,5** pe cutie, una sub alta: roșu, galben, verde, de sus în jos  
4. Group. Îl pui la un **colț** al intersecției, pe trotuar, baza la **5**. Nu acoperă dungile albe

**Încearcă tu — Semaforul (8 min)**  
- [ ] Trei sfere, roșu sus, verde jos  
- [ ] Stă la colț, nu în intersecție  

**Obiectul 2 — Indicatorul**

### 5) Stâlp și placă
1. Proiect `Prenume_Nume_T4_L09_B`  
2. Stâlp `Cylinder` **0,6 · 0,6 · 7**  
3. Placă `Box` **3 · 0,3 · 3** în vârf  
4. Group

**Încearcă tu — Indicatorul (5 min)**  
- [ ] Stâlp **Ø0,6 · 7**, placă **3 · 0,3 · 3**  

### 6) Lângă o stradă
1. Îl copiezi în oraș, pe trotuar, la **5**, lângă o trecere, nu în locul semaforului  
2. Placa privește spre stradă

**Încearcă tu — La trecere (4 min)**  
- [ ] Indicatorul e pe trotuar și se vede din stradă  

**Complet**

### 7) Ambele părți, patru colțuri, trei plăci
1. Copiezi șirul de 4 felinare pe **partea cealaltă** a aceleiași străzi. Dacă copia cade pe asfalt, o muți până stă pe trotuar. Ai **8**  
2. Semaforul: <span style="color:#DC143C;font-weight:700">Ctrl+D</span> de **3** ori, câte unul la fiecare colț al intersecției. Aceeași ordine a culorilor  
3. Indicatorul: încă **2** copii, în locuri diferite (parc, școală), tot pe trotuar sau pe marginea zonei, nu pe asfalt  
4. <span style="color:#D400D4;font-weight:700">Top</span>: intersecția are 4 semafoare și benzile rămân libere pentru mașinile deja puse

**Încearcă tu — Complet (14 min)**  
- [ ] **8** felinare · **4** semafoare · **3** indicatoare  
- [ ] Niciun stâlp în mijlocul asfaltului  

---

## Greșeli frecvente
1. **Felinarul e invizibil** — e pe plan, lângă placă, nu pe trotuar. Baza la `5`.  
2. **Pasul s-a stricat** — ai mutat un stâlp cu mouse-ul. Revii la copie și la `20` mm.  
3. **Verdele e sus** — ordinea e roșu, galben, verde, de sus în jos.  
4. **Semaforul stă în giratoriu** — doar la colț, pe trotuar.  
5. **Ai grupat felinarul cu o mașină** — Undo. Fiecare felinar e grupul lui.

---

## De făcut azi — „Detaliile”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–6** — 4 felinare, 1 semafor, 1 indicator |
| **Complet** | Minim + pasul **7** — 8 felinare, 4 semafoare, 3 indicatoare |

### Pasul 1 — Felinare și semafor *(Minim)*
- [ ] 4 felinare, pas **20**, pe trotuar  
- [ ] Semafor cu 3 culori, la un colț  

### Pasul 2 — Indicatorul *(Minim)*
- [ ] Stâlp și placă, lângă o trecere  

**→ Ai Minim când:** șirul e drept și semaforul nu stă în bandă.

### Pasul 3 — Complet
- [ ] 8 felinare · 4 semafoare · 3 indicatoare · benzile libere  

**Gata Complet când:** spui câți metri sunt între două felinare (`10`) și care culoare e sus.

---

## Bonus ★★★ — Provocare: Colțul străzii
*Doar dacă ai terminat Complet. În `T4_L09`, la un singur colț, lângă semafor. Fiecare piesă are cel mult `2` mm pe direcția care intră în stradă, cât e lățimea trotuarului.*

- [ ] **Treapta 1 — Coșul.** `Cylinder` `Ø2 · 3`, la `5`.  
- [ ] **Treapta 2 — Banca mică.** Șei `Box` `6 · 2 · 0,6` pe două picioare `0,6 · 2 · 1,5`. Nu atinge coșul.  
- [ ] **Treapta 3 — Jardiniera.** `Box` `4 · 2 · 2` cu un Hole `3 · 1 · 1,2` de sus, grupat. În gaură, un `Cone` verde `2 · 0,6 · 1`: conul e mai îngust decât gaura de `1` mm, ca să se vadă înăuntru, nu prin pereți.  
- [ ] **Treapta 4 — Plăcuța străzii.** `Box` `6 · 0,3 · 1,5` pe un stâlp `Ø0,5 · 4`, cu un `Text` scurt, înălțime `1`, care se citește din `Top`.  
- [ ] **Treapta 5 — Alinierea.** Toate cele patru stau pe trotuar, la baza `5`, și niciuna nu intră pe asfalt. Le verifici din `Top`.  
- [ ] **Treapta 6 — Distanța.** Cu `Ruler`, între coș și bancă sunt cel puțin `2` mm. Scrii măsura.  

**Verificare:** colegul numește cele patru piese și arată că asfaltul de lângă colț e liber.

---

## Recapitulare rapidă
1. Felinarul are `8` mm, adică `4` m  
2. Pasul de `20` mm se păstrează cu Ctrl+D  
3. Semaforul: roșu, galben, verde, de sus în jos  
4. Stâlpii stau pe trotuar  
5. Piesele mici se grupează înainte să le muți pe placă

## Quiz scurt
1. Câți metri sunt între două felinare?  
2. Unde stă semaforul?  
3. Care culoare e sus?  
4. De ce grupezi felinarul înainte să-l muți?  
5. Câte semafoare are intersecția la Complet?

## Temă (opțional)
- Dacă ai doar Minim: acasă mai pui un felinar la același pas.  
- Dacă ai Complet: scrii pe foaie câte stâlpi ai în total.  
- Dacă ai terminat și Bonusul: același colț, copiat la al doilea colț, doar dacă încape.

## Ce urmează
În lecția 10 verifici **orașul întreg**, îi pui numele și îl prezinți. Plăcile colegilor se așază una lângă alta.
