# LECȚIA 9 — Clinica de cod
### Programul pornește, dar răspunsul este greșit
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi programele se compilează. Nu apare o eroare roșie. Răspunsul este totuși greșit: zarul poate arăta 0, iar 1 este anunțat prim. Găsești locul și îl repari.  
> Fișier: `Prenume_Nume_M3L9.cpp`  
> Fișier nou. Zarurile din L8 rămân salvate.

---

## Ce facem azi
La final ai un singur fișier, clinica. Funcția `zar` dă de la 1 la 6, cu `srand` o singură dată, în `main`. Funcția `estePrim` spune nu pentru 1 și da pentru 2. Ambele stau în același program.

Nu înveți o unealtă nouă. Folosești zarul din L8 și primii din L7. Schimbi doar liniile care mint.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Zarul dă 0, sau aceeași față de mai multe ori (**Exemplele 1–2**) |
| 25–55 | 1 iese prim, sau niciun număr nu iese prim (**Exemplele 3–4**) |
| 55–75 | Două zaruri copiate dintr-o singură aruncare (**Exemplul 5**) |
| 75–115 | Proiectul: Clinica de cod + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce vezi | Ce înseamnă | Unde cauți |
|---------|-------------|------------|
| Programul compilează, rezultatul este fals | Greșeala este în regulă, nu în scriere | Compari cu lecția în care regula a fost corectă |
| Fețe de la 0 la 5 | Lipsește `+ 1` | `rand() % 6` |
| Aceeași față, în aceeași secundă | `srand` este chemat prea des | Mută `srand(time(0));` în `main` |
| 1 este prim | Lipsește oprirea de la început | `if (n < 2) return false;` |
| Niciun număr nu este prim | Bucla începe la 1 sau ajunge până la `n` | `d` pornește de la 2 și se oprește la `n / 2` |

Un program care compilează poate minți. Testezi cazuri pe care le știi deja: 1 nu este prim, 2 este prim, un zar nu arată 0.

---

## Pas cu pas

### Exemplul 1 — Zarul poate arăta 0

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    return rand() % 6;
}

int main() {
    srand(time(0));
    for (int i = 1; i <= 20; i++) {
        cout << zar() << " ";
    }
    cout << endl;
    return 0;
}
```

**Ce observi:**
Numerele sunt 0, 1, 2, 3, 4 sau 5. 6 nu apare. `rand() % 6` este restul împărțirii la 6, iar restul poate fi 0. Un zar adevărat începe de la 1.

**Încearcă tu (8 min)**  
- [ ] Adaugi `+ 1` și rulezi până nu mai vezi 0  
- [ ] Confirmi că 7 tot nu apare  
- [ ] Spui care dintre cele două linii era greșită: `srand` sau `return`  

### Exemplul 2 — Aceeași față, de opt ori

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    srand(time(0));
    return rand() % 6 + 1;
}

int main() {
    for (int i = 1; i <= 8; i++) {
        cout << zar() << " ";
    }
    cout << endl;
    return 0;
}
```

**Ce observi:**
Cele opt numere sunt egale. `zar` cheamă `srand(time(0))` la fiecare aruncare. În aceeași secundă, `time(0)` nu se schimbă, deci șirul repornește din același loc și primul `rand` este mereu la fel. `+ 1` este corect. Locul lui `srand` nu este.

**Încearcă tu (8 min)**  
- [ ] Muți `srand(time(0));` în `main`, o singură dată, înainte de buclă  
- [ ] Rulezi din nou: cele opt fețe nu mai sunt obligate să fie egale  
- [ ] Lași `return rand() % 6 + 1;` neschimbat  

### Exemplul 3 — 1 este anunțat prim

```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    cout << estePrim(1) << endl;
    cout << estePrim(2) << endl;
    cout << estePrim(9) << endl;
    return 0;
}
```

**Ieșire:**
```
1
1
0
```

