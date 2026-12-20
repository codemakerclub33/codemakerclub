# LECȚIA 6 — Cifrele unui număr
### Ultima cifră, suma și oglinditul
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi nu mai tai un cuvânt în litere. Tai un număr în cifre. Ultima cifră iese cu restul împărțirii la 10. O tai, și repeți. La final afli suma cifrelor și numărul scris invers.  
> Fișier: `Prenume_Nume_M3L6.cpp`  
> Fișier nou. Oglinda din L5 rămâne salvată.

---

## Ce facem azi
La final scoți ultima cifră cu `n % 10`, o tai cu `n / 10` și repeți cât `n` este mai mare decât 0. O funcție returnează suma cifrelor. Alta returnează numărul scris invers. Lucrăm cu numere de la 0 în sus. Numerele negative le lăsăm pe dinafară.

`0` are suma cifrelor 0. Oglinditul lui `120` este `21`, nu `021`: un număr nu începe cu zero.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L5 și ultima cifră (**Exemplul 1**) |
| 15–45 | Suma cifrelor și numărul invers (**Exemplele 2–3**) |
| 45–70 | Copia din funcție și cifrele lui 0 (**Exemplele 4–5**) |
| 70–115 | Proiectul: Cifrele unui număr + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `n % 10` | Ultima cifră, restul împărțirii la 10 | `4827 % 10` este 7 |
| `n / 10` | Taie ultima cifră. La `int`, zecimalele dispar | `4827 / 10` este 482 |
| `while (n > 0)` | Repetă cât mai sunt cifre. La 0, bucla nu pornește | în `sumaCifrelor` |
| `rezultat * 10 + cifra` | Pune cifra la sfârșitul numărului nou | `72 * 10 + 8` este 728 |

Parametrul este o copie, ca la L2. Bucla îl poate strica. Numărul din `main` rămâne întreg.

---

## Pas cu pas

### Exemplul 1 — Cifrele, de la coadă

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 4827;
    cout << "Cifrele: ";
    while (n > 0) {
        int cifra = n % 10;
        cout << cifra << " ";
        n = n / 10;
    }
    cout << endl;
    return 0;
}
```

**Ieșire:**
```
Cifrele: 7 2 8 4
```

`4827` dă cifra 7 și rămâne `482`. Apoi 2 și rămâne `48`. Apoi 8 și rămâne `4`. Apoi 4 și rămâne `0`. Bucla se oprește. Cifrele ies de la coadă spre cap. După buclă, `n` este 0. Numărul inițial s-a pierdut.

**Încearcă tu (8 min)**  
- [ ] Pornești de la `305` și prevezi cifrele, apoi rulezi și verifici pe ecran  
- [ ] Salvezi numărul într-o variabilă `copie` înainte de buclă și o afișezi la final  
- [ ] Pornești de la `7` și spui câte ture face bucla  

### Exemplul 2 — Suma cifrelor

```cpp
#include <iostream>
using namespace std;

int sumaCifrelor(int n) {
    int suma = 0;
    while (n > 0) {
        suma = suma + n % 10;
        n = n / 10;
    }
    return suma;
}

int main() {
    cout << sumaCifrelor(4827) << endl;
    cout << sumaCifrelor(100) << endl;
    cout << sumaCifrelor(0) << endl;
    return 0;
}
```

**Ieșire:**
```
21
1
0
```

`4 + 8 + 2 + 7` este 21. La `100`, zerourile adună 0, deci suma este 1. La `0`, bucla nu pornește și suma rămâne 0. Funcția returnează numărul. Nu îl afișează din interior.

**Încearcă tu (8 min)**  
- [ ] Calculezi cu aplicația **Calculator** suma cifrelor lui `12345`, apoi o verifici în program  
- [ ] Afișezi `sumaCifrelor(9)` și `sumaCifrelor(10)`  
- [ ] Salvezi rezultatul într-o variabilă și îl mai aduni cu 1  

### Exemplul 3 — Numărul scris invers

La fiecare pas pui cifra la sfârșitul unui număr nou: îl înmulțești cu 10 și aduni cifra.

```cpp
#include <iostream>
using namespace std;

int oglindit(int n) {
    int rezultat = 0;
    while (n > 0) {
        int cifra = n % 10;
        rezultat = rezultat * 10 + cifra;
        n = n / 10;
    }
    return rezultat;
}

