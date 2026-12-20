# LECȚIA 2 — Tabla înmulțirii
### Funcții cu parametri
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi aceeași funcție poate lucra cu numere diferite. Îi trimiți o valoare între paranteze, iar ea o folosește. La final afișezi tabla înmulțirii pentru numărul ales de tine.  
> Fișier: `Prenume_Nume_M3L2.cpp`  
> Același fel de program ca la L1: deschizi un fișier nou. Semaforul rămâne salvat.

---

## Ce facem azi
La final scrii o funcție cu unul sau doi parametri, o chemi cu argumente, știi că ordinea argumentelor contează și că funcția primește o **copie**: dacă o modifică, variabila din `main` rămâne la fel.

La semafor, `rosu()` făcea mereu același lucru. Nu îi puteai spune „linie de 5” sau „linie de 20”. Parametrul este valoarea pe care o trimiți la apel. Așa o singură funcție afișează tabla lui 2, a lui 7 sau a oricărui număr citit de la tastatură.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L1 și primul parametru (**Exemplul 1**) |
| 15–40 | Tabla pentru un număr (**Exemplele 2–3**) |
| 40–65 | Doi parametri, ordinea și copia (**Exemplele 4–5**) |
| 65–115 | Proiectul: Tabla înmulțirii + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `void tabla(int n)` | Parametrul `n` primește valoarea trimisă la apel | `void tabla(int n) { ... }` |
| `tabla(7);` | Argumentul `7` este copiat în `n` | `tabla(7);` sau `tabla(numar);` |
| `void f(int a, int b)` | Doi parametri, despărțiți prin virgulă. Fiecare are tipul lui | `void randul(int n, int i)` |
| `n = n + 1` în funcție | Schimbă doar copia. Variabila din `main` rămâne la fel | vezi Exemplul 5 |

La definiție, numele dintre paranteze se numește **parametru**. La apel, valoarea trimisă se numește **argument**.

---

## Pas cu pas

### Exemplul 1 — Linie de lungime aleasă

Fără parametru, funcția desenează mereu 10 liniuțe. Cu parametru, lungimea vine de la apel.

```cpp
#include <iostream>
using namespace std;

void linie(int lungime) {
    for (int i = 1; i <= lungime; i++) {
        cout << "-";
    }
    cout << endl;
}

int main() {
    linie(5);
    linie(12);
    linie(3);
    return 0;
}
```

**Ieșire:**
```
-----
------------
---
```

Funcția este scrisă o dată. La primul apel `lungime` este 5, la al doilea 12, la al treilea 3. `lungime` există doar în `linie`, ca variabilele locale de la L1.

**Încearcă tu (8 min)**  
- [ ] Apelezi `linie(1)` și `linie(20)`  
- [ ] Schimbi `-` cu `=` în funcție și rulezi din nou  
- [ ] Citești un număr `n` în `main` și apelezi `linie(n)`  

### Exemplul 2 — Un rând din tablă

Un rând este „numărul, de câte ori, rezultatul”. Doi parametri: pe cine înmulțești și cu cât.

```cpp
#include <iostream>
using namespace std;

void randul(int n, int i) {
    cout << n << " x " << i << " = " << n * i << endl;
}

int main() {
    randul(4, 1);
    randul(4, 2);
    randul(4, 3);
    randul(1, 4);
    return 0;
}
```

**Ieșire:**
```
4 x 1 = 4
4 x 2 = 8
4 x 3 = 12
1 x 4 = 4
```

Argumentele se potrivesc **în ordine**: primul intră în `n`, al doilea în `i`. `randul(4, 1)` și `randul(1, 4)` nu sunt același rând. Fiecare parametru are tipul lui: scrii `int n, int i`, nu `int n, i`.

**Încearcă tu (8 min)**  
- [ ] Afișezi rândul `7 x 8`  
- [ ] Schimbi ordinea la `randul(8, 7)` și compari rezultatul  
- [ ] Mai adaugi un apel pentru `9 x 9`  

### Exemplul 3 — Tabla unui număr

Bucla din funcție repetă rândul pentru `i` de la 1 la 10. Tu trimiți doar numărul.

```cpp
#include <iostream>
using namespace std;

void tabla(int n) {
    cout << "Tabla lui " << n << endl;
    for (int i = 1; i <= 10; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
}

int main() {
    tabla(3);
    return 0;
}
```

**Ieșire:**
```
Tabla lui 3
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
3 x 10 = 30
```

Aceeași funcție, cu `tabla(8)`, afișează tabla lui 8. Nu modifici bucla.

**Încearcă tu (8 min)**  
- [ ] Apelezi `tabla(2)` și `tabla(8)`  
- [ ] Schimbi `10` în `5` și vezi că tabla se oprește la `x 5`  
- [ ] Pui două apeluri unul după altul: `tabla(2);` apoi `tabla(5);`  

