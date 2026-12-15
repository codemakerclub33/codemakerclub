# Lecția 8 — Transport în oraș
### Mașina, autobuzul și stația
**Modulul 4 · Orașul nostru**  
**Code Maker Club · City Builder**

> În Modulul 3, mașinuța era mare, ca să i se vadă axul. Azi aceeași idee stă **pe stradă**, la scara orașului: o mașină de câțiva milimetri, un autobuz cu ferestre și o stație lângă trotuar. Roțile rămân piese separate doar la bonus, unde remorca se cuplează cu joc, ca în lecția cu mașinuța.  
> Proiect: **„Transportul”**  
> Fișier: `Prenume_Nume_T4_L08` și `Prenume_Nume_T4_L08_B` (stația)

---

## Obiectiv
La finalul orei pe asfalt se vede **trafic**, iar lângă trotuar o **stație**.  
**Minim:** **Obiectul 1:** mașină (corp `10 · 4 · 2`, cabină `5 · 3,6 · 1,5`, **4 roți** `Ø3 · 0,8`) și autobuz (`24 · 5 · 8`, **5 ferestre**, **4 roți** `Ø4 · 1`), ambele pe asfalt, la înălțimea **4**. **Obiectul 2:** stație (acoperiș `10 · 3 · 0,6`, doi stâlpi `0,8 · 0,8 · 6`) lângă trotuar, nu pe bandă. Cel puțin **8 unelte diferite**.  
**Ținta orei (Complet):** **3 mașini** de culori diferite, una pe cealaltă bandă, și un semn de stație (stâlp + placă).

## De ce contează
O mașină de `4,5` m are cam `9–10` mm. Dacă o faci cât casa (`24` mm), nu mai e la scară și nu încape pe asfaltul de `12` mm.  
Autobuzul de `24` mm lungime înseamnă `12` m. E lung cât o casă, dar îngust: `5` mm, ca să rămână pe stradă.

**Notă:** imprimanta nu e la oră. Copia din L7. Vehiculele stau pe asfalt (fața la `4`). Trotuarul are doar `2` mm lățime, iar acoperișul stației are `3` mm adâncime, deci stația stă pe **zona** de lângă trotuar (fața la `4`), nu pe fâșie.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recap asfaltul de 12 mm · cât de lată are voie să fie o mașină? |
| 10–42 | **Obiectul 1** — mașina și autobuzul |
| 42–70 | **Obiectul 2** — stația |
| 70–85 | **Complet** — încă două mașini și semnul |
| 85–110 | **Bonus ★★★** — remorca cu cârlig |
| 110–120 | Recap, quiz, salvare |

**Încearcă tu, adunate:** obiectul 1 = 23 min (în 32), obiectul 2 = 11 min (în 28), Complet = 12 min (în 15).

**Unelte:** <span style="color:#1E90FF;font-weight:700">Box</span> · <span style="color:#1E90FF;font-weight:700">Cylinder</span> · <span style="color:#00A600;font-weight:700">Hole</span> · <span style="color:#E65722;font-weight:700">Align (L)</span> · <span style="color:#DC143C;font-weight:700">Ctrl+D</span> · <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · <span style="color:#E65722;font-weight:700">conul negru</span> · <span style="color:#00A600;font-weight:700">Color</span> · <span style="color:#D400D4;font-weight:700">Front</span> · <span style="color:#D400D4;font-weight:700">Top</span>

---

## Pas cu pas

**Obiectul 1 — Două vehicule**

### 1) Copia orașului
1. Duplicate `T4_L07` → `Prenume_Nume_T4_L08`  
2. Snap Grid **1.0 mm**. Pentru roți poți trece la **0.5 mm**

**Încearcă tu — Copia (3 min)**  
- [ ] Parcul și străzile sunt pe placă, numele e `T4_L08`  

### 2) Mașina
1. Corp `Box` **10 · 4 · 2**  
2. Cabină `Box` **5 · 3,6 · 1,5** pe jumătatea din față a corpului  
3. Roată `Cylinder` **3 · 3 · 0,8**, culcată (rotită 90° ca să stea ca o roată, nu ca un turn)  
4. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> până ai **4** roți, două pe fiecare latură, câte una spre fiecare capăt  
5. <span style="color:#DC143C;font-weight:700">Ctrl+G</span> · o culoare pe caroserie  
6. O pui pe asfalt, la **4**, pe o bandă, nu pe trecerea de pietoni și nu pe giratoriu

**Încearcă tu — Mașina (10 min)**  
- [ ] Corp **10 · 4 · 2**, cabină, **4** roți  
- [ ] Stă pe asfalt, la **4**, și e mai îngustă decât strada  

### 3) Autobuzul
1. Corp `Box` **24 · 5 · 8**  
2. Fereastră Hole **3 · 2 · 2**, intrată `1` mm în laterală, la înălțimea `4` față de baza corpului  
3. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> de **4** ori, pas **4 mm**: **5 ferestre**  
4. Patru roți `Cylinder` **4 · 4 · 1**, culcate  
5. Group. Îl pui pe cealaltă porțiune de asfalt, la **4**, fără să acopere o trecere

**Încearcă tu — Autobuzul (10 min)**  
- [ ] **24 · 5 · 8**, **5** ferestre, **4** roți, pe asfalt  

**Obiectul 2 — Stația**

### 4) Doi stâlpi și un acoperiș
1. Proiect `Prenume_Nume_T4_L08_B`  
2. Doi stâlpi `Box` **0,8 · 0,8 · 6**, la `8` mm unul de altul  
3. Acoperiș `Box` **10 · 3 · 0,6** pe ei  
4. Group

**Încearcă tu — Stația (6 min)**  
- [ ] Acoperiș **10 · 3 · 0,6** pe doi stâlpi de **6** mm  