int main() {
    cout << oglindit(4827) << endl;
    cout << oglindit(120) << endl;
    cout << oglindit(9) << endl;
    return 0;
}
```

**Ieșire:**
```
7284
21
9
```

Pentru `4827`, rezultatul trece prin 7, apoi 72, apoi 728, apoi 7284. Pentru `120`, cifrele sunt 0, 2 și 1. Numărul nou devine 0, apoi 2, apoi 21. Zero din față dispare. `9` rămâne `9`.

**Încearcă tu (10 min)**  
- [ ] Verifici `oglindit(100)` și spui de ce nu apare `001`  
- [ ] Verifici `oglindit(1221)`  
- [ ] Afișezi și suma, și oglinditul lui `25`  

### Exemplul 4 — Funcția păstrează numărul din `main`

```cpp
#include <iostream>
using namespace std;

int sumaCifrelor(int n) {
    int suma = 0;
    while (n > 0) {
        suma = suma + n % 10;
        n = n / 10;
    }
    return suma;
}

int main() {
    int numar = 4827;
    cout << sumaCifrelor(numar) << endl;
    cout << numar << endl;
    return 0;
}
```

**Ieșire:**
```
21
4827
```

Bucla aduce copia la 0. `numar` din `main` rămâne `4827`. De aceea poți chema și `sumaCifrelor(numar)`, și `oglindit(numar)`, pe același număr.

**Încearcă tu (8 min)**  
- [ ] Chemi ambele funcții pe `305` și verifici că `numar` rămâne `305`  
- [ ] Muți bucla în `main`, fără funcție, și vezi că `numar` devine 0  
- [ ] Afișezi `numar` înainte și după apel  

### Exemplul 5 — Câte cifre, inclusiv la 0

Cu `while (n > 0)`, numărul `0` are 0 cifre. Asta este greșit: `0` este o cifră. `do-while` face tura o dată și abia apoi întreabă.

```cpp
#include <iostream>
using namespace std;

int numarCifre(int n) {
    int cifre = 0;
    do {
        cifre = cifre + 1;
        n = n / 10;
    } while (n > 0);
    return cifre;
}

int main() {
    cout << numarCifre(7) << endl;
    cout << numarCifre(4827) << endl;
    cout << numarCifre(0) << endl;
    return 0;
}
```

**Ieșire:**
```
1
4
1
```

`7` are o cifră. `4827` are patru. `0` intră o dată în `do`, apoi `n` este 0 și bucla se oprește. `do-while` îl știi din Modulul 2: corpul se execută măcar o dată.

**Încearcă tu (8 min)**  
- [ ] Afișezi câte cifre au `100` și `999`  
- [ ] Schimbi `do-while` în `while (n > 0)` și vezi ce dă `numarCifre(0)`  
- [ ] Pui funcția lângă `sumaCifrelor` și le chemi pe același număr  

### Exemplul 6 — Cifrele unui număr (proiectul orei)

```cpp
#include <iostream>
using namespace std;

int sumaCifrelor(int n) {
    int suma = 0;
    while (n > 0) {
        suma = suma + n % 10;
        n = n / 10;
    }
    return suma;
}

int oglindit(int n) {
    int rezultat = 0;
    while (n > 0) {
        rezultat = rezultat * 10 + n % 10;
        n = n / 10;
    }
    return rezultat;
}

