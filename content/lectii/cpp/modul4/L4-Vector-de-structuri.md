# LECȚIA 4 — Biblioteca
### Mai multe fișe într-un `vector`
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Un contact era o fișă. O carte este și ea o fișă: titlu și autor. Raftul ține mai multe cărți într-un `vector`.  
> Fișierul programului: `Prenume_Nume_M4L4.cpp`  
> Fișier nou. Agenda din L3 rămâne salvată.

---

## Ce facem azi
La final citești cărți până scrii `gata` și le afișezi numerotate. Fiecare element din `vector<Carte>` are `titlu` și `autor`.

Nu facem meniu și nu salvăm raftul pe disc. Azi lista trăiește cât rulează programul.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | O carte, apoi trei în listă (**Exemplele 1–2**) |
| 20–45 | Afișarea numerotată și citirea unei cărți (**Exemplele 3–4**) |
| 45–70 | Cărți până la `gata` (**Exemplul 5**) |
| 70–115 | Proiectul: Biblioteca + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `struct Carte { string titlu; string autor; };` | Fișa unei cărți. După acoladă stă punct și virgulă | deasupra funcțiilor |
| `vector<Carte> carti;` | Raftul, gol la început | ca lista de sarcini, dar elementul este o fișă |
| `carti.push_back(c);` | Pune fișa `c` la sfârșitul raftului | `c` este un `Carte` deja completat |
| `carti[i].titlu` | Titlul cărții de pe poziția `i` | pozițiile încep de la 0 |
| `carti[i].autor` | Autorul aceleiași cărți | punctul intră în fișă, după poziție |

Întâi alegi cartea, cu `carti[i]`. Apoi alegi câmpul, cu punctul.

---

## Pas cu pas

### Exemplul 1 — O singură carte

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    cout << c.titlu << endl;
    cout << c.autor << endl;
    return 0;
}
```

**Ieșire:**
```
Amintiri
Ion Creanga
```

`Carte` este tipul. `c` este o fișă. Titlul și autorul stau împreună, ca numele și telefonul la contact. Încă nu există raft.

**Încearcă tu (6 min)**  
- [ ] Schimbi titlul în `Basme`  
- [ ] Schimbi autorul în `Petre Ispirescu`  
- [ ] Afișezi titlul și autorul pe același rând, cu o liniuță între ele  

### Exemplul 2 — Trei cărți pe raft

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    vector<Carte> carti;

    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);

    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);

    c.titlu = "Poezii";
    c.autor = "Mihai Eminescu";
    carti.push_back(c);

    for (int i = 0; i < (int)carti.size(); i++) {
        cout << carti[i].titlu << " - " << carti[i].autor << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Amintiri - Ion Creanga
Basme - Petre Ispirescu
Poezii - Mihai Eminescu
```

Aceeași variabilă `c` este refolosită. `push_back` copiază fișa în raft. După aceea poți schimba `c`: cărțile deja puse rămân. Trei `push_back` dau `size` egal cu 3.

**Încearcă tu (10 min)**  
- [ ] Afișezi și `carti.size()`  
- [ ] Mai adaugi o carte, `Povesti`, autor `Fratii Grimm`  
- [ ] Afișezi doar autorul primei cărți, `carti[0].autor`  

### Exemplul 3 — Raftul numerotat

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    arata(carti);
    cout << carti.size() << endl;
    return 0;
}
```

**Ieșire:**
```
1. Amintiri - Ion Creanga
2. Basme - Petre Ispirescu
2
```

Pe ecran, prima carte are numărul 1. În vector stă pe poziția 0. `arata` primește o copie a raftului. După apel, în `main` sunt tot două cărți.

**Încearcă tu (8 min)**  
- [ ] Chemi `arata` de două ori  
- [ ] Adaugi a treia carte între cele două apeluri  
- [ ] Chemi `arata` pe un raft gol  

### Exemplul 4 — Citim o carte

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    Carte c;
    cout << "Titlu: ";
    getline(cin, c.titlu);
    cout << "Autor: ";
    getline(cin, c.autor);
    cout << c.titlu << " - " << c.autor << endl;
    return 0;
}
```

