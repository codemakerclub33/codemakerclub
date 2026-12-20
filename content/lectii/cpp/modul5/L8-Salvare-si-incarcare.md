# LECȚIA 8 — Clinica bătăliei
### Trei fișiere stricate
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> `batalie.txt` poate arăta bine și totuși să fie stricat. Azi repari trei greșeli: `N` salvat ca punct, douăzeci de rânduri lipite și hărțile puse în vectorul celălalt. `X` rămâne `X`. Punctul de pe o navă cunoscută redevine `N`.  
> Fișierul programului: `Prenume_Nume_M5L8.cpp`  
> Fișier nou. Bătălia salvată din L7 rămâne salvată.

---

## Ce facem azi
La final ai un program care citește un fișier de 20 de rânduri, păstrează ultimele 10 și pune `N` înapoi pe cele patru căsuțe cunoscute, dacă acolo este punct. Căsuța `X....` rămâne lovită. Pe disc rămân 10 rânduri. Rândul 2 este `..N..`. Navele tale sunt 2. Ale lui sunt 1.

Navele stau pe aceleași locuri: la tine rândul 2 coloana 3 și rândul 4 coloana 5, la el rândul 1 coloana 1 și rândul 5 coloana 5.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | `N` dispărut și `X` păstrat (**Exemplul 1**) |
| 25–50 | Rândurile lipite și harta inversă (**Exemplele 2–3**) |
| 50–70 | Copia și rândul scurt (**Exemplele 4–5**) |
| 70–115 | Proiectul: Clinica bătăliei + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `if ((int)linii.size() >= 20)` | Fișierul are două salvari lipite | păstrezi ultimele 10 |
| `hartaTa[1] = puneN(hartaTa[1], 2);` | Primești rândul reparat și îl pui înapoi | copia din funcție nu schimbă vectorul |
| `if (randul[col] == '.') randul[col] = 'N';` | Punctul de pe nava cunoscută redevine `N` | `X` nu intră în `if` |
| `if ((int)linie.size() != 5)` | Rândul nu are cinci semne | `Rand stricat.` |
| primele 5 la `hartaTa` | Ordinea din L7 | următoarele 5 la `hartaLui` |

---

## Pas cu pas

### Exemplul 1 — N a devenit punct

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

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

