# LECȚIA 4 — Calculatorul trage
### O căsuță la întâmplare, pe aceeași hartă
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Flota ta are tot două nave ascunse. După tragerea ta, calculatorul alege un rând și o coloană cu `rand`. Cu `srand(1)`, prima lui alegere este mereu rândul 3, coloana 5. Așa putem verifica jocul.  
> Fișierul programului: `Prenume_Nume_M5L4.cpp`  
> Fișier nou. Cele două nave din L3 rămân salvate.

---

## Ce facem azi
La final tu tragi o dată, apoi calculatorul trage o dată într-o căsuță liberă. Dacă nimerește `N`, pune `X` și spune `Calculatorul: Lovit!`. Dacă nimerește un punct, pune `o` și spune `Calculatorul: Rata!`. `N` rămâne ascuns în desen.

Nu jucăm până la capăt. Azi este un schimb: tu, apoi calculatorul.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | O căsuță la întâmplare, mereu aceeași la început (**Exemplele 1–2**) |
| 25–50 | Calculatorul marchează harta (**Exemplele 3–4**) |
| 50–70 | Sare peste căsuța deja folosită (**Exemplul 5**) |
| 70–115 | Proiectul: Calculatorul trage + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `#include <cstdlib>` | Aduce `rand` și `srand` | lângă `iostream` |
| `srand(1);` | Pornește șirul. Se cheamă o singură dată, în `main` | înainte de prima tragere |
| `rand() % 5 + 1` | Un număr de la 1 la 5 | rândul sau coloana |
| `while (loc == 'X' \|\| loc == 'o')` | Mai alege o dată, dacă acolo s-a tras | căsuța folosită rămâne cum era |
| `Calculatorul: Rata!` | A pus `o` | `Calculatorul: Lovit!` când a pus `X` |

Prima pereche după `srand(1)` este rândul 3 și coloana 5. A doua pereche este rândul 4 și coloana 4. Ele nu sunt lângă nave. Navele rămân pe rândul 2 coloana 3 și pe rândul 4 coloana 5.

---

## Pas cu pas

### Exemplul 1 — Prima alegere

```cpp
#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    srand(1);
    int randul = rand() % 5 + 1;
    int coloana = rand() % 5 + 1;
    cout << randul << endl;
    cout << coloana << endl;
    return 0;
}
```

**Ieșire:**
```
3
5
```

`srand(1)` face ca acest program să aleagă mereu 3 și 5 la prima pereche. `rand() % 5` dă un rest de la 0 la 4. `+ 1` îl urcă între 1 și 5, exact numerele de pe hartă. `srand` stă o singură dată. Dacă îl chemi din nou cu 1, șirul o ia de la capăt.

**Încearcă tu (8 min)**  
- [ ] Rulezi de două ori și vezi aceiași 3 și 5  
- [ ] Schimbi `srand(1)` în `srand(2)` și notezi noua pereche  
- [ ] Scoți `+ 1` și spui ce număr mai mic poate apărea  

### Exemplul 2 — A doua tragere e alta

```cpp
#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    srand(1);
    cout << rand() % 5 + 1 << " ";
    cout << rand() % 5 + 1 << endl;
    cout << rand() % 5 + 1 << " ";
    cout << rand() % 5 + 1 << endl;
    return 0;
}
```

**Ieșire:**
```
3 5
4 4
```

Prima linie este prima tragere. A doua linie este următoarea. Calculatorul nu rămâne pe aceeași căsuță, pentru că fiecare `rand` înaintează în șir. Ambele numere sunt între 1 și 5.

**Încearcă tu (6 min)**  
- [ ] Mai afișezi o a treia pereche  
- [ ] Muți `srand(1)` între cele două linii și vezi că 3 și 5 se repetă  
- [ ] Spui de ce `srand` nu stă în buclă  

