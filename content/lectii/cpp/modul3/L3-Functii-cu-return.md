# LECȚIA 3 — Factorialul
### Funcții cu `return`
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Până acum funcțiile afișau un mesaj. Azi calculează un răspuns și îl trimit înapoi, cu `return`. Poți pune răspunsul într-o variabilă, îl poți compara sau îl poți folosi într-un alt calcul. La final afli factorialul unui număr.  
> Fișier: `Prenume_Nume_M3L3.cpp`  
> Fișier nou. Tabla din L2 rămâne salvată.

---

## Ce facem azi
La final scrii o funcție cu tip (`int` sau `bool`) în loc de `void`, trimiți rezultatul cu `return`, îl salvezi într-o variabilă și calculezi factorialul: produsul `1 × 2 × 3 × ... × n`.

O funcție care doar afișează își pierde rezultatul pe ecran. Nu îl mai poți aduna cu altceva. `return` îl aduce înapoi la locul apelului. `dublu(5)` se comportă ca numărul 10.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L2 și primul `return` (**Exemplul 1**) |
| 15–40 | Rezultatul salvat și `return` care oprește funcția (**Exemplele 2–3**) |
| 40–65 | Funcții da/nu și factorialul (**Exemplele 4–5**) |
| 65–115 | Proiectul: Factorialul + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `int dublu(int x)` | Funcția dă înapoi un `int`, nu `void` | `int dublu(int x) { return x * 2; }` |
| `return x * 2;` | Trimite valoarea la apel și oprește funcția | `return produs;` |
| `int r = dublu(5);` | Apelul ține locul valorii întoarse | `cout << dublu(5);` |
| `bool estePar(int n)` | Dă înapoi adevărat sau fals | `return n % 2 == 0;` |

`return` din `main` îl știi deja: `return 0;` închide programul. Într-o funcție `int`, `return` trimite un număr. Într-o funcție `void`, `return;` doar o oprește, fără valoare.

---

## Pas cu pas

### Exemplul 1 — Funcția dă un număr înapoi

```cpp
#include <iostream>
using namespace std;

int dublu(int x) {
    return x * 2;
}

int main() {
    cout << dublu(5) << endl;
    cout << dublu(21) << endl;
    return 0;
}
```

**Ieșire:**
```
10
42
```

`int` din fața lui `dublu` spune ce fel de valoare iese. `return x * 2;` calculează și trimite rezultatul exact acolo unde ai scris apelul. De aceea `cout << dublu(5)` afișează 10.

Dacă funcția era `void` și doar afișa numărul, nu puteai scrie `cout << dublu(5)`: un `void` nu este un număr.

**Încearcă tu (8 min)**  
- [ ] Afișezi `dublu(8)` și `dublu(0)`  
- [ ] Schimbi `* 2` în `* 3` și verifici `dublu(5)`  
- [ ] Ștergi linia cu `return` și citești eroarea  

### Exemplul 2 — Rezultatul poate fi folosit mai departe

```cpp
#include <iostream>
using namespace std;

int patrat(int x) {
    return x * x;
}

int main() {
    int r = patrat(4);
    cout << "Patratul este " << r << endl;
    cout << "Cu 1 mai mult: " << r + 1 << endl;
    cout << "Suma a doua patrate: " << patrat(3) + patrat(4) << endl;
    return 0;
}
```

**Ieșire:**
```
Patratul este 16
Cu 1 mai mult: 17
Suma a doua patrate: 25
```

`patrat(4)` devine 16 și intră în `r`. De acolo îl poți mări, aduna sau trimite altei funcții. `patrat(3) + patrat(4)` este `9 + 16`.

**Încearcă tu (8 min)**  
- [ ] Salvezi `patrat(6)` într-o variabilă și afișezi dublul ei  
- [ ] Afișezi `patrat(5) + patrat(2)`  
- [ ] Apelezi `patrat(dublu(3))` după ce copiezi funcția `dublu` în același fișier  

### Exemplul 3 — `return` oprește funcția

```cpp
#include <iostream>
using namespace std;

int maxim(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main() {
    cout << maxim(7, 4) << endl;
    cout << maxim(2, 9) << endl;
    cout << maxim(5, 5) << endl;
    return 0;
}
```

**Ieșire:**
```
7
9
5
```

Când `a > b`, `return a;` iese imediat. Linia `return b;` nu se mai execută. Dacă nu intri în `if`, se execută `return b;`. Orice cale a funcției trebuie să întâlnească un `return`, altfel compilatorul te avertizează că funcția se poate termina fără valoare.

