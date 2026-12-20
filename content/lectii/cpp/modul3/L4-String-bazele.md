# LECȚIA 4 — Numărător de vocale și consoane
### Primele texte: `string`
**Modulul 3 · Funcții, string, algoritmi · 2 ore**  
**Code Maker Club · Problem Solver**

> Până acum ai lucrat cu numere. Azi un `string` ține un cuvânt sau o propoziție. Îl citești întreg, treci literă cu literă și numeri vocalele și consoanele.  
> Fișier: `Prenume_Nume_M3L4.cpp`  
> Fișier nou. Factorialul din L3 rămâne salvat.

---

## Ce facem azi
La final declari un `string`, afli câte caractere are, citești o propoziție cu spații, iei o literă după poziția ei și scrii o funcție care returnează câte vocale sunt. Consoanele sunt literele care nu sunt vocale.

Numărăm `a`, `e`, `i`, `o`, `u`, mici și mari. Literele `ă`, `â`, `î` nu intră în acest numărător: programul de azi lucrează cu alfabetul simplu, fără diacritice.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Recapitulare L3 și primul text (**Exemplul 1**) |
| 15–40 | Poziția unei litere și parcurgerea (**Exemplele 2–3**) |
| 40–70 | Cuvânt sau propoziție, apoi vocalele (**Exemplele 4–5**) |
| 70–115 | Proiectul: Numărătorul + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `#include <string>` | Aduce tipul `string` | sus, lângă `iostream` |
| `string text = "Ana";` | Un text. Poți și `string text;` apoi îl citești | `string text;` |
| `text.length()` | Câte caractere are, inclusiv spațiile | `text.length()` |
| `text[0]` | Litera de pe poziția 0, adică prima | `text[text.length() - 1]` este ultima |
| `getline(cin, text)` | Citește toată linia, cu spații, până la Enter | `getline(cin, text);` |

Pozițiile încep de la **0**, nu de la 1. În `"Ana"`, `A` este pe 0, `n` pe 1, `a` pe 2.

---

## Pas cu pas

### Exemplul 1 — Un text și lungimea lui

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Ana";
    cout << text << endl;
    cout << "Lungime: " << text.length() << endl;
    return 0;
}
```

**Ieșire:**
```
Ana
Lungime: 3
```

`string` ține mai multe caractere la rând. `length()` le numără. Spațiul contează și el: `"Ana Pop"` are 7 caractere, nu 6.

**Încearcă tu (8 min)**  
- [ ] Schimbi textul în prenumele tău și afișezi lungimea  
- [ ] Pui un spațiu în text și vezi că lungimea crește cu 1  
- [ ] Afișezi lungimea textului gol `""`  

### Exemplul 2 — Prima și ultima literă

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "mare";
    cout << "Prima: " << text[0] << endl;
    cout << "Ultima: " << text[text.length() - 1] << endl;
    return 0;
}
```

**Ieșire:**
```
Prima: m
Ultima: e
```

`"mare"` are pozițiile 0, 1, 2 și 3. Ultima este `length() - 1`, adică 3, nu 4. Dacă textul este gol, `length()` este 0 și nu există ultima literă: nu scrie `text[text.length() - 1]` pe un text gol.

**Încearcă tu (8 min)**  
- [ ] Afișezi prima și ultima literă din `"cod"`  
- [ ] Afișezi litera de pe poziția 1 din `"mare"`  
- [ ] Încerci poziția 4 la `"mare"` și spui ce apare  

### Exemplul 3 — Literă cu literă

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "cod";
    for (int i = 0; i < (int)text.length(); i++) {
        cout << i << ": " << text[i] << endl;
    }
    return 0;
}
```

**Ieșire:**
```
0: c
1: o
2: d
```

`(int)` din fața lungimii o transformă în `int`, ca să o compari cu `i`. Fără buclă ai scrie `text[0]`, `text[1]`, `text[2]` și nu ar mai merge pentru un cuvânt mai lung.

**Încearcă tu (8 min)**  
- [ ] Parcurgi `"Ana"` și verifici pozițiile 0, 1 și 2  
- [ ] Afișezi literele pe același rând, despărțite de spațiu  
- [ ] Schimbi textul într-unul de 6 litere, fără să modifici bucla  

### Exemplul 4 — Un cuvânt sau toată propoziția

`cin >>` se oprește la primul spațiu. `getline` citește până la Enter.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text;
    cout << "Scrie o propozitie: ";
    getline(cin, text);
    cout << "Am citit: " << text << endl;
    cout << "Lungime: " << text.length() << endl;
    return 0;
}
```

