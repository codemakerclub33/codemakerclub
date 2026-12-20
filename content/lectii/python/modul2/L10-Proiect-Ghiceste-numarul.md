# LECȚIA 10 — Ghicește numărul
### Proiectul modulului: jocul complet
**Modulul 2 · Repetăm, colecționăm, organizăm · 2 ore**  
**Code Maker Club · Python Builder**

> Azi folosești tot ce ai învățat în Modulul 2: bucle, liste, funcții și decizii. Construiești un joc complet, în care calculatorul se gândește la un număr, iar tu îl ghicești cu ajutorul indiciilor.  
> Proiect: **„Ghicește numărul”** · fișier: `Prenume_Nume_P2_L10.py`

---

## Ce facem azi
La finalul orei ai un joc complet, organizat în funcții: număr secret, încercări limitate, indicii „prea mic / prea mare”, validarea răspunsurilor, mai multe runde și statistici. Aproape orice joc are aceleași piese: o **regulă secretă**, **răspunsul jucătorului**, **feedback** și **scor**. Dacă înțelegi jocul „Ghicește numărul”, poți construi multe alte jocuri.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Recapitulare Modul 2 |
| 10–25 | Jocul cel mai simplu (**Exemplul 1**) |
| 25–45 | Încercări limitate (**Exemplele 2–3**) |
| 45–65 | Validarea citirii (**Exemplul 4**) |
| 65–85 | Funcții și runde (**Exemplele 5–6**) |
| 85–100 | Strategia câștigătoare (**Exemplul 7**) |
| 100–115 | Jocul final (**Exemplul 8**) și proiectul tău |
| 115–120 | Verificare Modul 2 și autoevaluare |

---

## Instrucțiuni noi azi

Nu ai instrucțiuni noi. Combini ce știi deja:

| Ce folosim | Ce face | Din lecția |
|------------|---------|------------|
| `for`, `while`, `break` | Încercări limitate, cu ieșire când ai ghicit | 1, 3 și 4 |
| `random.randint(1, 100)` | Alege un număr secret aleator | Modulul 1, lecția 9 |
| `text.isdigit()` | Verifică dacă textul are doar cifre | 9 |
| `def` + `return`, `main()` | Împarte jocul în funcții mici | 8 și 9 |
| listă, `min`, `sum`, `len` | Statistici dintr-o listă de scoruri | 5 și 6 |

---

## 1. Recapitulare rapidă din Modulul 2

- `for` și `while` repetă; `break` iese din buclă.
- Listele colectează valori (`append`, `len`, `min`, `sum`).
- Funcțiile organizează programul; `return` dă rezultatul.
- `random.randint(a, b)` alege un număr la întâmplare.

**Încearcă tu (3 min)**  
- [ ] Scrie o buclă `while` care cere un număr până când scrii `0`  

---

## 2. Construim jocul pas cu pas

> Jocul folosește `random`, deci numărul secret diferă de fiecare dată. Ca să poți urmări ce se întâmplă, la unele exemple îți arătăm **un joc exemplu** în care secretul a fost 18.

### Exemplul 1 — Cel mai simplu joc

```python
secret = 18
ghici = 0
while ghici != secret:
    ghici = int(input("Ghiceste numarul: "))
    if ghici < secret:
        print("Prea mic!")
    elif ghici > secret:
        print("Prea mare!")
print("Bravo!")
```

**Ieșire:**
```text
Ghiceste numarul: 50
Prea mare!
Ghiceste numarul: 30
Prea mare!
Ghiceste numarul: 20
Prea mare!
Ghiceste numarul: 18
Bravo!
```

Aici secretul este scris direct în cod (`18`), ca să testăm ușor. Bucla se repetă **până când** ghicești. Încă nu avem `random`, nici încercări limitate.

### Exemplul 2 — Cu număr aleator

```python
import random

secret = random.randint(1, 100)
print("Secretul este intre 1 si 100:", 1 <= secret <= 100)
```

