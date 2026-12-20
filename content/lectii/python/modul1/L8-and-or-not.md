# LECȚIA 8 — Poarta parcului de distracții
### and, or, not
**Modulul 1 · Primii pași în Python · 2 ore**  
**Code Maker Club · Python Starter**

> Uneori o singură condiție nu ajunge: „ai bilet **și** ai peste 10 ani”, „e sâmbătă **sau** duminică”, „**nu** plouă”. Azi înveți cuvintele cu care legi condițiile între ele.  
> Proiect: **„Poarta parcului de distracții”** · fișier: `Prenume_Nume_P1_L8.py`

---

## Ce facem azi
La finalul orei folosești `and`, `or` și `not`, înțelegi tabelele de adevăr, scrii condiții pentru intervale și respecți ordinea în care Python le evaluează. Jocurile și aplicațiile iau decizii cu mai multe condiții deodată: „dacă jucătorul are cheia **și** ușa e aproape”, „dacă are 0 vieți **sau** timpul a expirat”. Fără `and` și `or`, ar trebui să scrii zeci de `if`-uri imbricate.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recapitulare L7 |
| 10–35 | `and` și `or` (**Exemplele 1–2**) |
| 35–50 | `not` și tabelele de adevăr (**Exemplele 3–4**) |
| 50–75 | Intervale (**Exemplul 5**) |
| 75–95 | Validarea unei parole și ordinea de evaluare (**Exemplele 6–7**) |
| 95–115 | Mini-proiect (**Exemplul 8**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `and` | Adevărat doar dacă ambele condiții sunt adevărate | `varsta >= 12 and inaltime >= 140` |
| `or` | Adevărat dacă măcar una e adevărată | `zi == "sambata" or zi == "duminica"` |
| `not` | Răstoarnă adevărul | `not ploua` |
| `1 <= x <= 10` | Verifică un interval | `1 <= scor <= 10` |

---

## 1. Recapitulare rapidă din L7

- `if` execută un bloc doar dacă o condiție e adevărată.
- `else` și `elif` adaugă alte variante.
- Comparațiile `==`, `!=`, `<`, `>`, `<=`, `>=` dau `True` sau `False`.

**Încearcă tu (3 min)**  
- [ ] Scrie un `if` care afișează „major” dacă `varsta >= 18`  

---

## 2. `and` și `or`

| Cuvânt | Se citește | Rezultatul e `True` când… |
|--------|-----------|---------------------------|
| `and` | **și** | **amândouă** condițiile sunt adevărate |
| `or` | **sau** | **cel puțin una** dintre condiții e adevărată |
| `not` | **nu** | condiția este **falsă** (inversează) |

### Exemplul 1 — `and`: și una, și alta

```python
varsta = 12
are_bilet = True
if varsta >= 10 and are_bilet:
    print("Poti intra!")
else:
    print("Nu poti intra.")
```

**Ieșire:**
```text
Poti intra!
```

Ca să intri, trebuie ca **ambele** să fie adevărate. Dacă `are_bilet` era `False`, mesajul era „Nu poti intra.”, chiar dacă vârsta era bună.

### Exemplul 2 — `or`: sau una, sau alta

```python
zi = "sambata"
if zi == "sambata" or zi == "duminica":
    print("Este weekend!")
else:
    print("Este zi de scoala.")
```

**Ieșire:**
```text
Este weekend!
```

Atenție la scriere: de fiecare dată scrii **ambele comparații complete**. Varianta `zi == "sambata" or "duminica"` este greșită, deși sună bine în română!

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 1** (`and`: și una, și alta)  
- [ ] Am scris și am rulat **Exemplul 2** (`or`: sau una, sau alta)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 3. `not` și tabelele de adevăr

### Exemplul 3 — `not`: invers

```python
ploua = False
if not ploua:
    print("Putem iesi la joaca!")
else:
    print("Stam in casa.")
```

**Ieșire:**
```text
Putem iesi la joaca!
```

`not ploua` este adevărat când `ploua` este `False`.

### Exemplul 4 — Tabelele de adevăr

```python
print(True and True)
print(True and False)
print(False and False)
print(True or False)
print(False or False)
print(not True)
print(not False)
```

**Ieșire:**
```text
True
False
False
True
False
False
True
```

Rezumat:

| A | B | `A and B` | `A or B` |
|---|---|-----------|----------|
| `True` | `True` | `True` | `True` |
| `True` | `False` | `False` | `True` |
| `False` | `True` | `False` | `True` |
| `False` | `False` | `False` | `False` |

Poți ține minte simplu: `and` este „strict” (cere ambele), `or` este „blând” (îi ajunge una).

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 3** (`not`: invers)  
- [ ] Am scris și am rulat **Exemplul 4** (Tabelele de adevăr)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 4. Situații din viața reală

### Exemplul 5 — Interval: scorul trebuie să fie între 1 și 10

```python
scor = int(input("Scrie un scor: "))
if scor >= 1 and scor <= 10:
    print("Scor valid")
else:
    print("Scor invalid")

if 1 <= scor <= 10:
    print("Si asa merge, mai scurt!")
```

**Ieșire:**
```text
Scrie un scor: 7
Scor valid
Si asa merge, mai scurt!
```

Python permite o scriere scurtă pentru intervale: `1 <= scor <= 10`, exact ca la matematică.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 5** (Interval: scorul trebuie să fie între 1 și 10)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 5. Parole și ordinea de evaluare

### Exemplul 6 — Validăm o parolă

```python
parola = input("Alege o parola: ")
if len(parola) >= 6 and parola != "123456" and not parola.isdigit():
    print("Parola e buna!")
else:
    print("Parola e prea slaba.")
```

**Ieșire:**
```text
Alege o parola: secret12
Parola e buna!
```

Aici am legat **trei condiții** cu `and`. Metoda `parola.isdigit()` este `True` dacă parola conține **doar cifre**; cu `not` cerem să **nu** fie doar cifre.

### Exemplul 7 — Ordinea de evaluare

```python
print(True or False and False)
print((True or False) and False)
print(not True or True)
print(not (True or True))
```

**Ieșire:**
```text
True
False
True
False
```

Ordinea este:
1. **`not`** (cel mai puternic),
2. **`and`**,
3. **`or`** (cel mai slab).

Ca la matematică, `and` „se leagă” mai tare decât `or`, ca înmulțirea față de adunare. **Parantezele** schimbă ordinea și fac codul ușor de înțeles: folosește-le oricând nu ești sigur.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 6** (Validăm o parolă)  
- [ ] Am scris și am rulat **Exemplul 7** (Ordinea de evaluare)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 6. Mini-proiect

### Exemplul 8 — Poarta parcului de distracții

```python
print("=== Poarta parcului ===")
varsta = int(input("Cati ani ai? "))
inaltime = int(input("Cat de inalt esti (in cm)? "))
adult = input("Esti insotit de un adult? (da/nu) ").lower()

print("-" * 25)
if varsta >= 8 and inaltime >= 120:
    print("Montagne rusesti: DA")
else:
    print("Montagne rusesti: NU")

if inaltime >= 100 or adult == "da":
    print("Carusel: DA")
else:
    print("Carusel: NU")

if not (varsta < 5) and (adult == "da" or varsta >= 10):
    print("Casa groazei: DA")
else:
    print("Casa groazei: NU")
```

**Ieșire:**
```text
=== Poarta parcului ===
Cati ani ai? 9
Cat de inalt esti (in cm)? 130
Esti insotit de un adult? (da/nu) da
-------------------------
Montagne rusesti: DA
Carusel: DA
Casa groazei: DA
```

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 8** (Poarta parcului de distracții)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## De făcut azi — „Poarta parcului de distracții”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Un program cu o condiție cu `and` și una cu `or` |
| **Complet** | Minim + `not`, un interval (`1 <= x <= 10`) și un program final cu mai multe reguli |

### Pasul 1 — Minim
- [ ] Un program cu o condiție cu `and` și una cu `or`  

### Pasul 2 — Complet
Scrie un program care:
1. întreabă vârsta, înălțimea și dacă are un adult alături;
2. pentru **3 atracții** (propune tu regulile), afișează „DA” sau „NU”;
3. folosește cel puțin o dată `and`, `or` și `not`.

**Gata când:**  
- [ ] Programul folosește `and`, `or` și `not`  
- [ ] Are cel puțin 3 atracții cu reguli diferite  
- [ ] Testat cu cel puțin 3 seturi de date  
- [ ] Fișierul se numește `Prenume_Nume_P1_L8.py`  

---

## Bonus ★★★ — Provocare: Poarta parcului, mai multe atracții
*Doar dacă ai terminat Complet. Lucrezi pe **propria ta** poartă a parcului: păstrează-o și adaugă la ea.*

- [ ] Adaugă o a patra atracție, **Trenulețul**, pentru cine **nu** are peste 12 ani (`not (varsta > 12)`)  
- [ ] Adaugă **Roata mare**, doar pentru vârste între 6 și 12 ani (`6 <= varsta <= 12`)  
- [ ] Adaugă un **bilet de familie**: se poate cumpăra dacă ești însoțit de un adult **sau** ai cel puțin 18 ani (`or`)  
- [ ] Numără la câte atracții poți intra, cu `atractii += 1`, și afișează „Poți intra la ... atracții”

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `if x == 1 or 2:` se comportă ciudat | `2` singur e mereu „adevărat” | `if x == 1 or x == 2:` |
| `SyntaxError` la `if x > 5 and < 10` | A doua comparație nu are variabila | `if x > 5 and x < 10:` sau `5 < x < 10` |
| `and` și `or` amestecate dau rezultate neașteptate | Ordinea: `and` înaintea lui `or` | Folosește paranteze |
| `not x == 5` | Se citește `not (x == 5)`, dar e confuz | Scrie `x != 5` |
| `if (a > 3) and (b > 3)` merge, dar e încărcat | Paranteze inutile | Poți să le scoți |
| `AND` / `Or` cu majuscule | Cuvintele cheie se scriu cu litere mici | `and`, `or`, `not` |

---

## Recapitulare pe scurt

- `A and B` este adevărat când **amândouă** sunt adevărate.
- `A or B` este adevărat când **cel puțin una** este adevărată.
- `not A` inversează valoarea.
- Ordinea: `not`, apoi `and`, apoi `or`; parantezele o schimbă.
- Intervalele se scriu scurt: `1 <= x <= 10`.
- Scrii fiecare comparație complet: `x == 1 or x == 2`.
- `.isdigit()` verifică dacă un text conține doar cifre.

---

## Quiz scurt
- Când este adevărat `A and B`?  
- Când este adevărat `A or B`?  
- Ce face `not`?  
- Cum scrii scurt că `x` este între 1 și 10?  
- Ce verifică `.isdigit()`?  

---

## Temă
1. Refă **4 exemple la alegere** din cele 8, scrise de mână (nu copiate).
2. Scrie un program care citește un număr și afișează „Număr de două cifre” dacă este între 10 și 99.  
3. Scrie un program **„Controlul accesului”**: parola corectă **și** vârsta peste 12, **sau** parola specială „invitat”.  
4. Salvează totul ca `Tema_P1_L8_Prenume_Nume.py`.

### Exemple pentru acasă
Două exemple în plus, de rulat și de înțeles singur.

#### Acasă 1 — Reducere la bilet

```python
varsta = int(input("Varsta: "))
if varsta < 12 or varsta >= 65:
    print("Ai reducere!")
else:
    print("Pret intreg.")
```

**Ieșire:**
```text
Varsta: 70
Ai reducere!
```

Reducerea e pentru cei **mici** (sub 12) **sau** pentru cei **în vârstă** (65 sau mai mult). Pentru oricine altcineva, prețul este întreg.

#### Acasă 2 — Vocală sau consoană?

```python
litera = input("Scrie o litera: ").lower()
if litera in "aeiou":
    print("Este vocala")
elif litera in "bcdfghjklmnpqrstvwxyz":
    print("Este consoana")
else:
    print("Nu este o litera din alfabet")
```

**Ieșire:**
```text
Scrie o litera: E
Este vocala
```

`litera in "aeiou"` verifică dacă litera se află în text (ai văzut `in` în lecția 6). Observă și `.lower()` lipit direct de `input(...)`: transformăm răspunsul în litere mici imediat.

### Încă două exerciții

**Ce afișează?** Gândește-te, apoi verifică în Thonny:

```python
a = 5
b = 10
print(a > 3 and b > 3)
print(a > 7 or b > 7)
print(not (a > 3))
print(a < 10 and b < 10 or a == 5)
print(1 < a < 6)
```

**Găsește greșelile.** Programul are 4 greșeli. Rescrie-l corect și explică fiecare corecție:

```text
varsta = int(input("Varsta: "))
if varsta >= 10 and <= 18:
    print("Adolescent")
zi = input("Zi: ")
if zi == "sambata" or "duminica":
    print("Weekend")
if not varsta > 5 and
    print("Mic")
```

---

## Răspunsuri la bonus

*Uită-te aici doar după ce ai încercat singur. Există mai multe soluții bune; a ta poate arăta diferit. Fiecare soluție pornește de la poarta din Exemplul 8; ce scrie utilizatorul apare pe același rând cu întrebarea.*

### 1. Trenulețul

```python
print("=== Poarta parcului ===")
varsta = int(input("Cati ani ai? "))
inaltime = int(input("Cat de inalt esti (in cm)? "))
adult = input("Esti insotit de un adult? (da/nu) ").lower()

print("-" * 25)
if varsta >= 8 and inaltime >= 120:
    print("Montagne rusesti: DA")
else:
    print("Montagne rusesti: NU")

if inaltime >= 100 or adult == "da":
    print("Carusel: DA")
else:
    print("Carusel: NU")

if not (varsta < 5) and (adult == "da" or varsta >= 10):
    print("Casa groazei: DA")
else:
    print("Casa groazei: NU")

# Atractia noua: Trenuletul
if not (varsta > 12):
    print("Trenuletul: DA")
else:
    print("Trenuletul: NU")
```

**Ieșire:**
```text
=== Poarta parcului ===
Cati ani ai? 13
Cat de inalt esti (in cm)? 130
Esti insotit de un adult? (da/nu) nu
-------------------------
Montagne rusesti: DA
Carusel: DA
Casa groazei: DA
Trenuletul: NU
```

### 2. Roata mare

```python
print("=== Poarta parcului ===")
varsta = int(input("Cati ani ai? "))
inaltime = int(input("Cat de inalt esti (in cm)? "))
adult = input("Esti insotit de un adult? (da/nu) ").lower()

print("-" * 25)
if varsta >= 8 and inaltime >= 120:
    print("Montagne rusesti: DA")
else:
    print("Montagne rusesti: NU")

if inaltime >= 100 or adult == "da":
    print("Carusel: DA")
else:
    print("Carusel: NU")

if not (varsta < 5) and (adult == "da" or varsta >= 10):
    print("Casa groazei: DA")
else:
    print("Casa groazei: NU")

# Atractia noua: Roata mare
if 6 <= varsta <= 12:
    print("Roata mare: DA")
else:
    print("Roata mare: NU")
```

**Ieșire:**
```text
=== Poarta parcului ===
Cati ani ai? 9
Cat de inalt esti (in cm)? 130
Esti insotit de un adult? (da/nu) da
-------------------------
Montagne rusesti: DA
Carusel: DA
Casa groazei: DA
Roata mare: DA
```

### 3. Biletul de familie

```python
print("=== Poarta parcului ===")
varsta = int(input("Cati ani ai? "))
inaltime = int(input("Cat de inalt esti (in cm)? "))
adult = input("Esti insotit de un adult? (da/nu) ").lower()

print("-" * 25)
if varsta >= 8 and inaltime >= 120:
    print("Montagne rusesti: DA")
else:
    print("Montagne rusesti: NU")

if inaltime >= 100 or adult == "da":
    print("Carusel: DA")
else:
    print("Carusel: NU")

if not (varsta < 5) and (adult == "da" or varsta >= 10):
    print("Casa groazei: DA")
else:
    print("Casa groazei: NU")

# Biletul de familie
if adult == "da" or varsta >= 18:
    print("Bilet de familie: DA")
else:
    print("Bilet de familie: NU")
```

**Ieșire:**
```text
=== Poarta parcului ===
Cati ani ai? 9
Cat de inalt esti (in cm)? 130
Esti insotit de un adult? (da/nu) nu
-------------------------
Montagne rusesti: DA
Carusel: DA
Casa groazei: NU
Bilet de familie: NU
```

### 4. Contorul de atracții

```python
print("=== Poarta parcului ===")
varsta = int(input("Cati ani ai? "))
inaltime = int(input("Cat de inalt esti (in cm)? "))
adult = input("Esti insotit de un adult? (da/nu) ").lower()

print("-" * 25)
atractii = 0

if varsta >= 8 and inaltime >= 120:
    print("Montagne rusesti: DA")
    atractii += 1
else:
    print("Montagne rusesti: NU")

if inaltime >= 100 or adult == "da":
    print("Carusel: DA")
    atractii += 1
else:
    print("Carusel: NU")

if not (varsta < 5) and (adult == "da" or varsta >= 10):
    print("Casa groazei: DA")
    atractii += 1
else:
    print("Casa groazei: NU")

print("-" * 25)
print("Poti intra la", atractii, "atractii din 3")
```

**Ieșire:**
```text
=== Poarta parcului ===
Cati ani ai? 9
Cat de inalt esti (in cm)? 110
Esti insotit de un adult? (da/nu) nu
-------------------------
Montagne rusesti: NU
Carusel: DA
Casa groazei: NU
-------------------------
Poti intra la 1 atractii din 3
```

---
## Ce urmează — Lecția 9
Aducem **norocul** în programe: zaruri, monede și numere aleatoare cu modulul `random`.
