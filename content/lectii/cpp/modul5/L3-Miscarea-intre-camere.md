# LECȚIA 3 — Două nave
### Flota e gata când nu mai rămâne niciun N
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Ieri era o navă, ascunsă. Azi sunt două: rândul 2 coloana 3 și rândul 4 coloana 5. `arata` le desenează tot ca puncte. Jocul se oprește când ambele au devenit `X`.  
> Fișierul programului: `Prenume_Nume_M5L3.cpp`  
> Fișier nou. Nava ascunsă din L2 rămâne salvată.

---

## Ce facem azi
La final numeri câte `N` mai sunt în memorie. O lovitură schimbă un `N` în `X` și spune `Mai ai o nava.` Când nu mai rămâne niciun `N`, mesajul este `Flota e scufundata.` O ratare pune `o` și nu schimbă numărul de nave.

Nu trage calculatorul. Navele stau pe locurile scrise în cod.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Două nave și numărătoarea (**Exemplele 1–2**) |
| 25–50 | O lovitură lasă o navă (**Exemplul 3**) |
| 50–70 | Ratarea și a doua lovitură (**Exemplele 4–5**) |
| 70–115 | Proiectul: Două nave + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `harta[1][2] = 'N';` și `harta[3][4] = 'N';` | Două nave. Rândul 4, coloana 5 este `harta[3][4]` | ambele ascunse de `arata` |
| `int cateNave(vector<string> harta)` | Numără câte `N` mai sunt. Primește o copie | `cateNave(harta)` |
| `if (cateNave(harta) == 0)` | Flota s-a terminat | `Flota e scufundata.` |
| `else` după o lovitură | Mai există cel puțin un `N` | `Mai ai o nava.` |
| `while (cateNave(harta) > 0)` | Întreabă cât timp mai e o navă | în proiect |

Numărătoarea se face după ce ai pus `X`. Altfel nava lovită încă se numără.

---

## Pas cu pas

### Exemplul 1 — Două litere N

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
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    cout << harta[1][2] << endl;
    cout << harta[3][4] << endl;
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Ieșire:**
```
N
N
2
```

Rândul 2, coloana 3 este `harta[1][2]`. Rândul 4, coloana 5 este `harta[3][4]`. Funcția trece prin toate căsuțele și numără doar litera `N`. `2` înseamnă două nave. Funcția primește o copie: numărătoarea nu șterge nimic.

**Încearcă tu (8 min)**  
- [ ] Muți a doua navă pe rândul 1, coloana 1 și numeri din nou  
- [ ] Ștergi a doua linie cu `N` și vezi că rezultatul devine 1  
- [ ] Spui prin câte căsuțe trece funcția: 25  

### Exemplul 2 — Desenul nu arată niciuna

```cpp
#include <iostream>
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
    arata(harta);
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Ieșire:**
```
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
2
```

Harta pare goală. `2` spune că în memorie sunt două nave. `arata` schimbă doar litera desenată. `cateNave` citește memoria.

**Încearcă tu (8 min)**  
- [ ] Scoți `if` din `arata` și vezi ambele `N`  
- [ ] Afișezi `harta[1][2]` și `harta[3][4]` după desen  
- [ ] Pui o a treia navă și vezi că numărul devine 3  

### Exemplul 3 — Prima lovitură lasă o navă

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
    harta[1][2] = 'N';
    harta[3][4] = 'N';

    harta[1][2] = 'X';
    if (cateNave(harta) == 0) {
        cout << "Flota e scufundata." << endl;
    } else {
        cout << "Mai ai o nava." << endl;
    }
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Ieșire:**
```
Mai ai o nava.
1
```

`X` se pune înainte de numărătoare. A mai rămas nava de pe rândul 4. Mesajul `Mai ai o nava.` este pentru orice număr mai mare decât 0, nu doar pentru 1. La noi, după prima lovitură, numărul chiar este 1.

**Încearcă tu (8 min)**  
- [ ] Lovești întâi rândul 4, coloana 5 și lași cealaltă navă  
- [ ] Muți numărătoarea înainte de `X` și spui de ce vezi tot 2  
- [ ] Afișezi ambele căsuțe: una este `X`, cealaltă `N`  

### Exemplul 4 — Ratarea nu scade flota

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
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    harta[0][0] = 'o';
    cout << "Rata!" << endl;
    cout << cateNave(harta) << endl;
    cout << harta[0][0] << endl;
    return 0;
}
```