**Ieșire:**
```text
Secretul este intre 1 si 100: True
```

Linia `random.randint(1, 100)` alege un număr întreg între 1 și 100, **inclusiv ambele capete**. Secretul nu îl afișăm (ar strica jocul!); afișăm doar `True`, ca să vedem că e în interval. După ce jocul merge, vei înlocui în Exemplul 1 `secret = 18` cu această linie.

### Exemplul 3 — Încercări limitate

```python
secret = 18
incercari = 5
castigat = False

for nr in range(1, incercari + 1):
    ghici = int(input(f"Incercarea {nr}: "))
    if ghici == secret:
        castigat = True
        break
    elif ghici < secret:
        print("Prea mic!")
    else:
        print("Prea mare!")

if castigat:
    print("Bravo!")
else:
    print("Ai pierdut! Numarul era", secret)
```

**Ieșire:**
```text
Incercarea 1: 50
Prea mare!
Incercarea 2: 60
Prea mare!
Incercarea 3: 70
Prea mare!
Incercarea 4: 80
Prea mare!
Incercarea 5: 90
Prea mare!
Ai pierdut! Numarul era 18
```

Acum folosim `for` cu `range`, pentru că **numărul de încercări este limitat**. Variabila `castigat` ne spune, după buclă, dacă am ieșit prin `break` (am ghicit) sau pentru că s-au terminat încercările.

### Exemplul 4 — Citire sigură

```python
def citeste_numar(mesaj, minim, maxim):
    while True:
        text = input(mesaj)
        if not text.isdigit():
            print("Scrie un numar intreg!")
            continue
        numar = int(text)
        if numar < minim or numar > maxim:
            print(f"Numarul trebuie sa fie intre {minim} si {maxim}.")
            continue
        return numar

print("Ai scris:", citeste_numar("Alege un numar (1-100): ", 1, 100))
```

**Ieșire:**
```text
Alege un numar (1-100): abc
Scrie un numar intreg!
Alege un numar (1-100): 0
Numarul trebuie sa fie intre 1 si 100.
Alege un numar (1-100): 500
Numarul trebuie sa fie intre 1 si 100.
Alege un numar (1-100): 42
Ai scris: 42
```

Dacă jucătorul scrie `abc` sau un număr în afara intervalului, jocul **nu se oprește cu eroare**: îl roagă din nou. Această funcție se poate reutiliza în orice program.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 1** (Cel mai simplu joc)  
- [ ] Am scris și am rulat **Exemplul 2** (Cu număr aleator)  
- [ ] Am scris și am rulat **Exemplul 3** (Încercări limitate)  
- [ ] Am rulat și restul exemplelor din secțiune  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 3. Funcții și runde

### Exemplul 5 — Funcția care joacă o rundă

```python
def joaca_runda(secret, incercari):
    for nr in range(1, incercari + 1):
        ghici = int(input(f"Incercarea {nr}: "))
        if ghici == secret:
            print("Bravo!")
            return nr
        elif ghici < secret:
            print("Prea mic!")
        else:
            print("Prea mare!")
    print("Ai pierdut. Numarul era", secret)
    return None

rezultat = joaca_runda(18, 7)
print("Rezultat:", rezultat)
```

**Ieșire:**
```text
Incercarea 1: 50
Prea mare!
Incercarea 2: 25
Prea mare!
Incercarea 3: 12
Prea mic!
Incercarea 4: 18
Bravo!
Rezultat: 4
```

Funcția returnează **numărul de încercări** dacă ai câștigat și `None` dacă ai pierdut. Programul care o folosește poate hotărî ce face cu această informație.

### Exemplul 6 — Dificultate

```python
def alege_dificultate(litera):
    if litera == "u":
        return 50, 7
    elif litera == "m":
        return 100, 7
    else:
        return 1000, 10

for alegere in ["u", "m", "g"]:
    maxim, incercari = alege_dificultate(alegere)
    print(f"{alegere}: numere 1..{maxim}, {incercari} incercari")
```

