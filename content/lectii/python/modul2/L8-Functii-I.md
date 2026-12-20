# LECȚIA 8 — Cutia cu unelte
### Funcții I: def și return
**Modulul 2 · Repetăm, colecționăm, organizăm · 2 ore**  
**Code Maker Club · Python Builder**

> Ai folosit deja funcții făcute de alții: `print`, `len`, `input`. Azi îți faci **propriile funcții**: bucăți de program cu nume, pe care le chemi de câte ori vrei.  
> Proiect: **„Cutia cu unelte”** · fișier: `Prenume_Nume_P2_L8.py`

---

## Ce facem azi
La finalul orei definești funcții cu `def`, le apelezi, le dai **parametri**, folosești `return` pentru a primi un rezultat, înțelegi diferența dintre `print` și `return` și lucrezi cu valori implicite. Imaginează-ți că ai scris o dată cum se desenează un chenar frumos. Fără funcții, ai copia codul de fiecare dată. Cu o funcție, îi spui doar numele. Programele mari se fac din sute de funcții mici.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recapitulare L7 |
| 10–30 | `def` și apelul (**Exemplul 1**) |
| 30–55 | Parametri (**Exemplul 2**) |
| 55–80 | `return` (**Exemplele 3–4**) |
| 80–95 | Valori implicite, variabile locale (**Exemplele 5–6**) |
| 95–105 | O funcție utilă (**Exemplul 7**) |
| 105–118 | Mini-proiect (**Exemplul 8**) |
| 118–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `def nume():` | Definește o funcție | `def salut():` |
| `def nume(x):` | Funcție cu parametru | `def dublu(x):` |
| `return valoare` | Trimite un rezultat înapoi | `return x * 2` |
| `def f(x, y=2):` | Valoare implicită, dacă nu dai alta | `def salut(nume="prietene"):` |
| `nume()` | Apelează funcția, adică o execută | `salut()` |

---

## 1. Recapitulare rapidă din L7

- Dicționar: `{"cheie": valoare}`, `.get()`, `.items()`.
- Meniurile se fac cu `while` și `if / elif`.

**Încearcă tu (3 min)**  
- [ ] Creează un dicționar cu 3 produse și prețurile lor și afișează unul  

---

## 2. Prima funcție

O **funcție** este un grup de instrucțiuni cu un **nume**. O **definești** o singură dată cu `def`, apoi o **apelezi** (o chemi) de câte ori vrei.

### Exemplul 1 — Funcție fără parametri

```python
def salut():
    print("Salut!")
    print("Bine ai venit la Code Maker Club!")

salut()
print("---")
salut()
```

**Ieșire:**
```text
Salut!
Bine ai venit la Code Maker Club!
---
Salut!
Bine ai venit la Code Maker Club!
```

Cum citești:
- `def salut():` definește funcția `salut`. Ca la `if` și `for`, linia se termină cu `:`, iar corpul funcției este **indentat**.
- La **definire**, funcția doar „învață” ce are de făcut; nu rulează.
- `salut()` o **apelează**: abia atunci se execută corpul. Parantezele sunt obligatorii.
- Funcția trebuie definită **înainte** de a fi apelată.

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 1** (Funcție fără parametri)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 3. Parametri

### Exemplul 2 — Un parametru

```python
def salut(nume):
    print("Salut,", nume + "!")

salut("Ana")
salut("Mihai")
```

**Ieșire:**
```text
Salut, Ana!
Salut, Mihai!
```

`nume` este un **parametru**: un loc gol pe care îl completezi la apel. `salut("Ana")` pune `"Ana"` în `nume`. Ca un șablon care primește valori diferite.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 2** (Un parametru)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 4. `return`: funcția dă un rezultat

### Exemplul 3 — `return`

```python
def dublu(x):
    return x * 2

rezultat = dublu(5)
print(rezultat)
print(dublu(10) + 1)
print(dublu(dublu(3)))
```

**Ieșire:**
```text
10
21
12
```

