# LECȚIA 10 — Generator de parole
### Funcții, text și un număr la întâmplare
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi legi ce ai învățat în modul. O funcție întoarce o literă, alta o cifră, iar a treia le adună într-un `string`. La final ai o parolă de lungimea aleasă de tine.  
> Fișier: `Prenume_Nume_M3L10.cpp`  
> Fișier nou. Clinica din L9 rămâne salvată.

---

## Ce facem azi
La final, programul citește o lungime între 4 și 12, pornește `srand` o singură dată și afișează o parolă din litere mici și cifre. Parola este un text construit cu `+`, nu un număr.

`rand` îl știi de la zaruri. `string` îl știi de la vocale și de la oglindă. Azi le pui în aceleași funcții.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | O literă și un cuvânt (**Exemplele 1–2**) |
| 25–50 | Cifra ca literă, apoi amestecul (**Exemplele 3–4**) |
| 50–70 | Lungimea, între 4 și 12 (**Exemplul 5**) |
| 70–115 | Proiectul: Generator de parole + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `'a' + rand() % 26` | O literă mică, de la a la z | funcția `litera` |
| `'0' + rand() % 10` | Caracterul unei cifre, de la 0 la 9 | funcția `cifra` |
| `p = p + litera();` | Lipecști un caracter la text | `p` pornește de la `""` |
| `int putere(string p)` | Numără trei reguli și întoarce scorul | bonusul, pe aceeași parolă |

`%` se calculează înainte de `+`. `'a' + rand() % 26` este litera, nu restul întregii sume. Dacă pui rezultatul într-un `int` și îl afișezi, pe ecran apare codul literei, nu litera.

---

## Pas cu pas

### Exemplul 1 — O literă mică

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

int main() {
    srand(time(0));
    for (int i = 1; i <= 8; i++) {
        cout << litera() << " ";
    }
    cout << endl;
    return 0;
}
```

**Ce observi:**
Opt litere mici, între a și z. La tine pot fi altele. `srand` este în `main`. `litera` doar întoarce un `char`.

**Încearcă tu (8 min)**  
- [ ] Rulezi de două ori, cu o secundă între rulări  
- [ ] Schimbi 8 în 20  
- [ ] Muți `srand` în `litera` și spui de ce literele pot ieși la fel  

### Exemplul 2 — Un cuvânt de `n` litere

```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

string cuvant(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        p = p + litera();
    }
    return p;
}

int main() {
    srand(time(0));
    cout << cuvant(4) << endl;
    cout << cuvant(6) << endl;
    return 0;
}
```

**Ce observi:**
Prima linie are 4 litere. A doua are 6. Textul pornește gol și crește cu `+`. Nu scrii `p[i]` într-un `string` gol: locul acela încă nu există.

**Încearcă tu (10 min)**  
- [ ] Afișezi un cuvânt de 3 litere  
- [ ] Afișezi lungimea cu `cuvant(6).length()`  
- [ ] Chemi `cuvant(0)` și spui ce text iese  

### Exemplul 3 — Cifra este un caracter

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

char cifra() {
    return '0' + rand() % 10;
}

int main() {
    srand(time(0));
    char c = '7';
    cout << c << endl;
    cout << (int)c << endl;
    for (int i = 1; i <= 4; i++) {
        cout << cifra();
    }
    cout << endl;
    return 0;
}
```

**Ieșire:**
```
7
55
```
A treia linie are patru cifre și se schimbă la fiecare rulare.

Primele două linii stau pe loc. `'7'` afișat ca `char` este semnul 7. Același semn, pus în `int`, este codul lui, 55. `cifra` întoarce `char`, deci pe ecran vezi 0, 1, 2 și nu codul.

**Încearcă tu (8 min)**  
- [ ] Schimbi `'7'` în `'0'` și citești noul cod  
- [ ] Pui `int x = cifra();` și afișezi `x`. Apare un cod, nu o cifră desenată  
- [ ] Pui rezultatul înapoi într-un `char` și semnul revine  

### Exemplul 4 — Litere și cifre în același text

```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

char cifra() {
    return '0' + rand() % 10;
}

string parola(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        if (rand() % 2 == 0) p = p + litera();
        else p = p + cifra();
    }
    return p;
}

int main() {
    srand(time(0));
    cout << parola(8) << endl;
    return 0;
}
```

**Ce observi:**
Opt semne. Fiecare este o literă mică sau o cifră. `rand() % 2` alege, la fiecare pas, litera sau cifra. O parolă poate ieși doar din litere. Regulile cer doar ca fiecare semn să fie literă sau cifră.

