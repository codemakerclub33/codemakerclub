# LECȚIA 8 — Zaruri virtuale
### Numere la întâmplare, de la 1 la 6
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi calculatorul alege un număr pe care nu îl scrii tu. `rand` dă un număr mare, la întâmplare. Cu restul împărțirii îl aduci pe un zar, de la 1 la 6. La final arunci două zaruri și afli suma.  
> Fișier: `Prenume_Nume_M3L8.cpp`  
> Fișier nou. Verificatorul din L7 rămâne salvat.

---

## Ce facem azi
La final pornești generatorul o singură dată, cu `srand(time(0))`, și scrii o funcție `zar` care returnează un număr de la 1 la 6. Arunci două zaruri, afișezi fețele și suma. Fiecare rulare poate da alte numere. Asta este corect.

Nu ghicim un număr secret și nu amestecăm liste. Azi zarul trebuie doar să stea între 1 și 6, iar pornirea să nu se repete în buclă.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | De ce `rand` singur se repetă (**Exemplele 1–2**) |
| 20–50 | Zarul, de la 1 la 6 (**Exemplele 3–4**) |
| 50–70 | Două zaruri și suma (**Exemplul 5**) |
| 70–115 | Proiectul: Zaruri virtuale + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `#include <cstdlib>` | Aduce `rand` și `srand` | lângă `iostream` |
| `#include <ctime>` | Aduce `time`, ca să pornești generatorul din ora curentă | lângă celelalte |
| `srand(time(0));` | Pornește șirul. Se cheamă **o singură dată**, la începutul lui `main` | înainte de orice `rand` |
| `rand() % 6 + 1` | Un număr de la 1 la 6 | `rand() % 6` singur dă de la 0 la 5 |

`rand` nu este cu adevărat la întâmplare. Este un șir calculat. Fără `srand`, șirul pornește din același loc la fiecare rulare. Cu `srand(time(0))`, pornește din secunda curentă, deci o rulare nouă, într-o altă secundă, dă alte numere.

---

## Pas cu pas

### Exemplul 1 — Același șir, de fiecare dată

```cpp
#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    cout << rand() << endl;
    cout << rand() << endl;
    cout << rand() << endl;
    return 0;
}
```

**Ce observi:**
Rulează programul de două ori. Cele trei numere sunt mari și, a doua oară, sunt aceleași. Nu ai un zar. Ai începutul unui șir fix.

**Încearcă tu (8 min)**  
- [ ] Rulezi de două ori și compari cele trei numere  
- [ ] Mai adaugi un `rand` și vezi că al patrulea număr este și el la fel la a doua rulare  
- [ ] Spui de ce numerele nu sunt între 1 și 6  

### Exemplul 2 — O pornire, la început

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(0));
    cout << rand() << endl;
    cout << rand() << endl;
    cout << rand() << endl;
    return 0;
}
```

**Ce observi:**
Prima rulare dă trei numere. Aștepți o secundă și rulezi din nou. Numerele s-au schimbat. `srand(time(0))` stă o singură dată, înainte de buclă și în afara funcțiilor care aruncă zarul. Dacă o pui în buclă, în aceeași secundă `time(0)` nu se schimbă și primești același număr de mai multe ori.

**Încearcă tu (8 min)**  
- [ ] Rulezi de două ori, cu o pauză de o secundă între rulări  
- [ ] Muți `srand(time(0));` înăuntrul unei bucle de trei pași și spui ce se întâmplă  
- [ ] O pui la loc, o singură dată, înainte de afișări  

### Exemplul 3 — Un zar

`rand() % 6` dă restul împărțirii la 6, deci 0, 1, 2, 3, 4 sau 5. Aduni 1 și ajungi la fețele zarului.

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
    for (int i = 1; i <= 8; i++) {
        cout << zar() << " ";
    }
    cout << endl;
    return 0;
}
```

**O rulare posibilă:**
```
3 6 1 4 2 6 5 1
```

