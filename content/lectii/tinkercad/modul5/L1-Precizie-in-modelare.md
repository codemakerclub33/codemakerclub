# Lecția 1 — Precizie în modelare
**Modulul 5 · Avansat și proiectare tehnică**  
**Code Maker Club · Design Pro**  
**Public:** recomandat **10+**

> Plăcuța de pe primărie, din orașul Modulului 4, intră în atelier. Azi fiecare cotă se spune cu voce tare, fără „aproximativ”.  
> Proiect: **„Piesa cu cote”** · `Prenume_Nume_T5_L01`

---

## Obiectiv
La finalul orei ai o **plăcuță cu 2 găuri**, făcută cu numere, și o **fișă de cote** verificată cu Ruler.  
**Minim:** placă **60 × 30 × 5** · 2 găuri **Ø6** cu centrele la **10 mm** de capete (distanța dintre ele: **40 mm**) · verificat cu **Ruler** *(marginile găurilor la 7–13 și 47–53)* · fișa de cote verificată.  
**Complet:** Minim + o **fantă** **20·6·7** exact la mijloc + verificarea tuturor cotelor cu Ruler.

## De ce contează
Un obiect care se va imprima trebuie să fie **exact**. O gaură făcută „din ochi” poate ieși cu 1 mm mai încolo — și piesa nu se mai potrivește cu alta.  
Astăzi înveți trei obiceiuri: **tastezi** mărimile, folosești **Snap Grid** fin și **verifici** cu Ruler.

**Notă:** imprimanta 3D **nu** e folosită la oră — doar design.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Ce înseamnă „cotă”? Unde e Ruler? Citim un plan tehnic simplu |
| 10–45 | Pas cu pas: placa · găurile · verificarea cu Ruler |
| 45–80 | Complet: fanta și fișa de cote |
| 80–105 | **Bonus ★★★** — plăcuța primăriei, 6 trepte |
| 105–120 | Verificare în perechi, recap, salvare |

**Unelte azi:** **Box** · **Cylinder** · **Hole** · mărimi cu numere (mânerul alb din colț) · mutare exactă cu **săgețile de la tastatură** · **Snap Grid 0.5 / 1** · **Align** (**L**, inclusiv marginile) · **Ruler** · **Ctrl+D** · **Ctrl+G**

---

## Pas cu pas

### 1) Proiect nou
1. **Create new design** · nume `Prenume_Nume_T5_L01`  
2. Snap Grid (jos, dreapta): **1.0 mm** *(pentru mărimi cu zecimale îl pui pe 0.5)*

> **Două trucuri pentru toată ora:**  
> • **Mutare exactă:** selectezi piesa și apeși **săgețile** de la tastatură. O apăsare = un pas de Snap Grid *(la 1.0 mm: 7 apăsări = 7 mm; poți ține tasta apăsată)*. Lucrează din vederea normală sau din **Top**.  
> • **Zecimale:** în Tinkercad scrii **6.2** cu **punct** (nu cu virgulă). În lecție le scriem cu virgulă, ca în română.

**Gata când:**  
- [ ] Proiectul e creat și redenumit `Prenume_Nume_T5_L01`  

### 2) Placa
1. **Box** → mânerul alb din colț → tastezi **60 · 30 · 5**  
2. Placa stă pe plan; o poți lăsa unde e — **Ruler** se pune mai târziu pe colțul ei

**Gata când:**  
- [ ] Placa are **60 · 30 · 5**  

### 3) Prima gaură
1. **Cylinder** → **6 · 6 · 7** → **Hole**  
2. Selectezi gaura și placa → **L** → mijloc pe **față–spate** *(centrată pe lățime)*  
3. Selectezi gaura și placa → **L** → marginea din **stânga** *(gaura începe de la marginea plăcii)*  
4. O muți **7 mm spre dreapta** *(gaura are Ø6; marginea ei din stânga la 7 mm înseamnă centrul la 7 + 3 = **10 mm**)*  
5. O cobori **1 mm** cu conul negru *(gaura merge de la −1 la 6 mm: trece prin toată placa de 5 mm, cu 1 mm în plus pe fiecare parte)*

**Gata când:**  
- [ ] Prima gaură (**6 · 6 · 7**, Hole) începe la **7 mm** de marginea stângă  
- [ ] Gaura trece prin toată placa (coborâtă **1 mm**)  

### 4) A doua gaură
1. **Ctrl+D** → muți copia **40 mm spre dreapta** *(40 de apăsări · centrul ajunge la 50 mm: tot la 10 mm de celălalt capăt)*  
2. Selectezi placa și ambele găuri → **Ctrl+G**

**Gata când:**  
- [ ] A doua gaură e la **40 mm** de prima (centrul la **50 mm**)  
- [ ] Placa și găurile sunt grupate  

### 5) Verificare cu Ruler
1. Apeși **Ruler** *(colțul din dreapta-sus)* și îl pui pe colțul din stânga-față al plăcii  
2. Selectezi o gaură: Ruler arată distanțele până la **marginile** ei  
3. Gaura 1: marginile la **7** și **13** *(centrul = la mijloc = 10)* · gaura 2: **47** și **53** *(centrul 50)*

