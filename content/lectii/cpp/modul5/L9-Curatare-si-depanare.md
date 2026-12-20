# LECȚIA 9 — Gata de arătat
### Încarcă, trage, salvează
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Jocul din L7 este întreg. Azi îl împarți în funcții cu nume. `noua` face flotele. `deschide` citește fișierul. `puneSemn` înapoiază rândul cu semnul pus. `alege` dă căsuța calculatorului. `salveaza` scrie cele zece rânduri. Nu afișezi structura întreagă: afișezi câmpurile.  
> Fișierul programului: `Prenume_Nume_M5L9.cpp`  
> Fișier nou. Clinica din L8 rămâne salvată.

---

## Ce facem azi
La final același joc pornește din funcții. Prima rulare: `1`, apoi `1` și `1`, apoi `0`. El ratează la `3` și `5`. Fișierul păstrează `..N..` și `....o`. A doua rulare spune `Batalie incarcata.` La `5` și `5` mesajul este `Ai castigat.` El nu mai trage.

Navele stau pe aceleași locuri. `srand(1)` se cheamă o singură dată, în `main`, după `deschide`.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Bătălia nouă și fișierul (**Exemplele 1–2**) |
| 25–50 | Semnul și căsuța lui (**Exemplele 3–4**) |
| 50–70 | Oprirea înainte de el (**Exemplul 5**) |
| 70–115 | Proiectul: Gata de arătat + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `struct Batalie { ... };` | Ține cele două hărți | punct și virgulă după acoladă |
| `Batalie noua()` | Înapoiază flotele de la început | `return b;` |
| `Pachet deschide()` | Citește `batalie.txt` sau face una nouă | `p.incarcat` spune care dintre ele |
| `string puneSemn(string randul, int col, char semn)` | Înapoiază rândul cu semnul pus | `harta[i] = puneSemn(...)` |
| `Casuta alege(vector<string> harta)` | O căsuță liberă, cu `rand` | sări peste `X` și `o` |

`salveaza` și `arata` primesc o copie. Schimbarea hărții se face în `main`, cu semnul `=`.

---

## Pas cu pas

### Exemplul 1 — Funcția care face flotele

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

