# LECȚIA 5 — Pe rând
### Trageți până nu mai ai nave
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Flota ta are tot două nave ascunse: rândul 2 coloana 3 și rândul 4 coloana 5. Azi trageți pe rând, tu și calculatorul, până când nu mai rămâne niciun `N`. Dacă tu le lovești pe amândouă, jocul se oprește înainte de următoarea lui tragere.  
> Fișierul programului: `Prenume_Nume_M5L5.cpp`  
> Fișier nou. Calculatorul din L4 rămâne salvat.

---

## Ce facem azi
La final jocul ține mai multe ture. Tu alegi o căsuță, apoi el alege una liberă. Când `cateNave` ajunge la 0, se scrie `Flota e scufundata.` Cu `2` și `3`, apoi `4` și `5`, el trage o singură dată, la `3` și `5`, și tu termini.

`srand(1)` rămâne o singură dată, înainte de buclă. `N` rămâne ascuns în desen.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Bucla se oprește când flota e gata (**Exemplele 1–2**) |
| 25–50 | Căsuța folosită și lovitura lui (**Exemplele 3–4**) |
| 50–70 | Numărul din afara hărții (**Exemplul 5**) |
| 70–115 | Proiectul: Pe rând + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `while (cateNave(harta) > 0)` | Mai ține o tură | cât timp mai există `N` |
| `break` | Iese din `while` | după ultima navă, înainte de el |
| `continue` | Urcă la începutul buclei | număr greșit sau căsuță folosită: el nu trage |
| `Flota e scufundata.` | S-a terminat | după `X` pus pe ultimul `N` |

Navele stau pe aceleași locuri. Prima lui pereche, cu `srand(1)`, este tot rândul 3 și coloana 5, dacă tu nu ai ocupat-o deja.

---

## Pas cu pas

### Exemplul 1 — Bucla nu pornește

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'X';
    harta[3][4] = 'X';
    int trageri = 0;
    while (cateNave(harta) > 0) {
        trageri = trageri + 1;
    }
    cout << trageri << endl;
    return 0;
}
```

**Ieșire:**
```
0
```

Ambele locuri sunt deja `X`. `cateNave` este 0, deci corpul lui `while` nu se execută deloc. `trageri` rămâne 0. Așa se oprește și jocul: când nu mai este `N`, nu mai urmează o tură.

**Încearcă tu (8 min)**  
- [ ] Lași un `N` pe rândul 2 și spui de ce programul nu se mai oprește  
- [ ] Pui `break` imediat în `while` și vezi că iese după o trecere  
- [ ] Spui ce număr arată `cateNave` înainte de buclă  

### Exemplul 2 — Tu termini, el trage o dată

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(4);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Flota e scufundata.
1
```

Prima ta căsuță este nava de pe rândul 2. Mai rămâne una, deci el apucă să tragă: rândul 3, coloana 5, o ratare. A doua ta căsuță este nava de pe rândul 4. `cateNave` este 0, `break` iese, iar el nu mai trage. Ultima linie este `1`: o singură tragere de-a lui.

**Încearcă tu (8 min)**  
- [ ] Schimbi planul: întâi `4` și `5`, apoi `2` și `3`. El tot ajunge la 3 și 5  
- [ ] Scoți `break` și spui de ce ar mai cere o tragere  
- [ ] Spui ce s-ar întâmpla dacă `srand(1)` ar sta în `while`  

### Exemplul 3 — Căsuța folosită nu îi dă rând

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(4);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Deja ai tras.
Flota e scufundata.
1
```

A doua oară ceri tot rândul 2, coloana 3. Acolo este deja `X`. `continue` urcă la începutul buclei și `rand` nu se cheamă. De aceea el tot a tras o singură dată, la 3 și 5. Fără `continue`, ar fi tras și el, deși tu nu ai pus un semn nou.

**Încearcă tu (8 min)**  
- [ ] Înlocuiești a doua tragere cu `1` și `1` și citești `Rata!`  
- [ ] Scoți `continue` și numeri câte trageri are el  
- [ ] Spui de ce `o` intră în același `if` cu `X`  

### Exemplul 4 — El poate lovi ultima navă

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'X';
    harta[3][4] = 'N';
    harta[2][4] = 'o';
    harta[3][3] = 'o';
    harta[0][2] = 'o';
    harta[4][3] = 'o';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    srand(1);
    int pas = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Ieșire:**
```
Rata!
Calculatorul trage la 4 5
Calculatorul: Lovit!
Flota e scufundata.
0
```

Nava de pe rândul 2 este deja `X`. Patru căsuțe din șirul lui sunt deja `o`: rândul 3 coloana 5, rândul 4 coloana 4, rândul 1 coloana 3 și rândul 5 coloana 4. Tu ratezi la 1 și 1. `do while` sare peste cele patru și se oprește pe nava rămasă, rândul 4 coloana 5. El pune `X`, spune `Lovit!`, iar `cateNave` este 0. Ultima linie este 0.

**Încearcă tu (8 min)**  
- [ ] Ștergi `o` de pe rândul 3, coloana 5 și vezi că prima lui tragere ratează acolo  
- [ ] Muți `N` de pe rândul 4 și spui ce mesaj rămâne  
- [ ] Spui de ce verifici `cateNave` după ce ai pus `X`  

### Exemplul 5 — Numărul din afara hărții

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(9);
    planCol.push_back(1);
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(4);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        if (randul < 1 || randul > 5 || coloana < 1 || coloana > 5) {
            cout << "Alege intre 1 si 5." << endl;
            continue;
        }
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Alege intre 1 si 5.
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Flota e scufundata.
1
```

