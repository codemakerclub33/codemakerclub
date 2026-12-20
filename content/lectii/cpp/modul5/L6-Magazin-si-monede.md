# LECȚIA 6 — Două hărți
### Tu tragi la el, el trage la tine
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Navele tale rămân pe rândul 2 coloana 3 și pe rândul 4 coloana 5. Calculatorul are două nave, pe o a doua hartă: rândul 1 coloana 1 și rândul 5 coloana 5. Tu tragi pe harta lui. El trage pe harta ta.  
> Fișierul programului: `Prenume_Nume_M5L6.cpp`  
> Fișier nou. Jocul de pe rând din L5 rămâne salvat.

---

## Ce facem azi
La final sunt două hărți. Cu `1` și `1`, apoi `5` și `5`, lovești ambele nave ale lui. El apucă o singură tragere, la `3` și `5`, pe harta ta, și ratează. Mesajul este `Ai castigat.` Navele tale rămân două. `N` este ascuns pe ambele desene.

`srand(1)` se cheamă o singură dată, înainte de buclă.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Două memorii, un schimb (**Exemplele 1–2**) |
| 25–50 | Tu termini, căsuța folosită (**Exemplele 3–4**) |
| 50–70 | El poate termina (**Exemplul 5**) |
| 70–115 | Proiectul: Două hărți + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `vector<string> hartaLui` | A doua hartă, a lui | navele lui stau aici |
| `hartaLui[randul - 1][coloana - 1] = 'X'` | Semnul tău cade la el | `hartaTa` primește semnul lui |
| `while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0)` | Mai ține o tură | se oprește când o flotă ajunge la 0 |
| `Ai castigat.` | Tu i-ai scufundat flota | înainte de următoarea lui tragere |
| `Calculatorul a scufundat flota.` | El ți-a scufundat flota | după `X` pus pe ultimul tău `N` |

Prima lui pereche, cu `srand(1)`, este tot rândul 3 și coloana 5, pe harta ta. Acolo nu ai navă.

---

## Pas cu pas

### Exemplul 1 — Două memorii

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaLui[0][0] = 'N';
    cout << hartaTa[1] << endl;
    cout << hartaLui[0] << endl;
    hartaLui[0][0] = 'X';
    cout << hartaTa[1] << endl;
    cout << hartaLui[0] << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
N....
..N..
X....
```

Rândul 2 din harta ta este `..N..`. Rândul 1 din harta lui este `N....`. După ce schimbi nava lui în `X`, rândul tău rămâne `..N..`. Sunt doi vectori. Un semn scris într-unul îl lasă pe celălalt cum era. Aici am tipărit memoria, deci `N` se vede. În joc, `arata` îl ascunde.

**Încearcă tu (8 min)**  
- [ ] Pui `X` pe harta ta și vezi că rândul lui rămâne `N....`  
- [ ] Muți nava lui pe coloana 5 și citești `....N`  
- [ ] Spui de ce un singur vector nu poate ține ambele flote  

### Exemplul 2 — Un schimb, două hărți

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    srand(1);
    int randul = 1;
    int coloana = 1;
    char loc = hartaLui[randul - 1][coloana - 1];
    if (loc == 'N') {
        hartaLui[randul - 1][coloana - 1] = 'X';
        cout << "Mai are o nava." << endl;
    } else {
        hartaLui[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    do {
        randul = rand() % 5 + 1;
        coloana = rand() % 5 + 1;
        loc = hartaTa[randul - 1][coloana - 1];
    } while (loc == 'X' || loc == 'o');
    cout << "Calculatorul trage la " << randul << " " << coloana << endl;
    if (loc == 'N') {
        hartaTa[randul - 1][coloana - 1] = 'X';
        cout << "Calculatorul: Lovit!" << endl;
    } else {
        hartaTa[randul - 1][coloana - 1] = 'o';
        cout << "Calculatorul: Rata!" << endl;
    }
    cout << cateNave(hartaLui) << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
1
2
```

Tu ai lovit nava lui de pe rândul 1. Semnul `X` stă în `hartaLui`. Lui îi mai rămâne nava de pe rândul 5, deci prima cifră este 1. El trage pe `hartaTa`, la 3 și 5, și ratează. Navele tale rămân 2. `Mai are o nava.` este despre flota lui. `Rata!` de la el este despre flota ta.

**Încearcă tu (8 min)**  
- [ ] Schimbi tragerea ta în `5` și `5` și vezi că tot îi rămâne o navă  
- [ ] Tragi la `2` și `3` și citești `Rata!`: acolo este nava ta, nu a lui  
- [ ] Spui în ce vector se scrie `o` de la el  