1 a ieșit „da”. Este greșit. La 1, `n / 2` este 0, bucla nu pornește, iar funcția cade pe `return true`. 2 a ieșit „da”, corect. 9 a ieșit „nu”, corect. Două teste bune nu salvează un test greșit.

**Încearcă tu (10 min)**  
- [ ] Pui `if (n < 2) return false;` înainte de buclă  
- [ ] Rulezi din nou: 1 dă 0, 2 dă 1, 9 dă 0  
- [ ] Mai testezi 0. Tot 0  

### Exemplul 4 — Niciun număr nu este prim

```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    for (int d = 1; d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    cout << estePrim(2) << endl;
    cout << estePrim(7) << endl;
    cout << estePrim(9) << endl;
    return 0;
}
```

**Ieșire:**
```
0
0
0
```

Orice `n` se împarte exact la 1. Bucla începe la `d = 1`, deci se oprește imediat cu `return false`. Nici 2, nici 7 nu scapă. `d` nu are voie să înceapă la 1 și nu are voie să ajungă la `n`, pentru că `n % n` este tot 0.

**Încearcă tu (10 min)**  
- [ ] Pornești `d` de la 2 și te oprești la `n / 2`  
- [ ] Pui la loc și testul `if (n < 2) return false;`  
- [ ] Confirmi: 2 și 7 dau 1, 9 și 1 dau 0  

### Exemplul 5 — Două zaruri dintr-o singură aruncare

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    return rand() % 6 + 1;
}

int main() {
    srand(time(0));
    int a = zar();
    int b = a;
    cout << a << " si " << b << endl;
    return 0;
}
```

**Ce observi:**
Cele două numere sunt mereu egale. `zar` a fost chemat o dată. `b` copiază `a`. Un al doilea zar este al doilea apel: `int b = zar();`.

**Încearcă tu (8 min)**  
- [ ] Înlocuiești `int b = a;` cu `int b = zar();`  
- [ ] Rulezi de câteva ori. Uneori fețele diferă  
- [ ] Afișezi și suma `a + b`  

### Exemplul 6 — Clinica de cod (proiectul orei)

Zarul și primii stau în același fișier. `srand` este o singură dată, în `main`. `estePrim` este funcția reparată din L7.

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    return rand() % 6 + 1;
}

bool estePrim(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    srand(time(0));

    int a = zar();
    int b = zar();
    cout << a << " si " << b << endl;
    cout << "Suma: " << a + b << endl;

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

**O rulare posibilă** (tastezi `7`):
```
3 si 5
Suma: 8
n = 7
7 este prim.
```

Fețele de la tine pot fi altele. Suma trebuie să fie chiar cele două fețe. La `1`, mesajul este „nu este prim”. La `2`, „este prim”. La `9`, „nu este prim”.

**Încearcă tu (15 min)**  
- [ ] Testezi 1, 2, 9 și 7  
- [ ] Arunci de mai multe ori și verifici că fiecare față este între 1 și 6  
- [ ] Confirmi că `srand` nu este în `zar`  

---

## De făcut azi — „Clinica de cod”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `zar` returnează de la 1 la 6. `srand(time(0))` este o singură dată, în `main`. Două zaruri înseamnă două apeluri |
| **Complet** | Minim + `estePrim` în același fișier. 1 și 9 dau „nu”. 2 și 7 dau „da” |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Nicio față nu este 0 sau 7  
- [ ] Două rulări, la distanță de o secundă, pot da fețe diferite  
- [ ] (Complet) 1 nu este prim, 2 este prim  
- [ ] (Complet) `estePrim` nu are `cout` înăuntru  
- [ ] Fișierul se numește `Prenume_Nume_M3L9.cpp`

---

## Bonus ★★★ — Provocare: Mai lipsește un număr
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

După mesajul despre `n`, numără câte numere prime sunt de la 1 la 20. Codul de mai jos se compilează și afișează 7. La lecția 7 erau opt: 2, 3, 5, 7, 11, 13, 17 și 19. Găsești numărul care lipsește și repari bucla. `estePrim` rămâne neschimbat.

```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    int cate = 0;
    for (int i = 1; i < 19; i++) {
        if (estePrim(i)) cate = cate + 1;
    }
    cout << cate << endl;
    return 0;
}
```

**Ieșire:**
```
7
```

- [ ] Pe ecran apare 8, nu 7  
- [ ] 19 intră în numărătoare  
- [ ] `estePrim` nu este rescris  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Apare 0, nu apare 6 | `rand() % 6` | `rand() % 6 + 1` |
| Opt fețe egale, în aceeași secundă | `srand` este în `zar` | O singură chemare, în `main` |
| 1 este prim | Bucla nu pornește și funcția dă `true` | `if (n < 2) return false;` înainte de buclă |
| 2 și 7 nu sunt prime | `d` începe la 1 sau ajunge la `n` | `for (int d = 2; d <= n / 2; d++)` |
| Cele două zaruri sunt mereu egale | Al doilea copiază primul | `int b = zar();` |
| Primele de la 1 la 20 sunt șapte | Bucla este `i < 19` și sare peste 19 | `i` merge până la 20, inclusiv |
| Mesajul este în funcție | `cout` în `estePrim` | Funcția doar returnează. `main` afișează |

---

## Recapitulare pe scurt
- Un program care compilează poate da un răspuns fals.  
- Testezi cazuri știute: zarul între 1 și 6, 1 nu este prim, 2 este prim.  
- `srand` stă o dată, în `main`. Două zaruri înseamnă două apeluri.  
- `estePrim` iese imediat când `n < 2` și caută divizori de la 2 până la `n / 2`.  
- O buclă `i < 19` nu îl vede pe 19. De la 1 la 20 sunt opt numere prime.  

---

## Quiz scurt
- De ce un program fără eroare roșie poate fi totuși greșit?  
- Ce fețe poate da `rand() % 6`?  
- De ce `srand` în `zar` lipește aceleași fețe?  
- De ce 1 iese prim dacă lipsește testul `n < 2`?  
- De ce o buclă care începe la `d = 1` spune că niciun număr nu este prim?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Strică intenționat `+ 1`, rulează, apoi pune-l la loc.  
3. Scoate linia `if (n < 2) return false;`, testează 1, apoi pune linia înapoi.  
4. Salvează tot ca `Tema_M3L9_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple sunt deja reparate. Scrie-le, rulează-le și spune ce greșeală din lecție nu mai apare.