**Ieșire:**
```text
u: numere 1..50, 7 incercari
m: numere 1..100, 7 incercari
g: numere 1..1000, 10 incercari
```

O funcție care returnează **două valori** (de la Lecția 9) ne ajută să alegem nivelul: *ușor*, *mediu* sau *greu*. Pentru 1000 de numere, cu 10 încercări tot se poate: de fiecare dată înjumătățești intervalul.

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 5** (Funcția care joacă o rundă)  
- [ ] Am scris și am rulat **Exemplul 6** (Dificultate)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 4. Statistici și strategie

### Exemplul 7 — Strategia: tăiem intervalul în două

```python
secret = 73
jos = 1
sus = 100
nr = 0

while True:
    mijloc = (jos + sus) // 2
    nr += 1
    print(f"Incercarea {nr}: {mijloc}")
    if mijloc == secret:
        break
    elif mijloc < secret:
        jos = mijloc + 1
    else:
        sus = mijloc - 1

print("Gasit in", nr, "incercari")
```

**Ieșire:**
```text
Incercarea 1: 50
Incercarea 2: 75
Incercarea 3: 62
Incercarea 4: 68
Incercarea 5: 71
Incercarea 6: 73
Gasit in 6 incercari
```

Este **cea mai bună strategie**: încerci mereu numărul din **mijlocul** intervalului și eliminezi jumătate din posibilități. Pentru numere de la 1 la 100, ai nevoie de cel mult **7 încercări**. De aceea jocul nostru are 7 încercări: se poate câștiga mereu!

**Încearcă tu (5 min)**  
- [ ] Am scris și am rulat **Exemplul 7** (Strategia: tăiem intervalul în două)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 5. Jocul final

### Exemplul 8 — „Ghicește numărul”

```python
import random

def citeste_numar(mesaj, minim, maxim):
    while True:
        text = input(mesaj)
        if not text.isdigit():
            print("Scrie un numar intreg!")
            continue
        numar = int(text)
        if numar < minim or numar > maxim:
            print(f"Numarul trebuie sa fie intre {minim} si {maxim}.")
            continue
        return numar

def joaca_runda(maxim, incercari):
    secret = random.randint(1, maxim)
    print(f"M-am gandit la un numar intre 1 si {maxim}. Ai {incercari} incercari.")
    for nr in range(1, incercari + 1):
        ghici = citeste_numar(f"Incercarea {nr}: ", 1, maxim)
        if ghici == secret:
            print(f"Bravo! Ai ghicit din {nr} incercari!")
            return nr
        elif ghici < secret:
            print("Prea mic!")
        else:
            print("Prea mare!")
    print("Ai pierdut. Numarul era", secret)
    return None

def main():
    print("=== GHICESTE NUMARUL ===")
    scoruri = []
    while True:
        rezultat = joaca_runda(100, 7)
        if rezultat is not None:
            scoruri.append(rezultat)
        if input("Mai joci? (da/nu) ").lower() != "da":
            break
    print("-" * 25)
    if len(scoruri) == 0:
        print("Nu ai castigat nicio runda. Data viitoare!")
    else:
        print("Runde castigate:", len(scoruri))
        print("Cel mai bun scor:", min(scoruri), "incercari")
        print(f"Media: {sum(scoruri) / len(scoruri):.1f} incercari")

main()
```

**Ieșire (exemplu, la tine va fi altfel, pentru că secretul este aleator):**
```text
=== GHICESTE NUMARUL ===
M-am gandit la un numar intre 1 si 100. Ai 7 incercari.
Incercarea 1: abc
Scrie un numar intreg!
Incercarea 1: 500
Numarul trebuie sa fie intre 1 si 100.
Incercarea 1: 50
Prea mare!
Incercarea 2: 25
Prea mare!
Incercarea 3: 12
Prea mic!
Incercarea 4: 18
Bravo! Ai ghicit din 4 incercari!
Mai joci? (da/nu) da
M-am gandit la un numar intre 1 si 100. Ai 7 incercari.
Incercarea 1: 50
Prea mic!
Incercarea 2: 75
Prea mare!
Incercarea 3: 62
Prea mic!
Incercarea 4: 68
Prea mic!
Incercarea 5: 71
Prea mic!
Incercarea 6: 73
Bravo! Ai ghicit din 6 incercari!
Mai joci? (da/nu) nu
-------------------------
Runde castigate: 2
Cel mai bun scor: 4 incercari
Media: 5.0 incercari
```