int main() {
    ofstream fout("batalie.txt");
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....o" << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "X...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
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
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    hartaTa[1] = puneN(hartaTa[1], 2);
    hartaTa[3] = puneN(hartaTa[3], 4);
    hartaLui[0] = puneN(hartaLui[0], 0);
    hartaLui[4] = puneN(hartaLui[4], 4);
    cout << hartaTa[1] << endl;
    cout << hartaTa[2] << endl;
    cout << hartaLui[0] << endl;
    cout << hartaLui[4] << endl;
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
0
0
..N..
....o
X....
....N
2
1
```

Fișierul a fost salvat din desen: `N` a devenit punct. Primele două cifre sunt 0 și 0. `puneN` schimbă punctul doar pe cele patru căsuțe cunoscute. `....o` rămâne o ratare. `X....` rămâne o navă lovită, pentru că `X` nu este punct. La final tu ai 2 nave, el are 1.

**Încearcă tu (8 min)**  
- [ ] Schimbi `X` în punct și vezi că nava lui se întoarce  
- [ ] Muți coloana de la 2 la 0 și spui ce literă apare la începutul rândului  
- [ ] Spui de ce `....o` nu este o navă  

### Exemplul 2 — Douăzeci de rânduri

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
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    vector<string> vechiTa;
    vector<string> vechiLui;
    for (int i = 0; i < 5; i++) {
        vechiTa.push_back(linii[i]);
        vechiLui.push_back(linii[i + 5]);
    }
    cout << cateNave(vechiTa) << endl;
    cout << cateNave(vechiLui) << endl;
    int start = (int)linii.size() - 10;
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(linii[start + i]);
        hartaLui.push_back(linii[start + 5 + i]);
    }
    cout << hartaTa[1] << endl;
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
0
0
..N..
2
1
```

Primele 10 rânduri sunt salvarea veche, goală. Dacă le citești, ambele flote sunt 0. Ultimele 10 sunt salvarea nouă: `..N..` este înapoi, tu ai 2 nave, el are 1. `ios::app` lipește salvarea nouă după cea veche. Clinica păstrează sfârșitul fișierului.

**Încearcă tu (8 min)**  
- [ ] Citești `linii[1]` și vezi cinci puncte, nu `..N..`  
- [ ] Schimbi `start` în 0 și spui de ce dispar navele  
- [ ] Numeri rândurile din fișier: sunt 20  

### Exemplul 3 — Harta citită invers

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ofstream fout("batalie.txt");
    fout << "....." << endl;
    fout << "..N.." << endl;
    fout << "....." << endl;
    fout << "....N" << endl;
    fout << "....." << endl;
    fout << "N...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....N" << endl;
    fout.close();
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaLui.push_back(linii[i]);
        hartaTa.push_back(linii[i + 5]);
    }
    cout << hartaTa[0] << endl;
    cout << hartaLui[1] << endl;
    hartaTa.clear();
    hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(linii[i]);
        hartaLui.push_back(linii[i + 5]);
    }
    cout << hartaTa[0] << endl;
    cout << hartaLui[0] << endl;
    return 0;
}
```

**Ieșire:**
```
N....
..N..
.....
N....
```

Primele două linii sunt citirea inversă: nava lui ajunge pe harta ta, nava ta ajunge la el. Numărul de `N` rămâne 2 și 2, deci numărătoarea nu arată greșeala. Ultimele două linii sunt citirea bună. Rândul 1 al tău este `.....`. Rândul 1 al lui este `N....`.

**Încearcă tu (8 min)**  
- [ ] Afișezi `cateNave` la ambele citiri și vezi aceleași cifre  
- [ ] Spui al cui este `..N..` din a doua linie  
- [ ] Schimbi doar al doilea `for` și lași primul greșit, apoi compari  

### Exemplul 4 — Funcția primește o copie

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

void incercare(vector<string> harta) {
    harta[1][2] = 'N';
}

string puneN(string randul, int col) {
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int main() {
    vector<string> hartaTa;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(".....");
    }
    incercare(hartaTa);
    cout << hartaTa[1] << endl;
    hartaTa[1] = puneN(hartaTa[1], 2);
    cout << hartaTa[1] << endl;
    return 0;
}
```

**Ieșire:**
```
.....
..N..
```

`incercare` primește o copie. `N` scris în copie dispare la ieșirea din funcție. Prima linie rămâne cinci puncte. `puneN` înapoiază rândul nou, iar `hartaTa[1] = ...` îl pune în vectorul din `main`. A doua linie este `..N..`.

**Încearcă tu (8 min)**  
- [ ] Afișezi `harta[1]` în interiorul lui `incercare` și vezi `N` doar acolo  
- [ ] Uiți semnul `=` din fața lui `puneN` și rulezi din nou  
- [ ] Spui de ce `arata` poate primi o copie, iar reparația nu  