**Rulare** (tastezi `Amintiri din copilarie`, apoi `Ion Creanga`):
```
Titlu: Amintiri din copilarie
Autor: Ion Creanga
Amintiri din copilarie - Ion Creanga
```

`getline` ia titlul întreg, cu spațiile. `cin >> c.titlu` s-ar opri la primul spațiu, iar restul ar ajunge în autor.

**Încearcă tu (8 min)**  
- [ ] Scrii un titlu cu trei cuvinte  
- [ ] Scrii un autor cu două nume  
- [ ] Apeși Enter la titlu și spui ce text rămâne în `c.titlu`  

### Exemplul 5 — Până scrii `gata`

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    vector<Carte> carti;
    while (true) {
        Carte c;
        cout << "Titlu (gata = stop): ";
        getline(cin, c.titlu);
        if (c.titlu == "gata") break;
        if (c.titlu == "") continue;
        cout << "Autor: ";
        getline(cin, c.autor);
        carti.push_back(c);
    }
    cout << carti.size() << endl;
    return 0;
}
```

**Rulare** (tastezi `Amintiri`, `Ion Creanga`, `Basme`, `Petre Ispirescu`, `gata`):
```
Titlu (gata = stop): Amintiri
Autor: Ion Creanga
Titlu (gata = stop): Basme
Autor: Petre Ispirescu
Titlu (gata = stop): gata
2
```

`gata` oprește bucla și nu devine titlu. Un Enter gol sare peste carte: nu întreabă autorul. Fiecare carte intră în raft abia după ce are și autor.

**Încearcă tu (10 min)**  
- [ ] Adaugi trei cărți  
- [ ] Apeși Enter fără titlu și verifici că lungimea nu crește  
- [ ] Scrii `gata` din prima și spui ce lungime apare  

### Exemplul 6 — Biblioteca (proiectul orei)

Citești cărțile și le arăți numerotate.

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    while (true) {
        Carte c;
        cout << "Titlu (gata = stop): ";
        getline(cin, c.titlu);
        if (c.titlu == "gata") break;
        if (c.titlu == "") continue;
        cout << "Autor: ";
        getline(cin, c.autor);
        carti.push_back(c);
    }
    cout << "Raft:" << endl;
    arata(carti);
    return 0;
}
```

**Rulare** (tastezi `Amintiri din copilarie`, `Ion Creanga`, `Basme`, `Petre Ispirescu`, `gata`):
```
Titlu (gata = stop): Amintiri din copilarie
Autor: Ion Creanga
Titlu (gata = stop): Basme
Autor: Petre Ispirescu
Titlu (gata = stop): gata
Raft:
1. Amintiri din copilarie - Ion Creanga
2. Basme - Petre Ispirescu
```

Titlul cu spații rămâne un singur titlu. Autorul stă lângă cartea lui, nu lângă următoarea.

**Încearcă tu (12 min)**  
- [ ] Adaugi trei cărți și verifici numerotarea  
- [ ] Pui un titlu cu două cuvinte  
- [ ] Oprești din prima cu `gata` și vezi că sub `Raft:` nu apare nicio carte  

---

