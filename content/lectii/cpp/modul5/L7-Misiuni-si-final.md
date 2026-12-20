# LECȚIA 7 — Bătălia salvată
### Ambele hărți rămân pe disc
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Hărțile din L6 dispar când închizi programul. Azi le scrii în `batalie.txt`: cinci rânduri ale tale, apoi cinci ale lui. La o nouă pornire le citești înapoi și continui. În fișier rămâne `N`, chiar dacă pe desen el este punct.  
> Fișierul programului: `Prenume_Nume_M5L7.cpp`  
> Fișier nou. Cele două hărți din L6 rămân salvate.

---

## Ce facem azi
La final pornești bătălia, tragi o dată și alegi `0`. Programul scrie ambele hărți. A doua oară citește fișierul, spui `5` și `5`, și apare `Ai castigat.` El nu mai trage, pentru că tu ai închis ultima lui navă. Pe disc, rândul tău 2 este tot `..N..`.

`srand(1)` se cheamă o singură dată, după ce hărțile sunt în memorie. La fiecare pornire șirul o ia de la capăt. Căsuța deja scrisă în fișier se sare.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Scrii un rând și îl citești (**Exemplele 1–2**) |
| 25–50 | Fișier lipsă și bătălia pe jumătate (**Exemplele 3–4**) |
| 50–70 | Căsuța salvată se sare (**Exemplul 5**) |
| 70–115 | Proiectul: Bătălia salvată + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `ofstream fout("batalie.txt");` | Rescrie fișierul de la zero | zece rânduri: tu, apoi el |
| `fout.close();` | Pune rândurile pe disc | înainte de `ifstream` |
| `ifstream fin("batalie.txt");` | Deschide ca să citești | `getline` ia un rând întreg |
| `if (!fin)` | Fișierul nu se deschide | `Batalie noua.` |
| `1 trage, 0 iesire` | `1` este o tură, `0` oprește și salvează | la `0` nu se cheamă `rand` |

Navele tale rămân pe rândul 2 coloana 3 și pe rândul 4 coloana 5. Ale lui, pe rândul 1 coloana 1 și pe rândul 5 coloana 5. `salveaza` primește o copie. Schimbarea hărții se face în `main`, înainte de salvare.

---

## Pas cu pas

### Exemplul 1 — Un rând dus și întors

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("batalie.txt");
    fout << "..N.." << endl;
    fout.close();
    ifstream fin("batalie.txt");
    string linie;
    getline(fin, linie);
    fin.close();
    cout << linie << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
```

`ofstream` fără `ios::app` creează fișierul din nou. `fout.close()` îl închide înainte de citire. `getline` ia tot rândul, cu punctele și cu `N`. Fișierul apare în folderul din care rulezi programul. Pe desen, `arata` ar fi transformat `N` în punct. În fișier litera rămâne, altfel la încărcare nava dispare.

**Încearcă tu (8 min)**  
- [ ] Schimbi rândul în `N....` și îl citești înapoi  
- [ ] Scoți `fout.close()` și spui ce rând primești  
- [ ] Deschizi `batalie.txt` și cauți litera `N`  

### Exemplul 2 — Zece rânduri, două flote

```cpp
#include <iostream>
#include <fstream>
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
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)hartaTa.size(); i++) {
        fout << hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)hartaLui.size(); i++) {
        fout << hartaLui[i] << endl;
    }
    fout.close();
    hartaTa.clear();
    hartaLui.clear();
    ifstream fin("batalie.txt");
    string linie;
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaTa.push_back(linie);
    }
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaLui.push_back(linie);
    }
    fin.close();
    cout << hartaTa[1] << endl;
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
2
2
```

Primele cinci rânduri sunt harta ta. Următoarele cinci sunt a lui. După `clear`, vectorii din memorie sunt goi: navele trăiesc doar în fișier, până la `getline`. Rândul 2 al tău este `..N..`. Ambele flote au câte 2 nave. Ordinea contează: dacă scrii întâi harta lui, la citire o pui peste a ta.

**Încearcă tu (8 min)**  
- [ ] Afișezi `hartaLui[0]` și citești `N....`  
- [ ] Schimbi ordinea la scriere și spui unde ajunge nava lui  
- [ ] Numeri rândurile din `batalie.txt`: sunt 10  

### Exemplul 3 — Încă nu există bătălie

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/batalie.txt");
    if (!fin) {
        cout << "Batalie noua." << endl;
        return 0;
    }
    cout << "Batalie incarcata." << endl;
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Batalie noua.
```

Dosarul `dosar-lipsa` nu există, deci fișierul nu se deschide. Mesajul înseamnă că punem navele de la început, nu că programul s-a oprit din compilare. Fără `if (!fin)`, `getline` nu aduce rânduri și flotele rămân goale, fără să îți spună.