**Încearcă tu (8 min)**  
- [ ] Afișezi `maxim(10, 3)` și `maxim(1, 8)`  
- [ ] Schimbi `>` în `<` și spui ce număr iese acum la `maxim(7, 4)`  
- [ ] Adaugi `cout << "gata" << endl;` după `return b;` și vezi că nu apare  

### Exemplul 4 — O funcție care răspunde da sau nu

```cpp
#include <iostream>
using namespace std;

bool estePar(int n) {
    return n % 2 == 0;
}

int main() {
    int n = 6;
    if (estePar(n)) {
        cout << n << " este par" << endl;
    } else {
        cout << n << " este impar" << endl;
    }
    cout << estePar(7) << endl;
    return 0;
}
```

**Ieșire:**
```
6 este par
0
```

`bool` are două valori: adevărat și fals. `n % 2 == 0` este deja un astfel de răspuns, deci îl poți returna direct. În `if`, apelul ține locul condiției. Când afișezi un `bool`, pe ecran vezi `1` pentru adevărat și `0` pentru fals.

**Încearcă tu (8 min)**  
- [ ] Testezi `estePar(0)`, `estePar(1)` și `estePar(14)`  
- [ ] Afișezi un mesaj doar dacă `estePar(n)` este fals  
- [ ] Schimbi `== 0` în `== 1` și spui ce verifică funcția acum  

### Exemplul 5 — Factorialul

Factorialul lui `n`, scris `n!`, este produsul numerelor de la 1 la `n`. `4!` înseamnă `1 × 2 × 3 × 4`, adică 24. `0!` este 1, prin definiție: produsul pornește de la 1 și bucla nu mai înmulțește nimic.

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    int produs = 1;
    for (int i = 1; i <= n; i++) {
        produs = produs * i;
    }
    return produs;
}

int main() {
    cout << factorial(4) << endl;
    cout << factorial(1) << endl;
    cout << factorial(0) << endl;
    return 0;
}
```

**Ieșire:**
```
24
1
1
```

Pentru 4, `produs` trece prin 1, apoi 2, apoi 6, apoi 24. Funcția nu afișează nimic. `main` primește 24 și îl afișează. Un `int` ține factorialul până la 12. `13!` nu încape și numărul se strică, fără un mesaj de eroare.

**Încearcă tu (10 min)**  
- [ ] Afișezi `factorial(5)` și verifici că este 120  
- [ ] Afișezi `factorial(6)` și `factorial(3)` unul lângă altul  
- [ ] Pui un `cout` cu `produs` în buclă, ca să vezi pașii, apoi îl ștergi  

### Exemplul 6 — Factorialul (proiectul orei)

Citești `n`. Dacă este negativ sau mai mare decât 12, te oprești. Altfel salvezi rezultatul și, din el, afli și factorialul următor: `(n + 1)!` este `n! × (n + 1)`, fără o a doua buclă.

```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    int produs = 1;
    for (int i = 1; i <= n; i++) {
        produs = produs * i;
    }
    return produs;
}