**Gata când:**  
- [ ] Am parcurs toate punctele din verificare  
- [ ] Am corectat ce nu se potrivea  

### 6) Complet — fanta
1. **Box** → **20 · 6 · 7** → **Hole**  
2. **L** cu placa → mijloc pe ambele axe  
3. O cobori **1 mm** · **Ctrl+G** cu placa  
4. Cu Ruler: fanta începe la **20 mm** de capătul din stânga și se termină la **40 mm** *(20 + 20)*
5. Verifici că nu atinge găurile *(găurile se termină la 13 și încep la 47)*

**Gata când:**  
- [ ] Fanta (**20 · 6 · 7**) începe la **20 mm** și se termină la **40 mm**  
- [ ] Fanta nu atinge găurile  

### 7) Fișa de cote *(o verifici cu Ruler)*

| Element | Mărime | Unde e |
|---------|--------|--------|
| Placă | 60 · 30 · 5 | — |
| Gaura 1 | Ø6 | centrul la 10 de margine |
| Gaura 2 | Ø6 | centrul la 50 de margine |
| Distanța între găuri | 40 | de la centru la centru |
| Fantă *(Complet)* | 20 · 6 | începe la 20 |

**Gata când:**  
- [ ] Ai verificat cu Ruler fiecare cotă din fișă  

---

## Greșeli frecvente
1. **Tragi din colț fără să tastezi** — mărimile ies „aproape”. Tastează numerele.  
2. **Confunzi diametrul cu raza** — Ø6 înseamnă lățimea întreagă, raza e 3.  
3. **Gaura nu taie** — nu e Hole sau nu ai dat **Ctrl+G**.  
4. **Gaura nu e coborâtă 1 mm** — fața ei de jos stă exact pe fața plăcii și poate rămâne o peliculă subțire.  
5. **Distanța e măsurată de la margine la margine, nu de la centru la centru** — la găuri măsurăm de la centru.  
6. **Snap Grid prea mare** — la 5 mm nu poți face 7 mm. Pune 0.5 sau 1.  
7. **Ruler rămas pe plan** — îl muți când ai terminat.

---

## De făcut azi — „Piesa cu cote”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Placă 60·30·5 · 2 găuri Ø6 cu centrele la 10 și 50 · verificat cu Ruler · fișa de cote |
| **Complet** | + fantă 20·6·7 la mijloc, verificată cu Ruler |

### Pasul 1 — Minim
- [ ] Placă **60·30·5** (tastată)  
- [ ] Prima gaură la 10 mm de capăt  
- [ ] A doua gaură cu **Ctrl+D**, la 40 mm distanță  
- [ ] **Ctrl+G** · Ruler confirmă marginile găurilor (7–13 și 47–53), deci centrele 10 și 50  
- [ ] Fișa de cote verificată  

### Pasul 2 — Complet
- [ ] Fantă centrată  
- [ ] Ruler: fanta de la 20 la 40 mm  
- [ ] **Color** · numele `T5_L01` e corect  

---

## Bonus ★★★ — Provocare: Plăcuța primăriei
*Doar dacă ai terminat Complet. Aceleași cote, una câte una. Treapta următoare începe după ce ai încheiat-o pe cea dinainte.*

- [ ] **Treapta 1 — Încă două găuri.** Două găuri **Ø4**, centrele la **6 mm** de marginea din față și de cea din spate, pe linia de mijloc (x = 30). Le calculezi înainte să le muți.  
- [ ] **Treapta 2 — Numele.** Textul tău, Hole înalt **2**, ridicat la **4**: rămâne **1 mm** adâncime. Se citește normal.  
- [ ] **Treapta 3 — A doua placă.** `Box` **70 · 30 · 5**. Aceleași două găuri **Ø6** la **10 mm** de capete. A doua gaură are centrul la **60**. O verifici cu Ruler.  
- [ ] **Treapta 4 — Fanta.** Pe placa nouă, o fantă **20 · 6 · 7** la mijloc, ca la Complet.  
- [ ] **Treapta 5 — Distanța.** Între centrele găurilor de Ø6 de pe placa de 70 mm sunt **50 mm**, nu 40. Scrii diferența.  
- [ ] **Treapta 6 — Fișa.** Pe foaie: lungime, lățime, grosime, două diametre, două distanțe de la capete. Un coleg verifică un rând cu Ruler.

## Recapitulare rapidă
1. Tastezi mărimile — nu tragi „din ochi”  
2. Gaura: Ø = lățimea întreagă; poziția o măsori până la **centru**  
3. Hole + **Ctrl+G** = decupaj  
4. **Ruler** verifică ce ai desenat *(arată marginile; centrul e la mijloc)*

**Quiz scurt:**  
- La ce distanță de capăt e centrul unei găuri Ø6 a cărei margine e la 7 mm? *(10)*  
- De ce măsurăm găurile de la centru?  
- Ce faci dacă piesa nu se potrivește: tragi sau tastezi?

## Temă
Opțional: măsoară cu o riglă o piesă de acasă (un capac, un cartonaș) și modeleaz-o într-un proiect nou `T5_L01_B`, cu cotele ei.