**Încearcă tu (8 min)**  
- [ ] Schimbi calea în `batalie.txt`, după Exemplul 2, și citești mesajul celălalt  
- [ ] Spui ce flote ai pune când vezi `Batalie noua.`  
- [ ] Pui același `if` și la `ofstream`, dacă scrierea nu pornește  

### Exemplul 4 — Continui de la rândurile salvate

```cpp
#include <iostream>
#include <fstream>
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
    ofstream fout("batalie.txt");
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
    vector<string> hartaTa;
    vector<string> hartaLui;
    ifstream fin("batalie.txt");
    string linie;
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaTa.push_back(linie);
    }
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaLui.push_back(linie);
    }
    fin.close();
    int randul = 5;
    int coloana = 5;
    char loc = hartaLui[randul - 1][coloana - 1];
    if (loc == 'N') {
        hartaLui[randul - 1][coloana - 1] = 'X';
        if (cateNave(hartaLui) == 0) {
            cout << "Ai castigat." << endl;
        }
    }
    cout << hartaTa[2] << endl;
    cout << hartaLui[0] << endl;
    cout << hartaLui[4] << endl;
    return 0;
}
```

**Ieșire:**
```
Ai castigat.
....o
X....
....X
```

Fișierul este o bătălie pe jumătate. La el, rândul 1 este deja `X....`, iar rândul 5 este `....N`. Tu tragi la 5 și 5, ultima lui navă devine `X`, și `cateNave` este 0. `break` din proiect îl oprește pe calculator: aici nici nu mai chemăm `rand`. Rândul 3 al tău rămâne `....o`, semnul lui de data trecută. Nava ta din `..N..` nu a fost atinsă.

**Încearcă tu (8 min)**  
- [ ] Schimbi tragerea în `1` și `1` și citești că acolo este deja `X`  
- [ ] Ștergi `o` din rândul 3 și spui ce a dispărut: o ratare veche  
- [ ] Afișezi `hartaTa[1]` și vezi că `N` a venit din fișier  

### Exemplul 5 — Căsuța din fișier se sare

```cpp
#include <iostream>
#include <fstream>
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
    ofstream fout("batalie.txt");
    fout << "....." << endl;
    fout << "..N.." << endl;
    fout << "....o" << endl;
    fout << "....N" << endl;
    fout << "....." << endl;
    fout << "N...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....N" << endl;
    fout.close();
    vector<string> hartaTa;
    vector<string> hartaLui;
    ifstream fin("batalie.txt");
    string linie;
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaTa.push_back(linie);
    }
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaLui.push_back(linie);
    }
    fin.close();
    srand(1);
    int randul = 2;
    int coloana = 2;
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
    cout << hartaTa[3] << endl;
    cout << cateNave(hartaLui) << endl;
    cout << cateNave(hartaTa) << endl;
    return 0;
}
```

**Ieșire:**
```
Rata!
Calculatorul trage la 4 4
Calculatorul: Rata!
...oN
2
2
```

`srand(1)` ar fi ales întâi rândul 3, coloana 5. În fișier, acolo este deja `o`, deci `do while` mai cere o pereche: rândul 4, coloana 4. Rândul 4 din memorie devine `...oN`. `N` de pe coloana 5 este nava ta și rămâne în fișier. Primele cifre de la final sunt flota lui, apoi a ta. Ambele sunt 2. Șirul o ia de la capăt la fiecare pornire, dar semnele vechi rămân pe hartă.

**Încearcă tu (8 min)**  
- [ ] Ștergi `o` din rândul 3 și vezi că el trage la 3 și 5  
- [ ] Pui `X` în loc de `o` și verifici că tot sare  
- [ ] Spui de ce `N` din `...oN` nu este un semn nou  

### Exemplul 6 — Bătălia salvată

