# LECȚIA 5 — Oglinda cuvintelor
### Același text, citit din două părți
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Azi compari un cuvânt cu el însuși, de la capete spre mijloc. Dacă toate perechile se potrivesc, cuvântul se citește la fel și invers. Se numește oglindă. `capac` este o oglindă. `masa` nu este.  
> Fișier: `Prenume_Nume_M3L5.cpp`  
> Fișier nou. Numărătorul din L4 rămâne salvat.

---

## Ce facem azi
La final iei două poziții din același `string`: una de la început, una de la sfârșit. Le apropii până la mijloc. Funcția returnează da sau nu. O literă și textul gol sunt oglinzi. Literele mari și mici nu se confundă.

Nu sărim peste spații și nu transformăm literele. Ce este în text, aia comparăm.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L4 și prima pereche (**Exemplul 1**) |
| 15–40 | Toate perechile, până la mijloc (**Exemplele 2–3**) |
| 40–70 | O literă, textul gol, literele mari (**Exemplele 4–5**) |
| 70–115 | Proiectul: Oglinda cuvintelor + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `text[i]` și `text[n - 1 - i]` | Perechea: litera de pe `i` și litera oglindită | la `i = 0`, prima și ultima |
| `i < n / 2` | Te oprești la mijloc. A doua jumătate sunt aceleași perechi | pentru 5 litere, verifici 2 perechi |
| `return false;` | Ai găsit o pereche diferită. Nu mai are rost să continui | în `esteOglinda` |
| `return true;` | Toate perechile s-au potrivit | după buclă |

`n / 2` la numere întregi taie zecimalele. 5 împărțit la 2 dă 2. Litera din mijloc, la un cuvânt cu lungime impară, se compară cu ea însăși, deci nu trebuie verificată.

---

## Pas cu pas

### Exemplul 1 — Prima pereche

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "capac";
    int n = (int)text.length();
    cout << text[0] << " si " << text[n - 1] << endl;
    return 0;
}
```

**Ieșire:**
```
c si c
```

`"capac"` are 5 litere. Poziția 0 este `c`. Ultima, `n - 1`, este tot `c`. O singură pereche nu ajunge: `masa` începe și se termină cu litere diferite, dar trebuie să vedem și mijlocul la cuvintele care pornesc bine.

**Încearcă tu (8 min)**  
- [ ] Afișezi prima și ultima literă din `"cojoc"`  
- [ ] Afișezi prima și ultima din `"masa"`  
- [ ] Schimbi textul în `"ana"` și spui dacă prima pereche se potrivește  

### Exemplul 2 — Toate perechile

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "capac";
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        cout << i << ": " << text[i] << " si " << text[n - 1 - i] << endl;
    }
    return 0;
}
```

**Ieșire:**
```
0: c si c
1: a si a
```

Poziția 2 este `p`, mijlocul. Nu intră în buclă, pentru că `i < 5 / 2` se oprește la 2. Perechea lui 0 este 4. Perechea lui 1 este 3. Formula este mereu `n - 1 - i`.

**Încearcă tu (8 min)**  
- [ ] Rulezi același program cu `"cojoc"`  
- [ ] Îl rulezi cu `"masa"` și spui care pereche nu se potrivește  
- [ ] Îl rulezi cu `"abba"` și numeri câte perechi apar  

### Exemplul 3 — Funcția răspunde da sau nu

La prima pereche diferită te oprești. Dacă bucla se termină, toate s-au potrivit.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    cout << esteOglinda("capac") << endl;
    cout << esteOglinda("masa") << endl;
    return 0;
}
```

**Ieșire:**
```
1
0
```

`1` înseamnă adevărat, `0` înseamnă fals, ca la `estePar` din L3. La `"masa"`, prima pereche este `m` și `a`. `return false;` iese imediat. Restul literelor nu se mai uită.

**Încearcă tu (10 min)**  
- [ ] Testezi `"cojoc"`, `"ana"` și `"abc"`  
- [ ] Pui rezultatul într-un `if` și afișezi „da” sau „nu”, nu `1` și `0`  
- [ ] Testezi `"abca"` și spui la ce pereche se oprește  

### Exemplul 4 — O literă și textul gol

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    cout << esteOglinda("a") << endl;
    cout << esteOglinda("") << endl;
    return 0;
}
```

**Ieșire:**
```
1
1
```

La o literă, `n / 2` este 0. Bucla nu pornește. Nu există pereche de comparat, deci cuvântul este oglindă. La textul gol se întâmplă la fel. Nu împărți și nu citi `text[0]` înainte să știi că există litere. Funcția de mai sus nu o face.

**Încearcă tu (8 min)**  
- [ ] Testezi `"z"` și `"bb"`  
- [ ] Testezi un text de 2 spații: `"  "`  
- [ ] Spui de ce `"aa"` intră o dată în buclă, iar `"a"` niciodată  

