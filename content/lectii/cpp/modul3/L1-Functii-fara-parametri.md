# LECȚIA 1 — Semaforul virtual
### Funcții fără parametri
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi înveți să împarți programul în bucăți cu nume, numite funcții. Scrii o bucată o singură dată și o chemi de câte ori ai nevoie. La final faci un semafor: alegi culoarea, iar programul îți spune ce ai de făcut.  
> Fișier: `Prenume_Nume_M3L1.cpp`

---

## Ce facem azi
La final scrii o funcție cu `void`, o chemi din `main` cu numele și parantezele, pui funcțiile înainte de `main` sau le anunți cu un prototip, știi că o variabilă dintr-o funcție nu se vede în alta și oprești o funcție mai devreme cu `return;`.

Până acum, tot programul stătea în `main`. Dacă voiai același mesaj de trei ori, îl scriai de trei ori. Dacă îl schimbai, îl schimbai în toate locurile. De azi îl scrii o dată, îi dai un nume și îl chemi. Așa se construiesc programele mari: fiecare culoare a semaforului are bucata ei.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare Modulul 2 și problema codului repetat (**Exemplul 1**) |
| 15–40 | Prima funcție și apelul (**Exemplele 2–3**) |
| 40–60 | Prototipul: funcția scrisă după `main` (**Exemplul 4**) |
| 60–85 | Funcție cu buclă și funcție care cheamă alte funcții (**Exemplul 5**) |
| 85–115 | Proiectul: Semaforul virtual + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `void nume() { ... }` | Definește o funcție care nu dă o valoare înapoi | `void rosu() { cout << "Stai!" << endl; }` |
| `nume();` | Cheamă funcția: rulează instrucțiunile din ea | `rosu();` |
| `void nume();` | Prototip: anunță funcția înainte să o scrii | `void rosu();` deasupra lui `main` |
| `return;` | Oprește funcția pe loc și se întoarce acolo de unde a fost chemată | `if (optiune == 0) return;` |

---

## Pas cu pas

### Exemplul 1 — Același mesaj, scris de mai multe ori

Vrei să afișezi de trei ori ce înseamnă roșul. Fără funcție:

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "ROSU: Stai!" << endl;
    cout << "ROSU: Stai!" << endl;
    cout << "ROSU: Stai!" << endl;
    return 0;
}
```

Dacă vrei să schimbi textul în „ROSU: Opreste-te!”, îl schimbi în trei locuri. Cu o funcție, îl schimbi într-un singur loc:

```cpp
#include <iostream>
using namespace std;

void rosu() {
    cout << "ROSU: Stai!" << endl;
}

int main() {
    rosu();
    rosu();
    rosu();
    return 0;
}
```

**Ieșire** (la ambele):
```
ROSU: Stai!
ROSU: Stai!
ROSU: Stai!
```

`void rosu()` înseamnă: o funcție numită `rosu`, care nu dă nimic înapoi. Acoladele țin instrucțiunile ei. `rosu();` din `main` o cheamă. Funcția este scrisă **deasupra** lui `main`, ca să fie cunoscută când o chemi.

**Încearcă tu (8 min)**  
- [ ] Rulezi ambele programe și compari ieșirea  
- [ ] În funcție schimbi textul în „ROSU: Opreste-te!” și vezi că se schimbă toate cele trei rânduri  
- [ ] Chemi `rosu();` încă o dată  

### Exemplul 2 — O funcție, chemată de mai multe ori

```cpp
#include <iostream>
using namespace std;

void galben() {
    cout << "GALBEN: Incetineste." << endl;
    cout << "GALBEN: Pregateste-te sa opresti." << endl;
}

int main() {
    galben();
    galben();
    return 0;
}
```

**Ieșire:**
```
GALBEN: Incetineste.
GALBEN: Pregateste-te sa opresti.
GALBEN: Incetineste.
GALBEN: Pregateste-te sa opresti.
```

Ai scris cele două mesaje o dată și le-ai afișat de două ori. Dacă uiți parantezele și scrii `galben;`, funcția nu este chemată.

**Încearcă tu (8 min)**  
- [ ] Chemi `galben()` de 4 ori  
- [ ] Adaugi în funcție un al treilea mesaj și verifici că apare la fiecare apel  
- [ ] Ștergi parantezele de la un apel și citești ce spune compilatorul  

### Exemplul 3 — Cele trei culori, `main` ca un cuprins

```cpp
#include <iostream>
using namespace std;

