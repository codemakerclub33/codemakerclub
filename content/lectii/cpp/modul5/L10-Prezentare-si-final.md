# LECȚIA 10 — Prezentarea
### O tură, salvare, a doua pornire
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Azi arăți jocul. Pe ecran apare `Batalia spatiala` și câte nave mai sunt, fără locul lor. Faci o tură, apeși `0`, pornești din nou și închizi cu `5` și `5`. Apoi spui, în ordine, ce face fiecare funcție.  
> Fișierul programului: `Prenume_Nume_M5L10.cpp`  
> Fișier nou. Jocul din L9 rămâne salvat.

---

## Ce facem azi
La final prezentarea are două porniri. Prima scrie `2` și `2`, apoi după `1` și `1` el ratează la `3` și `5`. Pe disc rămân `..N..` și `....o`. A doua pornire scrie `2` și `1`. La `5` și `5` mesajul este `Ai castigat.` Navele tale rămân `2`. Ale lui sunt `0`.

`prezinta` primește o copie. Nu schimbă hărțile și nu arată `N`.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Numerele de pe ecran, fără locul navelor (**Exemplele 1–2**) |
| 25–50 | A doua pornire și o tură (**Exemplele 3–4**) |
| 50–70 | Închiderea (**Exemplul 5**) |
| 70–115 | Proiectul: Prezentarea + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `void prezinta(Batalie b)` | Titlul și cele două numere | primește o copie |
| `Batalia spatiala` | Prima linie de pe ecran | fără locul navelor |
| `cateNave(b.hartaTa)` | Navele tale, afișate pe ecran | `cateNave(b.hartaLui)` sunt ale lui |
| desenul cu puncte | Ce vezi pe ecran | în fișier, pe același rând, stă `N` |
| ordinea funcțiilor | `noua`, `deschide`, `puneSemn`, `alege`, `salveaza` | la urmă `gata`, când o flotă e 0 |

---

## Pas cu pas

### Exemplul 1 — Numerele, nu locul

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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
}

int main() {
    Batalie b = noua();
    prezinta(b);
    cout << 2;
    for (int j = 0; j < (int)b.hartaTa[1].size(); j++) {
        char c = b.hartaTa[1][j];
        if (c == 'N') {
            c = '.';
        }
        cout << " " << c;
    }
    cout << endl;
    cout << b.hartaTa[1] << endl;
    return 0;
}
```

**Ieșire:**
```
Batalia spatiala
2
2
2 . . . . .
..N..
```

Primele trei linii sunt pe ecran: titlul și cele două flote. Rândul desenat este numai puncte. Ultima linie este memoria, `..N..`, și o arăți doar dacă deschizi fișierul. `prezinta` a primit o copie: după ea, `b` tot are `N`.

**Încearcă tu (8 min)**  
- [ ] Schimbi un `N` în `X` înainte de `prezinta` și vezi cifra  
- [ ] Verifici pe ecran de ce nu apare rândul și coloana  
- [ ] Afișezi `b.hartaTa[1]` și după `prezinta`, tot `..N..`  

### Exemplul 2 — După o lovitură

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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
}

int main() {
    Batalie b = noua();
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    prezinta(b);
    return 0;
}
```

**Ieșire:**
```
Batalia spatiala
2
1
```

Ai lovit nava lui de pe rândul 1. `prezinta` spune 2 nave ale tale și 1 a lui. Nu scrie `X` și nu scrie căsuța. Pe ecran vezi că mai are o navă, nu unde este.

**Încearcă tu (8 min)**  
- [ ] Pui `X` și pe rândul 5 și citești 2 și 0  
- [ ] Pui `o` pe harta ta și vezi că 2 nu scade  
- [ ] Spui care cifră ești tu și care este el  

### Exemplul 3 — A doua pornire spune alte cifre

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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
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