**Ieșire:**
```
Rata!
2
o
```

`o` nu este `N`, deci nu intră în numărătoare. Flota rămâne 2. Căsuța lovită pe gol se vede, navele rămân ascunse dacă le desenezi cu `arata`.

**Încearcă tu (6 min)**  
- [ ] Mai pui un `o` și verifici că numărul rămâne 2  
- [ ] Schimbi `o` în `N` din greșeală și vezi că flota crește  
- [ ] Spui de ce o ratare nu apropie sfârșitul jocului  

### Exemplul 5 — A doua lovitură termină jocul

```cpp
#include <iostream>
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
    harta[1][2] = 'X';
    harta[3][4] = 'X';
    if (cateNave(harta) == 0) {
        cout << "Flota e scufundata." << endl;
    } else {
        cout << "Mai ai o nava." << endl;
    }
    arata(harta);
    return 0;
}
```

**Ieșire:**
```
Flota e scufundata.
  1 2 3 4 5
1 . . . . .
2 . . X . .
3 . . . . .
4 . . . . X
5 . . . . .
```

Ambele căsuțe sunt `X`. Numărătoarea dă 0, deci mesajul de final este cel bun. `X` se vede. Nu mai există `N` de ascuns.

**Încearcă tu (8 min)**  
- [ ] Lași a doua navă neclintită și citești `Mai ai o nava.`  
- [ ] Schimbi locul unui `X` și vezi că desenul îl urmează  
- [ ] Spui de ce mesajul stă după ambele înlocuiri, nu după prima  

### Exemplul 6 — Două nave

```cpp
#include <iostream>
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
            } else {
                cout << "Mai ai o nava." << endl;
            }
        } else {
            harta[randul - 1][coloana - 1] = 'o';
            cout << "Rata!" << endl;
        }
    }
    arata(harta);
    return 0;
}
```

**Rulare** (tastezi `2` `3`, apoi `1` `1`, apoi `4` `5`):
```
Rand: 2
Coloana: 3
Mai ai o nava.
Rand: 1
Coloana: 1
Rata!
Rand: 4
Coloana: 5
Flota e scufundata.
```

Între întrebări, harta nu arată `N`. Prima lovitură lasă o navă. Ratarea lasă `o` și flota tot nu e gata. A doua lovitură golește numărătoarea, iar harta finală are `X` pe rândul 2 și pe rândul 4. `9` și literele nu schimbă harta. Aceeași căsuță, a doua oară, spune `Deja ai tras.`

**Încearcă tu (12 min)**  
- [ ] Lovești întâi nava de pe rândul 4  
- [ ] Ratezi de două ori, apoi le lovești pe amândouă  
- [ ] Tragi de două ori în aceeași căsuță  

---

