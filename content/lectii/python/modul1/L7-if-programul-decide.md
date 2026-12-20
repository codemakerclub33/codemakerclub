# LECȚIA 7 — Chestionarul
### if: programul decide
**Modulul 1 · Primii pași în Python · 2 ore**  
**Code Maker Club · Python Starter**

> Până acum programele tale făceau mereu același lucru. Azi înveți **instrucțiunea `if`**: programul se uită la o situație și **alege** ce să facă.  
> Proiect: **„Chestionarul”** · fișier: `Prenume_Nume_P1_L7.py`

---

## Ce facem azi
La finalul orei scrii condiții cu `==`, `!=`, `<`, `>`, `<=`, `>=`, folosești `if`, `else` și `elif`, înțelegi rolul **indentării** și compari texte. Fiecare joc ia decizii: „dacă jucătorul atinge monstrul, pierde o viață”. Fiecare aplicație la fel: „dacă parola e corectă, intri”. Fără `if`, un program nu poate alege.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recapitulare L6 |
| 10–30 | Comparații și `if` (**Exemplele 1–2**) |
| 30–50 | `else` (**Exemplul 3**) |
| 50–75 | `elif` (**Exemplele 4–5**) |
| 75–95 | Text în condiții (**Exemplul 6**) |
| 95–105 | Litere mari și mici la răspunsuri (**Exemplul 7**) |
| 105–118 | Mini-proiect (**Exemplul 8**) |
| 118–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `==  !=  <  >  <=  >=` | Compară două valori; rezultatul e `True` sau `False` | `varsta >= 12` |
| `if condiție:` | Face ceva doar dacă e adevărat (liniile indentate) | `if scor > 10:` |
| `else:` | Face altceva, dacă nu e adevărat | `else:` |
| `elif condiție:` | Alte variante, verificate pe rând | `elif nota >= 7:` |
| `.lower()` | Acceptă „da”, „DA” și „Da” | `raspuns.lower() == "da"` |

---

## 1. Recapitulare rapidă din L6

- Textul se pune între ghilimele; `f"..."` pune variabile în text.
- `text.lower()` transformă în litere mici.
- `==` **compară**, iar `=` **pune în cutie**.

**Încearcă tu (3 min)**  
- [ ] Afișează `True` sau `False` pentru `5 > 3` și `2 == 3`  

---

## 2. Comparații

| Semn | Înseamnă | Exemplu | Rezultat |
|------|----------|---------|----------|
| `==` | egal | `5 == 5` | `True` |
| `!=` | diferit | `5 != 3` | `True` |
| `<` | mai mic | `3 < 5` | `True` |
| `>` | mai mare | `3 > 5` | `False` |
| `<=` | mai mic sau egal | `5 <= 5` | `True` |
| `>=` | mai mare sau egal | `4 >= 5` | `False` |

Rezultatul unei comparații este `True` sau `False`.

---

## 3. Instrucțiunea `if`

### Exemplul 1 — Prima decizie

```python
varsta = 12
if varsta >= 10:
    print("Poti intra in club!")
print("Program terminat.")
```

**Ieșire:**
```text
Poti intra in club!
Program terminat.
```

Citește așa: „**dacă** `varsta` este cel puțin 10, **atunci** afișează mesajul”.

Reguli importante:
1. După condiție vine **două puncte** `:`.
2. Liniile care aparțin lui `if` se scriu **mai la dreapta**, cu **4 spații** (sau apeși **Tab**). Aceasta se numește **indentare**.
3. Linia `print("Program terminat.")` nu e indentată, deci **nu** aparține lui `if`: se execută mereu.

### Exemplul 2 — Mai multe linii în `if`

```python
scor = 120
if scor > 100:
    print("Felicitari!")
    print("Ai depasit 100 de puncte.")
    print("Esti campion!")
print("Gata.")
```

**Ieșire:**
```text
Felicitari!
Ai depasit 100 de puncte.
Esti campion!
Gata.
```

Toate liniile indentate la fel formează un **bloc**: se execută împreună, dacă condiția e adevărată. Dacă `scor` era `50`, ar fi apărut doar `Gata.`.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 1** (Prima decizie)  
- [ ] Am scris și am rulat **Exemplul 2** (Mai multe linii în `if`)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 4. `else`: altfel

### Exemplul 3 — Una sau alta

```python
numar = int(input("Scrie un numar: "))
if numar % 2 == 0:
    print("Numarul este par")
else:
    print("Numarul este impar")
```

**Ieșire:**
```text
Scrie un numar: 8
Numarul este par
```

`else` este „în caz contrar”. Se execută **doar** când condiția de la `if` este falsă. Și `else` are `:` și un bloc indentat. Încearcă programul cu `7`!

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 3** (Una sau alta)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 5. `elif`: mai multe variante