### 5) Lângă trotuar
1. Copiezi stația în oraș, pe **zona** lipită de trotuar, cu baza la **4**. Fâșia de trotuar are `2` mm, acoperișul are `3` mm: pe fâșie nu încape  
2. Nu o pui pe asfalt și nu o lași să iasă în bandă  
3. Autobuzul poate sta în dreptul ei, pe stradă

**Încearcă tu — Locul (5 min)**  
- [ ] Stația e pe zona de lângă trotuar, autobuzul pe asfalt, în dreptul ei  

**Complet**

### 6) Încă două mașini și semnul
1. <span style="color:#DC143C;font-weight:700">Ctrl+D</span> pe mașină, de două ori. Culori diferite. Le așezi una în spatele alteia, cu **4 mm** între ele, pe aceeași bandă  
2. Una dintre ele o muți pe **cealaltă bandă**, cu fața în sens opus: o rotești `180°`  
3. Semn de stație: stâlp `Cylinder` `Ø0,6 · 7` și placă `Box` `3 · 0,3 · 2`, lângă stație. Stâlpul încape pe trotuar (are `0,6` mm). Placa are grosimea `0,3` spre stradă, ca să nu iasă de pe fâșia de `2` mm  
4. Niciun vehicul nu stă pe dungile albe

**Încearcă tu — Complet (12 min)**  
- [ ] **3** mașini, culori diferite, una pe sensul celălalt  
- [ ] Semn de stație lângă acoperiș  

---

## Greșeli frecvente
1. **Mașina e mai lată decât strada** — lățimea e `4`, strada are `12`. Dacă ai inversat `10` cu `4`, o rotești.  
2. **Roțile stau ca niște turnuri** — cilindrul se culcă `90°`.  
3. **Vehiculul stă pe iarbă** — îl muți pe fâșia gri de asfalt.  
4. **Stația e în bandă** — stă pe zona de lângă trotuar, baza la `4`, nu pe asfalt.  
5. **Ferestrele autobuzului trec prin tot corpul** — gaura intră `1` mm, pe o singură latură.

---

## De făcut azi — „Transportul”

| | Ce trebuie |
|--|------------|
| **Minim** | Pașii **1–5** — o mașină, un autobuz, o stație |
| **Complet** | Minim + pasul **6** — 3 mașini, un semn |

### Pasul 1 — Vehicule *(Minim)*
- [ ] Mașină **10 · 4 · 2** + cabină + 4 roți  
- [ ] Autobuz **24 · 5 · 8**, 5 ferestre, 4 roți  
- [ ] Ambele pe asfalt, la **4**  

### Pasul 2 — Stația *(Minim)*
- [ ] Acoperiș **10 · 3 · 0,6**, stâlpi de **6**, pe zona de lângă trotuar  

**→ Ai Minim când:** din Top, mașina și autobuzul sunt pe gri, stația pe zona de lângă trotuar.

### Pasul 3 — Complet
- [ ] 3 mașini, culori diferite, una întoarsă · semn de stație  

**Gata Complet când:** spui câți metri are autobuzul (`12`) și de ce nu are voie să stea pe trecere.

---

## Bonus ★★★ — Provocare: Remorca
*Doar dacă ai terminat Complet. În `T4_L08`, în spatele unei mașini. Cârligul are joc, ca la mașinuța din Modulul 3.*

- [ ] **Treapta 1 — Lada.** `Box` `8 · 4 · 2`, la `4`, pe aceeași bandă, la `6` mm în spatele mașinii.  
- [ ] **Treapta 2 — Două roți.** Doi `Cylinder` `Ø3 · 0,8`, culcați, pe laturile lăzii. Grupate cu lada.  
- [ ] **Treapta 3 — Proțapul.** Un `Box` `6 · 1 · 0,6` din fața lăzii spre mașină. La capăt, o gaură Hole `Ø2`.  
- [ ] **Treapta 4 — Cârligul.** Pe spatele mașinii, un `Cylinder` `Ø1,2 · 2`, vertical. E mai subțire decât gaura. **Nu** grupezi remorca cu mașina.  
- [ ] **Treapta 5 — Cuplarea.** Așezi gaura peste cârlig. Rămâne aer în gaură.  
- [ ] **Treapta 6 — Proba.** Muți remorca `2` mm în lateral și o aduci la loc. Mașina nu se mișcă odată cu ea. Cu `Ruler`, între ele ai lăsat locul proțapului.  

**Verificare:** colegul ridică remorca de pe cârlig și o pune la loc. Mașina rămâne pe bandă.

---

## Recapitulare rapidă
1. La scara orașului, mașina are câțiva milimetri și încape pe asfalt  
2. Autobuzul e lung, dar tot pe stradă  
3. Stația stă pe zona de lângă trotuar, baza la `4`  
4. Trecerea de pietoni rămâne liberă  
5. Remorca se cuplează cu joc și rămâne o piesă separată

## Quiz scurt
1. De ce mașina din oraș e mai mică decât mașinuța din Modulul 3?  
2. Cât e lățimea mașinii și cât e strada?  
3. Unde stă stația?  
4. Câte ferestre are autobuzul?  
5. De ce remorca nu se grupează cu mașina?

## Temă (opțional)
- Dacă ai doar Minim: acasă schimbi culoarea mașinii și o muți `10` mm mai în față, tot pe asfalt.  
- Dacă ai Complet: numeri roțile de pe stradă.  
- Dacă ai terminat și Bonusul: a doua remorcă, cu același cârlig, în șir.

## Ce urmează
În lecția 9 adăugăm **felinare**, **semafor** și **indicatoare**, mici și repetate pe același pas.
