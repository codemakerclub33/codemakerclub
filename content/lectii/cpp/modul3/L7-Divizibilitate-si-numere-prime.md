# LECȚIA 7 — Verificator de numere prime
### Divizori și numere care se împart doar la 1 și la ele
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Un număr este prim dacă are exact doi divizori: 1 și el însuși. `2`, `3` și `7` sunt prime. `1` nu este, pentru că are un singur divizor. `9` nu este, pentru că se împarte și la 3.  
> Fișier: `Prenume_Nume_M3L7.cpp`  
> Fișier nou. Cifrele din L6 rămân salvate.

---

## Ce facem azi
La final știi că `n % d` este 0 când `d` îl împarte pe `n`. Scrii o funcție care returnează da sau nu: este prim. `1`, `0` și numerele negative nu sunt prime. Te oprești la primul divizor găsit, nu verifici până la `n`.

Nu căutăm toți factorii primi și nu calculăm cel mai mare divizor comun. Azi ajunge întrebarea: prim sau nu.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L6 și restul zero (**Exemplul 1**) |
| 15–40 | Toți divizorii și câți sunt (**Exemplele 2–3**) |
| 40–70 | Funcția `estePrim` (**Exemplele 4–5**) |
| 70–115 | Proiectul: Verificatorul + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `n % d == 0` | `d` este divizor al lui `n` | `12 % 3` este 0, deci 3 îl împarte pe 12 |
| `for (d = 1; d <= n; d++)` | Încearcă fiecare candidat, de la 1 la `n` | la divizorii lui 6 |
| `if (n < 2) return false;` | `0`, `1` și numerele negative nu sunt prime | înainte de buclă |
| `d <= n / 2` | Un divizor mai mare decât jumătate nu mai există, în afară de `n` însuși | la `estePrim` |

`2` este singurul număr prim par. Orice alt par se împarte la `2`.

---

## Pas cu pas

### Exemplul 1 — Se împarte sau nu

```cpp
#include <iostream>
using namespace std;

bool divide(int n, int d) {
    return n % d == 0;
}

int main() {
    cout << divide(12, 3) << endl;
    cout << divide(12, 5) << endl;
    return 0;
}
```

**Ieșire:**
```
1
0
```

`1` înseamnă da: 3 este divizor al lui 12. `0` înseamnă nu: 12 împărțit la 5 lasă rest 2. Nu chema funcția cu `d` egal cu 0. Împărțirea la 0 nu are sens, iar programul se oprește cu eroare.

**Încearcă tu (8 min)**  
- [ ] Testezi `divide(12, 4)` și `divide(12, 7)`  
- [ ] Testezi `divide(7, 1)` și `divide(7, 7)`  
- [ ] Spui ce rest are `12 % 5`  

### Exemplul 2 — Toți divizorii

```cpp
#include <iostream>
using namespace std;

void divizori(int n) {
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) {
            cout << d << " ";
        }
    }
    cout << endl;
}

int main() {
    divizori(6);
    divizori(7);
    return 0;
}
```

**Ieșire:**
```
1 2 3 6
1 7
```

`6` se împarte la 1, 2, 3 și 6. `7` se împarte doar la 1 și la 7. Funcția afișează o listă, de aceea este `void`: nu returnează un singur număr.

**Încearcă tu (8 min)**  
- [ ] Afișezi divizorii lui `12` și ai lui `1`  
- [ ] Afișezi divizorii lui `9`  
- [ ] Numeri în program câți divizori are `10` și verifici pe ecran  

### Exemplul 3 — Câți divizori sunt

```cpp
#include <iostream>
using namespace std;

int catiDivizori(int n) {
    int cate = 0;
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) {
            cate = cate + 1;
        }
    }
    return cate;
}

int main() {
    cout << catiDivizori(6) << endl;
    cout << catiDivizori(7) << endl;
    cout << catiDivizori(1) << endl;
    return 0;
}
```

**Ieșire:**
```
4
2
1
```