int main() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[2][4] = 'o';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'X';
    b.hartaLui[4][4] = 'N';
    salveaza(b);
    Batalie citit;
    ifstream fin("batalie.txt");
    string linie;
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        citit.hartaTa.push_back(linie);
    }
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        citit.hartaLui.push_back(linie);
    }
    fin.close();
    cout << "Batalie incarcata." << endl;
    prezinta(citit);
    return 0;
}
```

**Ieșire:**
```
Batalie incarcata.
Batalia spatiala
2
1
```

Salvezi bătălia pe jumătate și o citești înapoi, ca la a doua pornire. `o` nu scade flota ta. `X` a scăzut-o pe a lui. Cifrele de pe ecran vin din fișier, nu din variabilele de dinainte de `close`.

**Încearcă tu (8 min)**  
- [ ] Ștergi `o` din cod și vezi că tot ies 2 și 1  
- [ ] Schimbi `X` în `N` și citești 2 și 2  
- [ ] Deschizi `batalie.txt` și cauți `N` pe rândul 2  

### Exemplul 4 — Tura pe care o arăți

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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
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
    Batalie b = noua();
    srand(1);
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    cout << "Mai are o nava." << endl;
    Casuta c = alege(b.hartaTa);
    cout << "Calculatorul trage la " << c.randul << " " << c.coloana << endl;
    b.hartaTa[c.randul - 1] = puneSemn(b.hartaTa[c.randul - 1], c.coloana - 1, 'o');
    cout << "Calculatorul: Rata!" << endl;
    prezinta(b);
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Batalia spatiala
2
1
```

Asta este tura de pe ecran: tu lovești rândul 1 coloana 1, el ratează la 3 și 5. Apoi `prezinta` închide turul cu 2 și 1. `alege` nu spune unde sunt navele tale.

**Încearcă tu (8 min)**  
- [ ] Pui `o` pe rândul 3 coloana 5 înainte de `alege` și vezi 4 și 4  
- [ ] Chemi `prezinta` și înainte de lovitură  
- [ ] Spui de ce `Rata!` nu schimbă cifra 2  

### Exemplul 5 — Închiderea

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
    if (cateNave(b.hartaLui) == 0) {
        cout << "Ai castigat." << endl;
    }
    if (gata(b)) {
        cout << "Gata." << endl;
    }
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
Ai castigat.
Gata.
2
0
```

Cu asta închizi prezentarea. `2` sunt navele tale, neatinse. `0` sunt ale lui. `Gata.` vine din funcție, pentru că o flotă a ajuns la 0. Nu mai chemi `alege`.

**Încearcă tu (8 min)**  
- [ ] Ștergi al doilea `X` și vezi că `Gata.` nu mai apare  
- [ ] Pui `X` pe o navă de-a ta și spui ce cifră se schimbă  
- [ ] Spui ultima propoziție: flota mea a rămas 2, a lui este 0  

### Exemplul 6 — Prezentarea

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


void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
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
    prezinta(p.joc);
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
Batalia spatiala
2
2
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

Sala vede titlul, 2 și 2, apoi hărți din puncte. Tu lovești, el ratează, apeși `0`. În fișier, rândul 2 este `..N..` și rândul 3 este `....o`.

**A doua rulare** (fișierul a rămas; tastezi `1`, apoi `5`, apoi `5`):
```
Batalie incarcata.
Batalia spatiala
2
1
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

A doua oară cifrele sunt 2 și 1. Închizi la 5 și 5. El nu mai trage.

**Ce spui, în ordine**

| Funcția | Ce spui |
|---------|---------|
| `noua` | Face cele două flote. `N` stă în memorie. |
| `deschide` | Citește `batalie.txt`. Dacă nu e bun, începe una nouă. |
| `puneSemn` | Pune `X` sau `o` și dă rândul înapoi. |
| `alege` | Alege o căsuță liberă. Cu `srand(1)`, prima este 3 și 5. |
| `salveaza` | Scrie zece rânduri. În fișier rămâne `N`. |
| `prezinta` | Spune câte nave mai sunt, fără locul lor. |
| `gata` | Este adevărat când o flotă are 0 nave. |

**Încearcă tu (12 min)**  
- [ ] Rulezi programul de două ori, cu aceleași taste  
- [ ] La a doua pornire arăți rândul `..N..` din fișier  
- [ ] Verifici cele șapte funcții fără să te uiți în cod  

---