int main() {
    int n;
    cout << "n = ";
    cin >> n;

    if (n < 0) {
        cout << "Factorialul nu este definit pentru numere negative." << endl;
        return 0;
    }
    if (n > 12) {
        cout << "Alege un numar intre 0 si 12." << endl;
        return 0;
    }

    int f = factorial(n);
    cout << n << "! = " << f << endl;

    if (n < 12) {
        cout << n + 1 << "! = " << f * (n + 1) << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `5`):
```
n = 5
5! = 120
6! = 720
```

`f` păstrează valoarea întoarsă. A doua linie nu mai cheamă funcția: înmulțește rezultatul cu `n + 1`. Asta poți face doar pentru că funcția a dat numărul înapoi, nu l-a scris doar pe ecran.

**Încearcă tu (15 min)**  
- [ ] Rulezi cu 4, cu 0 și cu 12  
- [ ] Rulezi cu `-2` și cu 13 și citești mesajele  
- [ ] Ștergi variabila `f` și scrii calculul direct cu `factorial(n) * (n + 1)`  

---

## De făcut azi — „Factorialul”

| | Ce trebuie să ai |
|---|---|
| **Minim** | O funcție `int factorial(int n)` care **returnează** produsul de la 1 la `n`. `main` citește `n` și afișează rezultatul |
| **Complet** | Minim + salvezi rezultatul într-o variabilă și din el afișezi și `(n + 1)!`, fără a doua buclă. Refuzi `n` negativ și `n` mai mare decât 12 |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `factorial` are tipul `int` și un `return`  
- [ ] Pentru 5, pe ecran apare 120  
- [ ] Pentru 0, pe ecran apare 1  
- [ ] (Complet) A doua linie folosește valoarea salvată, nu o buclă nouă  
- [ ] (Complet) Pentru un număr negativ sau pentru 13 apare un mesaj, nu un rezultat stricat  
- [ ] Fișierul se numește `Prenume_Nume_M3L3.cpp`

---

## Bonus ★★★ — Provocare: Suma de la 1 la n
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi `int suma(int n)`. Returnează `1 + 2 + ... + n`, nu o afișa din interior. În `main`, după factorial, afișezi și suma pentru același `n`.

- [ ] `suma(5)` returnează 15  
- [ ] `suma(0)` returnează 0, pentru că bucla nu adună nimic  
- [ ] `main` afișează factorialul și suma pentru numărul citit  
- [ ] Nu pui `cout` în `suma`: rezultatul iese doar prin `return`  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `void value not ignored` | Folosești o funcție `void` ca pe un număr | Schimbă `void` în `int` și pune `return` |
| `control reaches end of non-void function` | O cale nu are `return` | Fiecare ramură se termină cu `return` |
| Funcția afișează, dar `r` rămâne gol | Ai `cout` în funcție și nu ai `return` | Calculezi în funcție, afișezi în `main` |
| `5!` iese 0 sau un număr ciudat | `n` este mai mare decât 12 și `int` nu încape | Rămâi între 0 și 12 |
| Pentru 0 iese 0 | `produs` pornește de la 0 | Pornește de la 1. `0!` este 1 |
| După `return` mai rulează cod | Te aștepți să continue funcția | `return` o oprește pe loc |
| `estePar` afișează mereu 0 sau 1 | Ai dat valoarea la `cout`, nu ai pus-o într-un `if` | `if (estePar(n)) { ... }` |
| `(n + 1)!` este greșit | Ai înmulțit cu `n`, nu cu `n + 1` | `f * (n + 1)` |

---

## Recapitulare pe scurt
- În loc de `void` scrii tipul valorii care iese: `int` sau `bool`.  
- `return` trimite valoarea la apel și oprește funcția.  
- Apelul ține locul valorii: îl poți afișa, salva sau pune într-un calcul.  
- Orice cale din funcție trebuie să ajungă la un `return`.  
- `n!` este produsul de la 1 la `n`. `0!` este 1.  
- Cu `int`, factorialul este sigur doar până la 12.  

---

## Quiz scurt
- Ce diferență este între `void linie(int n)` și `int dublu(int x)`?  
- De ce poți scrie `int r = patrat(4);`, dar nu `int r = linie(4);`?  
- Ce face `return` cu restul funcției?  
- Cât este `0!` și de ce produsul trebuie să pornească de la 1?  
- De ce nu calculăm `13!` într-un `int`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Scrie `int triplu(int x)`, care returnează `x * 3`, și folosește rezultatul într-o sumă.  
3. Scrie `int minim(int a, int b)` după modelul lui `maxim`.  
4. Salvează tot ca `Tema_M3L3_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Dublul, salvat**
```cpp
#include <iostream>
using namespace std;

int dublu(int x) {
    return x * 2;
}

int main() {
    int r = dublu(6);
    cout << r << endl;
    cout << r + 3 << endl;
    return 0;
}
```
Pe ecran: 12, apoi 15. Al doilea număr folosește valoarea salvată.

**Acasă 2 — Maximul**
```cpp
#include <iostream>
using namespace std;

int maxim(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main() {
    cout << maxim(8, 3) << endl;
    cout << maxim(maxim(2, 9), 5) << endl;
    return 0;
}
```
Întâi 8. Apoi `maxim(2, 9)` este 9, iar `maxim(9, 5)` este 9.

**Acasă 3 — Par sau impar**
```cpp
#include <iostream>
using namespace std;

bool estePar(int n) {
    return n % 2 == 0;
}

int main() {
    int n = 11;
    if (estePar(n)) {
        cout << "par" << endl;
    } else {
        cout << "impar" << endl;
    }
    return 0;
}
```
11 este impar, deci apare „impar”.

**Acasă 4 — Factorialul lui 3**
```cpp
#include <iostream>
using namespace std;

int factorial(int n) {
    int produs = 1;
    for (int i = 1; i <= n; i++) {
        produs = produs * i;
    }
    return produs;
}

int main() {
    int f = factorial(3);
    cout << f << endl;
    cout << f * 4 << endl;
    return 0;
}
```
`3!` este 6. A doua linie este `4!`, adică 24, fără o buclă nouă.

---

## Ce urmează — Lecția 4
Trecem de la numere la texte. Un `string` ține un cuvânt sau o propoziție, iar tu numeri vocalele și consoanele din el.