### Exemplul 5 — Rândul scurt

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string rau = "..N.";
    string bun = "..N..";
    if ((int)rau.size() != 5) {
        cout << "Rand stricat." << endl;
    }
    if ((int)bun.size() == 5) {
        cout << bun << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Rand stricat.
..N..
```

`..N.` are patru semne. Dacă ai citi coloana 5, programul ar ieși din rând. Întâi numeri semnele. Rândul bun are cinci și poate fi tipărit. În clinică, un rând scurt oprește reparația: nu pui `N` într-un șir prea mic.

**Încearcă tu (8 min)**  
- [ ] Schimbi `..N.` în `..N..` și vezi că mesajul dispare  
- [ ] Pui șase semne și spui de ce tot este stricat  
- [ ] Spui unde stă verificarea: înainte de `randul[col]`  

### Exemplul 6 — Clinica bătăliei

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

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

int main() {
    ofstream fout("batalie.txt");
    for (int i = 0; i < 10; i++) {
        fout << "....." << endl;
    }
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....o" << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "X...." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout << "....." << endl;
    fout.close();
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    cout << (int)linii.size() << endl;
    int start = (int)linii.size() - 10;
    vector<string> hartaTa;
    vector<string> hartaLui;
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(linii[start + i]);
        hartaLui.push_back(linii[start + 5 + i]);
    }
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    bool bune = true;
    for (int i = 0; i < 5; i++) {
        if ((int)hartaTa[i].size() != 5 || (int)hartaLui[i].size() != 5) {
            bune = false;
        }
    }
    if (!bune) {
        cout << "Rand stricat." << endl;
        return 0;
    }
    hartaTa[1] = puneN(hartaTa[1], 2);
    hartaTa[3] = puneN(hartaTa[3], 4);
    hartaLui[0] = puneN(hartaLui[0], 0);
    hartaLui[4] = puneN(hartaLui[4], 4);
    ofstream salvat("batalie.txt");
    for (int i = 0; i < 5; i++) {
        salvat << hartaTa[i] << endl;
    }
    for (int i = 0; i < 5; i++) {
        salvat << hartaLui[i] << endl;
    }
    salvat.close();
    ifstream dinNou("batalie.txt");
    vector<string> gata;
    while (getline(dinNou, linie)) {
        gata.push_back(linie);
    }
    dinNou.close();
    cout << (int)gata.size() << endl;
    cout << gata[1] << endl;
    cout << gata[2] << endl;
    cout << gata[5] << endl;
    cout << gata[9] << endl;
    hartaTa.clear();
    hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        hartaTa.push_back(gata[i]);
        hartaLui.push_back(gata[i + 5]);
    }
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
20
0
0
10
..N..
....o
X....
....N
2
1
```

Fișierul începe cu 20 de rânduri. Ultimele 10 sunt desenul: puncte în loc de `N`, o ratare și un `X`. Înainte de reparație flotele sunt 0 și 0. După scriere, pe disc sunt 10 rânduri. `..N..` și `....N` au revenit. `....o` și `X....` au rămas. Navele sunt 2 și 1. Rândurile citite la final vin din fișier, nu din variabilele de dinainte de `close`.

**Încearcă tu (12 min)**  
- [ ] Ștergi primele 10 scrieri de `.....` și vezi că `start` tot ia ultimele 10  
- [ ] Scurtezi un rând la patru semne și citești `Rand stricat.`  
- [ ] Inversezi cei doi vectori la citirea finală și cauți `X` pe harta ta  

---

## De făcut azi — „Clinica bătăliei”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `puneN` înapoiază rândul, iar `main` îl pune în vector. Punctul de pe nava cunoscută devine `N`. `X` rămâne `X` |
| **Complet** | Minim + din 20 de rânduri păstrezi ultimele 10. Primele 5 sunt harta ta. Rescrii fișierul și îl citești înapoi |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Din 20 de rânduri rămân 10  
- [ ] Rândul 2 citit înapoi este `..N..`  
- [ ] `X....` rămâne neschimbat  
- [ ] Navele sunt 2 și 1  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L8.cpp`

---

## Bonus ★★★ — Provocare: O pe navă
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceleași patru căsuțe.*

O navă nu poate fi `o`. Dacă pe căsuța cunoscută stă `o`, spui `o pe nava` și pui `N`. `X` rămâne lovit.

- [ ] Rândul 5 al lui este `....o` înainte de reparație  
- [ ] Mesajul este `o pe nava`  
- [ ] După aceea rândul este `....N`  
- [ ] Ambele flote au câte 2 nave  

```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

string puneN(string randul, int col) {
    if (randul[col] == 'o') {
        cout << "o pe nava" << endl;
        randul[col] = 'N';
    }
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
    hartaLui[4] = "....o";
    hartaTa[1] = puneN(hartaTa[1], 2);
    hartaTa[3] = puneN(hartaTa[3], 4);
    hartaLui[0] = puneN(hartaLui[0], 0);
    hartaLui[4] = puneN(hartaLui[4], 4);
    cout << hartaLui[4] << endl;
    cout << cateNave(hartaTa) << endl;
    cout << cateNave(hartaLui) << endl;
    return 0;
}
```

**Ieșire:**
```
o pe nava
....N
2
2
```

Trei căsuțe erau deja `N`, deci `puneN` nu scrie nimic pentru ele. A patra era `o`. Mesajul apare o singură dată, apoi rândul este `....N`. El are din nou 2 nave.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Flotele sunt 0 după încărcare | În fișier este punct, nu `N` | `puneN` pe cele patru căsuțe, apoi pui rândul în vector |
| Reparația nu se vede în `main` | Funcția a primit o copie | `hartaTa[1] = puneN(hartaTa[1], 2);` |
| Fișierul are 20 de rânduri și citești harta goală | `ios::app` a lipit o salvare nouă | Ultimele 10 rânduri |
| `X` a devenit `N` | Ai pus `N` pe orice căsuță | `puneN` schimbă punctul, nu `X` |
| Nava lui apare pe harta ta | Ai inversat vectorii | Primele 5 la tine, următoarele 5 la el |
| Programul se oprește urât | Rândul are 4 semne și citești coloana 5 | Întâi `size`, apoi `Rand stricat.` |

---

## Recapitulare pe scurt
- Desenul salvează puncte. Fișierul bun păstrează `N`.  
- `puneN` înapoiază rândul. `main` îl pune în vector. `X` rămâne.  
- Din 20 de rânduri păstrezi ultimele 10.  
- Primele 5 sunt harta ta, următoarele 5 sunt a lui.  
- Un rând care nu are 5 semne este `Rand stricat.`  
- Bonusul schimbă `o` de pe o navă cunoscută în `N`.  

---

## Quiz scurt
- De ce flota poate fi 0 deși desenul arată la fel?  
- De ce `incercare` nu lasă `N` în vector?  
- Care rânduri dintr-un fișier de 20 sunt bătălia nouă?  
- De ce 2 și 2 nu arată că hărțile sunt inversate?  
- Ce face bonusul când găsește `o` pe nava de la rândul 5?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Deschide `batalie.txt` după clinică și numără rândurile.  
3. Rulează bonusul și verifică `o pe nava`, apoi `....N`.  
4. Salvează tot ca `Tema_M5L8_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Un punct devine N**
```cpp
#include <iostream>
#include <string>
using namespace std;

string puneN(string randul, int col) {
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int main() {
    string randul = ".....";
    randul = puneN(randul, 2);
    cout << randul << endl;
    return 0;
}
```
```
..N..
```

**Acasă 2 — Sfârșitul fișierului**
```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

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
    ifstream fin("batalie.txt");
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    cout << (int)linii.size() << endl;
    cout << linii[11] << endl;
    return 0;
}
```
```
20
..N..
```

**Acasă 3 — Aceeași navă, alt vector**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> linii;
    linii.push_back(".....");
    linii.push_back("..N..");
    linii.push_back(".....");
    linii.push_back("....N");
    linii.push_back(".....");
    linii.push_back("N....");
    linii.push_back(".....");
    linii.push_back(".....");
    linii.push_back(".....");
    linii.push_back("....N");
    vector<string> hartaTa;
    hartaTa.push_back(linii[5]);
    cout << "gresit" << endl;
    cout << hartaTa[0] << endl;
    hartaTa[0] = linii[0];
    cout << "bine" << endl;
    cout << hartaTa[0] << endl;
    return 0;
}
```
```
gresit
N....
bine
.....
```

**Acasă 4 — O mic pe navă**
```cpp
#include <iostream>
#include <string>
using namespace std;

string puneN(string randul, int col) {
    if (randul[col] == 'o') {
        cout << "o pe nava" << endl;
        randul[col] = 'N';
    }
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int main() {
    string randul = "....o";
    randul = puneN(randul, 4);
    cout << randul << endl;
    return 0;
}
```
```
o pe nava
....N
```

---

## Ce urmează — Lecția 9
Azi ai reparat fișierul. Data viitoare jocul întreg stă în funcții cu nume: încarcă, trage, salvează. Îl lași gata de arătat.