void rosu() {
    cout << "ROSU: Stai!" << endl;
}

void galben() {
    cout << "GALBEN: Atentie!" << endl;
}

void verde() {
    cout << "VERDE: Poti trece." << endl;
}

int main() {
    rosu();
    galben();
    verde();
    return 0;
}
```

**Ieșire:**
```
ROSU: Stai!
GALBEN: Atentie!
VERDE: Poti trece.
```

`main` nu mai ține textele. Ține **ordinea**: întâi roșu, apoi galben, apoi verde. Citești `main` ca pe o listă de pași. Dacă schimbi ordinea apelurilor, se schimbă și semaforul.

**Încearcă tu (8 min)**  
- [ ] Schimbi ordinea: verde, galben, roșu  
- [ ] Chemi `galben()` de două ori, între roșu și verde  
- [ ] Adaugi o funcție `linie()` care afișează `----------` și o chemi înainte de fiecare culoare  

### Exemplul 4 — Prototipul

Până acum funcțiile stăteau deasupra lui `main`. Poți să le scrii și **dedesubt**, dacă le anunți înainte cu un prototip: numele funcției, urmat de `;`, fără acolade.

```cpp
#include <iostream>
using namespace std;

void rosu();
void verde();

int main() {
    rosu();
    verde();
    return 0;
}

void rosu() {
    cout << "ROSU: Stai!" << endl;
}

void verde() {
    cout << "VERDE: Poti trece." << endl;
}
```

**Ieșire:**
```
ROSU: Stai!
VERDE: Poti trece.
```

Prototipul `void rosu();` îi spune compilatorului: „există o funcție `rosu`, o vei găsi mai jos”. La **definiție** (acolo unde sunt acoladele) nu pui `;` după paranteze. La **prototip** pui `;`.

**Încearcă tu (8 min)**  
- [ ] Muți `verde` deasupra lui `main` și ștergi prototipul ei: programul merge la fel  
- [ ] Ștergi prototipul `void rosu();` și citești eroarea  
- [ ] Adaugi `galben`, cu prototip, scrisă după `main`  

### Exemplul 5 — O funcție cheamă alte funcții

O funcție poate chema alte funcții. Poate avea în ea și un `for`, și un `return;` care o oprește mai devreme.

```cpp
#include <iostream>
using namespace std;

void linie() {
    for (int i = 1; i <= 16; i++) {
        cout << "=";
    }
    cout << endl;
}

void rosu() {
    linie();
    cout << "ROSU: Stai!" << endl;
}

void galben() {
    linie();
    cout << "GALBEN: Atentie!" << endl;
}

void verde() {
    linie();
    cout << "VERDE: Poti trece." << endl;
}

void ciclu() {
    rosu();
    galben();
    verde();
}

void oData() {
    int optiune;
    cout << "1 rosu, 2 galben, 3 verde, 0 nimic: ";
    cin >> optiune;

    if (optiune == 0) {
        cout << "Nu aprind nicio culoare." << endl;
        return;
    }

    if (optiune == 1) rosu();
    else if (optiune == 2) galben();
    else if (optiune == 3) verde();
    else cout << "Alege 0, 1, 2 sau 3." << endl;
}

int main() {
    oData();
    return 0;
}
```

**Rulare** (tastezi `2`):
```
1 rosu, 2 galben, 3 verde, 0 nimic: 2
================
GALBEN: Atentie!
```

**Rulare** (tastezi `0`):
```
1 rosu, 2 galben, 3 verde, 0 nimic: 0
Nu aprind nicio culoare.
```

`ciclu` este gata, dar `main` nu o cheamă încă: o folosești la proiect. `return;` din `oData` sare peste restul funcției și te întoarce în `main`. Variabila `optiune` există doar în `oData`. Dacă o folosești în `main`, compilatorul spune că nu o cunoaște. Se numește variabilă **locală**.

**Încearcă tu (10 min)**  
- [ ] Rulezi cu `1`, cu `3` și cu `9`  
- [ ] În `main` înlocuiești `oData();` cu `ciclu();` și vezi cele trei culori, una după alta  
- [ ] Schimbi `16` din `linie` în `24` și rulezi din nou  

### Exemplul 6 — Semaforul virtual (proiectul orei)

Utilizatorul alege dintr-un meniu. Fiecare culoare este o funcție. `ciclu` le aprinde pe rând. `main` doar ține meniul deschis până când alegi `0`.

```cpp
#include <iostream>
using namespace std;