### Exemplul 4 — Calificativul

```python
nota = int(input("Ce nota ai luat? "))
if nota >= 9:
    print("Foarte bine!")
elif nota >= 7:
    print("Bine")
elif nota >= 5:
    print("Suficient")
else:
    print("Mai trebuie sa inveti")
```

**Ieșire:**
```text
Ce nota ai luat? 8
Bine
```

`elif` vine de la „else if” (altfel, dacă…). Python verifică condițiile **de sus în jos** și o execută pe **prima** care e adevărată; restul le sare. De aceea ordinea contează: începem cu cea mai mare notă.

### Exemplul 5 — Ce se întâmplă dacă schimbi ordinea?

```python
nota = 10
if nota >= 5:
    print("Suficient")
elif nota >= 9:
    print("Foarte bine!")
```

**Ieșire:**
```text
Suficient
```

Pentru nota `10`, prima condiție (`nota >= 5`) e adevărată, deci Python nu se mai uită la a doua. De aceea am început cu `>= 9` în exemplul anterior!

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 4** (Calificativul)  
- [ ] Am scris și am rulat **Exemplul 5** (Ce se întâmplă dacă schimbi ordinea?)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 6. Texte în condiții

### Exemplul 6 — Parola

```python
parola = input("Parola: ")
if parola == "python":
    print("Bine ai venit!")
else:
    print("Parola gresita.")
```

**Ieșire:**
```text
Parola: python
Bine ai venit!
```

Textele se compară cu `==`. Atenție: `"Python"` și `"python"` sunt **diferite**!

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 6** (Parola)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 7. Litere mari sau mici?

### Exemplul 7 — Răspuns „da” în orice fel

```python
raspuns = input("Vrei sa continui? (da/nu) ")
if raspuns.lower() == "da":
    print("Continuam!")
else:
    print("Ne oprim.")
```

**Ieșire:**
```text
Vrei sa continui? (da/nu) DA
Continuam!
```

Utilizatorul poate scrie `da`, `Da`, `DA` sau `dA`. Cu `.lower()` transformăm răspunsul în litere mici înainte de comparație, ca să funcționeze pentru toate.

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 7** (Răspuns „da” în orice fel)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 8. Mini-proiect

### Exemplul 8 — Chestionarul

```python
print("=== Chestionar ===")
scor = 0

r1 = input("1. Care e capitala Romaniei? ")
if r1.lower() == "bucuresti":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era Bucuresti.")

r2 = int(input("2. Cat face 7 * 8? "))
if r2 == 56:
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era 56.")

r3 = input("3. De ce culoare e cerul senin? ")
if r3.lower() == "albastru":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era albastru.")

print("-" * 20)
print(f"Scor: {scor} din 3")
if scor == 3:
    print("Excelent!")
elif scor >= 2:
    print("Bravo!")
else:
    print("Mai incearca!")
```

**Ieșire:**
```text
=== Chestionar ===
1. Care e capitala Romaniei? Bucuresti
Corect!
2. Cat face 7 * 8? 56
Corect!
3. De ce culoare e cerul senin? albastru
Corect!
--------------------
Scor: 3 din 3
Excelent!
```

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 8** (Chestionarul)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## De făcut azi — „Chestionarul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un program cu `if` și `else` care răspunde diferit după vârstă sau după un număr |
| **Complet** | Minim + un lanț cu `elif` și un chestionar cu scor |

### Pasul 1 — Minim
- [ ] Un program cu `if` și `else` care răspunde diferit după vârstă sau după un număr  

### Pasul 2 — Complet
Scrie un chestionar cu **cel puțin 4 întrebări** (cel puțin una cu număr și una cu text), care:
1. numără scorul;
2. spune „Corect!” sau „Greșit” după fiecare răspuns;
3. la final afișează scorul și un mesaj, diferit după scor (cu `if / elif / else`).

**Gata când:**  
- [ ] Chestionarul are minimum 4 întrebări  
- [ ] Scorul se calculează corect  
- [ ] Folosește `if`, `elif` și `else`  
- [ ] Comparația de text folosește `.lower()`  
- [ ] Fișierul se numește `Prenume_Nume_P1_L7.py`  

---

## Bonus ★★★ — Provocare: Chestionarul, runda a doua
*Doar dacă ai terminat Complet. Lucrezi pe **propriul tău** chestionar: păstrează-l și îmbunătățește-l.*