int main() {
    Batalie b = noua();
    cout << b.hartaTa[1] << endl;
    cout << b.hartaLui[0] << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
N....
2
2
```

`noua` înapoiază o `Batalie`. În `main` o primești cu `Batalie b = noua();`. Nu scrii `cout << b`. Scrii câmpul: `b.hartaTa[1]` este `..N..`, nava ta de pe rândul 2. `b.hartaLui[0]` este `N....`, nava lui de pe rândul 1. Ambele flote au câte 2 nave. Acolada structurii se închide cu punct și virgulă.

**Încearcă tu (8 min)**  
- [ ] Afișezi `b.hartaTa[3]` și citești `....N`  
- [ ] Scoți punctul și virgula de după structură și citești eroarea  
- [ ] Schimbi un `N` în `noua` și vezi cum se schimbă cifra  

### Exemplul 2 — Deschide ce ai salvat

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

struct Pachet {
    Batalie joc;
    bool incarcat;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

void salveaza(Batalie b) {
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)b.hartaTa.size(); i++) {
        fout << b.hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)b.hartaLui.size(); i++) {
        fout << b.hartaLui[i] << endl;
    }
    fout.close();
}

Pachet deschide() {
    Pachet p;
    p.incarcat = false;
    p.joc = noua();
    ifstream fin("batalie.txt");
    if (!fin) {
        return p;
    }
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    if ((int)linii.size() < 10) {
        return p;
    }
    p.joc.hartaTa.clear();
    p.joc.hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        p.joc.hartaTa.push_back(linii[i]);
        p.joc.hartaLui.push_back(linii[i + 5]);
    }
    p.incarcat = true;
    return p;
}

int main() {
    salveaza(noua());
    Pachet p = deschide();
    if (p.incarcat) {
        cout << "Batalie incarcata." << endl;
    } else {
        cout << "Batalie noua." << endl;
    }
    cout << p.joc.hartaTa[1] << endl;
    cout << cateNave(p.joc.hartaTa) << endl;
    cout << cateNave(p.joc.hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
Batalie incarcata.
..N..
2
2
```

`salveaza` scrie copia. `deschide` o citește și înapoiază un `Pachet`. `incarcat` este adevărat, deci mesajul este `Batalie incarcata.` `N` a trecut prin fișier: rândul 2 este tot `..N..`. Dacă fișierul lipsește, `deschide` înapoiază `noua()` și `incarcat` rămâne fals.

**Încearcă tu (8 min)**  
- [ ] Ștergi `batalie.txt` înainte de `deschide` și citești `Batalie noua.`  
- [ ] Lași în fișier doar două rânduri și vezi același mesaj  
- [ ] Spui de ce `salveaza` poate primi o copie  

### Exemplul 3 — Semnul se întoarce

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

int main() {
    Batalie b = noua();
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    cout << b.hartaLui[0] << endl;
    if (cateNave(b.hartaLui) == 0) {
        cout << "Ai castigat." << endl;
    } else {
        cout << "Mai are o nava." << endl;
    }
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
X....
Mai are o nava.
1
```

`puneSemn` primește o copie a rândului. `X` există doar în rândul înapoiat. Linia `b.hartaLui[0] = puneSemn(...)` îl pune în bătălie. Nava lui de pe rândul 1 a devenit `X`. Mai are una, pe rândul 5. Cifra este 1.

**Încearcă tu (8 min)**  
- [ ] Pui `X` și pe rândul 5 și citești `Ai castigat.`  
- [ ] Uiți `=` și vezi că rândul rămâne `N....`  
- [ ] Spui de ce semnul se pune pe `hartaLui`, nu pe `hartaTa`  

### Exemplul 4 — Căsuța lui, înapoiiată

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

struct Casuta {
    int randul;
    int coloana;
};

Casuta alege(vector<string> harta) {
    Casuta c;
    char loc;
    do {
        c.randul = rand() % 5 + 1;
        c.coloana = rand() % 5 + 1;
        loc = harta[c.randul - 1][c.coloana - 1];
    } while (loc == 'X' || loc == 'o');
    return c;
}

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    srand(1);
    Casuta c = alege(harta);
    cout << c.randul << endl;
    cout << c.coloana << endl;
    return 0;
}
```

**Ieșire:**
```
3
5
```

`alege` înapoiază o `Casuta`, nu scrie pe hartă. Cu `srand(1)`, prima căsuță liberă este rândul 3, coloana 5. Acolo nu este navă. `main` decide semnul, după ce a citit litera din acea căsuță. `srand` stă în `main`, o singură dată, înainte de `alege`.

**Încearcă tu (8 min)**  
- [ ] Pui `o` pe rândul 3, coloana 5 și vezi că ies 4 și 4  
- [ ] Muți `srand(1)` în `alege` și spui de ce șirul o ia de la capăt  
- [ ] Afișezi `c.randul` de două ori, din două chemări, și notezi a doua pereche  

### Exemplul 5 — Întâi numeri, apoi îl chemi

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

int main() {
    Batalie b = noua();
    int trageri = 0;
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    b.hartaLui[4] = puneSemn(b.hartaLui[4], 4, 'X');
    if (cateNave(b.hartaLui) == 0) {
        cout << "Ai castigat." << endl;
    } else {
        trageri = trageri + 1;
    }
    cout << trageri << endl;
    return 0;
}
```

**Ieșire:**
```
Ai castigat.
0
```

Ambele nave ale lui sunt `X`. `cateNave` este 0, deci mesajul este `Ai castigat.` și `trageri` rămâne 0. În proiect, în această ramură nu chemi `alege`. El nu mai trage după ultima ta lovitură.

**Încearcă tu (8 min)**  
- [ ] Ștergi a doua linie cu `puneSemn` și vezi că `trageri` devine 1  
- [ ] Pui verificarea după creșterea lui `trageri` și spui ce cifră iese  
- [ ] Spui de ce numărătoarea stă pe `hartaLui`, nu pe `hartaTa`  

### Exemplul 6 — Gata de arătat

```cpp
#include <iostream>
#include <fstream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

struct Pachet {
    Batalie joc;
    bool incarcat;
};

struct Casuta {
    int randul;
    int coloana;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

string puneN(string randul, int col) {
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

void arata(vector<string> harta) {
    cout << "  1 2 3 4 5" << endl;
    for (int i = 0; i < (int)harta.size(); i++) {
        cout << i + 1;
        for (int j = 0; j < (int)harta[i].size(); j++) {
            char c = harta[i][j];
            if (c == 'N') {
                c = '.';
            }
            cout << " " << c;
        }
        cout << endl;
    }
}

void salveaza(Batalie b) {
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)b.hartaTa.size(); i++) {
        fout << b.hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)b.hartaLui.size(); i++) {
        fout << b.hartaLui[i] << endl;
    }
    fout.close();
}

Pachet deschide() {
    Pachet p;
    p.incarcat = false;
    p.joc = noua();
    ifstream fin("batalie.txt");
    if (!fin) {
        return p;
    }
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    int n = (int)linii.size();
    if (n < 10) {
        return p;
    }
    int start = 0;
    if (n >= 20) {
        start = n - 10;
    }
    bool bune = true;
    for (int i = 0; i < 10; i++) {
        if ((int)linii[start + i].size() != 5) {
            bune = false;
        }
    }
    if (!bune) {
        return p;
    }
    p.joc.hartaTa.clear();
    p.joc.hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        p.joc.hartaTa.push_back(linii[start + i]);
        p.joc.hartaLui.push_back(linii[start + 5 + i]);
    }
    p.joc.hartaTa[1] = puneN(p.joc.hartaTa[1], 2);
    p.joc.hartaTa[3] = puneN(p.joc.hartaTa[3], 4);
    p.joc.hartaLui[0] = puneN(p.joc.hartaLui[0], 0);
    p.joc.hartaLui[4] = puneN(p.joc.hartaLui[4], 4);
    p.incarcat = true;
    return p;
}

