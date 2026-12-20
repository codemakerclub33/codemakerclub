# LECȚIA 3 — Agenda de contacte
### `struct`: mai multe date cu un singur nume
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> O sarcină era un singur text. Un contact are două lucruri care stau împreună: numele și telefonul. Azi le pui într-un `struct` și completezi o fișă.  
> Fișierul programului: `Prenume_Nume_M4L3.cpp`  
> Fișier nou. Lista de făcut din L2 rămâne salvată.

---

## Ce facem azi
La final întrebi numele și telefonul unui prieten, le păstrezi într-un `Contact` și le afișezi. Numele poate avea spații. Telefonul este tot un text, ca să rămână cum l-ai scris.

Nu facem încă o listă de contacte. Azi există una sau două variabile de tip `Contact`.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Fișa cu nume și telefon (**Exemplele 1–2**) |
| 25–50 | Funcția care arată contactul și al doilea prieten (**Exemplele 3–4**) |
| 50–70 | Citim numele cu spații (**Exemplul 5**) |
| 70–115 | Proiectul: Agenda de contacte + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `struct Contact { string nume; string telefon; };` | Un tip nou, cu două câmpuri. Punctul și virgula de după acoladă este obligatorie | deasupra lui `main` |
| `Contact c;` | O variabilă de tipul acesta | ca `int n;`, dar ține două texte |
| `c.nume = "Ana Pop";` | Pune text în câmpul nume | punctul alege câmpul |
| `c.telefon` | Câmpul telefon | tot `string`, nu `int` |
| `void arata(Contact c)` | Primește o copie a fișei și o afișează | `arata(c);` |

Nu poți scrie `cout << c`. Afișezi `c.nume` și `c.telefon`, fiecare pe rândul lui.

---

## Pas cu pas

### Exemplul 1 — O fișă

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
```

`Contact` este tipul. `c` este fișa. `Ana Pop` și numărul stau împreună în `c`. Punctul spune care câmp vrei. După acolada lui `struct` stă punct și virgulă. Fără ea, programul nu compilează.

**Încearcă tu (8 min)**  
- [ ] Schimbi numele în `Maria Ionescu`  
- [ ] Schimbi telefonul  
- [ ] Ștergi punctul și virgula de după `struct` și citești eroarea, apoi o pui la loc  

### Exemplul 2 — Schimbăm un câmp

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    c.telefon = "0732000000";
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0732000000
```

Numele a rămas. Telefonul a fost înlocuit. Câmpurile sunt variabile separate, legate de aceeași fișă. Schimbi unul fără să îl pierzi pe celălalt.

**Încearcă tu (6 min)**  
- [ ] Schimbi doar numele și lași telefonul vechi  
- [ ] Afișezi telefonul de două ori: înainte și după schimbare  
- [ ] Pui în nume un text cu trei cuvinte  

### Exemplul 3 — Funcția care arată fișa

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    arata(c);
    cout << c.nume << endl;
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
Ana Pop
```

`arata` primește o copie. Afișarea nu golește fișa din `main`: numele mai este acolo după apel. Tipul `Contact` este scris înaintea funcției, ca funcția să îl cunoască.

**Încearcă tu (8 min)**  
- [ ] Mai chemi o dată `arata(c)`  
- [ ] În `arata`, pui și un rând `Contact` deasupra numelui  
- [ ] Schimbi telefonul în `main`, după apel, și arăți fișa din nou  

### Exemplul 4 — Doi prieteni, două variabile

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact ana;
    ana.nume = "Ana Pop";
    ana.telefon = "0721000000";

    Contact ion;
    ion.nume = "Ion";
    ion.telefon = "0732000000";

    arata(ana);
    arata(ion);
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
Ion
0732000000
```

Același tip, două fișe. `ana.telefon` nu este `ion.telefon`. Încă nu avem o listă: fiecare prieten are variabila lui.

**Încearcă tu (8 min)**  
- [ ] Adaugi o a treia variabilă, `maria`  
- [ ] Schimbi telefonul lui Ion și arăți doar fișa lui  
- [ ] Chemi `arata` întâi cu Ion, apoi cu Ana  

### Exemplul 5 — Numele cu spații

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    cout << "Nume: ";
    getline(cin, c.nume);
    cout << "Telefon: ";
    getline(cin, c.telefon);
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```

**Rulare** (tastezi `Ana Pop`, apoi `0721000000`):
```
Nume: Ana Pop
Telefon: 0721000000
Ana Pop
0721000000
```

`getline` ia numele întreg. `cin >> c.nume` s-ar opri la spațiu și `Pop` ar rămâne pentru telefon. Telefonul este `string`: rămâne `0721000000`, cu zero în față.

**Încearcă tu (8 min)**  
- [ ] Scrii un nume cu trei cuvinte  
- [ ] Scrii un telefon și verifici că zero din față rămâne  
- [ ] Apeși Enter la nume și spui ce text ajunge în `c.nume`  

### Exemplul 6 — Agenda de contacte (proiectul orei)

Citești un contact și îl arăți prin `arata`.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << "Contact" << endl;
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact c;
    cout << "Nume: ";
    getline(cin, c.nume);
    cout << "Telefon: ";
    getline(cin, c.telefon);
    arata(c);
    return 0;
}
```