- [ ] Adaugă o **întrebare nouă** cu răspuns număr și indiciu: dacă răspunsul e prea mic spune „Prea mic”, dacă e prea mare spune „Prea mare” (`if`, `elif`, `else`). Scorul maxim crește cu 1  
- [ ] Adaugă o **întrebare de 2 puncte**: dacă răspunsul e corect, `scor += 2`. Scorul maxim crește cu 2  
- [ ] Schimbă verdictul final în **4 trepte** (cu `elif`): de exemplu Excelent, Bravo, Mai încearcă, Citește din nou lecția  
- [ ] Afișează scorul și în **procente**, cu o zecimală (`{procent:.1f}`)

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `SyntaxError: invalid syntax` la `if x = 5:` | Ai folosit `=` în loc de `==` | `if x == 5:` |
| `SyntaxError` după `if x > 5` | Ai uitat `:` | `if x > 5:` |
| `IndentationError: expected an indented block` | Nu ai indentat linia de sub `if` | Pune 4 spații la începutul liniei |
| `IndentationError: unindent does not match` | Indentare nepotrivită (spații diferite) | Folosește mereu 4 spații pe același nivel |
| `else` nu are `:` | Ai scris `else` fără două puncte | `else:` |
| Mereu se execută prima variantă | Condițiile sunt în ordine greșită | Pune întâi cea mai restrictivă |
| Parola „corectă” e respinsă | `"Python"` ≠ `"python"` | Folosește `.lower()` sau compară exact |

---

## Recapitulare pe scurt

- Comparațiile `==`, `!=`, `<`, `>`, `<=`, `>=` dau `True` sau `False`.
- `if condiție:` execută blocul indentat doar dacă e adevărată.
- `else:` se execută când condiția e falsă.
- `elif` adaugă variante noi; Python o alege pe **prima** adevărată.
- **Indentarea** (4 spații) arată ce linii aparțin blocului.
- `==` compară, `=` pune în cutie.
- Pentru texte, `.lower()` face comparația mai prietenoasă.

---

## Quiz scurt
- Ce valori dă o comparație?  
- Când se execută blocul de după `else`?  
- Dacă mai multe condiții `elif` sunt adevărate, pe care o alege Python?  
- La ce folosește indentarea?  
- De ce folosim `.lower()` când comparăm texte?  

---

## Temă
1. Refă **4 exemple la alegere** din cele 8, scrise de mână (nu copiate).
2. Scrie un program care citește două numere și afișează care e mai mare, sau „sunt egale”.  
3. Scrie un program „Semafor”: citește culoarea (`rosu`, `galben`, `verde`) și afișează ce are de făcut pietonul.  
4. Salvează totul ca `Tema_P1_L7_Prenume_Nume.py`.

### Exemple pentru acasă
Două exemple în plus, de rulat și de înțeles singur.

#### Acasă 1 — Temperatura

```python
temperatura = int(input("Cate grade sunt afara? "))
if temperatura < 0:
    print("Ingheat! Pune caciula.")
elif temperatura < 15:
    print("Racoare, ia o geaca.")
elif temperatura < 25:
    print("Vreme buna.")
else:
    print("Cald! Bea apa.")
```

**Ieșire:**
```text
Cate grade sunt afara? 28
Cald! Bea apa.
```

#### Acasă 2 — `if` în `if`

```python
numar = int(input("Scrie un numar: "))
if numar > 0:
    print("Numar pozitiv")
    if numar % 2 == 0:
        print("... si este par")
    else:
        print("... si este impar")
else:
    print("Numarul nu este pozitiv")
```

**Ieșire:**
```text
Scrie un numar: 12
Numar pozitiv
... si este par
```

Poți pune un `if` **în interiorul** altui `if`. Fiecare nivel se **indentează încă o dată** (încă 4 spații).

### Încă două exerciții

**Ce afișează?** Gândește-te, apoi verifică în Thonny:

```python
x = 15
if x > 10:
    print("A")
if x > 20:
    print("B")
else:
    print("C")
if x % 5 == 0:
    print("D")
elif x > 0:
    print("E")
```

**Găsește greșelile.** Programul are 4 greșeli. Rescrie-l corect și explică fiecare corecție:

```text
varsta = int(input("Varsta: "))
if varsta = 18:
print("Esti major")
else
    print("Esti minor")
if varsta > 12
    print("Adolescent")
```

---

## Răspunsuri la bonus

*Uită-te aici doar după ce ai încercat singur. Există mai multe soluții bune; a ta poate arăta diferit. Fiecare soluție pornește de la chestionarul din Exemplul 8 (cu 3 întrebări); la al tău, cu mai multe întrebări, adaptează numerele din „din 3”, „din 4” și „din 5”. Ce scrie utilizatorul apare pe același rând cu întrebarea.*

### 1. O întrebare nouă, cu indiciu