### Exemplul 4 — Până unde vrei tu

Al doilea parametru spune până la ce înmulțire mergi, nu mereu până la 10.

```cpp
#include <iostream>
using namespace std;

void tabla(int n, int panaLa) {
    cout << "Tabla lui " << n << ", pana la " << panaLa << endl;
    for (int i = 1; i <= panaLa; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
}

int main() {
    tabla(6, 4);
    tabla(6, 2);
    return 0;
}
```

**Ieșire:**
```
Tabla lui 6, pana la 4
6 x 1 = 6
6 x 2 = 12
6 x 3 = 18
6 x 4 = 24
Tabla lui 6, pana la 2
6 x 1 = 6
6 x 2 = 12
```

`tabla` de aici are doi parametri. Nu o poți chema `tabla(6)` : lipsește al doilea argument. Este o funcție nouă față de cea din Exemplul 3, scrisă în alt program.

**Încearcă tu (8 min)**  
- [ ] Afișezi tabla lui 9 până la 3  
- [ ] Apelezi `tabla(4, 4)` și verifici că ultimul rând este `4 x 4 = 16`  
- [ ] Încerci `tabla(5)` și citești eroarea  

### Exemplul 5 — Parametrul este o copie

```cpp
#include <iostream>
using namespace std;

void dubleaza(int n) {
    n = n * 2;
    cout << "In functie, n este " << n << endl;
}

int main() {
    int numar = 5;
    dubleaza(numar);
    cout << "In main, numar este " << numar << endl;
    return 0;
}
```

**Ieșire:**
```
In functie, n este 10
In main, numar este 5
```

`dubleaza(numar)` copiază 5 în `n`. Funcția schimbă copia. `numar` din `main` rămâne 5. De aceea, după ce afișezi o tablă, numărul tău nu se modifică singur.

Poți trimite și o expresie, nu doar o variabilă: `dubleaza(3 + 1)` copiază 4.

**Încearcă tu (8 min)**  
- [ ] Pornești cu `numar = 8` și verifici că în `main` rămâne 8  
- [ ] Apelezi `dubleaza(3 + 1)`  
- [ ] Muți `cout`-ul din `main` înainte de apel și compari  

### Exemplul 6 — Tabla înmulțirii (proiectul orei)

Utilizatorul alege numărul și până unde merge tabla. Funcția primește ambele valori.

```cpp
#include <iostream>
using namespace std;

void linie(int lungime) {
    for (int i = 1; i <= lungime; i++) {
        cout << "=";
    }
    cout << endl;
}

void tabla(int n, int panaLa) {
    linie(24);
    cout << "Tabla lui " << n << endl;
    linie(24);
    for (int i = 1; i <= panaLa; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
}

int main() {
    int n;
    int panaLa;

    cout << "Pentru ce numar? ";
    cin >> n;
    cout << "Pana la cat? ";
    cin >> panaLa;

    tabla(n, panaLa);
    return 0;
}
```

**Rulare** (tastezi `7`, apoi `3`):
```
Pentru ce numar? 7
Pana la cat? 3
========================
Tabla lui 7
========================
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
```

`main` doar citește și cheamă. Calculul stă în `tabla`. Dacă `panaLa` este 0, bucla nu pornește: `i` pleacă de la 1, iar `1 <= 0` este fals.

**Încearcă tu (15 min)**  
- [ ] Rulezi pentru 8 până la 5 și verifici ultimul rând: `8 x 5 = 40`  
- [ ] Mai chemi o dată `tabla(n, 10);` după prima tablă, ca să vezi și varianta până la 10  
- [ ] Trimiți o expresie: `tabla(n + 1, 3);` și spui ce număr apare în titlu  

---

## De făcut azi — „Tabla înmulțirii”

| | Ce trebuie să ai |
|---|---|
| **Minim** | O funcție `tabla(int n)` care afișează înmulțirile de la 1 la 10. În `main` citești `n` și o chemi |
| **Complet** | Funcția are și `panaLa`. Utilizatorul alege numărul și până unde merge tabla |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `tabla` este chemată cu cel puțin un argument  
- [ ] Pentru 4, rândul `4 x 2` arată 8  
- [ ] Schimbi numărul la tastatură și tabla se schimbă, fără să modifici bucla  
- [ ] (Complet) Al doilea parametru oprește tabla unde vrei tu, nu mereu la 10  
- [ ] (Complet) Ai testat cu două numere diferite  
- [ ] Fișierul se numește `Prenume_Nume_M3L2.cpp`

---