### Exemplul 3 — Pune semnul pe hartă

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    srand(1);
    int randul = rand() % 5 + 1;
    int coloana = rand() % 5 + 1;
    harta[randul - 1][coloana - 1] = 'o';
    cout << harta[2] << endl;
    return 0;
}
```

**Ieșire:**
```
....o
```

Rândul 3 este `harta[2]`. Coloana 5 este ultima literă. `o` înseamnă că acolo nu era navă. Încă nu avem nave în acest exemplu: toată harta era puncte, deci prima tragere ratează.

**Încearcă tu (8 min)**  
- [ ] Afișezi și numărul rândului și al coloanei, nu doar rândul  
- [ ] Pui un `N` chiar pe `harta[2][4]` înainte de tragere și schimbi semnul în `X` dacă găsești nava  
- [ ] Spui de ce semnul se scrie în `harta`, nu într-o copie  

### Exemplul 4 — Navele rămân două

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
    srand(1);
    int randul = rand() % 5 + 1;
    int coloana = rand() % 5 + 1;
    if (harta[randul - 1][coloana - 1] == 'N') {
        harta[randul - 1][coloana - 1] = 'X';
        cout << "Calculatorul: Lovit!" << endl;
    } else {
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Calculatorul: Rata!" << endl;
    }
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Ieșire:**
```
Calculatorul: Rata!
2
```

Rândul 3, coloana 5 nu este una dintre nave. Flota rămâne 2. Mesajul calculatorului este separat de mesajul tău. `cateNave` se uită doar la `N`.

**Încearcă tu (8 min)**  
- [ ] Muți o navă pe rândul 3, coloana 5 și citești `Lovit!`  
- [ ] Afișezi `cateNave` și înainte de tragere  
- [ ] Spui de ce `o` nu scade flota  

### Exemplul 5 — Căsuța folosită se sare

```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    harta[2][4] = 'o';
    srand(1);
    int randul;
    int coloana;
    char loc;
    do {
        randul = rand() % 5 + 1;
        coloana = rand() % 5 + 1;
        loc = harta[randul - 1][coloana - 1];
    } while (loc == 'X' || loc == 'o');
    cout << randul << endl;
    cout << coloana << endl;
    return 0;
}
```

**Ieșire:**
```
4
4
```

Prima pereche ar fi fost 3 și 5. Acolo este deja `o`, deci bucla mai cere o pereche. A doua este 4 și 4, o căsuță liberă. Fără `while`, calculatorul ar fi tras din nou în același `o` și harta nu s-ar fi schimbat.

**Încearcă tu (8 min)**  
- [ ] Ștergi `o` de pe rândul 3 și vezi că ies 3 și 5  
- [ ] Pui `X` în loc de `o` și verifici că tot sare  
- [ ] Spui de ce bucla se uită și la `X`, și la `o`  

### Exemplul 6 — Calculatorul trage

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
    char loc = harta[randul - 1][coloana - 1];
    if (loc == 'N') {
        harta[randul - 1][coloana - 1] = 'X';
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
    } else {
        harta[randul - 1][coloana - 1] = 'o';
        cout << "Calculatorul: Rata!" << endl;
    }
    arata(harta);
    cout << cateNave(harta) << endl;
    return 0;
}
```

**Rulare** (tastezi `2`, apoi `3`):
```
Rand: 2
Coloana: 3
Mai ai o nava.
Calculatorul trage la 3 5
Calculatorul: Rata!
1
```

Harta de dinaintea tragerii este numai puncte. Tu lovești nava de pe rândul 2. Calculatorul ratează pe rândul 3, coloana 5. Rămâne o navă, cea de pe rândul 4. Pe desenul final se văd `X` și `o`, nu `N`. Dacă tu tragi chiar la 3 și 5, calculatorul sare la 4 și 4, pentru că 3 și 5 sunt deja folosite.

**Încearcă tu (12 min)**  
- [ ] Tragi `4` și `5` și vezi că a mai rămas nava de pe rândul 2  
- [ ] Tragi `1` și `1`: mesajul tău este `Rata!`, iar calculatorul tot ajunge la 3 și 5  
- [ ] Tragi `3` și `5` și citești noua lui căsuță, 4 și 4  

---

## De făcut azi — „Calculatorul trage”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `srand(1)` o singură dată și o căsuță aleasă cu `rand() % 5 + 1`, marcată pe hartă |
| **Complet** | Minim + tragerea ta, apoi a calculatorului. El sare peste `X` și `o`. Navele rămân ascunse în desen |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <cstdlib>`  
- [ ] `srand(1)` este chemat o singură dată  
- [ ] (Complet) După `2` și `3`, calculatorul spune rândul 3 și coloana 5  
- [ ] (Complet) Numărul de nave de la final este 1  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L4.cpp`

---

## Bonus ★★★ — Provocare: Trage până scufundă
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași flotă.*

Calculatorul trage singur, fără să mai întrebe. La fiecare pas alege o căsuță liberă. Se oprește când `cateNave` este 0. La sfârșit spui câte trageri a folosit.