```python
print("=== Chestionar ===")
scor = 0

r1 = input("1. Care e capitala Romaniei? ")
if r1.lower() == "bucuresti":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era Bucuresti.")

r2 = int(input("2. Cat face 7 * 8? "))
if r2 == 56:
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era 56.")

r3 = input("3. De ce culoare e cerul senin? ")
if r3.lower() == "albastru":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era albastru.")

r4 = int(input("4. Cate zile are o saptamana? "))
if r4 == 7:
    print("Corect!")
    scor += 1
elif r4 < 7:
    print("Prea mic!")
else:
    print("Prea mare!")

print("-" * 20)
print(f"Scor: {scor} din 4")
if scor == 4:
    print("Excelent!")
elif scor >= 3:
    print("Bravo!")
else:
    print("Mai incearca!")
```

**Ieșire:**
```text
=== Chestionar ===
1. Care e capitala Romaniei? Bucuresti
Corect!
2. Cat face 7 * 8? 56
Corect!
3. De ce culoare e cerul senin? albastru
Corect!
4. Cate zile are o saptamana? 5
Prea mic!
--------------------
Scor: 3 din 4
Bravo!
```

### 2. Întrebarea de 2 puncte

```python
print("=== Chestionar ===")
scor = 0

r1 = input("1. Care e capitala Romaniei? ")
if r1.lower() == "bucuresti":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era Bucuresti.")

r2 = int(input("2. Cat face 7 * 8? "))
if r2 == 56:
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era 56.")

r3 = input("3. De ce culoare e cerul senin? ")
if r3.lower() == "albastru":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era albastru.")

r4 = int(input("4. Intrebare de 2 puncte: cat face 12 * 12? "))
if r4 == 144:
    print("Corect, 2 puncte!")
    scor += 2
else:
    print("Gresit. Raspunsul era 144.")

print("-" * 20)
print(f"Scor: {scor} din 5")
if scor == 5:
    print("Excelent!")
elif scor >= 3:
    print("Bravo!")
else:
    print("Mai incearca!")
```

**Ieșire:**
```text
=== Chestionar ===
1. Care e capitala Romaniei? Bucuresti
Corect!
2. Cat face 7 * 8? 56
Corect!
3. De ce culoare e cerul senin? albastru
Corect!
4. Intrebare de 2 puncte: cat face 12 * 12? 144
Corect, 2 puncte!
--------------------
Scor: 5 din 5
Excelent!
```

### 3. Verdict în 4 trepte

```python
print("=== Chestionar ===")
scor = 0

r1 = input("1. Care e capitala Romaniei? ")
if r1.lower() == "bucuresti":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era Bucuresti.")

r2 = int(input("2. Cat face 7 * 8? "))
if r2 == 56:
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era 56.")

r3 = input("3. De ce culoare e cerul senin? ")
if r3.lower() == "albastru":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era albastru.")

print("-" * 20)
print(f"Scor: {scor} din 3")
if scor == 3:
    print("Excelent!")
elif scor == 2:
    print("Bravo!")
elif scor == 1:
    print("Mai incearca!")
else:
    print("Citeste din nou lectia!")
```

**Ieșire:**
```text
=== Chestionar ===
1. Care e capitala Romaniei? Bucuresti
Corect!
2. Cat face 7 * 8? 7
Gresit. Raspunsul era 56.
3. De ce culoare e cerul senin? verde
Gresit. Raspunsul era albastru.
--------------------
Scor: 1 din 3
Mai incearca!
```

### 4. Scorul în procente

```python
print("=== Chestionar ===")
scor = 0

r1 = input("1. Care e capitala Romaniei? ")
if r1.lower() == "bucuresti":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era Bucuresti.")

r2 = int(input("2. Cat face 7 * 8? "))
if r2 == 56:
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era 56.")

r3 = input("3. De ce culoare e cerul senin? ")
if r3.lower() == "albastru":
    print("Corect!")
    scor += 1
else:
    print("Gresit. Raspunsul era albastru.")

print("-" * 20)
print(f"Scor: {scor} din 3")
procent = scor * 100 / 3
print(f"Procent: {procent:.1f}%")
if scor == 3:
    print("Excelent!")
elif scor >= 2:
    print("Bravo!")
else:
    print("Mai incearca!")
```

**Ieșire:**
```text
=== Chestionar ===
1. Care e capitala Romaniei? bucuresti
Corect!
2. Cat face 7 * 8? 56
Corect!
3. De ce culoare e cerul senin? verde
Gresit. Raspunsul era albastru.
--------------------
Scor: 2 din 3
Procent: 66.7%
Bravo!
```

---
## Ce urmează — Lecția 8
Învățăm `and`, `or`, `not`: cum punem **mai multe condiții** laolaltă.