Programul are **trei funcții**: `citeste_numar` (citire sigură), `joaca_runda` (o rundă) și `main` (runde, scor, statistici). În exemplul de mai sus, jucătorul a scris la început `abc` și `500` (greșit, jocul l-a ajutat să corecteze), apoi a jucat două runde cu strategia „mijlocul intervalului”.

**Încearcă tu (3 min)**  
- [ ] Am scris și am rulat **Exemplul 8** („Ghicește numărul”)  
- [ ] Am schimbat o valoare din cod și am observat ce se schimbă  

---

## 6. Verificarea modulului 2

Răspunde pe ecran, în lecție, fără să te uiți în lecțiile trecute. Răspunsurile sunt la final.

| # | Întrebare |
|---|-----------|
| 1 | Ce afișează `for i in range(3): print(i)`? |
| 2 | Ce face `break` și ce face `continue`? |
| 3 | Cum adaugi un element într-o listă? Dar cum îl ștergi? |
| 4 | Cum citești valoarea de la cheia `"Ana"` dintr-un dicționar? |
| 5 | Care este diferența dintre `print` și `return` într-o funcție? |
| 6 | Ce rezultat are `[1, 2, 3][-1]`? |
| 7 | Când folosești `while` în loc de `for`? |
| 8 | Ce înseamnă o valoare implicită la un parametru? |

**Răspunsuri:** 1) `0`, `1`, `2` (fiecare pe rând nou). · 2) `break` iese din buclă; `continue` sare la următoarea repetare. · 3) `lista.append(x)`; ștergi cu `lista.remove(x)` sau `lista.pop(i)`. · 4) `dictionar["Ana"]` (sau `dictionar.get("Ana")`). · 5) `print` doar arată; `return` dă valoarea înapoi programului. · 6) `3` (ultimul element). · 7) Când nu știi de câte ori se repetă (de exemplu „până ghicești”). · 8) O valoare folosită automat când nu o dai la apel: `def f(x, y=10)`.

**Autoevaluare** — bifează cât ești de sigur:

Bifează ce poți face **singur**:

- [ ] folosesc `for` cu `range`
- [ ] folosesc `while`, `break`, `continue`
- [ ] lucrez cu liste
- [ ] folosesc dicționare
- [ ] scriu funcții cu parametri și `return`
- [ ] organizez un program cu `main()`
- [ ] construiesc un joc complet

---

## De făcut azi — „Ghicește numărul”

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim** | Jocul funcționează o rundă, cu indicii |
| **Complet** | Minim + încercări limitate, validare, runde repetate și scor final |

### Pasul 1 — Minim
- [ ] Jocul funcționează o rundă, cu indicii  

### Pasul 2 — Complet
Scrie jocul complet, cu cuvintele și ideile tale. Trebuie să aibă:
1. număr secret **aleator** (`random.randint`);
2. **încercări limitate** și indicii „prea mic / prea mare”;
3. **citire sigură** (nu se blochează la `abc`);
4. **mai multe runde** („Mai joci?”);
5. **statistici** la final (runde câștigate, cel mai bun scor);
6. cel puțin **trei funcții**.

**Gata când:**
- [ ] Jocul are număr aleator, încercări limitate și indicii  
- [ ] Nu se blochează la text sau la numere în afara intervalului  
- [ ] Se pot juca mai multe runde, cu statistici  
- [ ] Are cel puțin 3 funcții  
- [ ] Ai explicat strategia mijlocului  
- [ ] Fișierul se numește `Prenume_Nume_P2_L10.py`  