- [ ] `srand(1)` rămâne o singură dată, înainte de buclă  
- [ ] Nu trage de două ori în aceeași căsuță  
- [ ] Ambele nave ajung `X`  
- [ ] Cu acest șir, numărul de trageri este 20  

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
    srand(1);
    int trageri = 0;
    while (cateNave(harta) > 0) {
        int randul;
        int coloana;
        char loc;
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
        } else {
            harta[randul - 1][coloana - 1] = 'o';
        }
        trageri = trageri + 1;
    }
    cout << "Flota e scufundata." << endl;
    cout << trageri << endl;
    return 0;
}
```

**Ieșire:**
```
Flota e scufundata.
20
```

A lovit nava de pe rândul 4 la tragerea 5 și nava de pe rândul 2 la tragerea 20. Între ele a ratat căsuțe goale. În proiectul tău, tu tragi și tu. Bonusul arată doar câte trageri îi trebuie calculatorului, singur, cu `srand(1)`.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| La fiecare rulare, prima căsuță e alta | `srand` primește alt număr sau lipsește | `srand(1);` o dată, la început |
| Iese 0 sau 6 | Ai uitat `+ 1` sau ai scris `% 6` | `rand() % 5 + 1` |
| Calculatorul nu schimbă harta | A nimerit `X` sau `o` și nu a mai ales | `while` până găsește punct sau `N` |
| Flota scade la ratare | Ai numărat și `o` | `cateNave` numără doar `N` |
| `N` apare pe hartă | `arata` nu înlocuiește litera | `if (c == 'N') c = '.';` |
| `srand` e în buclă | Șirul o ia de la capăt la fiecare tragere | O singură chemare, înainte de bucle |

---

## Recapitulare pe scurt
- `srand(1)` pornește un șir pe care îl putem verifica.  
- `rand() % 5 + 1` este un rând sau o coloană.  
- Cu acest șir, prima căsuță este rândul 3, coloana 5.  
- Calculatorul sare peste `X` și `o`.  
- `N` lovit devine `X`. Punctul lovit devine `o`.  
- Bonusul îl lasă să tragă singur până nu mai rămâne nicio navă: 20 de trageri.  

---

## Quiz scurt
- De ce `srand(1)` stă o singură dată?  
- Ce numere poate da `rand() % 5 + 1`?  
- Care este prima căsuță a calculatorului?  
- De ce mai alege o dată când găsește `o`?  
- Câte trageri îi trebuie, singur, ca să scufunde ambele nave?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Trage tu pe rândul 4, coloana 5, și uită-te unde trage calculatorul.  
3. Rulează bonusul și verifică numărul 20.  
4. Salvează tot ca `Tema_M5L4_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Prima pereche**
```cpp
#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    srand(1);
    cout << rand() % 5 + 1 << endl;
    cout << rand() % 5 + 1 << endl;
    return 0;
}
```
```
3
5
```

**Acasă 2 — Semnul de pe rândul 3**
```cpp
#include <iostream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    srand(1);
    int randul = rand() % 5 + 1;
    int coloana = rand() % 5 + 1;
    harta[randul - 1][coloana - 1] = 'o';
    cout << harta[2] << endl;
    return 0;
}
```
```
....o
```

**Acasă 3 — Flota nu scade**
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
    srand(1);
    int randul = rand() % 5 + 1;
    int coloana = rand() % 5 + 1;
    harta[randul - 1][coloana - 1] = 'o';
    cout << cateNave(harta) << endl;
    return 0;
}
```
```
2
```

**Acasă 4 — Douăzeci de trageri**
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
    srand(1);
    int trageri = 0;
    while (cateNave(harta) > 0) {
        int randul;
        int coloana;
        char loc;
        do {
            randul = rand() % 5 + 1;
            coloana = rand() % 5 + 1;
            loc = harta[randul - 1][coloana - 1];
        } while (loc == 'X' || loc == 'o');
        if (loc == 'N') {
            harta[randul - 1][coloana - 1] = 'X';
        } else {
            harta[randul - 1][coloana - 1] = 'o';
        }
        trageri = trageri + 1;
    }
    cout << trageri << endl;
    return 0;
}
```
```
20
```

---

## Ce urmează — Lecția 5
Azi schimbați o singură dată. Data viitoare trageți pe rând, tu și calculatorul, până când flota ta nu mai are nave. Poți să le lovești tu înaintea lui.