**Rulare** (tastezi `Ana Pop`, apoi `0721000000`):
```
Nume: Ana Pop
Telefon: 0721000000
Contact
Ana Pop
0721000000
```

Fișa afișată este chiar contactul citit. `arata` nu întreabă nimic. Întrebările stau în `main`.

**Încearcă tu (12 min)**  
- [ ] Scrii un nume cu spațiu și un telefon  
- [ ] Schimbi cuvântul `Contact` în `Agenda`  
- [ ] După `arata`, mai afișezi o dată doar telefonul, din `c.telefon`  

---

## De făcut azi — „Agenda de contacte”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Contact` cu `nume` și `telefon`, o variabilă completată în cod și ambele câmpuri afișate |
| **Complet** | Minim + numele și telefonul citite cu `getline`, afișate de funcția `arata` |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] După acolada lui `struct` este punct și virgulă  
- [ ] Numele cu spațiu intră întreg în `c.nume`  
- [ ] Telefonul este `string`  
- [ ] (Complet) `arata` primește fișa și o afișează  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L3.cpp`

---

## Bonus ★★★ — Provocare: Încă un prieten
*Doar dacă ai terminat Complet. Lucrezi în același fișier, cu același `struct`.*

După primul contact, citești al doilea într-o altă variabilă, `Contact c2`, și chemi `arata` pentru amândoi. Nu folosești `vector`.

- [ ] Cele două fișe au nume și telefoane diferite  
- [ ] Schimbarea telefonului din `c2` nu schimbă telefonul din `c`  
- [ ] `arata` este chemată de două ori  
- [ ] `struct` rămâne cu două câmpuri  

Modelul de mai jos are prietenii scriși în cod, ca să vezi cele două fișe una după alta. În proiectul tău îi citești de la tastatură.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";

    Contact c2;
    c2.nume = "Ion";
    c2.telefon = "0732000000";

    arata(c);
    arata(c2);
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
Ion
0732000000
```

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Eroare la `struct` | Lipsește punctul și virgula după acoladă | `};` la sfârșitul tipului |
| Eroare la `cout << c` | Fișa nu este un singur text | `cout << c.nume` și `cout << c.telefon` |
| În nume a rămas un singur cuvânt | `cin >> c.nume` se oprește la spațiu | `getline(cin, c.nume)` |
| Zero din telefon a dispărut | Telefonul a fost `int` | `string telefon` |
| Funcția nu știe `Contact` | `struct` este scris după funcție | Tipul stă deasupra funcțiilor |
| Ion a primit telefonul Anei | Ai scris în `c` în loc de `c2` | Fiecare fișă are variabila ei |
| `arata` golește numele din `main` | Te aștepți ca fișa să se schimbe în funcție | Funcția primește o copie. Fișa din `main` rămâne |

---

## Recapitulare pe scurt
- `struct Contact` grupează `nume` și `telefon`.  
- După tip stă punct și virgulă.  
- `c.nume` și `c.telefon` sunt câmpurile.  
- Telefonul este text.  
- `getline` citește numele întreg.  
- `arata` primește o copie și o afișează.  
- Doi prieteni înseamnă două variabile de același tip.  

---

## Quiz scurt
- Ce este `Contact` și ce este `c`?  
- De ce după `struct` stă punct și virgulă?  
- De ce nu scrii `cout << c`?  
- De ce telefonul este `string`?  
- Ce se întâmplă cu fișa din `main` după `arata(c)`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Fă trei contacte, fiecare cu variabila lui, și arată-le.  
3. Schimbă telefonul celui de-al doilea și arată din nou doar fișa lui.  
4. Salvează tot ca `Tema_M4L3_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — O fișă**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```
```
Ana Pop
0721000000
```

**Acasă 2 — Telefon nou**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    c.telefon = "0732000000";
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```
```
Ana Pop
0732000000
```

**Acasă 3 — Arată**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    arata(c);
    return 0;
}
```
```
Ana Pop
0721000000
```

**Acasă 4 — Doi prieteni**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

void arata(Contact c) {
    cout << c.nume << endl;
    cout << c.telefon << endl;
}

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    Contact c2;
    c2.nume = "Ion";
    c2.telefon = "0732000000";
    arata(c);
    arata(c2);
    return 0;
}
```
```
Ana Pop
0721000000
Ion
0732000000
```

---

## Ce urmează — Lecția 4
Un prieten are o variabilă. O carte are și ea o fișă, iar raftul are multe cărți. Le punem într-un `vector` de structuri. Este biblioteca.