La tine lista poate fi alta. Toate numerele sunt între 1 și 6. Niciun 0 și niciun 7. `srand` este în `main`, nu în `zar`. Dacă ar fi în `zar`, cele opt aruncări din aceeași secundă ar putea fi egale.

**Încearcă tu (10 min)**  
- [ ] Rulezi de trei ori și verifici că fiecare număr este de la 1 la 6  
- [ ] Schimbi 8 în 20  
- [ ] Ștergi `+ 1` și spui ce număr nou poate apărea  

### Exemplul 4 — De la `a` la `b`

Aceeași idee, pentru orice interval închis. De la `a` la `b` sunt `b - a + 1` valori.

```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int intre(int a, int b) {
    return a + rand() % (b - a + 1);
}

int main() {
    srand(time(0));
    cout << intre(1, 6) << endl;
    cout << intre(1, 6) << endl;
    cout << intre(10, 12) << endl;
    return 0;
}
```

**Ce observi:**
Primele două numere sunt fețe de zar. Al treilea este 10, 11 sau 12. `intre(1, 6)` este același lucru cu `rand() % 6 + 1`. `a` trebuie să fie mai mic sau egal cu `b`. Dacă sunt egale, funcția returnează mereu `a`.

**Încearcă tu (8 min)**  
- [ ] Afișezi cinci numere între 1 și 6  
- [ ] Afișezi un număr între 1 și 2, ca o monedă  
- [ ] Schimbi în `intre(6, 1)` și spui de ce intervalul nu mai are sens  

### Exemplul 5 — Două zaruri și suma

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
    int b = zar();
    cout << a << " si " << b << endl;
    cout << "Suma: " << a + b << endl;
    return 0;
}
```

**O rulare posibilă:**
```
4 si 6
Suma: 10
```

Suma cea mai mică este 2. Cea mai mare este 12. `a` și `b` sunt două apeluri, deci pot fi diferite. Dacă scrii `zar()` o dată și folosești aceeași variabilă de două ori, ai un singur zar, afișat de două ori.

**Încearcă tu (8 min)**  
- [ ] Rulezi de cinci ori și notezi sumele  
- [ ] Afișezi și diferența dintre zaruri, fără număr negativ: pe cel mai mare minus cel mai mic  
- [ ] Arunci trei zaruri și aduni toate fețele  

### Exemplul 6 — Zaruri virtuale (proiectul orei)

Utilizatorul spune de câte ori se aruncă perechea. La fiecare aruncare vezi cele două fețe și suma.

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

    int n;
    cout << "De cate ori aruncam? ";
    cin >> n;

    for (int i = 1; i <= n; i++) {
        int a = zar();
        int b = zar();
        cout << "Aruncarea " << i << ": " << a << " si " << b;
        cout << ", suma " << a + b << endl;
    }
    return 0;
}
```

**O rulare posibilă** (tastezi `3`):
```
De cate ori aruncam? 3
Aruncarea 1: 2 si 5, suma 7
Aruncarea 2: 6 si 6, suma 12
Aruncarea 3: 1 si 4, suma 5
```

Fețele de la tine vor fi altele. Verifici regula, nu lista: fiecare față este între 1 și 6, iar suma este chiar `a + b`.

**Încearcă tu (15 min)**  
- [ ] Arunci de 10 ori și verifici că nicio față nu este 0 sau 7  
- [ ] Cauți în listă o dublă, două fețe egale. Dacă nu apare, mai arunci o dată  
- [ ] Rulezi din nou, imediat, și vezi că șirul s-a schimbat sau, în aceeași secundă, poate fi la fel  

---

## De făcut azi — „Zaruri virtuale”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `srand(time(0))` o singură dată, în `main`. Funcția `zar` returnează `rand() % 6 + 1`. Programul aruncă două zaruri și le afișează |
| **Complet** | Minim + suma celor două fețe, și un `for` care aruncă de `n` ori, cu `n` citit de la tastatură |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <cstdlib>` și `#include <ctime>`  
- [ ] `srand` este apelat o singură dată, în `main`  
- [ ] Fiecare față este între 1 și 6  
- [ ] (Complet) Suma afișată este egală cu cele două fețe adunate  
- [ ] (Complet) La două rulări, la distanță de o secundă, șirurile pot diferi  
- [ ] Fișierul se numește `Prenume_Nume_M3L8.cpp`