`return` **trimite o valoare înapoi** celui care a chemat funcția și **oprește** funcția. Rezultatul îl poți pune într-o variabilă, aduna, sau chiar folosi ca intrare pentru altă funcție.

### Exemplul 4 — `print` sau `return`?

```python
def dublu_print(x):
    print(x * 2)

def dublu_return(x):
    return x * 2

a = dublu_print(5)
b = dublu_return(5)
print("a =", a)
print("b =", b)
```

**Ieșire:**
```text
10
a = None
b = 10
```

- `print` doar **arată** ceva pe ecran; funcția nu dă nimic înapoi (`None`).
- `return` **dă înapoi** o valoare, cu care poți calcula mai departe.

Regula: dacă vrei să **folosești** rezultatul în alt calcul, folosește `return`. `print` e doar pentru a afișa.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 3** (`return`)  
- [ ] Am scris și am rulat **Exemplul 4** (`print` sau `return`?)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 5. Valori implicite, variabile locale

### Exemplul 5 — Valoare implicită

```python
def salut(nume="prietene", semn="!"):
    print("Salut, " + nume + semn)

salut()
salut("Ana")
salut("Ana", "?")
salut(semn=".")
```

**Ieșire:**
```text
Salut, prietene!
Salut, Ana!
Salut, Ana?
Salut, prietene.
```

Un parametru poate avea o valoare **implicită**, folosită dacă nu o dai tu. Poți numi parametrul la apel (`semn="."`), ca să sari peste cei dinainte.

### Exemplul 6 — Variabile locale

```python
def calcul():
    rezultat = 100
    print("In functie:", rezultat)

calcul()
```

**Ieșire:**
```text
In functie: 100
```

Variabila `rezultat` există **doar în interiorul funcției**: este **locală**. După ce funcția se termină, ea dispare. Dacă ai încerca `print(rezultat)` în afara funcției, Python ar da `NameError`.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 5** (Valoare implicită)  
- [ ] Am scris și am rulat **Exemplul 6** (Variabile locale)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 6. O funcție utilă

### Exemplul 7 — Chenar pentru orice text

```python
def chenar(text, simbol="*"):
    linie = simbol * (len(text) + 4)
    print(linie)
    print(simbol, text, simbol)
    print(linie)

chenar("Salut")
chenar("Python este super", "#")
```

**Ieșire:**
```text
*********
* Salut *
*********
#####################
# Python este super #
#####################
```

Scrisă o singură dată, funcția poate desena chenare pentru orice text.

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 7** (Chenar pentru orice text)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 7. Mini-proiect

### Exemplul 8 — Cutia cu unelte

```python
def patrat(x):
    return x * x

def aria_dreptunghi(lungime, latime):
    return lungime * latime

def cel_mai_mare(a, b, c):
    if a >= b and a >= c:
        return a
    elif b >= c:
        return b
    return c

def titlu(text):
    print("=" * (len(text) + 4))
    print(f"  {text.upper()}")
    print("=" * (len(text) + 4))

titlu("Cutia cu unelte")
print("Patratul lui 7:", patrat(7))
print("Aria 5 x 3:", aria_dreptunghi(5, 3))
print("Cel mai mare din 4, 9, 6:", cel_mai_mare(4, 9, 6))
print("Suma patratelor 3 si 4:", patrat(3) + patrat(4))
```

**Ieșire:**
```text
===================
  CUTIA CU UNELTE
===================
Patratul lui 7: 49
Aria 5 x 3: 15
Cel mai mare din 4, 9, 6: 9
Suma patratelor 3 si 4: 25
```

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 8** (Cutia cu unelte)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## De făcut azi — „Cutia cu unelte”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Două funcții, una fără parametri și una cu un parametru |
| **Complet** | Minim + cel puțin 5 funcții: un titlu, două cu `return`, una cu valoare implicită și una cu `True` / `False` |

### Pasul 1 — Minim
- [ ] Două funcții, una fără parametri și una cu un parametru  