int main() {
    int n;
    cout << "n = ";
    cin >> n;

    if (n < 0) {
        cout << "Scrie un numar de la 0 in sus." << endl;
        return 0;
    }

    cout << "Suma cifrelor: " << sumaCifrelor(n) << endl;
    cout << "Oglindit: " << oglindit(n) << endl;
    return 0;
}
```

**Rulare** (tastezi `4827`):
```
n = 4827
Suma cifrelor: 21
Oglindit: 7284
```

**Rulare** (tastezi `120`):
```
n = 120
Suma cifrelor: 3
Oglindit: 21
```

Ambele funcții primesc același `n`. Fiecare lucrează pe copia ei. Pentru `0`, suma este 0 și oglinditul este 0.

**Încearcă tu (15 min)**  
- [ ] Rulezi cu `4827`, `120`, `9` și `0`  
- [ ] Rulezi cu un număr negativ și citești mesajul  
- [ ] Mai afișezi încă o dată `n` la final și verifici că nu s-a schimbat  

---

## De făcut azi — „Cifrele unui număr”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `sumaCifrelor` returnează suma. `main` citește `n` de la 0 în sus și afișează rezultatul. Pentru `0`, suma este 0 |
| **Complet** | Minim + `oglindit` pe același `n`. `120` devine `21`. Un număr negativ primește mesaj, nu un calcul |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Pentru `4827`, suma este 21  
- [ ] Pentru `100`, suma este 1  
- [ ] Pentru `0`, suma este 0  
- [ ] (Complet) Pentru `4827`, oglinditul este 7284  
- [ ] (Complet) Pentru `120`, oglinditul este 21, nu 021  
- [ ] Fișierul se numește `Prenume_Nume_M3L6.cpp`

---

## Bonus ★★★ — Provocare: Câte cifre are
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi `numarCifre`, cu `do-while`, ca să numeri și pe `0`. În `main`, după sumă și oglindit, afișezi și câte cifre are `n`.

- [ ] `4827` are 4 cifre  
- [ ] `0` are 1 cifră, nu 0  
- [ ] `100` are 3 cifre  
- [ ] Funcția nu are `cout`. Numărul iese prin `return`  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Cifrele ies în ordine, nu de la coadă | Ai afișat `n` întreg, nu `n % 10` | Ultima cifră este `n % 10` |
| Bucla nu se oprește | Ai uitat `n = n / 10` | Fără tăiere, `n` rămâne la fel |
| Suma este doar ultima cifră | `suma = n % 10` în loc de `suma = suma + ...` | Aduni la suma veche |
| `120` invers este 21, dar te așteptai la 021 | Un `int` nu ține zerouri în față | Asta este rezultatul corect |
| `0` are 0 cifre | Ai folosit `while (n > 0)` | Pentru numărul de cifre, `do-while` |
| Numărul din `main` devine 0 | Bucla este în `main`, pe `n` | Mută bucla într-o funcție. Parametrul este copie |
| La număr negativ ies cifre ciudate | `%` pe un număr negativ nu dă cifra de la 0 la 9 | Refuză `n < 0` |
| Oglinditul se strică la numere foarte lungi | Rezultatul nu încape în `int` | Rămâi la numere de câteva cifre, ca `4827` |

---

## Recapitulare pe scurt
- `n % 10` este ultima cifră. `n / 10` o taie.  
- `while (n > 0)` trece prin toate cifrele, de la coadă.  
- Suma pornește de la 0. La numărul `0`, bucla nu pornește și suma rămâne 0.  
- Oglinditul se construiește cu `rezultat * 10 + cifra`. Zerourile din față dispar.  
- Parametrul este o copie. `main` își păstrează numărul.  
- Ca să numeri cifrele lui `0`, folosești `do-while`, nu `while`.  

---

## Quiz scurt
- Ce dau `4827 % 10` și `4827 / 10`?  
- De ce cifrele apar de la coadă spre cap?  
- Cât este suma cifrelor lui `0` și de ce?  
- De ce oglinditul lui `120` este `21`?  
- De ce `while (n > 0)` spune că `0` are zero cifre?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Calculează cu aplicația **Calculator** suma și oglinditul lui `907`, apoi verifică în program.  
3. Scrie `ultimaCifra(int n)`, care returnează `n % 10`.  
4. Salvează tot ca `Tema_M3L6_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Ultima cifră**
```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 4827;
    cout << n % 10 << endl;
    cout << n / 10 << endl;
    return 0;
}
```
Pe ecran: 7, apoi 482.

**Acasă 2 — Suma lui 100**
```cpp
#include <iostream>
using namespace std;

int sumaCifrelor(int n) {
    int suma = 0;
    while (n > 0) {
        suma = suma + n % 10;
        n = n / 10;
    }
    return suma;
}

int main() {
    cout << sumaCifrelor(100) << endl;
    return 0;
}
```
Suma este 1.

**Acasă 3 — Inversul lui 120**
```cpp
#include <iostream>
using namespace std;

int oglindit(int n) {
    int rezultat = 0;
    while (n > 0) {
        rezultat = rezultat * 10 + n % 10;
        n = n / 10;
    }
    return rezultat;
}

int main() {
    cout << oglindit(120) << endl;
    return 0;
}
```
Pe ecran: 21.

**Acasă 4 — Cifrele lui 0**
```cpp
#include <iostream>
using namespace std;

int numarCifre(int n) {
    int cifre = 0;
    do {
        cifre = cifre + 1;
        n = n / 10;
    } while (n > 0);
    return cifre;
}

int main() {
    cout << numarCifre(0) << endl;
    cout << numarCifre(100) << endl;
    return 0;
}
```
Întâi 1, apoi 3.

---

## Ce urmează — Lecția 7
Un număr este prim dacă se împarte exact doar la 1 și la el însuși. Verificăm divizorii, unul câte unul.