**Rulare** (tastezi `Imi place codul`):
```
Scrie o propozitie: Imi place codul
Am citit: Imi place codul
Lungime: 15
```

Dacă în loc de `getline` pui `cin >> text`, din aceeași propoziție rămâne doar `Imi`.

Dacă ai citit înainte un număr cu `cin >>`, Enter-ul rămâne în așteptare. `getline` îl găsește imediat și citește un text gol. Înainte de `getline` pui `cin.ignore();`.

**Încearcă tu (8 min)**  
- [ ] Citești o propoziție cu două spații și verifici lungimea  
- [ ] Înlocuiești `getline` cu `cin >>` și scrii aceeași propoziție  
- [ ] Pui `cin.ignore();` într-un program care citește întâi un număr, apoi un nume cu spațiu  

### Exemplul 5 — Câte vocale

Vocalele de azi: `a`, `e`, `i`, `o`, `u` și variantele mari. Funcția nu afișează. Returnează numărul, ca la factorial.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteVocala(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
        || c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U';
}

int vocale(string text) {
    int n = 0;
    for (int i = 0; i < (int)text.length(); i++) {
        if (esteVocala(text[i])) {
            n++;
        }
    }
    return n;
}

int main() {
    cout << vocale("Ana") << endl;
    cout << vocale("cod") << endl;
    return 0;
}
```

**Ieșire:**
```
2
1
```

`"Ana"` are `A` și `a`. `"cod"` are doar `o`. Spațiul, cifra și punctul nu sunt vocale, deci nu se adună.

**Încearcă tu (10 min)**  
- [ ] Afișezi vocalele din `"mere"` și din `"xyz"`  
- [ ] Afișezi vocalele din `"AEiou"`  
- [ ] Salvezi rezultatul: `int v = vocale("Ana are");` și afișezi `v`  

### Exemplul 6 — Numărător de vocale și consoane (proiectul orei)

O consoană este o literă de la `a` la `z` sau de la `A` la `Z` care nu este vocală. Spațiul nu este nici vocală, nici consoană.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteVocala(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
        || c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U';
}

bool esteLitera(char c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
}

int vocale(string text) {
    int n = 0;
    for (int i = 0; i < (int)text.length(); i++) {
        if (esteVocala(text[i])) {
            n++;
        }
    }
    return n;
}

int consoane(string text) {
    int n = 0;
    for (int i = 0; i < (int)text.length(); i++) {
        if (esteLitera(text[i]) && !esteVocala(text[i])) {
            n++;
        }
    }
    return n;
}

int main() {
    string text;
    cout << "Scrie o propozitie: ";
    getline(cin, text);

    cout << "Vocale: " << vocale(text) << endl;
    cout << "Consoane: " << consoane(text) << endl;
    return 0;
}
```

**Rulare** (tastezi `Ana are mere`):
```
Scrie o propozitie: Ana are mere
Vocale: 6
Consoane: 4
```

`A`, `a`, `a`, `e`, `e`, `e` sunt vocalele. `n`, `r`, `m`, `r` sunt consoanele. Cele două spații nu intră în niciun număr. `!` din fața lui `esteVocala` înseamnă „nu”.

**Încearcă tu (15 min)**  
- [ ] Verifici `Ana are mere`: 6 vocale și 4 consoane  
- [ ] Scrii o propoziție cu o cifră și un punct și verifici că nu intră la consoane  
- [ ] Afișezi și lungimea, lângă cele două numere  

---