### Pasul 2 — Complet
Scrie un program cu **cel puțin 5 funcții**:
1. una care afișează un **titlu** frumos (fără `return`);
2. una care **returnează** pătratul unui număr;
3. una care **returnează** aria unui dreptunghi;
4. una cu o **valoare implicită**;
5. una care returnează `True` / `False` (de exemplu, „este majoră?”).

Apelează-le pe toate cu cel puțin 2 valori diferite.

**Gata când:**
- [ ] Programul are cel puțin 5 funcții  
- [ ] Cel puțin 3 folosesc `return`  
- [ ] Una are o valoare implicită  
- [ ] Toate sunt apelate cu valori diferite  
- [ ] Fișierul se numește `Prenume_Nume_P2_L8.py`  

---

## Bonus ★★★ — Provocare: Cutia cu unelte, mai multe unelte
*Doar dacă ai terminat Complet. Lucrezi în **propria ta** cutie cu unelte: păstrează-o și adaugă la sfârșit patru unelte noi. Apelează fiecare unealtă sub un `titlu(...)`.*

- [ ] `media(a, b, c)`: returnează media a trei numere  
- [ ] `este_prim(n)`: returnează `True` sau `False`  
- [ ] `triunghi(n)`: desenează un triunghi de `*` cu înălțimea `n` (fără `return`)  
- [ ] `invers(text)`: returnează textul scris invers

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `NameError: name 'salut' is not defined` | Ai apelat funcția înainte să o definești | Definește funcția mai sus |
| Nu se întâmplă nimic | Ai definit funcția, dar nu ai apelat-o | Adaugă `salut()` |
| `TypeError: dublu() missing 1 required positional argument` | Ai uitat un parametru la apel | `dublu(5)` |
| `TypeError: ... takes 1 positional argument but 2 were given` | Prea multe valori la apel | Potrivește numărul de parametri |
| Rezultatul e `None` | Funcția afișează, dar nu returnează | Folosește `return` |
| `NameError` pentru o variabilă din funcție | Variabilele locale nu se văd în afară | Returnează valoarea sau definește variabila în afară |
| `IndentationError` | Corpul funcției nu e indentat | 4 spații în fața fiecărei linii din funcție |

---

## Recapitulare pe scurt

- `def nume(parametri):` definește o funcție; `nume(valori)` o apelează.
- Funcția trebuie definită **înainte** să fie apelată.
- **Parametrii** primesc valori la apel, în ordine (sau după nume).
- `return` trimite o valoare înapoi și oprește funcția.
- `print` arată, `return` dă înapoi.
- Un parametru poate avea o **valoare implicită**: `def f(x, y=2)`.
- Variabilele create în funcție sunt **locale**.

---

## Quiz scurt
- Cum definești și cum apelezi o funcție?  
- Poți apela o funcție înainte să o definești?  
- Care e diferența dintre `print` și `return`?  
- Ce este o valoare implicită la un parametru?  
- Ce înseamnă că o variabilă este locală?  

---

## Temă
1. Refă **Exemplele 1–8** în Thonny, scrise de mână.  
2. Scrie o funcție `cumpara(pret, bucati=1)` care returnează totalul și apeleaz-o în 3 feluri.  
3. Scrie funcții `adunare`, `scadere`, `inmultire`, `impartire` și apelează-le cu două numere citite de la tastatură.  
4. **Bonus:** funcție care primește o listă de scoruri și returnează media.  
5. **Convertorul de temperatură.** Scrie funcția `celsius_in_fahrenheit(c)` (formula: `c * 9 / 5 + 32`) și afișează temperaturile 0, 20 și 100.
6. Salvează totul ca `Tema_P2_L8_Prenume_Nume.py`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le în Thonny, rulează-le și schimbă-le după preferințe.

#### Acasă 1 — Mai mulți parametri