---

## Bonus ★★★ — Provocare: Jocul tău, cu surprize
*Doar dacă ai terminat Complet. Lucrezi în **propriul tău** joc „Ghicește numărul”: păstrează-l și adaugă, pe rând, fiecare idee, ca funcții noi sau schimbări în `main()`.*

- [ ] **Rolurile inversate**: tu te gândești la un număr, iar calculatorul îl ghicește (strategia mijlocului, ca în Exemplul 7). Pune-l ca mod în `main()`  
- [ ] Afișează **cel mai bun scor** (din lista `scoruri`) la începutul fiecărei runde, după prima rundă câștigată  
- [ ] Adaugă un mod pentru **doi jucători**: unul scrie secretul, celălalt ghicește (refolosește `citeste_numar`)  
- [ ] După o rundă câștigată, afișează un **titlu** după scor: sub 5 încercări „Geniu”, sub 8 „Bravo”, altfel „Mai incearca”

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `TypeError: '<' not supported between instances of 'str' and 'int'` | Ai comparat textul din `input` cu un număr | `int(input(...))` sau `isdigit()` + `int(...)` |
| `ValueError: invalid literal for int()` | Ai scris litere unde se așteaptă un număr | Validează cu `isdigit()` |
| Jocul nu se termină | Lipsește `break` sau `return` | Ieși din buclă când ai ghicit |
| Mereu același secret | `random.randint` e în bucla de încercări | Alege secretul **o singură dată**, înaintea buclei |
| Secretul nu este niciodată 100 | Ai scris `randint(1, 99)` | `randint(1, 100)` include capetele |
| Împărțire la 0 la medie | Nicio rundă câștigată | Verifică `len(scoruri) == 0` înainte de medie |
| `NameError` la o funcție | Ai apelat-o înainte să o definești | Definește funcțiile deasupra, apelează `main()` la sfârșit |

---

## Recapitulare pe scurt

- Jocul are: **secret**, **încercări**, **indicii**, **scor**.
- `random.randint(a, b)` alege secretul; îl alegi **o singură dată** pe rundă.
- `for` + `range` = încercări limitate; `break`/`return` = ieșire când ai ghicit.
- Citirea se validează cu `isdigit()` într-o funcție reutilizabilă.
- Statisticile se calculează cu o listă și `len`, `min`, `sum`.
- Strategia mijlocului găsește orice număr între 1 și 100 în cel mult 7 încercări.

---

## Quiz scurt
- Care sunt cele patru părți ale jocului „Ghicește numărul”?  
- De ce alegem numărul secret o singură dată pe rundă?  
- Cum limitezi numărul de încercări?  
- De ce validăm răspunsul cu `isdigit()`?  
- În câte încercări găsești un număr între 1 și 100 cu strategia mijlocului?  

---

## Temă
1. Termină jocul și testează-l cu cel puțin 5 runde.  
2. Fă cel puțin **una** dintre provocările bonus.  
3. Joci cel puțin 5 runde și notezi în comentarii ce ai îmbunătăți.  
4. **Meniu de dificultate.** Adaugă la început un meniu: *ușor / mediu / greu* (folosește `alege_dificultate` din Exemplul 6) și joacă runda cu valorile alese.
5. Salvează totul ca `Tema_P2_L10_Prenume_Nume.py`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le în Thonny, rulează-le și schimbă-le după preferințe.

#### Acasă 1 — Mai multe runde

```python
rezultate = [4, 6]
while True:
    raspuns = input("Mai joci? (da/nu) ")
    if raspuns.lower() != "da":
        break
    print("Runda noua!")
print("Ai terminat. Rezultate:", rezultate)
```

**Ieșire:**
```text
Mai joci? (da/nu) da
Runda noua!
Mai joci? (da/nu) da
Runda noua!
Mai joci? (da/nu) nu
Ai terminat. Rezultate: [4, 6]
```