## De făcut azi — „Prezentarea”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `prezinta` scrie titlul și cele două numere. Nu scrie rândul și coloana navelor |
| **Complet** | Minim + o tură, `0`, a doua pornire și închiderea la `5` și `5`. Verifici funcțiile în ordine |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Prima rulare începe cu `Batalia spatiala`, apoi 2 și 2  
- [ ] După `0`, în fișier sunt `..N..` și `....o`  
- [ ] A doua rulare începe cu 2 și 1  
- [ ] La `5` și `5` mesajul este `Ai castigat.`  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L10.cpp`

---

## Bonus ★★★ — Provocare: Fișa
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Înainte de închidere, programul scrie numele funcțiilor în ordinea în care le spui. Apoi închiderea: `Ai castigat.`, `Gata.` și navele tale rămase.

- [ ] Numele sunt `noua`, `deschide`, `puneSemn`, `alege`, `salveaza`  
- [ ] După ele vine `Ai castigat.`  
- [ ] Ultima cifră este 2, navele tale  
- [ ] `alege` din fișă este doar un nume, nu o tragere nouă  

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
    cout << "noua" << endl;
    cout << "deschide" << endl;
    cout << "puneSemn" << endl;
    cout << "alege" << endl;
    cout << "salveaza" << endl;
    Batalie b = noua();
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    b.hartaLui[4] = puneSemn(b.hartaLui[4], 4, 'X');
    if (cateNave(b.hartaLui) == 0) {
        cout << "Ai castigat." << endl;
    }
    if (gata(b)) {
        cout << "Gata." << endl;
    }
    cout << cateNave(b.hartaTa) << endl;
    return 0;
}
```

**Ieșire:**
```
noua
deschide
puneSemn
alege
salveaza
Ai castigat.
Gata.
2
```

Numele sunt fișa pe care o citești. Loviturile sunt doar pe harta lui, deci ultima cifră, navele tale, rămâne 2.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Pe ecran apare `N` pe hartă | Ai scris rândul din memorie, nu desenul | `prezinta` scrie doar numere. Desenul înlocuiește `N` cu punct |
| Cifrele sunt 2 și 2 și după lovitură | `prezinta` a fost chemată înainte de `puneSemn` | Întâi semnul, apoi `prezinta` |
| La a doua pornire tot 2 și 2 | Fișierul nu a fost citit | `Batalie incarcata.` și `X` rămas pe harta lui |
| `Gata.` apare din prima | O flotă e deja 0, sau ai chemat `gata` pe o copie golită | `gata` după lovituri, pe bătălia din `main` |
| Verifici funcțiile în altă ordine | Fișa nu e cea din bonus | `noua`, `deschide`, `puneSemn`, `alege`, `salveaza` |
| Ultima cifră este 0 | Ai numărat flota lui | După `Gata.`, cifra este `cateNave` pe harta ta |

---

## Recapitulare pe scurt
- `prezinta` scrie titlul și câte nave mai sunt. Nu scrie locul lor.  
- Desenul arată puncte. Fișierul păstrează `N`.  
- Prima pornire: 2 și 2, o tură, `0`.  
- A doua pornire: 2 și 1, apoi `5` și `5`, `Ai castigat.`  
- Închizi cu navele tale, 2, și ale lui, 0.  
- Bonusul îți dă ordinea: `noua`, `deschide`, `puneSemn`, `alege`, `salveaza`.  

---

## Quiz scurt
- Ce vede sala și ce rămâne doar în fișier?  
- De ce prima pornire scrie 2 și 2?  
- Ce taste apeși ca să salvezi și să ieși?  
- Ce cifre apar la a doua pornire, înainte de ultima lovitură?  
- În ce ordine spui funcțiile?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Rulezi programul o dată, cu cele două porniri.  
3. Rulează bonusul și verifici fișa pe ecran.  
4. Salvează tot ca `Tema_M5L10_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Titlul**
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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
}

int main() {
    prezinta(noua());
    return 0;
}
```
```
Batalia spatiala
2
2
```

**Acasă 2 — Două și unu**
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

void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
}

int main() {
    Batalie b = noua();
    b.hartaLui[0] = puneSemn(b.hartaLui[0], 0, 'X');
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```
```
2
1
```

**Acasă 3 — Punct pe ecran, N în memorie**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string randul = "..N..";
    cout << 2;
    for (int j = 0; j < (int)randul.size(); j++) {
        char c = randul[j];
        if (c == 'N') {
            c = '.';
        }
        cout << " " << c;
    }
    cout << endl;
    cout << randul << endl;
    return 0;
}
```
```
2 . . . . .
..N..
```

**Acasă 4 — Două și zero**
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
    b.hartaLui[4] = puneSemn(b.hartaLui[4], 4, 'X');
    cout << "Gata." << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
    return 0;
}
```
```
Gata.
2
0
```

---

## Ce urmează
Modulul 5 se încheie aici. Cu programul de azi verifici bătălia singur: o tură, salvare, a doua pornire, și verifici ce face fiecare funcție.