```python
def prezentare(nume, varsta, oras):
    print(f"{nume} are {varsta} ani si locuieste in {oras}.")

prezentare("Ana", 10, "Focsani")
prezentare("Radu", 11, "Bucuresti")
```

**Ieșire:**
```text
Ana are 10 ani si locuieste in Focsani.
Radu are 11 ani si locuieste in Bucuresti.
```

Valorile se potrivesc cu parametrii **în ordine**: prima valoare merge în primul parametru, a doua în al doilea etc.

#### Acasă 2 — Funcție cu decizie

```python
def este_par(n):
    return n % 2 == 0

def nivel_scor(scor):
    if scor >= 9:
        return "Excelent"
    elif scor >= 5:
        return "Bun"
    return "Slab"

print(este_par(8))
print(este_par(7))
print(nivel_scor(10))
print(nivel_scor(6))
print(nivel_scor(3))
```

**Ieșire:**
```text
True
False
Excelent
Bun
Slab
```

O funcție poate returna `True` / `False`, text, numere, liste, orice. Când `return` este executat, funcția se **termină**: de aceea ultimul `return "Slab"` nu are nevoie de `else`.

### Încă două exerciții

**Ce afișează?** Gândește-te, apoi verifică în Thonny:

```python
def f(x, y=2):
    return x * y

print(f(3))
print(f(3, 4))
print(f(y=5, x=1))
print(f(f(2), f(1, 1)))
```

**Găsește greșelile.** Programul are 4 greșeli. Rescrie-l corect și explică fiecare corecție:

```text
def dublu(x)
    return x * 2

salut()
def salut():
print("Salut")

rezultat = dublu()
print(Rezultat)
```

---

## Răspunsuri la bonus

*Uită-te aici doar după ce ai încercat singur. Există mai multe soluții bune; a ta poate arăta diferit. Fiecare soluție se adaugă la sfârșitul cutiei cu unelte din Exemplul 8, care are deja funcția `titlu`. Ieșirea arată doar partea nouă.*

### 1. `media`

Adaugă la sfârșitul programului:

```python
def media(a, b, c):
    return (a + b + c) / 3

titlu("Media")
print("Media lui 4, 9, 5:", media(4, 9, 5))
print("Media lui 10, 10, 10:", media(10, 10, 10))
```

**Ieșire (doar partea nouă):**
```text
=========
  MEDIA
=========
Media lui 4, 9, 5: 6.0
Media lui 10, 10, 10: 10.0
```

Funcția doar **returnează** rezultatul; `print` îl afișează în afara ei.

### 2. `este_prim`

Adaugă la sfârșitul programului:

```python
def este_prim(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

titlu("Numere prime")
print("7 este prim?", este_prim(7))
print("8 este prim?", este_prim(8))
print("1 este prim?", este_prim(1))
```

**Ieșire (doar partea nouă):**
```text
================
  NUMERE PRIME
================
7 este prim? True
8 este prim? False
1 este prim? False
```

`return False` iese din funcție imediat ce găsește un divizor. Dacă bucla se termină fără divizor, ajunge la `return True`.

### 3. `triunghi`

Adaugă la sfârșitul programului:

```python
def triunghi(n):
    for i in range(1, n + 1):
        print("*" * i)

titlu("Triunghi")
triunghi(4)
triunghi(2)
```

**Ieșire (doar partea nouă):**
```text
============
  TRIUNGHI
============
*
**
***
****
*
**
```

Funcția desenează direct, deci n-are nevoie de `return`.

### 4. `invers`

Adaugă la sfârșitul programului:

```python
def invers(text):
    return text[::-1]

titlu("Text invers")
print(invers("Python"))
print(invers("robot"))
```

**Ieșire (doar partea nouă):**
```text
===============
  TEXT INVERS
===============
nohtyP
tobor
```

`text[::-1]` ia tot textul, de la coadă la cap.

---
## Ce urmează — Lecția 9
Funcții mai puternice: care primesc **liste**, returnează **mai multe valori**, se apelează între ele și ne ajută să organizăm programe mari.