void linie() {
    for (int i = 1; i <= 28; i++) {
        cout << "=";
    }
    cout << endl;
}

void rosu() {
    linie();
    cout << "ROSU: Stai! Nu traversa." << endl;
}

void galben() {
    linie();
    cout << "GALBEN: Atentie! Pregateste-te." << endl;
}

void verde() {
    linie();
    cout << "VERDE: Poti trece, dupa ce te uiti." << endl;
}

void ciclu() {
    cout << "Un ciclu complet:" << endl;
    rosu();
    galben();
    verde();
}

void meniu() {
    cout << endl;
    linie();
    cout << "SEMAFORUL VIRTUAL" << endl;
    cout << "1. Rosu" << endl;
    cout << "2. Galben" << endl;
    cout << "3. Verde" << endl;
    cout << "4. Un ciclu complet" << endl;
    cout << "0. Iesire" << endl;
    cout << "Alege: ";
}

int main() {
    int optiune;

    do {
        meniu();
        cin >> optiune;

        if (optiune == 1) rosu();
        else if (optiune == 2) galben();
        else if (optiune == 3) verde();
        else if (optiune == 4) ciclu();
        else if (optiune == 0) cout << "La revedere!" << endl;
        else cout << "Alege 0, 1, 2, 3 sau 4." << endl;
    } while (optiune != 0);

    return 0;
}
```

**Rulare** (tastezi `1`, apoi `4`, apoi `0`):
```

============================
SEMAFORUL VIRTUAL
1. Rosu
2. Galben
3. Verde
4. Un ciclu complet
0. Iesire
Alege: 1
============================
ROSU: Stai! Nu traversa.

============================
SEMAFORUL VIRTUAL
1. Rosu
2. Galben
3. Verde
4. Un ciclu complet
0. Iesire
Alege: 4
Un ciclu complet:
============================
ROSU: Stai! Nu traversa.
============================
GALBEN: Atentie! Pregateste-te.
============================
VERDE: Poti trece, dupa ce te uiti.