### Exemplul 3 — Tu termini înaintea lui

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(5);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << cateNave(hartaTa) << endl;
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Ai castigat.
2
1
```

Prima ta lovitură îi lasă o navă, deci el trage o dată și ratează pe harta ta. A doua lovitură, rândul 5 coloana 5, îi golește flota. `break` iese înainte de a doua tragere a lui. Prima cifră de la final sunt navele tale: 2. A doua sunt tragerile lui: 1.

**Încearcă tu (8 min)**  
- [ ] Începi cu `5` și `5`, apoi `1` și `1`. El tot trage o dată, la 3 și 5  
- [ ] Scoți `break` și spui de ce ar mai ajunge la `rand`  
- [ ] Spui de ce `while` se uită la ambele flote  

### Exemplul 4 — Căsuța folosită este pe harta lui

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(5);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Deja ai tras.
Ai castigat.
1
```

A doua cerere este tot rândul 1, coloana 1. Acolo, pe harta lui, este deja `X`. `continue` urcă la început și `rand` nu se cheamă. El a tras o singură dată. Verificarea se face în `hartaLui`. Un `o` de pe harta ta nu înseamnă că tu ai tras deja acolo, la el.

**Încearcă tu (8 min)**  
- [ ] Înlocuiești a doua tragere cu `2` și `2` și citești `Rata!`  
- [ ] Scoți `continue` și numeri tragerile lui  
- [ ] Spui de ce te uiți la `hartaLui`, nu la `hartaTa`  

### Exemplul 5 — El îți scufundă flota

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'X';
    hartaTa[3][4] = 'N';
    hartaTa[2][4] = 'o';
    hartaTa[3][3] = 'o';
    hartaTa[0][2] = 'o';
    hartaTa[4][3] = 'o';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(2);
    planCol.push_back(2);
    srand(1);
    int pas = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
Rata!
Calculatorul trage la 4 5
Calculatorul: Lovit!
Calculatorul a scufundat flota.
2
```

Nava ta de pe rândul 2 este deja `X`. Pe harta ta sunt deja `o` la rândul 3 coloana 5, rândul 4 coloana 4, rândul 1 coloana 3 și rândul 5 coloana 4. Tu ratezi la 2 și 2, pe harta lui. `do while` sare peste căsuțele folosite de pe harta ta și nimerește nava rămasă, rândul 4 coloana 5. Ultima linie sunt navele lui: încă 2. Flota lui a rămas întreagă, a ta s-a terminat.

**Încearcă tu (8 min)**  
- [ ] Ștergi `o` de pe rândul 3, coloana 5 și vezi că el ratează acolo  
- [ ] Pui și tu o lovitură la `1` și `1` înainte de ratarea lui  
- [ ] Spui de ce `o` de pe harta ta nu se caută în `hartaLui`  

### Exemplul 6 — Două hărți

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    srand(1);

    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        cout << "Harta ta" << endl;
        arata(hartaTa);
        cout << "Harta lui" << endl;
        arata(hartaLui);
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
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << "Harta ta" << endl;
    arata(hartaTa);
    cout << "Harta lui" << endl;
    arata(hartaLui);
    return 0;
}
```

**Rulare** (tastezi `1`, apoi `1`, apoi `5`, apoi `5`):
```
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

La început ambele desene sunt numai puncte. `X` de pe rândul 1 apare pe harta lui. `o` de pe rândul 3 apare pe harta ta. A doua ta lovitură închide flota lui, iar el nu mai trage. Pe harta ta nu apare niciun `X`: navele tale au rămas în memorie, ascunse.

Dacă începi cu `5` și `5`, apoi `1` și `1`, el tot trage o dată, tot la 3 și 5. Dacă tragi `2` și `3`, mesajul este `Rata!`: aceea este nava ta, pe cealaltă hartă. El tot ajunge la 3 și 5. `9` dă `Alege intre 1 si 5.` O literă dă `Scrie un numar.` Niciuna dintre ele nu îl pune pe el să tragă.

**Încearcă tu (12 min)**  
- [ ] Începi cu `5` și `5`, apoi închizi cu `1` și `1`  
- [ ] Tragi `2` și `3` și cauți `X` pe harta ta: nu apare  
- [ ] Repeți `1` și `1`, apoi scrii `9` și o literă  

---

## De făcut azi — „Două hărți”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Doi vectori. O tragere a ta în `hartaLui` și o tragere a lui în `hartaTa`, cu `srand(1)` |
| **Complet** | Minim + ture până când o flotă ajunge la 0. Dacă tu termini, `break` vine înainte de el. Navele sunt ascunse pe ambele desene |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `srand(1)` este chemat o singură dată, înainte de `while`  
- [ ] (Complet) După `1`, `1`, apoi `5`, `5`, el spune o singură dată rândul 3 și coloana 5  
- [ ] (Complet) Mesajul final este `Ai castigat.`  
- [ ] (Complet) Pe harta lui sunt două `X`. Pe harta ta este un `o`, fără `X`  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L6.cpp`

---

## Bonus ★★★ — Provocare: Câte semne
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceleași două hărți.*

Numeri semnele tale, semnele lui și navele tale de la final. Un semn se numără doar când pui `X` sau `o`. `continue` nu crește niciun număr.