---

## Bonus ★★★ — Provocare: Până la dublă
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

După cele `n` aruncări, zarurile continuă singure până când cele două fețe sunt egale. Numără câte aruncări i-au trebuit. Folosești `do-while`: arunci o dată, apoi repeți cât timp `a` și `b` diferă.

- [ ] Se afișează fiecare pereche, inclusiv dubla de la final  
- [ ] La dublă, bucla se oprește  
- [ ] Pe ecran apare câte aruncări au fost până la dublă  
- [ ] `srand` nu este mutat în buclă și nu este chemat din `zar`  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Aceeași listă la fiecare rulare | Lipsește `srand` | `srand(time(0));` la începutul lui `main` |
| Aceeași față de opt ori, într-o secundă | `srand` este în buclă sau în `zar` | O singură chemare, în `main` |
| Apare 0 sau apare 7 | Ai uitat `+ 1`, sau ai scris `% 7` | `rand() % 6 + 1` |
| Ambele zaruri sunt mereu egale | Ai aruncat o dată și ai copiat variabila | Două apeluri: `int a = zar(); int b = zar();` |
| `intre(6, 1)` dă numere ciudate | `a` este mai mare decât `b` | Primul argument este capătul mic |
| Eroare la `time` | Lipsește biblioteca | `#include <ctime>` |
| Eroare la `rand` | Lipsește biblioteca | `#include <cstdlib>` |
| Suma nu se potrivește cu fețele | Ai adunat alte variabile | `a + b`, chiar aceleași valori afișate |

---

## Recapitulare pe scurt
- `rand` dă un număr mare dintr-un șir. Fără `srand`, șirul reîncepe la fel.  
- `srand(time(0))` se cheamă o singură dată, în `main`.  
- Un zar este `rand() % 6 + 1`.  
- De la `a` la `b`: `a + rand() % (b - a + 1)`.  
- Două zaruri înseamnă două apeluri. Suma lor este între 2 și 12.  
- La numerele aleatoare verifici regula, nu o listă fixă de rezultate.  

---

## Quiz scurt
- De ce a doua rulare fără `srand` dă aceleași numere?  
- De ce `srand` nu stă în funcția `zar`?  
- Ce numere poate da `rand() % 6` și ce numere poate da `rand() % 6 + 1`?  
- Cum arunci două zaruri care pot fi diferite?  
- Care este suma cea mai mică și suma cea mai mare la două zaruri?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Aruncă un zar de 30 de ori și numără câte fețe de 6 au ieșit.  
3. Aruncă două zaruri până suma este 7. Numără încercările.  
4. Salvează tot ca `Tema_M3L8_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le. Numerele de pe ecran pot fi altele.

**Acasă 1 — Trei numere mari**
```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(0));
    cout << rand() << endl;
    cout << rand() << endl;
    cout << rand() << endl;
    return 0;
}
```
Rulează de două ori. Listele diferă dacă între rulări trece o secundă.

**Acasă 2 — Opt fețe**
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
    for (int i = 1; i <= 8; i++) {
        cout << zar() << " ";
    }
    cout << endl;
    return 0;
}
```
Opt numere, toate între 1 și 6.

**Acasă 3 — Suma**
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
    int b = zar();
    cout << a << " si " << b << endl;
    cout << a + b << endl;
    return 0;
}
```
Suma este între 2 și 12.

**Acasă 4 — O monedă**
```cpp
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(0));
    if (rand() % 2 == 0) {
        cout << "cap" << endl;
    } else {
        cout << "pajura" << endl;
    }
    return 0;
}
```
`rand() % 2` este 0 sau 1. 0 înseamnă cap, 1 înseamnă pajură.

---

## Ce urmează — Lecția 9
Luăm programe care se compilează, dar mint: un zar care poate da 0 și un verificator care spune că 1 este prim. Le reparăm în același fișier. Este clinica de cod.
