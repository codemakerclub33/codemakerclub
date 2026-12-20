# LECȚIA 2 — Nava ascunsă
### Pe hartă se vede punct, în memorie stă N
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Ieri nava se vedea înainte să tragi. Azi `arata` desenează `N` ca punct. Nava rămâne în memorie, pe rândul 2 și coloana 3. O vezi pe hartă abia când devine `X`.  
> Fișierul programului: `Prenume_Nume_M5L2.cpp`  
> Fișier nou. Harta din L1 rămâne salvată.

---

## Ce facem azi
La final harta de pe ecran are doar puncte, un `o` sau un `X`. Litera `N` nu apare în desen. Dacă afișezi rândul direct, cu `cout << harta[1]`, secretul se vede: `..N..`. De aceea desenul trece mereu prin `arata`.

Nu adăugăm a doua navă și nu trage calculatorul. Azi ascundem nava pe care o știi deja.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Rândul secret și rândul văzut (**Exemplele 1–2**) |
| 25–50 | Ratarea lasă `o`, nava rămâne ascunsă (**Exemplul 3**) |
| 50–70 | Lovitura o arată ca `X` (**Exemplele 4–5**) |
| 70–115 | Proiectul: Nava ascunsă + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `if (c == 'N') c = '.';` | În desen, nava arată ca un loc gol | doar în `arata`, nu în `harta` |
| `cout << harta[1];` | Arată rândul adevărat, cu `N` la vedere | de evitat în joc |
| `harta[1][2] == 'N'` | Întrebarea se uită în memorie, nu la desen | înainte de `X` sau `o` |
| `harta[randul - 1][coloana - 1] = 'X';` | Lovitura rămâne vizibilă | `arata` nu ascunde `X` |
| `loc == 'X' \|\| loc == 'o'` | Căsuța a fost deja încercată | `Deja ai tras.` |

`arata` primește o copie. Schimbarea lui `c` în desen nu șterge `N` din `main`.

---

## Pas cu pas

### Exemplul 1 — Două versiuni ale aceluiași rând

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

    cout << harta[1] << endl;
    string vazut = harta[1];
    for (int j = 0; j < (int)vazut.size(); j++) {
        if (vazut[j] == 'N') {
            vazut[j] = '.';
        }
    }
    cout << vazut << endl;
    cout << harta[1] << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
.....
..N..
```

Primul rând este memoria: nava stă pe coloana 3. Al doilea este ce are voie să vadă jucătorul. Al treilea arată că `harta[1]` nu s-a schimbat. `vazut` este o copie. Punctul pus în copie nu mută nava.

**Încearcă tu (8 min)**  
- [ ] Muți `N` pe prima căsuță și compari cele două rânduri  
- [ ] Ștergi bucla care înlocuiește `N` și spui ce se vede  
- [ ] Afișezi `vazut` de două ori și vezi că rămâne fără `N`  

### Exemplul 2 — Harta desenată nu spune unde e nava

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

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    arata(harta);
    cout << harta[1][2] << endl;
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
N
```

Desenul este gol. Ultimul rând, `N`, vine din memorie, nu din desen. `arata` a schimbat doar litera `c`, o copie a căsuței. `harta[1][2]` a rămas `N`.

**Încearcă tu (8 min)**  
- [ ] Pui nava în alt loc și verifici că desenul tot nu o arată  
- [ ] Scoți `if` din `arata` și vezi `N` pe hartă  
- [ ] Afișezi `harta[0][0]`: este punct, nu `N`  

### Exemplul 3 — Ratarea se vede, nava nu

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

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';

    int randul = 1;
    int coloana = 1;
    if (harta[randul - 1][coloana - 1] == 'N') {
        harta[randul - 1][coloana - 1] = 'X';
        cout << "Lovit!" << endl;
    } else {
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    arata(harta);
    cout << harta[1][2] << endl;
    return 0;
}
```

**Ieșire:**
```
Rata!
  1 2 3 4 5