## De făcut azi — „Două nave”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Două `N`, ascunse de `arata`, și `cateNave` care pornește de la 2 |
| **Complet** | Minim + trageri până când `cateNave` este 0. Prima lovitură spune `Mai ai o nava.` Ultima spune `Flota e scufundata.` |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Prima hartă nu conține `N`  
- [ ] O ratare lasă numărul de nave neschimbat  
- [ ] (Complet) Jocul nu se oprește după prima navă  
- [ ] (Complet) La final, ambele locuri sunt `X`  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L3.cpp`

---

## Bonus ★★★ — Provocare: Câte trageri ai folosit
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași flotă.*

Un contor `trageri` crește doar când pui `X` sau `o`. `Deja ai tras.`, un număr în afara hărții și literele nu cresc contorul. La sfârșit afișezi numărul.

- [ ] Două lovituri, fără ratări, dau 2  
- [ ] O ratare mărește contorul  
- [ ] Aceeași căsuță, a doua oară, nu îl mărește  
- [ ] Mesajul stă după harta finală  

În proiectul tău, contorul stă lângă cele două nave. Modelul de mai jos le lovește pe amândouă, fără întrebări, ca să vezi numărul.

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
    harta[1][2] = 'N';
    harta[3][4] = 'N';

    int trageri = 0;
    harta[1][2] = 'X';
    trageri = trageri + 1;
    harta[0][0] = 'o';
    trageri = trageri + 1;
    harta[3][4] = 'X';
    trageri = trageri + 1;

    if (cateNave(harta) == 0) {
        cout << "Flota e scufundata." << endl;
    }
    cout << trageri << endl;
    return 0;
}
```

**Ieșire:**
```
Flota e scufundata.
3
```

Două lovituri și o ratare fac 3. Navele nu mai sunt `N`. În jocul tău, același contor crește în interiorul buclei, doar la o tragere nouă.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Jocul se oprește după prima navă | Bucla se uită la un singur `X` | `while (cateNave(harta) > 0)` |
| După lovitură tot vezi 2 | Ai numărat înainte să pui `X` | Întâi `X`, apoi `cateNave` |
| `N` se vede pe hartă | `arata` nu înlocuiește litera | `if (c == 'N') c = '.';` |
| Ratarea scade flota | Numeri și `o` | Numără doar `harta[i][j] == 'N'` |
| A doua navă e pe rândul greșit | Rândul 4 a fost scris `harta[4]` | Rândul 4, coloana 5 este `harta[3][4]` |
| Contorul crește la `Deja ai tras.` | Ai adunat înainte de verificare | Crești doar când pui `X` sau `o` |

---

## Recapitulare pe scurt
- Două nave: `harta[1][2]` și `harta[3][4]`.  
- `cateNave` numără `N` din memorie.  
- `arata` le desenează ca puncte. `X` și `o` rămân vizibile.  
- Prima lovitură spune `Mai ai o nava.`  
- Când numărătoarea ajunge la 0, flota este scufundată.  
- Bonusul numără tragerile care chiar schimbă harta.  

---

## Quiz scurt
- Unde stau cele două nave, pe ecran și în memorie?  
- De ce numărătoarea se face după `X`?  
- Ce mesaj apare când mai există o navă?  
- De ce o ratare lasă flota la fel?  
- Ce trageri intră în contorul bonus?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Mută a doua navă pe rândul 5, coloana 1 și scufundă flota.  
3. Numără tragerile dintr-o partidă cu două ratări.  
4. Salvează tot ca `Tema_M5L3_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Două nave**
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
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    cout << cateNave(harta) << endl;
    return 0;
}
```
```
2
```

**Acasă 2 — Desenul ascunde, memoria numără**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    char c = harta[1][2];
    if (c == 'N') {
        c = '.';
    }
    cout << c << endl;
    cout << harta[3][4] << endl;
    return 0;
}
```
```
.
N
```

**Acasă 3 — A mai rămas una**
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
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    harta[1][2] = 'X';
    cout << cateNave(harta) << endl;
    return 0;
}
```
```
1
```

**Acasă 4 — Trei trageri**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    harta[3][4] = 'N';
    int trageri = 0;
    harta[1][2] = 'X';
    trageri = trageri + 1;
    harta[0][0] = 'o';
    trageri = trageri + 1;
    harta[3][4] = 'X';
    trageri = trageri + 1;
    cout << "Flota e scufundata." << endl;
    cout << trageri << endl;
    return 0;
}
```
```
Flota e scufundata.
3
```

---

## Ce urmează — Lecția 4
Flota ta stă pe locurile din cod. Data viitoare calculatorul trage și el, într-o căsuță aleasă la întâmplare, pe aceeași hartă.