### Exemplul 5 — Literele mari contează

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    if (esteOglinda("ana")) {
        cout << "ana este oglinda" << endl;
    }
    if (!esteOglinda("Ana")) {
        cout << "Ana nu este oglinda" << endl;
    }
    return 0;
}
```

**Ieșire:**
```
ana este oglinda
Ana nu este oglinda
```

`A` și `a` nu sunt același caracter. Spațiul contează și el: `"a a"` are perechea `a` cu `a`, iar spațiul din mijloc rămâne necomparat. `"ab a"` nu este oglindă: `a` se potrivește cu `a`, dar `b` nu se potrivește cu spațiul.

**Încearcă tu (8 min)**  
- [ ] Testezi `"Ana"` și `"anA"`  
- [ ] Testezi `"a a"`  
- [ ] Testezi `"ab a"` și spui ce perechi se compară  

### Exemplul 6 — Oglinda cuvintelor (proiectul orei)

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    string text;
    cout << "Scrie un cuvant: ";
    getline(cin, text);

    if (esteOglinda(text)) {
        cout << "Este oglinda." << endl;
    } else {
        cout << "Nu este oglinda." << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `capac`):
```
Scrie un cuvant: capac
Este oglinda.
```

**Rulare** (tastezi `masa`):
```
Scrie un cuvant: masa
Nu este oglinda.
```

`getline` păstrează și spațiile, dacă tastezi mai multe cuvinte. Atunci și spațiile trebuie să se oglindească. Pentru proiect, un singur cuvânt este de ajuns.

**Încearcă tu (15 min)**  
- [ ] Testezi `capac`, `cojoc`, `masa` și `a`  
- [ ] Testezi `Ana` și explici de ce răspunsul este nu  
- [ ] Testezi textul gol: apeși Enter direct  

---

## De făcut azi — „Oglinda cuvintelor”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Funcția `esteOglinda` compară perechile cu `i` și `n - 1 - i` și returnează da sau nu. `main` citește un cuvânt și afișează mesajul |
| **Complet** | Minim + se oprește la prima pereche diferită. O literă și textul gol sunt oglinzi. `Ana` nu este oglindă |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] `capac` și `cojoc` sunt oglinzi  
- [ ] `masa` nu este oglindă  
- [ ] `a` și Enter fără text sunt oglinzi  
- [ ] (Complet) La `masa`, funcția iese la prima pereche, cu `return false`  
- [ ] (Complet) `Ana` nu este oglindă  
- [ ] Fișierul se numește `Prenume_Nume_M3L5.cpp`

---

## Bonus ★★★ — Provocare: Cuvântul scris invers
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi `string invers(string text)`. Construiește un text nou, de la ultima literă spre prima, și îl returnează. Nu afișa din interior. În `main`, după mesajul de oglindă, afișezi și inversul. La fiecare pas lipești litera la sfârșitul textului nou: `rezultat = rezultat + text[i]`, iar `i` pornește de la ultima poziție și coboară până la 0. Codul întreg este la **Acasă 4**.

- [ ] Inversul lui `masa` este `asam`  
- [ ] Inversul lui `capac` este tot `capac`  
- [ ] Pentru textul gol, inversul este tot gol  
- [ ] `esteOglinda` rămâne neschimbată. Doar o chemi, nu o rescrii  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `capac` iese „nu” | Compari `text[i]` cu `text[i]` | Perechea este `text[n - 1 - i]` |
| Bucla trece de mijloc | Ai scris `i < n` | `i < n / 2` |
| Programul se blochează la text gol | Ceri `text[0]` înainte de buclă | Bucla cu `n / 2` nu citește nimic dacă `n` este 0 |
| `Ana` iese „da” | Ai crezut că `A` și `a` sunt la fel | Sunt caractere diferite |
| Ultima poziție este `n` | Ai uitat că pozițiile pornesc de la 0 | Ultima este `n - 1` |
| `return false` este după buclă | Se întoarce fals și când toate perechile sunt bune | `return false` este în `if`. După buclă, `return true` |
| Inversul este incomplet | Ai pornit bucla de la `n`, nu de la `n - 1` | Prima literă pusă în invers este ultima din text |
| Mesajul apare de mai multe ori | Ai `cout` în funcție, în buclă | Funcția returnează. `main` afișează o dată |

---

## Recapitulare pe scurt
- O oglindă se citește la fel din ambele capete.  
- Perechea poziției `i` este `n - 1 - i`.  
- Verifici doar până la `n / 2`. Litera din mijloc rămâne.  
- La prima pereche diferită, `return false`. Dacă bucla se termină, `return true`.  
- O literă și textul gol sunt oglinzi: nu au perechi de comparat.  
- `A` și `a` nu se potrivesc. Spațiul contează și el.  

---

## Quiz scurt
- Ce perechi se verifică în `"capac"`?  
- De ce bucla merge doar până la `n / 2`?  
- De ce `"a"` este oglindă?  
- De ce `"Ana"` nu este oglindă?  
- Unde pui `return false` și unde pui `return true`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Găsește încă două cuvinte oglindă, de cel puțin 4 litere, și testează-le.  
3. Afișează perechile dintr-un cuvânt care nu este oglindă și încercuiește prima pereche diferită.  
4. Salvează tot ca `Tema_M3L5_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — O pereche**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "cojoc";
    int n = (int)text.length();
    cout << text[0] << " si " << text[n - 1] << endl;
    return 0;
}
```
Pe ecran: `c si c`.

**Acasă 2 — Este sau nu**
```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    if (esteOglinda("cojoc")) {
        cout << "da" << endl;
    } else {
        cout << "nu" << endl;
    }
    return 0;
}
```
`cojoc` este oglindă, deci apare „da”.

**Acasă 3 — O literă**
```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteOglinda(string text) {
    int n = (int)text.length();
    for (int i = 0; i < n / 2; i++) {
        if (text[i] != text[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

int main() {
    cout << esteOglinda("z") << endl;
    cout << esteOglinda("ab") << endl;
    return 0;
}
```
Întâi 1, pentru `z`. Apoi 0, pentru `ab`.

**Acasă 4 — Inversul**
```cpp
#include <iostream>
#include <string>
using namespace std;

string invers(string text) {
    string rezultat = "";
    for (int i = (int)text.length() - 1; i >= 0; i--) {
        rezultat = rezultat + text[i];
    }
    return rezultat;
}

int main() {
    cout << invers("masa") << endl;
    return 0;
}
```
Pe ecran: `asam`.

---

## Ce urmează — Lecția 6
Lăsăm cuvintele și ne uităm la cifrele unui număr: ultima cifră, suma cifrelor și numărul scris invers.
