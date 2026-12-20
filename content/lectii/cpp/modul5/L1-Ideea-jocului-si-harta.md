# LECȚIA 1 — Harta spațială
### O grilă de cinci pe cinci și prima navă
**Modulul 5 · Bătălia spațială · 2 ore**  
**Code Maker Club · RPG Creator**

> Bătălia spațială se joacă pe o hartă de cinci rânduri și cinci coloane. Azi o desenezi, pui o navă și tragi o dată. Nava se vede, ca să înțelegi harta. De la lecția următoare se ascunde.  
> Fișierul programului: `Prenume_Nume_M5L1.cpp`  
> Fișier nou. Jurnalul secret din Modulul 4 rămâne salvat.

---

## Ce facem azi
La final harta are 25 de puncte. Nava este litera `N`, pe rândul 2 și coloana 3. Alegi un rând și o coloană. Dacă nimerești nava, punctul devine `X` și apare `Lovit!`. Dacă nu, devine `o` și apare `Rata!`.

Nu trage calculatorul și nu punem mai multe nave. Azi este harta ta și o singură tragere.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Un rând, apoi toată harta (**Exemplele 1–2**) |
| 20–45 | Nava și căsuța ei (**Exemplele 3–4**) |
| 45–70 | O tragere scrisă în cod (**Exemplul 5**) |
| 70–115 | Proiectul: Harta spațială + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `harta.push_back(".....");` | Un rând cu cinci locuri goale | de cinci ori, harta are cinci rânduri |
| `harta[1][2]` | Rândul 2, coloana 3. În memorie, numărătoarea pornește de la 0 | `harta[1][2] = 'N';` |
| `void arata(vector<string> harta)` | Desenează harta. Primește o copie | `arata(harta);` |
| `harta[randul - 1][coloana - 1] = 'X';` | Pune rezultatul tragerii. Se face în `main` | `X` lovit, `o` ratat |
| `if (randul < 1 \|\| randul > 5)` | Rândul nu este pe hartă | `Alege intre 1 si 5.` |

`arata` doar desenează. Dacă schimbi harta în interiorul ei, copia dispare la ieșire. Tragerea stă în `main`.

---

## Pas cu pas

### Exemplul 1 — Un rând din spațiu

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string rand = ".....";
    for (int j = 0; j < (int)rand.size(); j++) {
        cout << rand[j] << " ";
    }
    cout << endl;
    return 0;
}
```

**Ieșire:**
```
. . . . . 
```

Cinci puncte, cu un spațiu între ele. Fiecare punct este o căsuță. `rand[0]` este prima. `rand[4]` este a cincea.

**Încearcă tu (6 min)**  
- [ ] Schimbi al treilea punct în `N` și rulezi  
- [ ] Pui patru puncte și numeri căsuțele  
- [ ] Spui ce căsuță este `rand[0]`  

### Exemplul 2 — Harta întreagă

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
            cout << " " << harta[i][j];
        }
        cout << endl;
    }
}

int main() {
    vector<string> harta;
    for (int i = 0; i < 5; i++) {
        harta.push_back(".....");
    }
    arata(harta);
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
```

Sus sunt coloanele, de la 1 la 5. În stânga sunt rândurile. În memorie, primul rând este `harta[0]`, iar pe ecran el poartă numărul 1. De aceea afișarea folosește `i + 1`.

**Încearcă tu (8 min)**  
- [ ] Numeri căsuțele: cinci rânduri a câte cinci fac 25  
- [ ] Schimbi un rând în `*****` înainte de `arata`  
- [ ] Mai chemi o dată `arata` și vezi aceeași hartă  

### Exemplul 3 — Nava pe rândul 2, coloana 3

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
            cout << " " << harta[i][j];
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
    return 0;
}
```

**Ieșire:**
```
  1 2 3 4 5
1 . . . . .
2 . . N . .
3 . . . . .
4 . . . . .
5 . . . . .
```

Rândul 2 este `harta[1]`, pentru că numărătoarea din memorie pornește de la 0. Coloana 3 este poziția 2 din acel rând. `N` este nava. Un punct rămâne loc gol.

**Încearcă tu (8 min)**  
- [ ] Muți nava pe rândul 1, coloana 1: `harta[0][0]`  
- [ ] Pui o a doua navă pe rândul 5, coloana 5  
- [ ] Spui de ce rândul 2 nu este `harta[2]`  

### Exemplul 4 — Ce este în căsuță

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

    if (harta[1][2] == 'N') {
        cout << "Aici e nava." << endl;
    } else {
        cout << "Gol." << endl;
    }
    if (harta[0][0] == 'N') {
        cout << "Aici e nava." << endl;
    } else {
        cout << "Gol." << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Aici e nava.
Gol.
```

Întâi te uiți în căsuță, apoi decizi. Rândul 2, coloana 3, are `N`. Colțul din stânga sus este gol. Tragerea de mai târziu folosește aceeași întrebare.

**Încearcă tu (6 min)**  
- [ ] Verifici rândul 5, coloana 5, înainte să pui ceva acolo  
- [ ] Muți `N` în colț și rulezi din nou  
- [ ] Spui ce caracter compari: `N`, nu cuvântul `nava`  

### Exemplul 5 — O tragere scrisă în cod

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
            cout << " " << harta[i][j];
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
    return 0;
}
```

**Ieșire:**
```
Rata!
  1 2 3 4 5