Rândul 9 este în afara hărții. `continue` lasă flota neschimbată și nu cheamă `rand`. Următoarele tale trageri sunt cele două nave. El trage tot o dată, la 3 și 5. Dacă ai fi citit `harta[8]`, programul ar fi ieșit din tabel.

**Încearcă tu (8 min)**  
- [ ] Schimbi 9 în 0 și vezi același mesaj  
- [ ] Pui coloana 6 și spui de ce intră în același `if`  
- [ ] Spui de ce `continue` stă înainte de `harta[randul - 1]`  

### Exemplul 6 — Pe rând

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    srand(1);

    while (cateNave(harta) > 0) {
        arata(harta);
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
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    arata(harta);
    return 0;
}
```

**Rulare** (tastezi `2`, apoi `3`, apoi `4`, apoi `5`):
```
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
Rand: 2
Coloana: 3
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
  1 2 3 4 5
1 . . . . .
2 . . X . .
3 . . . . o
4 . . . . .
5 . . . . .
Rand: 4
Coloana: 5
Flota e scufundata.
  1 2 3 4 5
1 . . . . .
2 . . X . .
3 . . . . o
4 . . . . X
5 . . . . .
```

Prima hartă este numai puncte. Tu lovești nava de pe rândul 2. El ratează la 3 și 5, deci pe desen apar `X` și `o`. A doua ta tragere lovește nava de pe rândul 4. Mesajul de final vine înainte de o a doua tragere de-a lui. Pe harta de la urmă sunt două `X` și un `o`. Niciun `N` nu se vede.

Dacă începi cu `4` și `5`, apoi `2` și `3`, el tot trage o dată, tot la 3 și 5. Dacă după prima lovitură mai ceri `2` și `3`, citești `Deja ai tras.` și el așteaptă o căsuță nouă. `9` dă `Alege intre 1 si 5.` O literă dă `Scrie un numar.`

**Încearcă tu (12 min)**  
- [ ] Începi cu `4` și `5`, apoi închizi cu `2` și `3`  
- [ ] După prima lovitură repeți aceeași căsuță  
- [ ] Scrii `9` și `1`, apoi o literă, și vezi că el nu trage pentru ele  

---

## De făcut azi — „Pe rând”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `while` până când `cateNave` este 0 și `break` după ce tu pui ultimul `X`, înainte de tragerea lui |
| **Complet** | Minim + ture pe rând. El sare peste `X` și `o`. Numărul greșit, litera și căsuța folosită îl lasă să aștepte. Navele rămân ascunse |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `srand(1)` este chemat o singură dată, înainte de `while`  
- [ ] (Complet) După `2`, `3`, apoi `4`, `5`, el spune o singură dată rândul 3 și coloana 5  
- [ ] (Complet) Mesajul final este `Flota e scufundata.`  
- [ ] (Complet) Pe desenul final se văd două `X` și un `o`  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L5.cpp`

---

## Bonus ★★★ — Provocare: Cine a terminat
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași flotă.*

Numeri tragerile tale și pe ale lui. Le numeri doar când pui un semn nou, `X` sau `o`. La final, dacă tu ai pus ultimul `X`, scrii `Ai castigat.` Dacă l-a pus el, scrii `Calculatorul a scufundat flota.`