**Încearcă tu (8 min)**  
- [ ] Generezi trei parole de lungime 8  
- [ ] Schimbi 8 în 4  
- [ ] Înlocuiești `rand() % 2` cu o literă la fiecare pas și vezi un cuvânt  

### Exemplul 5 — Între 4 și 12

```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

char cifra() {
    return '0' + rand() % 10;
}

string parola(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        if (rand() % 2 == 0) p = p + litera();
        else p = p + cifra();
    }
    return p;
}

int main() {
    srand(time(0));
    int n;
    cout << "Lungime: ";
    cin >> n;
    if (n < 4 || n > 12) {
        cout << "Alege intre 4 si 12." << endl;
        return 0;
    }
    cout << parola(n) << endl;
    return 0;
}
```

**Ieșire** (tastezi `3`):
```
Lungime: 3
Alege intre 4 si 12.
```

4 și 12 sunt bune. 0, 3 și 20 nu. Fără test, `parola(0)` întoarce un text gol, iar o lungime mare umple ecranul.

**Încearcă tu (8 min)**  
- [ ] Tastezi 3, apoi 20  
- [ ] Tastezi 4 și numeri semnele  
- [ ] Tastezi 12 și numeri semnele  

### Exemplul 6 — Generator de parole (proiectul orei)

Același program ca la exemplul 5. Este proiectul pe care îl salvezi.

```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

char cifra() {
    return '0' + rand() % 10;
}

string parola(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        if (rand() % 2 == 0) p = p + litera();
        else p = p + cifra();
    }
    return p;
}

int main() {
    srand(time(0));
    int n;
    cout << "Lungime: ";
    cin >> n;
    if (n < 4 || n > 12) {
        cout << "Alege intre 4 si 12." << endl;
        return 0;
    }
    cout << parola(n) << endl;
    return 0;
}
```

**O rulare posibilă** (tastezi `8`):
```
Lungime: 8
k3mza91c
```

La tine semnele diferă. Lungimea este 8. Fiecare semn este literă mică sau cifră. La 2, programul refuză și nu afișează o parolă.

**Încearcă tu (12 min)**  
- [ ] Generezi parole de lungime 4, 8 și 12  
- [ ] Verifici că `srand` este o singură dată, în `main`  
- [ ] Refaci testul cu 0 și cu 15  

---

## De făcut azi — „Generator de parole”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `litera` și `cuvant`. Programul afișează un text de litere mici, de lungime citită |
| **Complet** | Minim + `cifra` și `parola`, cu litere și cifre. Lungimea este acceptată doar între 4 și 12 |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <string>`, `<cstdlib>` și `<ctime>`  
- [ ] `srand(time(0))` este o singură dată, în `main`  
- [ ] (Complet) La 8, textul are 8 semne, litere sau cifre  
- [ ] (Complet) La 3 și la 20 apare „Alege intre 4 si 12.”  
- [ ] Fișierul se numește `Prenume_Nume_M3L10.cpp`

---

## Bonus ★★★ — Provocare: Cât de tare este parola
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe parola deja generată.*

Funcția `putere` întoarce un `int`. Nu are `cout` înăuntru. Pornește de la 0 și adună câte un punct pentru fiecare regulă adevărată:

- lungimea este cel puțin 8
- există măcar o cifră
- există măcar o literă, mică sau mare

`main` afișează parola, scorul și un cuvânt: 3 este `buna`, 2 este `medie`, 0 și 1 sunt `slaba`.

- [ ] `putere` este chemată pe parola tocmai generată  
- [ ] O parolă de 8 semne, cu literă și cifră, are scorul 3  
- [ ] `putere` nu afișează nimic  
- [ ] `srand` rămâne în `main`  

Modelul de mai jos, pe texte fixe, îți arată scorurile. În proiectul tău chemi `putere` pe rezultatul lui `parola(n)`.

```cpp
#include <iostream>
#include <string>
using namespace std;

int putere(string p) {
    int scor = 0;
    if ((int)p.length() >= 8) scor = scor + 1;
    bool areCifra = false;
    bool areLitera = false;
    for (int i = 0; i < (int)p.length(); i++) {
        char c = p[i];
        if (c >= '0' && c <= '9') areCifra = true;
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            areLitera = true;
        }
    }
    if (areCifra) scor = scor + 1;
    if (areLitera) scor = scor + 1;
    return scor;
}

void linie(string p) {
    int scor = putere(p);
    cout << p << " " << scor << " ";
    if (scor == 3) cout << "buna" << endl;
    else if (scor == 2) cout << "medie" << endl;
    else cout << "slaba" << endl;
}