1 o . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
N
```

`o` se desenează, pentru că nu este `N`. Nava nu apare pe rândul 2. Ultimul `N` dovedește că este tot în memorie. Întrebarea `== 'N'` se uită la hartă, nu la ce a desenat `arata`.

**Încearcă tu (8 min)**  
- [ ] Tragi pe rândul 5, coloana 5  
- [ ] Verifici că `harta[1][2]` rămâne `N`  
- [ ] Spui de ce `o` se vede, iar `N` nu  

### Exemplul 4 — Lovitura nu se mai ascunde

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

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';

    int randul = 2;
    int coloana = 3;
    if (harta[randul - 1][coloana - 1] == 'N') {
        harta[randul - 1][coloana - 1] = 'X';
        cout << "Lovit!" << endl;
    } else {
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    arata(harta);
    cout << harta[1][2] << endl;
    return 0;
}
```

**Ieșire:**
```
Lovit!
  1 2 3 4 5
1 . . . . .
2 . . X . .
3 . . . . .
4 . . . . .
5 . . . . .
X
```

Căsuța nu mai este `N`, este `X`. `arata` ascunde doar `N`, deci `X` rămâne pe hartă. Ultimul rând confirmă memoria: tot `X`, nu `N`.

**Încearcă tu (8 min)**  
- [ ] Tragi lângă navă și vezi că `X` nu apare  
- [ ] Pui `arata` și înainte de tragere: harta pare goală  
- [ ] Spui ce caracter ascunde `arata` și ce caractere lasă vizibile  

### Exemplul 5 — Secretul scapă dacă afișezi rândul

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
    cout << harta[1] << endl;
    return 0;
}
```

**Ieșire:**
```
..N..
```

`cout << harta[1]` tipărește textul din memorie, cu `N` la vedere. Jocul nu are voie să facă asta. Singura afișare a hărții este `arata`. Acolo `N` devine punct.

**Încearcă tu (6 min)**  
- [ ] Afișezi `harta[0]` și spui de ce nu vezi nava  
- [ ] Muți nava pe rândul 4 și afișezi din greșeală `harta[3]`  
- [ ] Înlocuiești acest `cout` cu ideea din `arata`: `N` devine punct  

### Exemplul 6 — Nava ascunsă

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

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';
    arata(harta);

    int randul;
    int coloana;
    cout << "Rand: ";
    if (!(cin >> randul)) {
        cin.clear();
        cin.ignore(1000, '\n');
        cout << "Scrie un numar." << endl;
        return 0;
    }
    cout << "Coloana: ";
    if (!(cin >> coloana)) {
        cin.clear();
        cin.ignore(1000, '\n');
        cout << "Scrie un numar." << endl;
        return 0;
    }
    if (randul < 1 || randul > 5 || coloana < 1 || coloana > 5) {
        cout << "Alege intre 1 si 5." << endl;
        return 0;
    }

    if (harta[randul - 1][coloana - 1] == 'N') {
        harta[randul - 1][coloana - 1] = 'X';
        cout << "Lovit!" << endl;
    } else {
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    arata(harta);
    return 0;
}
```

**Rulare** (tastezi `2`, apoi `3`):
```
  1 2 3 4 5
1 . . . . .
2 . . . . .
3 . . . . .
4 . . . . .
5 . . . . .
Rand: 2
Coloana: 3
Lovit!
  1 2 3 4 5
1 . . . . .
2 . . X . .
3 . . . . .
4 . . . . .
5 . . . . .
```

Înainte de tragere, rândul 2 arată gol. `N` este tot în `harta[1][2]`, de aceea `2` și `3` lovesc. Tragerea `1` și `1` pune `o` și lasă restul hărții plin de puncte. `9` și literele nu schimbă harta.

**Încearcă tu (12 min)**  
- [ ] La prima hartă nu vezi `N`  
- [ ] `2` și `3` dau `X`  
- [ ] `1` și `1` dau `o`, fără să arate nava  

---