1 o . . . .
2 . . N . .
3 . . . . .
4 . . . . .
5 . . . . .
```

Tragerea este pe rândul 1, coloana 1. Acolo nu era navă, deci apare `o` și `Rata!`. Nava de pe rândul 2 rămâne. Dacă `randul` și `coloana` erau 2 și 3, mesajul era `Lovit!`, iar `N` devenea `X`. Schimbarea stă în `main`. `arata` primește copia de după schimbare.

**Încearcă tu (8 min)**  
- [ ] Schimbi tragerea în rândul 2, coloana 3 și citești `Lovit!`  
- [ ] Lași nava pe loc și tragi lângă ea  
- [ ] Spui de ce `arata` este chemată după schimbare, nu înainte  

### Exemplul 6 — Harta spațială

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
            cout << " " << harta[i][j];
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
2 . . N . .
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

Nava era vizibilă, iar tragerea a înlocuit `N` cu `X`. Un rând `9` oprește programul cu `Alege intre 1 si 5.` și nu schimbă harta. Literele în loc de număr afișează `Scrie un numar.` Tragerea de pe rândul 1, coloana 1, lasă `o` și nava pe loc.

**Încearcă tu (12 min)**  
- [ ] Tragerea 2 și 3 dă `Lovit!` și `X`  
- [ ] Tragerea 1 și 1 dă `Rata!` și `o`  
- [ ] Scrii `9` și `abc` și vezi că harta nu se strică  

---

## De făcut azi — „Harta spațială”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Cinci rânduri de câte cinci puncte, desenate de `arata`, și o navă `N` pe rândul 2, coloana 3 |
| **Complet** | Minim + un rând și o coloană citite. `Lovit!` pune `X`. `Rata!` pune `o`. În afara hărții, programul se oprește fără să scrie în hartă |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <vector>` și `#include <string>`  
- [ ] Rândul 2, coloana 3 este `harta[1][2]`, nu `harta[2][3]`  
- [ ] (Complet) `X` și `o` sunt puse în `main`  
- [ ] (Complet) `9` și literele nu modifică harta  
- [ ] Fișierul programului se numește `Prenume_Nume_M5L1.cpp`

---

## Bonus ★★★ — Provocare: Tragi până lovești
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași hartă.*

După fiecare ratare, harta se arată din nou și programul mai întreabă o dată. Bucla se oprește la `Lovit!`. Nava rămâne pe rândul 2, coloana 3. O căsuță deja lovită sau deja ratată spune `Deja ai tras.` și nu se schimbă.

- [ ] `Rata!` nu închide programul  
- [ ] `Lovit!` îl închide  
- [ ] A doua tragere în aceeași căsuță spune `Deja ai tras.`  
- [ ] Nava nu se mută  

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
            cout << " " << harta[i][j];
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

Între întrebări, harta se afișează din nou. Prima tragere pune `o`. A doua, în același loc, nu schimbă nimic. A treia înlocuiește `N` cu `X` și jocul se oprește.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Nava apare pe rândul 3 | Ai scris `harta[2]` pentru rândul 2 | Rândul 2 este `harta[1]` |
| Harta rămâne cu `N` după `Lovit!` | Ai schimbat copia din `arata` | `harta[randul - 1][coloana - 1] = 'X';` stă în `main` |
| Programul se oprește la prima ratare | Lipsește bucla | Bonusul repetă până la `Lovit!` |
| `9` scrie într-o căsuță care nu există | Nu ai verificat limitele | `randul` și `coloana` sunt între 1 și 5 |
| Literele blochează programul | `cin >>` a eșuat | `cin.clear();` și `cin.ignore(1000, '\n');` |
| Toată harta devine o singură linie | Lipsește `endl` după rând | `cout << endl;` la sfârșitul fiecărui rând |

---

## Recapitulare pe scurt
- Harta are cinci rânduri, fiecare cu cinci căsuțe.  
- Pe ecran numeri de la 1. În memorie, prima căsuță este 0.  
- `N` este nava, `X` este lovitură, `o` este ratare.  
- `arata` desenează o copie. Tragerea se scrie în `main`.  
- În afara hărții nu se scrie nimic.  
- Bonusul întreabă din nou până când nava este lovită.  

---

## Quiz scurt
- Câte căsuțe are harta?  
- De ce rândul 2 este `harta[1][2]` când nava stă pe coloana 3?  
- Ce apare pe hartă la `Lovit!` și ce apare la `Rata!`?  
- De ce schimbarea făcută în `arata` nu rămâne?  
- Ce face programul dacă rândul este 9?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Mută nava pe rândul 4, coloana 1, și lovește-o dintr-o tragere.  
3. Ratează de două ori, apoi lovește, cu bonusul.  
4. Salvează tot ca `Tema_M5L1_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Un rând**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string rand = ".....";
    for (int j = 0; j < (int)rand.size(); j++) {
        cout << rand[j] << " ";
    }
    cout << endl;
    return 0;
}
```
```
. . . . . 
```

**Acasă 2 — Harta goală**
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
    cout << harta.size() << endl;
    cout << harta[0] << endl;
    return 0;
}
```
```
5
.....
```

**Acasă 3 — Unde este nava**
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
    cout << harta[1][2] << endl;
    return 0;
}
```
```
N
```

**Acasă 4 — Lovitură în cod**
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
    cout << "Lovit!" << endl;
    cout << harta[1] << endl;
    return 0;
}
```
```
Lovit!
..X..
```

---

## Ce urmează — Lecția 2
Azi nava se vede înainte de tragere. Data viitoare harta arată doar puncte. `N` rămâne în memorie, dar `arata` îl desenează ca punct, până când îl lovești.