- [ ] Cu `1` și `1`, apoi `5` și `5`, ale tale sunt 2 și ale lui sunt 1  
- [ ] Navele tale de la final sunt 2  
- [ ] Linia de final este `Ai castigat.`  
- [ ] Dacă el pune ultimul `X` pe harta ta, linia este `Calculatorul a scufundat flota.`  

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(5);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int tale = 0;
    int lui = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            tale = tale + 1;
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            tale = tale + 1;
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << tale << endl;
    cout << lui << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Ai castigat.
2
1
2
```

Prima cifră sunt semnele tale, ambele `X` pe harta lui. A doua sunt semnele lui: un `o` pe harta ta. A treia sunt navele tale rămase. Tot 2, pentru că el a ratat.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `X` tău apare pe harta ta | Ai scris în `hartaTa` | Lovitura ta intră în `hartaLui` |
| El mai trage după `Ai castigat.` | Lipsește `break` | `break` când `cateNave(hartaLui)` este 0 |
| `Deja ai tras.` și totuși el trage | `continue` lipsește, sau te uiți la harta ta | `continue` după ce citești `hartaLui` |
| La `2` și `3` spui că ai lovit | Acolo este nava ta | Navele lui sunt la 1 1 și la 5 5 |
| El trage mereu la 3 și 5 | `srand(1)` este în `while` | O singură chemare, înainte de buclă |
| `N` apare pe desen | `arata` nu înlocuiește litera | `if (c == 'N') c = '.';` pe ambele hărți |

---

## Recapitulare pe scurt
- `hartaTa` și `hartaLui` sunt doi vectori.  
- Tu scrii `X` sau `o` la el. El scrie `X` sau `o` la tine.  
- `while` ține ture până când una dintre flote ajunge la 0.  
- Cu `1` și `1`, apoi `5` și `5`, el ratează o dată la 3 și 5, iar tu câștigi. Navele tale rămân 2.  
- Bonusul numără semnele: 2, 1 și încă 2 nave ale tale.  

---

## Quiz scurt
- De ce sunt doi vectori?  
- Unde se scrie tragerea ta și unde se scrie a lui?  
- Ce se întâmplă la `1`, `1`, apoi `5`, `5`?  
- De ce `2` și `3` este `Rata!`?  
- Ce trei numere scrie bonusul la final?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Joacă `1` și `1`, apoi `5` și `5`, și uită-te pe care hartă apare `X`.  
3. Rulează bonusul și verifică 2, 1 și 2.  
4. Salvează tot ca `Tema_M5L6_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Un semn nu trece dincolo**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaLui[0][0] = 'N';
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    hartaLui[0][0] = 'X';
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```
```
1
1
1
0
```

**Acasă 2 — Rândul 2 este nava ta**
```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    srand(1);
    int randul = 2;
    int coloana = 3;
    char loc = hartaLui[randul - 1][coloana - 1];
    if (loc == 'N') {
        hartaLui[randul - 1][coloana - 1] = 'X';
        cout << "Mai are o nava." << endl;
    } else {
        hartaLui[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    do {
        randul = rand() % 5 + 1;
        coloana = rand() % 5 + 1;
        loc = hartaTa[randul - 1][coloana - 1];
    } while (loc == 'X' || loc == 'o');
    cout << "Calculatorul trage la " << randul << " " << coloana << endl;
    if (loc == 'N') {
        hartaTa[randul - 1][coloana - 1] = 'X';
        cout << "Calculatorul: Lovit!" << endl;
    } else {
        hartaTa[randul - 1][coloana - 1] = 'o';
        cout << "Calculatorul: Rata!" << endl;
    }
    cout << cateNave(hartaLui) << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```
```
Rata!
Calculatorul trage la 3 5
Calculatorul: Rata!
2
2
```

**Acasă 3 — Navele tale rămân**
```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(5);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << cateNave(hartaLui) << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Ai castigat.
0
2
```

**Acasă 4 — Două, unu, două**
```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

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
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
        hartaLui.push_back(".....");
    }
    hartaTa[1][2] = 'N';
    hartaTa[3][4] = 'N';
    hartaLui[0][0] = 'N';
    hartaLui[4][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    planRand.push_back(5);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int tale = 0;
    int lui = 0;
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            tale = tale + 1;
            if (cateNave(hartaLui) == 0) {
                break;
            }
        } else {
            hartaLui[randul - 1][coloana - 1] = 'o';
            tale = tale + 1;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = hartaTa[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        if (loc == 'N') {
            hartaTa[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaTa) == 0) {
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
        }
    }
    cout << tale << endl;
    cout << lui << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```
```
2
1
2
```

---

## Ce urmează — Lecția 7
Azi bătălia ține până la capăt, în memorie. Data viitoare scrii ambele hărți într-un fișier și le citești înapoi, ca să continui de unde ai rămas.