## De făcut azi — „Nava ascunsă”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `arata` desenează `N` ca punct. În memorie, nava rămâne pe rândul 2, coloana 3 |
| **Complet** | Minim + o tragere. `Lovit!` arată `X`. `Rata!` arată `o`. Desenul nu folosește `cout << harta[i]` |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Prima hartă nu conține `N`  
- [ ] `harta[1][2]` este `N` înainte de lovitură  
- [ ] (Complet) După `2` și `3`, pe hartă este `X`  
- [ ] (Complet) O ratare nu dezvăluie nava  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L2.cpp`

---

## Bonus ★★★ — Provocare: Cauți nava ascunsă
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași hartă.*

Întrebi până lovești. `N` nu apare niciodată în desen. O căsuță cu `X` sau `o` spune `Deja ai tras.` Nava rămâne pe rândul 2, coloana 3.

- [ ] Prima hartă este numai puncte  
- [ ] `Rata!` lasă `o` și mai întreabă o dată  
- [ ] Aceeași căsuță, a doua oară, spune `Deja ai tras.`  
- [ ] `Lovit!` pune `X` și oprește jocul  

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

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[1][2] = 'N';

    while (true) {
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
            cout << "Lovit!" << endl;
            arata(harta);
            break;
        }
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Rata!" << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `1` `1`, apoi iar `1` `1`, apoi `2` `3`):
```
Rand: 1
Coloana: 1
Rata!
Rand: 1
Coloana: 1
Deja ai tras.
Rand: 2
Coloana: 3
Lovit!
```

Între întrebări, harta se afișează. Înainte de lovitură nu vezi `N`. După `Lovit!`, pe rândul 2 stă `X`.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `N` apare pe hartă | `arata` tipărește căsuța direct | `if (c == 'N') c = '.';` |
| `N` apare într-un rând | `cout << harta[1]` | Desenezi doar cu `arata` |
| Lovitura spune `Rata!` | Compari desenul, nu memoria | `harta[randul - 1][coloana - 1] == 'N'` |
| După `Lovit!` căsuța e tot punct | Ai lăsat `N` și te bazezi pe desen | Pui `X` în `main` |
| `o` dispare la desen | Ascunzi și alte litere, nu doar `N` | `if` se uită numai la `N` |
| Literele blochează jocul | `cin >>` a eșuat | `cin.clear();` și `cin.ignore(1000, '\n');` |

---

## Recapitulare pe scurt
- `N` stă în memorie. `arata` îl desenează ca punct.  
- `X` și `o` rămân vizibile.  
- `cout << harta[i]` strică secretul.  
- Întrebarea de lovitură citește memoria.  
- Schimbarea din `arata` nu șterge nava din `main`.  
- Bonusul caută nava fără să o arate, până la `Lovit!`.  

---

## Quiz scurt
- Unde este nava când harta desenată e plină de puncte?  
- De ce `cout << harta[1]` nu e bun în joc?  
- Ce caractere ascunde `arata` și ce caractere lasă?  
- Cum rămâne `N` în `main` dacă `arata` îl schimbă în punct?  
- Ce se vede pe hartă după `Lovit!`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Mută nava pe rândul 4, coloana 1. Harta desenată rămâne goală până o lovești.  
3. Ratează de două ori, trage încă o dată în prima căsuță, apoi lovește.  
4. Salvează tot ca `Tema_M5L2_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Memorie și desen**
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
    cout << harta[1] << endl;
    string vazut = harta[1];
    for (int j = 0; j < (int)vazut.size(); j++) {
        if (vazut[j] == 'N') {
            vazut[j] = '.';
        }
    }
    cout << vazut << endl;
    return 0;
}
```
```
..N..
.....
```

**Acasă 2 — Desenul tace, memoria vorbește**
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
    char c = harta[1][2];
    if (c == 'N') {
        c = '.';
    }
    cout << c << endl;
    cout << harta[1][2] << endl;
    return 0;
}
```
```
.
N
```

**Acasă 3 — Ratarea nu mută nava**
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
    harta[0][0] = 'o';
    cout << harta[0][0] << endl;
    cout << harta[1][2] << endl;
    return 0;
}
```
```
o
N
```

**Acasă 4 — X rămâne vizibil**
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
    harta[1][2] = 'X';
    char c = harta[1][2];
    if (c == 'N') {
        c = '.';
    }
    cout << c << endl;
    return 0;
}
```
```
X
```

---

## Ce urmează — Lecția 3
Ai o singură navă, ascunsă. Data viitoare sunt două, tot ascunse. Jocul se termină când le-ai lovit pe amândouă.