```cpp
#include <iostream>
#include <fstream>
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

void salveaza(vector<string> hartaTa, vector<string> hartaLui) {
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)hartaTa.size(); i++) {
        fout << hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)hartaLui.size(); i++) {
        fout << hartaLui[i] << endl;
    }
    fout.close();
}

int main() {
    vector<string> hartaTa;
    vector<string> hartaLui;
    ifstream fin("batalie.txt");
    bool gata = false;
    if (fin) {
        vector<string> linii;
        string linie;
        while (getline(fin, linie)) {
            linii.push_back(linie);
        }
        fin.close();
        if ((int)linii.size() >= 10) {
            bool bune = true;
            for (int i = 0; i < 10; i++) {
                if ((int)linii[i].size() != 5) {
                    bune = false;
                }
            }
            if (bune) {
                for (int i = 0; i < 5; i++) {
                    hartaTa.push_back(linii[i]);
                    hartaLui.push_back(linii[i + 5]);
                }
                gata = true;
            }
        }
    }
    if (!gata) {
        cout << "Batalie noua." << endl;
        for (int i = 0; i < 5; i++) {
            hartaTa.push_back(".....");
            hartaLui.push_back(".....");
        }
        hartaTa[1][2] = 'N';
        hartaTa[3][4] = 'N';
        hartaLui[0][0] = 'N';
        hartaLui[4][4] = 'N';
    } else {
        cout << "Batalie incarcata." << endl;
    }
    srand(1);
    while (cateNave(hartaLui) > 0 && cateNave(hartaTa) > 0) {
        cout << "Harta ta" << endl;
        arata(hartaTa);
        cout << "Harta lui" << endl;
        arata(hartaLui);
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
        char loc = hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            hartaLui[randul - 1][coloana - 1] = 'X';
            if (cateNave(hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                cout << "Harta ta" << endl;
                arata(hartaTa);
                cout << "Harta lui" << endl;
                arata(hartaLui);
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
                cout << "Harta ta" << endl;
                arata(hartaTa);
                cout << "Harta lui" << endl;
                arata(hartaLui);
                break;
            }
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    salveaza(hartaTa, hartaLui);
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

`0` oprește bucla și `salveaza` scrie zece rânduri. În fișier, rândul 2 este `..N..`, rândul 3 este `....o`, rândul 4 este `....N`, iar primul rând al lui este `X....`. Ultimul rând al lui este încă `....N`. Pe desen, `N` nu se vede.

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

El nu mai trage: ultima lui navă a căzut la tine, iar `break` stă înainte de `rand`. `....o` rămâne pe rândul 3. Dacă în loc de `5` și `5` tragi `2` și `2`, mesajul este `Rata!`, iar el sare la `4` și `4`, pentru că `3` și `5` sunt deja în fișier și `srand(1)` o ia de la capăt. `9` dă `Alege intre 1 si 5.` O literă dă `Scrie un numar.` `2` la meniu dă `Alege 1 sau 0.` Niciunul dintre ele nu salvează o tragere nouă. Dacă fișierul are mai puțin de 10 rânduri, sau un rând nu are 5 semne, mesajul este `Batalie noua.`

**Încearcă tu (12 min)**  
- [ ] La a doua pornire tragi `2` și `2` și citești `4` și `4`  
- [ ] Apeși `0` din prima și deschizi fișierul: `N` este acolo, desenul era numai puncte  
- [ ] Ștergi fișierul, rulezi din nou și citești `Batalie noua.`  

---

## De făcut azi — „Bătălia salvată”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `batalie.txt` cu 5 rânduri de-ale tale și 5 de-ale lui, închise cu `close`, apoi citite înapoi cu `getline` |
| **Complet** | Minim + la pornire încarci fișierul. `1` este o tură, `0` salvează și iese. `N` rămâne în fișier. A doua rulare continuă de acolo |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `fout.close()` este înainte de citire  
- [ ] (Complet) Prima rulare, cu `1`, `1`, `1`, apoi `0`, scrie `..N..` și `....o`  
- [ ] (Complet) A doua rulare spune `Batalie incarcata.`  
- [ ] (Complet) La `5` și `5` mesajul este `Ai castigat.` și el nu mai trage  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L7.cpp`

---

## Bonus ★★★ — Provocare: Și semnele
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași bătălie.*

După cele zece rânduri mai scrii două: câte semne ai pus tu, apoi câte a pus el. Le citești înapoi din fișier, nu din variabilele rămase în memorie.

- [ ] Cu `1` și `1`, apoi `5` și `5`, în fișier sunt 2 și 1  
- [ ] Rândul 2 citit înapoi este `..N..`  
- [ ] Linia de final este `Ai castigat.`  
- [ ] `close` stă înainte de citirea numerelor  

```cpp
#include <iostream>
#include <fstream>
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
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)hartaTa.size(); i++) {
        fout << hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)hartaLui.size(); i++) {
        fout << hartaLui[i] << endl;
    }
    fout << tale << endl;
    fout << lui << endl;
    fout.close();
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    cout << linii[1] << endl;
    cout << linii[10] << endl;
    cout << linii[11] << endl;
    return 0;
}
```

**Ieșire:**
```
Mai are o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
Ai castigat.
..N..
2
1
```