`6` are patru divizori. `7` are doi. `1` are unul singur: pe el însuși. Un număr prim are **exact doi** divizori. De aceea `1` nu este prim.

**Încearcă tu (8 min)**  
- [ ] Afișezi câți divizori au `10`, `9` și `2`  
- [ ] Spui care dintre ei are exact doi divizori  
- [ ] Salvezi `catiDivizori(8)` într-o variabilă  

### Exemplul 4 — Prim, după numărul de divizori

```cpp
#include <iostream>
using namespace std;

int catiDivizori(int n) {
    int cate = 0;
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) {
            cate = cate + 1;
        }
    }
    return cate;
}

bool estePrim(int n) {
    return catiDivizori(n) == 2;
}

int main() {
    cout << estePrim(7) << endl;
    cout << estePrim(9) << endl;
    cout << estePrim(1) << endl;
    return 0;
}
```

**Ieșire:**
```
1
0
0
```

`7` este prim. `9` are divizorii 1, 3 și 9, deci trei, nu doi. `1` are un singur divizor. Funcția de aici nu primește bine numerele negative: bucla `d <= n` nu pornește, iar `catiDivizori` dă 0. O reparăm în exemplul următor.

**Încearcă tu (8 min)**  
- [ ] Testezi `estePrim(2)`, `estePrim(4)` și `estePrim(11)`  
- [ ] Pui apelul într-un `if` și afișezi „prim” sau „nu”  
- [ ] Spui câți divizori are `9`  

### Exemplul 5 — Te oprești la primul divizor

Nu ai nevoie să numeri până la `n`. Dacă găsești un divizor între `2` și `n / 2`, numărul nu este prim. `n` însuși nu îl mai verifici: orice număr se împarte la el.

```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    cout << estePrim(2) << endl;
    cout << estePrim(9) << endl;
    cout << estePrim(1) << endl;
    cout << estePrim(0) << endl;
    return 0;
}
```

**Ieșire:**
```
1
0
0
0
```

La `2`, `n / 2` este 1. Bucla `d <= 1` nu pornește, deci `2` este prim. La `9`, `d` ajunge la 3, restul este 0 și funcția iese. `1` și `0` cad în `n < 2`. Aceeași regulă îi prinde și pe cei negativi.

**Încearcă tu (10 min)**  
- [ ] Testezi `17`, `15` și `25`  
- [ ] Afișezi numerele prime de la 1 la 20, cu o buclă care cheamă `estePrim`  
- [ ] Spui de ce `4` iese din funcție la `d = 2`  

### Exemplul 6 — Verificator de numere prime (proiectul orei)