**Acasă 1 — Zece fețe**
```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    return rand() % 6 + 1;
}

int main() {
    srand(time(0));
    for (int i = 1; i <= 10; i++) {
        cout << zar() << " ";
    }
    cout << endl;
    return 0;
}
```
Zece numere, toate între 1 și 6.

**Acasă 2 — Patru teste**
```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    cout << estePrim(1) << endl;
    cout << estePrim(2) << endl;
    cout << estePrim(7) << endl;
    cout << estePrim(9) << endl;
    return 0;
}
```
Ieșirea este 0, 1, 1, 0.

**Acasă 3 — Zar și prim**
```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int zar() {
    return rand() % 6 + 1;
}

bool estePrim(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    srand(time(0));
    int a = zar();
    int b = zar();
    cout << a << " si " << b << endl;
    cout << estePrim(2) << endl;
    cout << estePrim(1) << endl;
    return 0;
}
```
Două fețe, apoi 1 și 0.

**Acasă 4 — Opt prime**
```cpp
#include <iostream>
using namespace std;

bool estePrim(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / 2; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    int cate = 0;
    for (int i = 1; i <= 20; i++) {
        if (estePrim(i)) {
            cout << i << " ";
            cate = cate + 1;
        }
    }
    cout << endl;
    cout << cate << endl;
    return 0;
}
```
```
2 3 5 7 11 13 17 19
8
```

---

## Ce urmează — Lecția 10
Construim generatorul de parole. Folosești funcții, `string` și `rand` în același proiect. Este proiectul final al modulului.