## De făcut azi — „Biblioteca”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Carte` cu `titlu` și `autor`, un `vector<Carte>`, trei cărți puse cu `push_back` și afișate |
| **Complet** | Minim + citire cu `getline` până la `gata`, titlul gol sărit, raftul numerotat de la 1 |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <vector>` și `#include <string>`  
- [ ] Un titlu cu spații intră întreg în `titlu`  
- [ ] `gata` nu devine o carte  
- [ ] (Complet) Lângă fiecare titlu este autorul lui  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L4.cpp`

---

## Bonus ★★★ — Provocare: Cartea împrumutată
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe același raft.*

În `struct` mai adaugi un câmp: `bool imprumutata`. La fiecare carte nouă îl pui pe `false`. După ce raftul este citit, marchezi prima carte: `carti[0].imprumutata = true`, doar dacă raftul nu este gol. La afișare, cartea împrumutată scrie `imprumutata`, iar celelalte scriu `pe raft`.

- [ ] Prima carte apare împrumutată  
- [ ] Restul rămân pe raft  
- [ ] Dacă ai oprit din prima cu `gata`, nu marchezi poziția 0  
- [ ] `titlu` și `autor` rămân neschimbate  

Modelul de mai jos are cărțile scrise în cod.

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
    bool imprumutata;
};

int main() {
    vector<Carte> carti;
    Carte c;

    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    c.imprumutata = false;
    carti.push_back(c);

    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    c.imprumutata = false;
    carti.push_back(c);

    carti[0].imprumutata = true;

    for (int i = 0; i < (int)carti.size(); i++) {
        cout << carti[i].titlu << " - " << carti[i].autor << " - ";
        if (carti[i].imprumutata) cout << "imprumutata" << endl;
        else cout << "pe raft" << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Amintiri - Ion Creanga - imprumutata
Basme - Petre Ispirescu - pe raft
```

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Eroare la `struct` | Lipsește punctul și virgula | `};` după câmpuri |
| Autorul sare la cartea următoare | `cin >>` se oprește la spațiu | `getline` pentru titlu și pentru autor |
| `gata` apare ca titlu | `push_back` este înainte de verificare | Întâi `if (c.titlu == "gata") break;` |
| Poziția 3 la trei cărți | Pozițiile sunt 0, 1 și 2 | Ultima este `size - 1` |
| Eroare la `carti[0]` | Raftul este gol | Marchezi o carte doar dacă `size` este cel puțin 1 |
| Toate cărțile au ultimul autor | Ai schimbat `c` și ai uitat `push_back` | `push_back` imediat după ce completezi fișa |
| `imprumutata` nu compilează | Câmpul nu este în `struct` | `bool imprumutata;` în `Carte` |

---

## Recapitulare pe scurt
- `Carte` are `titlu` și `autor`.  
- `vector<Carte>` este raftul. `push_back` copiază o fișă în el.  
- `carti[i].titlu` alege întâi cartea, apoi câmpul.  
- `getline` citește titlul întreg. `gata` oprește. Titlul gol se sare.  
- Pe ecran numeri de la 1. În vector, prima carte este pe 0.  
- Bonusul adaugă `imprumutata` și o pune pe prima carte.  

---

## Quiz scurt
- Ce este `Carte` și ce este `carti`?  
- Ce copiază `push_back` în raft?  
- De ce `carti[i].autor` are și poziție, și punct?  
- De ce `gata` nu devine titlu?  
- Ce câmp spune dacă o carte este împrumutată?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Pune patru cărți pe raft și afișează doar autorii.  
3. Marchează ultima carte ca împrumutată, nu prima.  
4. Salvează tot ca `Tema_M4L4_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — O fișă**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    cout << c.titlu << " - " << c.autor << endl;
    return 0;
}
```
```
Amintiri - Ion Creanga
```

**Acasă 2 — Două cărți**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    cout << carti.size() << endl;
    cout << carti[1].titlu << endl;
    return 0;
}
```
```
2
Basme
```

**Acasă 3 — Numerotate**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);
    c.titlu = "Poezii";
    c.autor = "Mihai Eminescu";
    carti.push_back(c);
    arata(carti);
    return 0;
}
```
```
1. Amintiri - Ion Creanga
2. Poezii - Mihai Eminescu
```

**Acasă 4 — Una este împrumutată**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
    bool imprumutata;
};

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    c.imprumutata = false;
    carti.push_back(c);
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    c.imprumutata = false;
    carti.push_back(c);
    carti[0].imprumutata = true;
    cout << carti[0].titlu << endl;
    cout << carti[0].imprumutata << endl;
    cout << carti[1].imprumutata << endl;
    return 0;
}
```
```
Amintiri
1
0
```
`1` înseamnă împrumutată. `0` înseamnă încă pe raft.

---

## Ce urmează — Lecția 5
Raftul există doar cât rulează programul și se umple dintr-o dată. La lecția următoare rămâne deschis: un meniu cu adaugă, arată și ieșire. Este meniul bibliotecii.