- [ ] `continue` nu crește niciun număr  
- [ ] Cu `2` și `3`, apoi `4` și `5`, ale tale sunt 2 și ale lui sunt 1  
- [ ] Linia de final este `Ai castigat.`  
- [ ] `srand(1)` rămâne o singură dată  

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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(4);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int tale = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            tale = tale + 1;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                cout << "Ai castigat." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            tale = tale + 1;
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                cout << "Calculatorul a scufundat flota." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << tale << endl;
    cout << lui << endl;
    return 0;
}
```

**Ieșire:**
```
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Flota e scufundata.
Ai castigat.
2
1
```

Tu ai pus două semne, ambele `X`. El a pus un `o`. Ultimul `X` este al tău, deci linia este `Ai castigat.` Prima cifră de la final ești tu. A doua este el.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| El mai trage după ce tu ai scufundat flota | Lipsește `break` când `cateNave` este 0 | `break` imediat după ultimul `X` |
| La `9` programul se oprește urât | Citești `harta` cu un index în afară | `continue` înainte de `harta[randul - 1]` |
| `Deja ai tras.` și totuși el trage | `continue` lipsește | `continue` pe `X` și pe `o` |
| `Mai ai o nava.` când nu mai este niciuna | Mesajul stă înainte de numărătoare | Întâi `X`, apoi `cateNave`, apoi mesajul |
| El trage mereu la 3 și 5 | `srand(1)` este în `while` | O singură chemare, înainte de buclă |
| `N` apare pe hartă | `arata` nu înlocuiește litera | `if (c == 'N') c = '.';` |

---

## Recapitulare pe scurt
- `while` ține ture până când `cateNave` este 0.  
- După tragerea ta, dacă nu mai este `N`, `break` îl oprește pe el.  
- `continue` la număr greșit, la literă și la căsuța folosită: el nu trage.  
- Cu `2` și `3`, apoi `4` și `5`, el ratează o dată la 3 și 5, iar tu termini.  
- Bonusul spune cine a pus ultimul `X`. În jocul acesta: `Ai castigat.`, 2 și 1.  

---

## Quiz scurt
- Când se oprește `while`?  
- De ce `break` stă înainte de `rand`, după ultimul tău `X`?  
- Ce se întâmplă la `2`, `3`, apoi `4`, `5`?  
- De ce `Deja ai tras.` folosește `continue`?  
- Ce linii scrie bonusul la finalul acestui joc?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Joacă `2` și `3`, apoi `4` și `5`, și numără tragerile lui.  
3. Rulează bonusul și verifică `Ai castigat.`, apoi 2 și 1.  
4. Salvează tot ca `Tema_M5L5_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Zero ture**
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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'X';
    harta[3][4] = 'X';
    int trageri = 0;
    while (cateNave(harta) > 0) {
        trageri = trageri + 1;
    }
    cout << trageri << endl;
    return 0;
}
```
```
0
```

**Acasă 2 — Întâi nava de pe rândul 4**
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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(4);
    planCol.push_back(5);
    planRand.push_back(2);
    planCol.push_back(3);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```
```
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Flota e scufundata.
1
```

**Acasă 3 — Ultima navă cade la el**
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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'X';
    harta[3][4] = 'N';
    harta[2][4] = 'o';
    harta[3][3] = 'o';
    harta[0][2] = 'o';
    harta[4][3] = 'o';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(1);
    planCol.push_back(1);
    srand(1);
    int pas = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
            cout << "Mai ai o nava." << endl;
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        cout << "Calculatorul trage la " << randul << " " << coloana << endl;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(harta) == 0) {
                cout << "Flota e scufundata." << endl;
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    cout << lui << endl;
    return 0;
}
```
```
Rata!
Calculatorul trage la 4 5
Calculatorul: Lovit!
Flota e scufundata.
1
```

**Acasă 4 — Două și unu**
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
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    vector<int> planRand;
    vector<int> planCol;
    planRand.push_back(2);
    planCol.push_back(3);
    planRand.push_back(4);
    planCol.push_back(5);
    srand(1);
    int pas = 0;
    int tale = 0;
    int lui = 0;
    while (cateNave(harta) > 0) {
        int randul = planRand[pas];
        int coloana = planCol[pas];
        pas = pas + 1;
        char loc = harta[randul - 1][coloana - 1];
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            tale = tale + 1;
            if (cateNave(harta) == 0) {
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            tale = tale + 1;
        }
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        lui = lui + 1;
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
            if (cateNave(harta) == 0) {
                break;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
        }
    }
    cout << tale << endl;
    cout << lui << endl;
    return 0;
}
```
```
2
1
```

---

## Ce urmează — Lecția 6
Azi flota este a ta, iar el trage în ea. Data viitoare are și el două nave, pe o a doua hartă. Tu tragi la el, el trage la tine.