Bucla `while True` cu `break` este perfectă pentru „mai joci?”. Metoda `lower()` transformă răspunsul în litere mici, așa că `DA`, `Da` și `da` sunt toate bune.

#### Acasă 2 — Statistici cu o listă

```python
scoruri = [4, 6, 5]
print("Runde castigate:", len(scoruri))
print("Cel mai bun scor:", min(scoruri), "incercari")
print(f"Media: {sum(scoruri) / len(scoruri):.1f} incercari")
```

**Ieșire:**
```text
Runde castigate: 3
Cel mai bun scor: 4 incercari
Media: 5.0 incercari
```

Lista `scoruri` memorează câte încercări ți-au trebuit în fiecare rundă câștigată. Cu `len`, `min` și `sum` scoți statisticile. La acest joc, **mai puține încercări înseamnă un scor mai bun**.

### Încă două exerciții

**Ce afișează?** Gândește-te, apoi verifică în Thonny:

```python
scoruri = [5, 3, 7]
print(min(scoruri))
print(sum(scoruri) // len(scoruri))
print(len(scoruri) == 0)
```

**Găsește greșelile.** Programul are 4 greșeli. Rescrie-l corect:

```text
import random
secret = random.randint(1, 100)
for nr in range(1, 8)
    ghici = input("Numar: ")
    if ghici = secret:
        print("Bravo!")
    elif ghici < secret
        print("Prea mic!")
```

---

## Răspunsuri la bonus

*Uită-te aici doar după ce ai încercat singur. Există mai multe soluții bune; a ta poate arăta diferit. Jocul din Exemplul 8 e lung, așa că arătăm doar funcțiile noi și noua variantă a lui `main()`. Funcțiile noi se pun înainte de `main()`, iar ieșirea e de la jocul întreg.*

### 1. Calculatorul ghicește

Pune funcția nouă înainte de `main()`, apoi înlocuiește în `main()` linia `rezultat = joaca_runda(100, 7)` cu alegerea modului:

```python
def calculatorul_ghiceste(maxim):
    print(f"Gandeste-te la un numar intre 1 si {maxim}.")
    mic = 1
    mare = maxim
    incercari = 0
    while mic <= mare:
        ghici = (mic + mare) // 2
        incercari += 1
        raspuns = input(f"Este {ghici}? (da / mai mic / mai mare) ").lower()
        if raspuns == "da":
            print(f"Am ghicit din {incercari} incercari!")
            return incercari
        elif raspuns == "mai mic":
            mare = ghici - 1
        else:
            mic = ghici + 1
    print("Ai incurcat raspunsurile!")
    return None

# in main(), in locul liniei cu joaca_runda:
        mod = input("1 = tu ghicesti, 2 = calculatorul ghiceste: ")
        if mod == "2":
            rezultat = calculatorul_ghiceste(100)
        else:
            rezultat = joaca_runda(100, 7)
```

**Ieșire:**
```text
=== GHICESTE NUMARUL ===
1 = tu ghicesti, 2 = calculatorul ghiceste: 2
Gandeste-te la un numar intre 1 si 100.
Este 50? (da / mai mic / mai mare) mai mic
Este 25? (da / mai mic / mai mare) mai mic
Este 12? (da / mai mic / mai mare) mai mare
Este 18? (da / mai mic / mai mare) da
Am ghicit din 4 incercari!
Mai joci? (da/nu) nu
-------------------------
Runde castigate: 1
Cel mai bun scor: 4 incercari
Media: 4.0 incercari
```

Calculatorul taie intervalul în două la fiecare pas. Numărul tău este 18, deci îi răspunzi „mai mic”, „mai mic”, „mai mare”, „da”. Scorul (4) intră în aceeași listă `scoruri`.

### 2. Cel mai bun scor, la începutul rundei

În `main()`, înainte de linia cu `joaca_runda`, adaugă:

```python
        if len(scoruri) > 0:
            print("Cel mai bun scor pana acum:", min(scoruri), "incercari")
        rezultat = joaca_runda(100, 7)
```