Casuta alege(vector<string> harta) {
    Casuta c;
    char loc;
    do {
        c.randul = rand() % 5 + 1;
        c.coloana = rand() % 5 + 1;
        loc = harta[c.randul - 1][c.coloana - 1];
    } while (loc == 'X' || loc == 'o');
    return c;
}

int main() {
    Pachet p = deschide();
    if (p.incarcat) {
        cout << "Batalie incarcata." << endl;
    } else {
        cout << "Batalie noua." << endl;
    }
    srand(1);
    while (cateNave(p.joc.hartaLui) > 0 && cateNave(p.joc.hartaTa) > 0) {
        cout << "Harta ta" << endl;
        arata(p.joc.hartaTa);
        cout << "Harta lui" << endl;
        arata(p.joc.hartaLui);
        int opt;
        cout << "1 trage, 0 iesire: ";
        if (!(cin >> opt)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        if (opt == 0) {
            break;
        }
        if (opt != 1) {
            cout << "Alege 1 sau 0." << endl;
            continue;
        }
        int randul;
        int coloana;
        cout << "Rand: ";
        if (!(cin >> randul)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        cout << "Coloana: ";
        if (!(cin >> coloana)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        if (randul < 1 || randul > 5 || coloana < 1 || coloana > 5) {
            cout << "Alege intre 1 si 5." << endl;
            continue;
        }
        char loc = p.joc.hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            p.joc.hartaLui[randul - 1] = puneSemn(p.joc.hartaLui[randul - 1], coloana - 1, 'X');
            if (cateNave(p.joc.hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                cout << "Harta ta" << endl;
                arata(p.joc.hartaTa);
                cout << "Harta lui" << endl;
                arata(p.joc.hartaLui);
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            p.joc.hartaLui[randul - 1] = puneSemn(p.joc.hartaLui[randul - 1], coloana - 1, 'o');
            cout << "Rata!" << endl;
        }
        Casuta c = alege(p.joc.hartaTa);
        loc = p.joc.hartaTa[c.randul - 1][c.coloana - 1];
        cout << "Calculatorul trage la " << c.randul << " " << c.coloana << endl;
        if (loc == 'N') {
            p.joc.hartaTa[c.randul - 1] = puneSemn(p.joc.hartaTa[c.randul - 1], c.coloana - 1, 'X');
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(p.joc.hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                cout << "Harta ta" << endl;
                arata(p.joc.hartaTa);
                cout << "Harta lui" << endl;
                arata(p.joc.hartaLui);
                break;
            }
        } else {
            p.joc.hartaTa[c.randul - 1] = puneSemn(p.joc.hartaTa[c.randul - 1], c.coloana - 1, 'o');
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    salveaza(p.joc);
    return 0;
}
```

**Rulare** (tastezi `1`, apoi `1`, apoi `1`, apoi `0`):
```
Batalie noua.
Harta ta
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
Harta lui
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
1 trage, 0 iesire: 1
Rand: 1
Coloana: 1
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Harta ta
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . o
4 . . . . .
5 . . . . .
Harta lui
  1 2 3 4 5
1 X . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
1 trage, 0 iesire: 0
```

`deschide` nu găsește fișierul, deci `noua` pune navele. `1` înseamnă o tură. `puneSemn` scrie `X` pe harta lui. `alege` dă 3 și 5, pe harta ta, și `puneSemn` scrie `o`. `0` iese din buclă. `salveaza` scrie zece rânduri, cu `N` în memorie, nu cu punctul de pe desen.

**A doua rulare** (fișierul a rămas; tastezi `1`, apoi `5`, apoi `5`):
```
Batalie incarcata.
Harta ta
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . o
4 . . . . .
5 . . . . .
Harta lui
  1 2 3 4 5
1 X . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
1 trage, 0 iesire: 1
Rand: 5
Coloana: 5
Ai castigat.
Harta ta
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . o
4 . . . . .
5 . . . . .
Harta lui
  1 2 3 4 5
1 X . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . X
```

`deschide` citește fișierul. Dacă are cel puțin 20 de rânduri, păstrează ultimele 10. Dacă pe o navă cunoscută stă punct, `puneN` îl face `N`. `X` rămâne. La `5` și `5` flota lui ajunge la 0, deci `alege` nu se mai cheamă. Un fișier cu mai puțin de 10 rânduri, sau cu un rând care nu are 5 semne, dă `Batalie noua.`

**Încearcă tu (12 min)**  
- [ ] La a doua pornire tragi `2` și `2` și citești `4` și `4`  
- [ ] Apeși `0` din prima și deschizi fișierul: găsești `N`  
- [ ] Pui în fișier 20 de rânduri și spui pe care zece le citește `deschide`  

---

## De făcut azi — „Gata de arătat”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Batalie` și funcția `noua`, care înapoiază cele două flote. Afișezi câmpurile, nu structura |
| **Complet** | Minim + `deschide`, `puneSemn`, `alege`, `salveaza`. `1` trage, `0` salvează și iese. A doua rulare continuă |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `srand(1)` este o singură dată, în `main`  
- [ ] (Complet) Prima rulare, cu `1`, `1` `1`, apoi `0`, scrie `..N..` și `....o`  
- [ ] (Complet) A doua rulare spune `Batalie incarcata.`  
- [ ] (Complet) La `5` și `5` mesajul este `Ai castigat.` și el nu mai trage  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L9.cpp`

---

## Bonus ★★★ — Provocare: Gata
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași bătălie.*

O funcție `gata` primește o copie și înapoiază adevărat când una dintre flote are 0 nave. O chemi după semne, nu în locul lor.

- [ ] După `1` și `1`, apoi ratarea lui, `gata` este încă fals  
- [ ] După `5` și `5`, mesajul este `Ai castigat.`  
- [ ] Următoarea linie este `Gata.`  
- [ ] `alege` nu se cheamă a doua oară  

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

struct Casuta {
    int randul;
    int coloana;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

Casuta alege(vector<string> harta) {
    Casuta c;
    char loc;
    do {
        c.randul = rand() % 5 + 1;
        c.coloana = rand() % 5 + 1;
        loc = harta[c.randul - 1][c.coloana - 1];
    } while (loc == 'X' || loc == 'o');
    return c;
}

bool gata(Batalie b) {
    if (cateNave(b.hartaTa) == 0 || cateNave(b.hartaLui) == 0) {
        return true;
    }
    return false;
}

int main() {
    Batalie b = noua();
    srand(1);
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    cout << "Mai are o nava." << endl;
    Casuta c = alege(b.hartaTa);
    cout << "Calculatorul trage la " << c.randul << " " << c.coloana << endl;
    b.hartaTa[c.randul - 1] = puneSemn(b.hartaTa[c.randul - 1], c.coloana - 1, 'o');
    cout << "Calculatorul: Rata!" << endl;
    b.hartaLui[4] = puneSemn(b.hartaLui[4], 4, 'X');
    cout << "Ai castigat." << endl;
    if (gata(b)) {
        cout << "Gata." << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Ai castigat.
Gata.
```

După prima lovitură mai există o navă, deci `gata` ar fi fost fals și nu am chemat-o. După a doua, flota lui este 0. `Gata.` vine din funcție, nu dintr-o copie uitată.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Eroare la `cout << b` | Structura nu se afișează întreagă | Afișezi `b.hartaTa` sau un rând |
| `N` nu se schimbă în `X` | Ai uitat `=` în fața lui `puneSemn` | `b.hartaLui[0] = puneSemn(...)` |
| Lipsește punct și virgulă | Acolada structurii nu e închisă | `};` după ultimul câmp |
| La a doua pornire bătălia e nouă | `deschide` citește mai puțin de 10 rânduri bune | Zece rânduri de câte 5 semne, sau ultimele 10 |
| El trage după ce ai câștigat | `alege` stă înainte de numărătoare | Întâi `cateNave`, apoi `alege` doar dacă mai sunt nave |
| Prima căsuță se schimbă mereu | `srand(1)` este în `alege` sau lipsește | O dată, în `main`, după `deschide` |

---

## Recapitulare pe scurt
- `Batalie` ține cele două hărți. `noua` o înapoiază.  
- `deschide` citește fișierul. `salveaza` îl scrie. Ambele lucrează cu o copie sau cu o valoare înapoiată.  
- `puneSemn` înapoiază rândul. `main` îl pune înapoi cu `=`.  
- `alege` înapoiază rândul și coloana. Cu `srand(1)`, prima este 3 și 5.  
- `1` trage, `0` salvează și iese. La `5` și `5`, a doua oară, tu câștigi.  
- Bonusul: `gata` este adevărat când o flotă are 0 nave.  

---

## Quiz scurt
- De ce nu scrii `cout << b`?  
- Ce primești înapoi de la `puneSemn`?  
- Unde stă `srand(1)`?  
- Ce face `0` la meniu?  
- Când este `gata` adevărat?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Joacă o tură, apasă `0`, pornește programul din nou.  
3. Rulează bonusul și verifică `Gata.`  
4. Salvează tot ca `Tema_M5L9_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Două și două**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

int main() {
    Batalie b = noua();
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```
```
2
2
```

**Acasă 2 — Ultimele zece**
```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

struct Pachet {
    Batalie joc;
    bool incarcat;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneN(string randul, int col) {
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

Pachet deschide() {
    Pachet p;
    p.incarcat = false;
    p.joc = noua();
    ifstream fin("batalie.txt");
    if (!fin) {
        return p;
    }
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    int n = (int)linii.size();
    if (n < 10) {
        return p;
    }
    int start = 0;
    if (n >= 20) {
        start = n - 10;
    }
    bool bune = true;
    for (int i = 0; i < 10; i++) {
        if ((int)linii[start + i].size() != 5) {
            bune = false;
        }
    }
    if (!bune) {
        return p;
    }
    p.joc.hartaTa.clear();
    p.joc.hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        p.joc.hartaTa.push_back(linii[start + i]);
        p.joc.hartaLui.push_back(linii[start + 5 + i]);
    }
    p.joc.hartaTa[1] = puneN(p.joc.hartaTa[1], 2);
    p.joc.hartaTa[3] = puneN(p.joc.hartaTa[3], 4);
    p.joc.hartaLui[0] = puneN(p.joc.hartaLui[0], 0);
    p.joc.hartaLui[4] = puneN(p.joc.hartaLui[4], 4);
    p.incarcat = true;
    return p;
}

int main() {
    ofstream fout("batalie.txt");
    for (int i = 0; i < 10; i++) {
        fout << "....." << endl;
    }
    fout << "....." << endl;
    fout << "..N.." << endl;
    fout << "....o" << endl;
    fout << "....N" << endl;
    fout << "....." << endl;
    fout << "X...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....N" << endl;
    fout.close();
    Pachet p = deschide();
    if (p.incarcat) {
        cout << "Batalie incarcata." << endl;
    } else {
        cout << "Batalie noua." << endl;
    }
    cout << p.joc.hartaLui[0] << endl;
    cout << p.joc.hartaTa[2] << endl;
    cout << cateNave(p.joc.hartaTa) << endl;
    cout << cateNave(p.joc.hartaLui) << endl;
    return 0;
}
```
```
Batalie incarcata.
X....
....o
2
1
```

**Acasă 3 — Trei și cinci**
```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

struct Casuta {
    int randul;
    int coloana;
};

Casuta alege(vector<string> harta) {
    Casuta c;
    char loc;
    do {
        c.randul = rand() % 5 + 1;
        c.coloana = rand() % 5 + 1;
        loc = harta[c.randul - 1][c.coloana - 1];
    } while (loc == 'X' || loc == 'o');
    return c;
}

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    srand(1);
    Casuta c = alege(harta);
    cout << c.randul << endl;
    cout << c.coloana << endl;
    return 0;
}
```
```
3
5
```

**Acasă 4 — Gata când nu mai e navă**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

bool gata(Batalie b) {
    if (cateNave(b.hartaTa) == 0 || cateNave(b.hartaLui) == 0) {
        return true;
    }
    return false;
}

int main() {
    Batalie b = noua();
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    b.hartaLui[4] = puneSemn(b.hartaLui[4], 4, 'X');
    if (gata(b)) {
        cout << "Gata." << endl;
    }
    return 0;
}
```
```
Gata.
```

---

## Ce urmează — Lecția 10
Azi jocul este gata de verificat. Data viitoare îl rulezi singur: o tură, salvare, a doua pornire, și verifici ce face fiecare funcție.