============================
SEMAFORUL VIRTUAL
1. Rosu
2. Galben
3. Verde
4. Un ciclu complet
0. Iesire
Alege: 0
La revedere!
```

`meniu` desenează lista. `ciclu` nu știe de taste: doar cheamă cele trei culori. Dacă schimbi textul din `rosu`, se schimbă și la tasta `1`, și în ciclul complet.

**Încearcă tu (15 min)**  
- [ ] Alegi pe rând `1`, `2`, `3` și `4`  
- [ ] Schimbi mesajul din `verde` cu o regulă a ta de traversare  
- [ ] Adaugi în `ciclu`, după `verde`, încă un apel `galben();` și vezi că apare și la tasta `4`  

---

## De făcut azi — „Semaforul virtual”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Trei funcții, `rosu`, `galben` și `verde`, chemate din `main` după ce utilizatorul alege `1`, `2` sau `3` |
| **Complet** | Minim + funcția `ciclu`, care le cheamă pe cele trei în ordine, și opțiunea `4` din meniu care o pornește |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai cel puțin 3 funcții proprii, chemate cu `()`  
- [ ] La `1`, `2` și `3` apare mesajul culorii alese  
- [ ] `main` se citește ca o listă de pași, nu ca un bloc de texte copiate  
- [ ] (Complet) `ciclu` cheamă `rosu`, `galben` și `verde`  
- [ ] (Complet) Tasta `4` arată un ciclu întreg, apoi meniul revine  
- [ ] Fișierul se numește `Prenume_Nume_M3L1.cpp`

---

## Bonus ★★★ — Provocare: Galben intermitent
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi o funcție `intermitent`. Ea aprinde galbenul de trei ori, cu un `for`. O chemi din `ciclu`, după verde, și o legi de o tastă nouă în meniu, `5`.

- [ ] `intermitent` cheamă `galben` de 3 ori, într-un `for`  
- [ ] `ciclu` o cheamă la sfârșit, fără să modifici `rosu`, `galben` sau `verde`  
- [ ] Meniul are opțiunea `5`, care cheamă doar `intermitent`  
- [ ] La `4` vezi ciclul vechi plus cele 3 galbene de la final  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `'rosu' was not declared in this scope` | Funcția este scrisă după `main`, fără prototip | Mută funcția deasupra lui `main` sau adaugă `void rosu();` sus |
| Programul rulează, dar nu afișează culoarea | Ai scris funcția, dar nu ai chemat-o | Adaugă `rosu();` în `main` sau în `ciclu` |
| Apelul nu face nimic | Ai scris `rosu;` fără paranteze | `rosu();` |
| Eroare la `{` după numele funcției | Ai pus `;` după `void rosu()` la definiție | La definiție nu pui `;`. La prototip pui |
| `expected unqualified-id` lângă `void` | Ai scris funcția în interiorul lui `main` | Funcțiile se scriu în afara altor funcții |
| `redefinition of 'rosu'` | Ai două funcții cu același nume | Fiecare culoare are un nume unic |
| `'optiune' was not declared` în `ciclu` | `optiune` este locală în `main` | `ciclu` nu are nevoie de ea: cheamă direct cele trei funcții |
| Tasta `4` arată o singură culoare | `ciclu` nu le cheamă pe toate | În `ciclu`: `rosu();` apoi `galben();` apoi `verde();` |

---

## Recapitulare pe scurt
- O funcție este un grup de instrucțiuni cu un nume: `void nume() { ... }`.  
- O chemi scriind numele și parantezele: `nume();`.  
- `void` înseamnă că funcția nu dă o valoare înapoi.  
- Funcția trebuie cunoscută înainte de apel: o scrii deasupra lui `main` sau pui un prototip `void nume();`.  
- O variabilă declarată într-o funcție este locală: nu se vede în altă funcție.  
- `return;` oprește funcția pe loc.  
- O funcție poate chema alte funcții: `ciclu` cheamă `rosu`, `galben` și `verde`.  

---

## Quiz scurt
- Ce este o funcție și cum o scrii dacă nu dă nimic înapoi?  
- Cum o chemi din `main`?  
- Ce diferență este între `void rosu();` și `void rosu() { ... }`?  
- De ce `ciclu` nu poate folosi variabila `optiune` din `main`?  
- Ce face `return;` într-o funcție `void`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Schimbă mesajele semaforului cu regulile tale, fără să copiezi textul în `main`.  
3. Mută funcțiile după `main` și adaugă prototipurile.  
4. Salvează tot ca `Tema_M3L1_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Aceeași culoare, de trei ori**
```cpp
#include <iostream>
using namespace std;

void verde() {
    cout << "VERDE: Poti trece." << endl;
}

int main() {
    verde();
    verde();
    verde();
    return 0;
}
```
Mesajul apare de trei ori, deși este scris o singură dată.

**Acasă 2 — Linie de egaluri, într-o funcție**
```cpp
#include <iostream>
using namespace std;

void linie() {
    for (int i = 1; i <= 8; i++) {
        cout << "=";
    }
    cout << endl;
}

int main() {
    linie();
    cout << "SEMAFOR" << endl;
    linie();
    return 0;
}
```
Bucla stă în funcție. `main` doar decide unde apare linia.

**Acasă 3 — Prototipuri**
```cpp
#include <iostream>
using namespace std;

void rosu();
void verde();

int main() {
    rosu();
    verde();
    return 0;
}

void rosu() {
    cout << "Stai." << endl;
}

void verde() {
    cout << "Treci." << endl;
}
```
`main` este primul, pentru că prototipurile anunță funcțiile.

**Acasă 4 — `return;` oprește funcția**
```cpp
#include <iostream>
using namespace std;

void aprinde() {
    int cod;
    cout << "Cod (0 = oprit): ";
    cin >> cod;

    if (cod == 0) {
        cout << "Semaforul este oprit." << endl;
        return;
    }
    cout << "Semaforul este aprins." << endl;
}

int main() {
    aprinde();
    return 0;
}
```
La `0` apare doar „Semaforul este oprit.”. La `1` apare „Semaforul este aprins.”.

---

## Ce urmează — Lecția 2
Trimitem informații funcțiilor, prin **parametri**. Aceeași funcție va putea afișa tabla înmulțirii pentru `2`, pentru `7` sau pentru orice număr îi dai.