int main() {
    linie("cod");
    linie("12345678");
    linie("abc12");
    linie("cod12345");
    return 0;
}
```

**Ieșire:**
```
cod 1 slaba
12345678 2 medie
abc12 2 medie
cod12345 3 buna
```

`cod` are literă, dar este scurt și nu are cifră. `12345678` este lung și are cifre, dar nicio literă. `abc12` are literă și cifră, însă are doar 5 semne. `cod12345` le are pe toate trei.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Aceleași litere, în aceeași secundă | `srand` este în `litera` | O singură chemare, în `main` |
| Pe ecran apar numere mari, nu litere | Rezultatul stă într-un `int` | Funcția întoarce `char` |
| Parola este goală sau uriașă | `n` nu este verificat | Între 4 și 12, altfel mesaj și `return` |
| Programul se oprește ciudat | `p[i]` pe un text gol | `p = ""`, apoi `p = p + litera()` |
| Doar litere, deși voiai și cifre | La fiecare pas chemi doar `litera` | `rand() % 2` alege între `litera` și `cifra` |
| Scorul se amestecă cu textul parolei | `cout` este în `putere` | `putere` întoarce `int`. `main` afișează |
| `cod12345` nu ia 3 puncte | Una dintre cele trei reguli lipsește | Lungime, cifră și literă, fiecare un punct |

---

## Recapitulare pe scurt
- `litera` întoarce `'a' + rand() % 26`. `cifra` întoarce `'0' + rand() % 10`.  
- Un `string` pornește de la `""` și crește cu `+`.  
- `srand(time(0))` se cheamă o dată, în `main`.  
- Lungimea parolei din proiect stă între 4 și 12.  
- `putere` dă un punct pentru lungime, un punct pentru o cifră și un punct pentru o literă.  
- Din modul ai folosit funcții, `return`, `string` și `rand`.  

---

## Quiz scurt
- De ce `litera` întoarce `char`, nu `int`?  
- Cum adaugi un semn la un text care a pornit gol?  
- De ce `srand` nu stă în `litera`?  
- Ce se întâmplă la lungimea 3 și la lungimea 20?  
- Câte puncte are `cod12345` și de ce?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Generează cinci parole de lungime 10.  
3. Calculează `putere` pentru `abc`, pentru `1234` și pentru `abc12345`.  
4. Salvează tot ca `Tema_M3L10_Prenume_Nume.cpp`.

### Exemple pentru acasă
Primele trei generează text nou la fiecare rulare. Al patrulea are scoruri fixe.

**Acasă 1 — Șase litere**
```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

string cuvant(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        p = p + litera();
    }
    return p;
}

int main() {
    srand(time(0));
    cout << cuvant(6) << endl;
    return 0;
}
```
Șase litere mici.

**Acasă 2 — Patru cifre**
```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char cifra() {
    return '0' + rand() % 10;
}

string cod(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        p = p + cifra();
    }
    return p;
}

int main() {
    srand(time(0));
    cout << cod(4) << endl;
    return 0;
}
```
Patru cifre, de la 0 la 9.

**Acasă 3 — Parolă de opt semne**
```cpp
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
using namespace std;

char litera() {
    return 'a' + rand() % 26;
}

char cifra() {
    return '0' + rand() % 10;
}

string parola(int n) {
    string p = "";
    for (int i = 0; i < n; i++) {
        if (rand() % 2 == 0) p = p + litera();
        else p = p + cifra();
    }
    return p;
}

int main() {
    srand(time(0));
    string p = parola(8);
    cout << p << endl;
    cout << p.length() << endl;
    return 0;
}
```
Opt semne, apoi numărul 8.

**Acasă 4 — Patru scoruri**
```cpp
#include <iostream>
#include <string>
using namespace std;

int putere(string p) {
    int scor = 0;
    if ((int)p.length() >= 8) scor = scor + 1;
    bool areCifra = false;
    bool areLitera = false;
    for (int i = 0; i < (int)p.length(); i++) {
        char c = p[i];
        if (c >= '0' && c <= '9') areCifra = true;
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            areLitera = true;
        }
    }
    if (areCifra) scor = scor + 1;
    if (areLitera) scor = scor + 1;
    return scor;
}

void linie(string p) {
    int scor = putere(p);
    cout << p << " " << scor << " ";
    if (scor == 3) cout << "buna" << endl;
    else if (scor == 2) cout << "medie" << endl;
    else cout << "slaba" << endl;
}

int main() {
    linie("cod");
    linie("12345678");
    linie("abc12");
    linie("cod12345");
    return 0;
}
```
```
cod 1 slaba
12345678 2 medie
abc12 2 medie
cod12345 3 buna
```

---

## Ce urmează — Modulul 4
Modulul 3 este gata. În Modulul 4 programul începe să țină minte: scrie un text într-un fișier și îl citește data viitoare.