**Ieșire (exemplu, secretul e aleator):**
```text
=== GHICESTE NUMARUL ===
M-am gandit la un numar intre 1 si 100. Ai 7 incercari.
Incercarea 1: 18
Bravo! Ai ghicit din 1 incercari!
Mai joci? (da/nu) da
Cel mai bun scor pana acum: 1 incercari
M-am gandit la un numar intre 1 si 100. Ai 7 incercari.
Incercarea 1: 18
Bravo! Ai ghicit din 1 incercari!
Mai joci? (da/nu) nu
-------------------------
Runde castigate: 2
Cel mai bun scor: 1 incercari
Media: 1.0 incercari
```

La prima rundă lista `scoruri` e goală, deci nu se afișează nimic; de la a doua rundă apare cel mai bun scor. (În exemplu, secretul a fost 18 de ambele ori, ca să se vadă clar.)

### 3. Doi jucători

Pune funcția nouă înainte de `main()`, apoi înlocuiește în `main()` linia `rezultat = joaca_runda(100, 7)`:

```python
def joaca_runda_doi(maxim, incercari):
    secret = citeste_numar(f"Jucatorul 1, scrie numarul secret (1-{maxim}): ", 1, maxim)
    print("-" * 30)
    for nr in range(1, incercari + 1):
        ghici = citeste_numar(f"Jucatorul 2, incercarea {nr}: ", 1, maxim)
        if ghici == secret:
            print(f"Bravo! Ai ghicit din {nr} incercari!")
            return nr
        elif ghici < secret:
            print("Prea mic!")
        else:
            print("Prea mare!")
    print("Jucatorul 1 castiga! Numarul era", secret)
    return None

# in main(), in locul liniei cu joaca_runda:
        mod = input("1 = un jucator, 2 = doi jucatori: ")
        if mod == "2":
            rezultat = joaca_runda_doi(100, 7)
        else:
            rezultat = joaca_runda(100, 7)
```

**Ieșire:**
```text
=== GHICESTE NUMARUL ===
1 = un jucator, 2 = doi jucatori: 2
Jucatorul 1, scrie numarul secret (1-100): 18
------------------------------
Jucatorul 2, incercarea 1: 50
Prea mare!
Jucatorul 2, incercarea 2: 18
Bravo! Ai ghicit din 2 incercari!
Mai joci? (da/nu) nu
-------------------------
Runde castigate: 1
Cel mai bun scor: 2 incercari
Media: 2.0 incercari
```

Funcția refolosește `citeste_numar`, deci ambii jucători sunt protejați de numere greșite. Ca să nu se vadă secretul, jucătorii pot lăsa câteva rânduri goale între ei.

### 4. Titlu după scor

Pune funcția nouă înainte de `main()`, apoi adaugă în `main()` linia cu `Titlu:`, imediat după `scoruri.append(rezultat)`:

```python
def titlu_dupa_scor(incercari):
    if incercari < 5:
        return "Geniu"
    elif incercari < 8:
        return "Bravo"
    return "Mai incearca"

# in main(), dupa scoruri.append(rezultat):
            print("Titlu:", titlu_dupa_scor(rezultat))
```

**Ieșire (exemplu, secretul e aleator):**
```text
=== GHICESTE NUMARUL ===
M-am gandit la un numar intre 1 si 100. Ai 7 incercari.
Incercarea 1: 18
Bravo! Ai ghicit din 1 incercari!
Titlu: Geniu
Mai joci? (da/nu) nu
-------------------------
Runde castigate: 1
Cel mai bun scor: 1 incercari
Media: 1.0 incercari
```

Cu 1 încercare titlul este „Geniu”. Cine ghicește în 8 încercări sau mai mult primește „Mai incearca”.

---
## Ce urmează — Modulul 3
**Desenăm cu Turtle**: o broască țestoasă care desenează după ce o programezi, cu forme, culori, spirale și jocuri!