```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    int n;
    cout << "n = ";
    cin >> n;

    if (estePrim(n)) {
        cout << n << " este prim." << endl;
    } else {
        cout << n << " nu este prim." << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `7`):
```
n = 7
7 este prim.
```

**Rulare** (tastezi `1`):
```
n = 1
1 nu este prim.
```

**Rulare** (tastezi `9`):
```
n = 9
9 nu este prim.
```

`main` nu mai caută divizori. Doar întreabă funcția și scrie mesajul.

**Încearcă tu (15 min)**  
- [ ] Testezi `2`, `7`, `9`, `1` și `15`  
- [ ] Testezi `0` și un număr negativ  
- [ ] Afișezi toate numerele prime de la 1 la 30, într-o buclă, după ce ai citit un singur `n`  

---

## De făcut azi — „Verificator de numere prime”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `estePrim` returnează da sau nu. `2` și `7` sunt prime. `9` și `1` nu sunt. `main` citește `n` și afișează mesajul |
| **Complet** | Minim + `n < 2` returnează fals, iar bucla se oprește la `n / 2` și iese la primul divizor, cu `return false` |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `2` și `7` sunt prime  
- [ ] `9`, `4` și `1` nu sunt prime  
- [ ] `0` și un număr negativ nu sunt prime  
- [ ] (Complet) La `9`, funcția iese când găsește pe 3, nu mai continuă până la 9  
- [ ] (Complet) Ai afișat primele de la 1 la 20 și ai numărat opt numere  
- [ ] Fișierul se numește `Prenume_Nume_M3L7.cpp`

---

## Bonus ★★★ — Provocare: Arată și divizorii
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi `void divizori(int n)`. Afișează toți divizorii de la 1 la `n`, despărțiți de spațiu. Dacă `n` este mai mic decât 1, nu afișa nimic și ieși cu `return;`. În `main`, după mesajul „prim” sau „nu”, chemi `divizori(n)`.

- [ ] Pentru `6`, lista este `1 2 3 6`  
- [ ] Pentru `7`, lista este `1 7`  
- [ ] Pentru `1`, lista este `1`  
- [ ] `estePrim` rămâne neschimbată. Divizorii sunt o funcție în plus  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `1` este prim | Ai crezut că „se împarte doar la el” ajunge | Un prim are **doi** divizori: 1 și el |
| `4` este prim | Bucla pornește de la 3 și sare peste 2 | Pornește de la `d = 2` |
| `2` nu este prim | Ai mers cu `d` până la `n`, iar `2 % 2` este 0 | Oprește bucla la `n / 2`. Pe 2 nu îl testa ca divizor străin |
| Programul crapă | Ai calculat `n % 0` | `d` pornește de la 1 sau de la 2, niciodată de la 0 |
| Toate numerele negative sunt prime | Bucla nu pornește, iar tu returnezi adevărat la sfârșit | `if (n < 2) return false;` înainte de buclă |
| `9` este prim | Te-ai oprit la `d < 3` sau ai verificat doar paritatea | 3 este divizor. Verifici până la `n / 2` |
| Lista de divizori nu are pe 1 | Bucla pornește de la 2 | Divizorii încep de la 1 |
| Mesajul „prim” apare de multe ori | Ai `cout` în bucla lui `estePrim` | Funcția returnează. `main` scrie o singură dată |

---

## Recapitulare pe scurt
- `n % d == 0` înseamnă că `d` este divizor.  
- Un număr prim are exact doi divizori: 1 și el însuși.  
- `1` nu este prim. `2` este prim.  
- `0` și numerele negative nu sunt prime: `n < 2` returnează fals.  
- Ajunge să cauți divizori de la 2 până la `n / 2`. La primul găsit, `return false`.  
- Dacă bucla se termină, `return true`.  

---

## Quiz scurt
- Câți divizori are un număr prim?  
- De ce `1` nu este prim?  
- De ce `2` este prim, deși este par?  
- Până la cât trebuie să cauți divizori în `estePrim`?  
- Ce se întâmplă dacă `d` este 0?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Afișezi în program divizorii lui `18` și verifici dacă este prim.  
3. Afișează numerele prime dintre 20 și 40.  
4. Salvează tot ca `Tema_M3L7_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Restul zero**
```cpp
#include <iostream>
using namespace std;

int main() {
    cout << (12 % 3 == 0) << endl;
    cout << (12 % 5 == 0) << endl;
    return 0;
}
```
Întâi 1, apoi 0.

**Acasă 2 — Divizorii lui 10**
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 10;
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) {
            cout << d << " ";
        }
    }
    cout << endl;
    return 0;
}
```
Pe ecran: `1 2 5 10`.

**Acasă 3 — Este prim**
```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    cout << estePrim(11) << endl;
    cout << estePrim(1) << endl;
    return 0;
}
```
Întâi 1, apoi 0.

**Acasă 4 — Primele până la 10**
```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) {
        return false;
    }
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) {
            return false;
        }
    }
    return true;
}

int main() {
    for (int i = 1; i <= 10; i++) {
        if (estePrim(i)) {
            cout << i << " ";
        }
    }
    cout << endl;
    return 0;
}
```
Pe ecran: `2 3 5 7`.

---

## Ce urmează — Lecția 8
Calculatorul alege numere la întâmplare. Cu `rand` aruncăm două zaruri.