## De făcut azi — „Numărător de vocale și consoane”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Citești o propoziție cu `getline`. Funcția `vocale` returnează câte vocale are, iar `main` afișează numărul |
| **Complet** | Minim + `consoane`, care numără doar literele care nu sunt vocale. Spațiile și semnele nu intră |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <string>`  
- [ ] O propoziție cu spații este citită toată, nu doar primul cuvânt  
- [ ] Pentru `Ana`, vocalele sunt 2  
- [ ] (Complet) Pentru `Ana are mere`, consoanele sunt 4  
- [ ] (Complet) O cifră sau un punct nu crește numărul de consoane  
- [ ] Fișierul se numește `Prenume_Nume_M3L4.cpp`

---

## Bonus ★★★ — Provocare: Și spațiile
*Doar dacă ai terminat Complet. Lucrezi în același fișier.*

Adaugi `int spatii(string text)`. Returnează câte caractere sunt egale cu `' '`. În `main`, după vocale și consoane, afișezi și spațiile.

- [ ] Pentru `Ana are mere`, spațiile sunt 2  
- [ ] Pentru un cuvânt fără spațiu, rezultatul este 0  
- [ ] Funcția nu are `cout`. Numărul iese prin `return`  
- [ ] Vocalele plus consoanele plus spațiile nu trebuie să dea lungimea, dacă în text mai sunt semne sau cifre  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `string` was not declared | Lipsește biblioteca | `#include <string>` |
| Citește doar primul cuvânt | Ai folosit `cin >>` | `getline(cin, text)` |
| `getline` citește un text gol | Înainte ai avut `cin >>` și a rămas Enter | `cin.ignore();` înainte de `getline` |
| Ultima literă este greșită | Ai folosit `text[text.length()]` | Ultima poziție este `length() - 1` |
| Prima literă lipsește | Ai pornit bucla de la 1 | Pozițiile încep de la 0 |
| `Ana` are o singură vocală | Compari doar cu `a` mic | Verifici și `A`, `E`, `I`, `O`, `U` |
| Spațiul este numărat ca o consoană | Orice caracter care nu e vocală intră la consoane | Consoana trebuie să fie literă: `esteLitera` |
| Programul se blochează la text gol | Ceri ultima literă când `length()` este 0 | Verifici întâi că textul nu este gol |

---

## Recapitulare pe scurt
- `string` ține un text. `length()` numără caracterele, inclusiv spațiile.  
- Prima literă este `text[0]`. Ultima este `text[text.length() - 1]`.  
- `cin >>` citește un cuvânt. `getline(cin, text)` citește toată linia.  
- După `cin >>`, înainte de `getline`, pui `cin.ignore();`.  
- O funcție poate primi un `string` și poate returna câte vocale are.  
- Consoanele sunt litere care nu sunt vocale. Spațiul nu este literă.  

---

## Quiz scurt
- Ce lungime are `"Ana Pop"` și de ce?  
- Pe ce poziție este ultima literă din `"cod"`?  
- De ce `cin >>` nu citește o propoziție întreagă?  
- Câte vocale are `"Ana"`?  
- De ce spațiul nu este o consoană în programul de azi?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Citește numele tău complet cu `getline` și afișează lungimea, prima și ultima literă.  
3. Afișează doar vocalele din text, una după alta, pe același rând.  
4. Salvează tot ca `Tema_M3L4_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le, rulează-le și schimbă-le.

**Acasă 1 — Lungimea**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "cod";
    cout << text << endl;
    cout << text.length() << endl;
    return 0;
}
```
Pe ecran: `cod`, apoi 3.

**Acasă 2 — Literele, pe rând**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "cod";
    for (int i = 0; i < (int)text.length(); i++) {
        cout << text[i] << " ";
    }
    cout << endl;
    return 0;
}
```
Pe ecran: `c o d`.

**Acasă 3 — Vocalele dintr-un cuvânt**
```cpp
#include <iostream>
#include <string>
using namespace std;

bool esteVocala(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'
        || c == 'A' || c == 'E' || c == 'I' || c == 'O' || c == 'U';
}

int vocale(string text) {
    int n = 0;
    for (int i = 0; i < (int)text.length(); i++) {
        if (esteVocala(text[i])) {
            n++;
        }
    }
    return n;
}

int main() {
    cout << vocale("mere") << endl;
    return 0;
}
```
`mere` are două vocale: `e` și `e`.

**Acasă 4 — Toată propoziția**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text;
    cout << "Scrie: ";
    getline(cin, text);
    cout << text << endl;
    cout << text.length() << endl;
    return 0;
}
```
Dacă scrii `imi place`, lungimea este 9: opt litere și un spațiu.

---

## Ce urmează — Lecția 5
Comparăm textul din două părți: de la început și de la sfârșit. Așa aflăm dacă un cuvânt se citește la fel și invers. Este oglinda cuvintelor.