`linii[1]` este al doilea rând din fișier, nava ta. `linii[10]` și `linii[11]` sunt cele două numere scrise după hărți. Ele au venit de pe disc. În memorie, după `close`, nu te mai uiți la `tale` și `lui`.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| La a doua pornire navele au dispărut | Ai salvat punctul desenat, nu `N` | În fișier se scrie vectorul, nu copia din `arata` |
| Fișierul are 20 de rânduri | `ios::app` lipește la sfârșit | `ofstream` fără `ios::app`, după ce ai hărțile în memorie |
| Citești un rând gol | `fout.close()` lipsește | Închizi scrierea, apoi deschizi citirea |
| `Batalie noua.` deși fișierul există | Numele din cod nu este `batalie.txt`, sau un rând nu are 5 semne | Aceeași cale, zece rânduri de câte 5 |
| El trage după `0` | `break` lipsește | `0` iese din `while` înainte de `rand` |
| La a doua pornire el repetă 3 și 5 peste `o` | Nu sari peste căsuța folosită | `do while` pe `X` și pe `o`, și după încărcare |

---

## Recapitulare pe scurt
- `batalie.txt` are cinci rânduri de-ale tale, apoi cinci de-ale lui.  
- `N` se salvează ca literă. Desenul îl ascunde doar pe ecran.  
- `close` stă înainte de citire. Fără fișier, mesajul este `Batalie noua.`  
- `1` este o tură. `0` salvează și iese.  
- A doua rulare citește semnele vechi. Cu `5` și `5` tu câștigi, iar el nu mai trage.  
- Bonusul mai scrie 2 și 1, apoi le citește din fișier. Rândul navei tale este `..N..`.  

---

## Quiz scurt
- De ce `N` trebuie să ajungă în fișier?  
- Ce se întâmplă dacă lipsește `fout.close()`?  
- Câte rânduri are `batalie.txt` în proiect și în ce ordine?  
- Ce face tasta `0`?  
- De ce la o bătălie pe jumătate el poate sări de la 3 și 5 la 4 și 4?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Joacă o tură, apasă `0`, închide programul și pornește-l din nou.  
3. Rulează bonusul și verifică `..N..`, apoi 2 și 1.  
4. Salvează tot ca `Tema_M5L7_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Litera din fișier**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("batalie.txt");
    fout << "..N.." << endl;
    fout.close();
    ifstream fin("batalie.txt");
    string linie;
    getline(fin, linie);
    fin.close();
    cout << linie << endl;
    return 0;
}
```
```
..N..
```

**Acasă 2 — Dosarul lipsește**
```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/batalie.txt");
    if (!fin) {
        cout << "Batalie noua." << endl;
        return 0;
    }
    cout << "Batalie incarcata." << endl;
    fin.close();
    return 0;
}
```
```
Batalie noua.
```

**Acasă 3 — Ratarea veche**
```cpp
#include <iostream>
#include <fstream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

int main() {
    ofstream fout("batalie.txt");
    fout << "....." << endl;
    fout << "..N.." << endl;
    fout << "....o" << endl;
    fout << "....N" << endl;
    fout << "....." << endl;
    fout << "N...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....N" << endl;
    fout.close();
    vector<string> hartaTa;
    vector<string> hartaLui;
    ifstream fin("batalie.txt");
    string linie;
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaTa.push_back(linie);
    }
    for (int i = 0; i < 5; i++) {
        getline(fin, linie);
        hartaLui.push_back(linie);
    }
    fin.close();
    cout << "Batalie incarcata." << endl;
    srand(1);
    int randul = 2;
    int coloana = 2;
    char loc = hartaLui[randul - 1][coloana - 1];
    hartaLui[randul - 1][coloana - 1] = 'o';
    cout << "Rata!" << endl;
    do {
        randul = rand() % 5 + 1;
        coloana = rand() % 5 + 1;
        loc = hartaTa[randul - 1][coloana - 1];
    } while (loc == 'X' || loc == 'o');
    cout << "Calculatorul trage la " << randul << " " << coloana << endl;
    hartaTa[randul - 1][coloana - 1] = 'o';
    cout << "Calculatorul: Rata!" << endl;
    cout << hartaTa[3] << endl;
    return 0;
}
```
```
Batalie incarcata.
Rata!
Calculatorul trage la 4 4
Calculatorul: Rata!
...oN
```

**Acasă 4 — Numerele de pe disc**
```cpp
#include <iostream>
#include <fstream>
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
        } else {
            hartaTa[randul - 1][coloana - 1] = 'o';
        }
    }
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)hartaTa.size(); i++) {
        fout << hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)hartaLui.size(); i++) {
        fout << hartaLui[i] << endl;
    }
    fout << tale << endl;
    fout << lui << endl;
    fout.close();
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    cout << linii[1] << endl;
    cout << linii[10] << endl;
    cout << linii[11] << endl;
    return 0;
}
```
```
..N..
2
1
```

---

## Ce urmează — Lecția 8
Azi fișierul este scris corect. Data viitoare repari o bătălie salvată greșit: `N` înlocuit cu punct, rânduri lipite la sfârșit și o hartă citită în vectorul celălalt.