## Bonus ★★★ — Provocare: Tabla pornește de la un al doilea număr
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Acum tabla pleacă mereu de la `x 1`. Adaugi un parametru `deLa` la **aceeași** funcție `tabla`. Bucla pornește de la `deLa`, nu de la 1. Utilizatorul mai tastează un număr: „De la cat?”.

- [ ] Semnătura este `void tabla(int n, int deLa, int panaLa)`  
- [ ] Pentru 6, de la 4, până la 6, apar doar rândurile `6 x 4`, `6 x 5` și `6 x 6`  
- [ ] Dacă `deLa` este mai mare decât `panaLa`, nu apare niciun rând  
- [ ] Nu scrii a doua funcție de tablă: o modifici pe cea pe care o ai  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `too few arguments to function` | Ai uitat un argument la apel | `tabla(n, panaLa)` are nevoie de ambele valori |
| `too many arguments` | Trimiți mai multe valori decât parametri | Numără parametrii și argumentele |
| Rezultatul este pe dos | Argumentele sunt în altă ordine decât parametrii | Primul argument intră în primul parametru |
| `n` was not declared în `main` | `n` din funcție este local | În `main` folosești variabila ta, de exemplu `numar` |
| Numărul din `main` se schimbă „singur” | Te aștepți ca funcția să modifice originalul | Parametrul este o copie. Originalul rămâne |
| Tabla lui 5 arată rânduri cu 7 | Ai scris numărul în `cout`, nu parametrul | În funcție folosești `n`, nu un număr fix |
| Bucla nu afișează nimic | `panaLa` este mai mic decât 1 | Alege `panaLa` cel puțin 1 |
| `int n, panaLa` dă eroare | Al doilea parametru nu are tip | `int n, int panaLa` |

---

## Recapitulare pe scurt
- Parametrul este variabila dintre paranteze, la definiție. Argumentul este valoarea de la apel.  
- `tabla(7)` copiază 7 în parametru. `tabla(numar)` copiază valoarea variabilei.  
- Doi parametri se despart prin virgulă și fiecare are tip: `int n, int panaLa`.  
- Ordinea contează: `randul(4, 1)` nu este `randul(1, 4)`.  
- Funcția lucrează cu o copie. `n = n * 2` nu schimbă variabila din `main`.  
- Poți trimite și o expresie: `tabla(n + 1, 3)`.  

---

## Quiz scurt
- Ce diferență este între parametru și argument?  
- Ce se întâmplă cu `numar` din `main` dacă funcția face `n = n * 2`?  
- De ce `randul(4, 1)` și `randul(1, 4)` nu afișează la fel?  
- Cum faci ca tabla să meargă până la 6, nu până la 10?  
- De ce `void tabla(int n, panaLa)` nu compilează?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Scrie `patrat(int n)`, care afișează `n x n = ...` pentru numărul primit.  
3. Citește două numere și afișează ambele table până la 5, cu aceeași funcție.  
4. Salvează tot ca `Tema_M3L2_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Linie de steluțe**
```cpp
#include <iostream>
using namespace std;

void stele(int n) {
    for (int i = 1; i <= n; i++) {
        cout << "*";
    }
    cout << endl;
}

int main() {
    stele(4);
    stele(7);
    return 0;
}
```
Primul apel desenează 4 steluțe, al doilea 7.

**Acasă 2 — Un singur produs**
```cpp
#include <iostream>
using namespace std;

void produs(int a, int b) {
    cout << a << " x " << b << " = " << a * b << endl;
}

int main() {
    produs(6, 8);
    produs(8, 6);
    return 0;
}
```
Ambele dau 48, dar textul nu este la fel: ordinea din mesaj urmează ordinea argumentelor.

**Acasă 3 — Copia**
```cpp
#include <iostream>
using namespace std;

void mareste(int n) {
    n = n + 1;
    cout << "Copia: " << n << endl;
}

int main() {
    int x = 10;
    mareste(x);
    cout << "Originalul: " << x << endl;
    return 0;
}
```
Pe ecran: copia 11, originalul 10.

**Acasă 4 — Tabla lui 2, până la 4**
```cpp
#include <iostream>
using namespace std;

void tabla(int n, int panaLa) {
    for (int i = 1; i <= panaLa; i++) {
        cout << n << " x " << i << " = " << n * i << endl;
    }
}

int main() {
    int n = 2;
    tabla(n, 4);
    tabla(n + 1, 2);
    return 0;
}
```
Întâi tabla lui 2 până la 4. Apoi, pentru că `n + 1` este 3, două rânduri din tabla lui 3.

---

## Ce urmează — Lecția 3
Funcția nu doar afișează: **dă un rezultat înapoi**, cu `return`. Așa calculăm factorialul și folosim numărul mai departe în program, nu doar pe ecran.
