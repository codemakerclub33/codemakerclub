# LECȚIA 7 — X și 0
### Doi jucători, o tablă de nouă căsuțe
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Tabla are nouă locuri, numerotate de la 1 la 9. Un jucător pune X, celălalt pune 0. Câștigă cine face trei semne la rând.  
> Fișierul programului: `Prenume_Nume_M4L7.cpp`  
> Fișier nou. Animalul din L6 rămâne salvat.

---

## Ce facem azi
La final jucați pe rând, pe aceeași tablă, până câștigă cineva sau nu mai este loc. Tabla este un `string` de nouă caractere. La început sunt cifrele de la 1 la 9, ca să vezi unde pui. Când pui un semn, cifra dispare și apare X sau 0.

0 de aici este cifra zero, nu litera O. În cod se scrie `'0'`.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Tabla goală și prima mutare (**Exemplele 1–2**) |
| 20–45 | Loc interzis și schimbarea jucătorului (**Exemplele 3–4**) |
| 45–70 | Trei la rând (**Exemplul 5**) |
| 70–115 | Proiectul: X și 0 + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `string t = "123456789";` | Tabla. Poziția 1 este `t[0]` | nouă caractere |
| `t[poz - 1] = 'X';` | Pune X în căsuța aleasă | `poz` este de la 1 la 9 |
| `t[i] == 'X' \|\| t[i] == '0'` | Căsuța este ocupată | nu mai pui acolo |
| `bool trei(string t, int a, int b, int c, char j)` | Adevărat dacă cele trei poziții sunt semnul `j` | pozițiile încep de la 0 |
| `if (j == 'X') j = '0'; else j = 'X';` | Schimbă jucătorul | după o mutare bună |

Căsuțele, de la stânga la dreapta și de sus în jos:

```
1 2 3
4 5 6
7 8 9
```

În `string`, ele stau pe pozițiile 0, 1, 2, apoi 3, 4, 5, apoi 6, 7, 8.

---

## Pas cu pas

### Exemplul 1 — Tabla cu cifre

```cpp
#include <iostream>
#include <string>
using namespace std;

void arata(string t) {
    cout << t[0] << " " << t[1] << " " << t[2] << endl;
    cout << t[3] << " " << t[4] << " " << t[5] << endl;
    cout << t[6] << " " << t[7] << " " << t[8] << endl;
}

int main() {
    string t = "123456789";
    arata(t);
    return 0;
}
```

**Ieșire:**
```
1 2 3
4 5 6
7 8 9
```

`arata` primește o copie și doar afișează. Tabla din `main` rămâne neschimbată. Trei rânduri, câte trei căsuțe.

**Încearcă tu (6 min)**  
- [ ] Mai chemi o dată `arata`  
- [ ] Schimbi spațiul dintre căsuțe cu o liniuță  
- [ ] Spui ce caracter stă pe poziția 0 și ce cifră vede jucătorul  

### Exemplul 2 — X în mijloc

```cpp
#include <iostream>
#include <string>
using namespace std;

void arata(string t) {
    cout << t[0] << " " << t[1] << " " << t[2] << endl;
    cout << t[3] << " " << t[4] << " " << t[5] << endl;
    cout << t[6] << " " << t[7] << " " << t[8] << endl;
}

int main() {
    string t = "123456789";
    int poz = 5;
    t[poz - 1] = 'X';
    arata(t);
    return 0;
}
```

**Ieșire:**
```
1 2 3
4 X 6
7 8 9
```

Căsuța 5 este pe poziția 4, pentru că numerotarea din memorie începe la 0. `poz - 1` face trecerea. Cifra 5 a dispărut. În locul ei este X.

**Încearcă tu (8 min)**  
- [ ] Pui X în căsuța 1 și vezi colțul din stânga sus  
- [ ] Pui X în căsuța 9  
- [ ] Pui două semne: X în 5 și 0 în 1  

### Exemplul 3 — Locul nu este bun

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string t = "123456789";
    t[4] = 'X';
    int poz = 5;
    if (poz < 1 || poz > 9) {
        cout << "Alege intre 1 si 9." << endl;
    } else if (t[poz - 1] == 'X' || t[poz - 1] == '0') {
        cout << "Loc ocupat." << endl;
    } else {
        t[poz - 1] = '0';
        cout << "Am pus." << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Loc ocupat.
```

Căsuța 5 are deja X. Al doilea jucător nu are voie să o acopere. Un număr mai mic decât 1 sau mai mare decât 9 nici măcar nu este pe tablă.

**Încearcă tu (8 min)**  
- [ ] Schimbi `poz` în 0 și citești mesajul  
- [ ] Schimbi `poz` în 10  
- [ ] Schimbi `poz` în 3 și vezi `Am pus.`  

### Exemplul 4 — Rândul trece la celălalt

```cpp
#include <iostream>
#include <string>
using namespace std;

void arata(string t) {
    cout << t[0] << " " << t[1] << " " << t[2] << endl;
    cout << t[3] << " " << t[4] << " " << t[5] << endl;
    cout << t[6] << " " << t[7] << " " << t[8] << endl;
}

int main() {
    string t = "123456789";
    char j = 'X';
    t[0] = j;
    if (j == 'X') j = '0';
    else j = 'X';
    t[4] = j;
    arata(t);
    cout << j << endl;
    return 0;
}
```

**Ieșire:**
```
X 2 3
4 0 6
7 8 9
0
```

Prima mutare a fost X, în căsuța 1. Apoi `j` a devenit 0 și a intrat în mijloc. După a doua mutare, `j` din acest exemplu nu a mai fost schimbat, deci pe ultimul rând încă se vede 0. În joc, schimbi jucătorul după fiecare mutare reușită, nu și după un loc ocupat.

**Încearcă tu (8 min)**  
- [ ] Mai schimbi o dată jucătorul și pui al treilea semn în căsuța 9  
- [ ] Pui întâi 0, apoi X  
- [ ] Spui de ce un loc ocupat nu trebuie să schimbe jucătorul  

### Exemplul 5 — Trei la rând

```cpp
#include <iostream>
#include <string>
using namespace std;

bool trei(string t, int a, int b, int c, char j) {
    return t[a] == j && t[b] == j && t[c] == j;
}

bool castig(string t, char j) {
    if (trei(t, 0, 1, 2, j)) return true;
    if (trei(t, 3, 4, 5, j)) return true;
    if (trei(t, 6, 7, 8, j)) return true;
    if (trei(t, 0, 3, 6, j)) return true;
    if (trei(t, 1, 4, 7, j)) return true;
    if (trei(t, 2, 5, 8, j)) return true;
    if (trei(t, 0, 4, 8, j)) return true;
    if (trei(t, 2, 4, 6, j)) return true;
    return false;
}

int main() {
    cout << castig("XXX456789", 'X') << endl;
    cout << castig("123000789", '0') << endl;
    cout << castig("X0X456789", 'X') << endl;
    return 0;
}
```

**Ieșire:**
```
1
1
0
```

Primul șir are X pe primele trei căsuțe: rândul de sus. Al doilea are 0 pe mijloc: căsuțele 4, 5 și 6. Al treilea are X, 0, X: nu sunt trei la fel. `1` înseamnă câștig. `0` înseamnă că semnul acela nu a câștigat.

Cele opt linii verificate sunt cele trei rânduri, cele trei coloane și cele două diagonale.

**Încearcă tu (10 min)**  
- [ ] Faci o coloană de X pe căsuțele 1, 4 și 7 și întrebi funcția  
- [ ] Faci diagonala 1, 5, 9  
- [ ] Pui trei X care nu sunt în linie și verifici că iese 0  

### Exemplul 6 — X și 0 (proiectul orei)

Jucătorii aleg o căsuță, pe rând. După fiecare mutare bună, tabla se arată din nou. La trei în linie, jocul se oprește.

```cpp
#include <iostream>
#include <string>
using namespace std;

void arata(string t) {
    cout << t[0] << " " << t[1] << " " << t[2] << endl;
    cout << t[3] << " " << t[4] << " " << t[5] << endl;
    cout << t[6] << " " << t[7] << " " << t[8] << endl;
}

bool trei(string t, int a, int b, int c, char j) {
    return t[a] == j && t[b] == j && t[c] == j;
}

bool castig(string t, char j) {
    if (trei(t, 0, 1, 2, j)) return true;
    if (trei(t, 3, 4, 5, j)) return true;
    if (trei(t, 6, 7, 8, j)) return true;
    if (trei(t, 0, 3, 6, j)) return true;
    if (trei(t, 1, 4, 7, j)) return true;
    if (trei(t, 2, 5, 8, j)) return true;
    if (trei(t, 0, 4, 8, j)) return true;
    if (trei(t, 2, 4, 6, j)) return true;
    return false;
}

int main() {
    string t = "123456789";
    char j = 'X';
    int mutari = 0;
    while (true) {
        arata(t);
        if (castig(t, 'X')) {
            cout << "X a castigat." << endl;
            break;
        }
        if (castig(t, '0')) {
            cout << "0 a castigat." << endl;
            break;
        }
        if (mutari == 9) {
            cout << "Tabla e plina." << endl;
            break;
        }
        cout << "Randul lui " << j << ": ";
        int poz;
        if (!(cin >> poz)) {
            cout << "Scrie un numar." << endl;
            cin.clear();
            cin.ignore(1000, '\n');
            continue;
        }
        if (poz < 1 || poz > 9) {
            cout << "Alege intre 1 si 9." << endl;
            continue;
        }
        if (t[poz - 1] == 'X' || t[poz - 1] == '0') {
            cout << "Loc ocupat." << endl;
            continue;
        }
        t[poz - 1] = j;
        mutari = mutari + 1;
        if (j == 'X') j = '0';
        else j = 'X';
    }
    return 0;
}
```

**Rulare** (tastezi `1`, `4`, `2`, `5`, `3`):
```
1 2 3
4 5 6
7 8 9
Randul lui X: 1
X 2 3
4 5 6
7 8 9
Randul lui 0: 4
X 2 3
0 5 6
7 8 9
Randul lui X: 2
X X 3
0 5 6
7 8 9
Randul lui 0: 5
X X 3
0 0 6
7 8 9
Randul lui X: 3
X X X
0 0 6
7 8 9
X a castigat.
```

X a luat căsuțele 1, 2 și 3. Jocul s-a oprit. 0 nu a mai apucat o a treia mutare. O căsuță ocupată sau un număr în afara tablei nu crește `mutari` și nu schimbă jucătorul.

**Încearcă tu (15 min)**  
- [ ] Jucați până câștigă 0, pe rândul din mijloc  
- [ ] Alegeți de două ori aceeași căsuță  
- [ ] Scrieți `abc` și citiți `Scrie un numar.`  

---

## De făcut azi — „X și 0”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Tabla `123456789`, funcția `arata` și o mutare care înlocuiește o cifră cu X |
| **Complet** | Minim + doi jucători, pe rând, locurile ocupate refuzate și oprire când `castig` este adevărat |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Căsuța 5 este pe poziția 4  
- [ ] X și 0 se schimbă doar după o mutare bună  
- [ ] Trei X pe primul rând opresc jocul cu `X a castigat.`  
- [ ] (Complet) Sunt verificate rândurile, coloanele și diagonalele  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L7.cpp`

---

## Bonus ★★★ — Provocare: Remiza
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași tablă.*

Când `mutari` este 9 și nimeni nu a câștigat, în loc de `Tabla e plina.` scrii `Remiza.` Dacă ultima mutare face trei în linie, mesajul de câștig rămâne. El este verificat înainte de remiză.

- [ ] O tablă plină, fără trei la rând, scrie `Remiza.`  
- [ ] Trei X pe ultima mutare scriu în continuare `X a castigat.`  
- [ ] `castig` nu este schimbat  
- [ ] Mutările respinse nu cresc `mutari`  

Modelul de mai jos nu joacă mutare cu mutare. Verifică o tablă deja plină.

```cpp
#include <iostream>
#include <string>
using namespace std;

bool trei(string t, int a, int b, int c, char j) {
    return t[a] == j && t[b] == j && t[c] == j;
}

bool castig(string t, char j) {
    if (trei(t, 0, 1, 2, j)) return true;
    if (trei(t, 3, 4, 5, j)) return true;
    if (trei(t, 6, 7, 8, j)) return true;
    if (trei(t, 0, 3, 6, j)) return true;
    if (trei(t, 1, 4, 7, j)) return true;
    if (trei(t, 2, 5, 8, j)) return true;
    if (trei(t, 0, 4, 8, j)) return true;
    if (trei(t, 2, 4, 6, j)) return true;
    return false;
}

int main() {
    string t = "X0XXX00X0";
    if (castig(t, 'X') || castig(t, '0')) cout << "Cineva a castigat." << endl;
    else cout << "Remiza." << endl;
    return 0;
}
```

**Ieșire:**
```
Remiza.
```

Tabla este:

```
X 0 X
X X 0
0 X 0
```

Nici X, nici 0 nu au trei în linie.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Căsuța 5 schimbă un colț | Ai scris în `t[5]` | Căsuța 5 este `t[4]`, adică `t[poz - 1]` |
| Al doilea semn acoperă primul | Nu ai verificat ocuparea | Dacă este X sau 0, spui `Loc ocupat.` |
| Același jucător mută de două ori | Ai schimbat `j` și la mutarea respinsă | Schimbi jucătorul doar după `t[poz - 1] = j` |
| Trei X pe coloană nu câștigă | `castig` verifică doar primul rând | Rânduri, coloane și diagonale |
| 0 este litera O | Ai scris `'O'` | Cifra `'0'` |
| Jocul nu se oprește la 9 mutări | Nu numeri mutările bune | `mutari` crește doar când semnul a fost pus |
| `abc` blochează jocul | `cin >>` a eșuat | `cin.clear()` și `cin.ignore(1000, '\n')` |

---

## Recapitulare pe scurt
- Tabla este `123456789`. Căsuța `poz` stă la `poz - 1`.  
- X și 0 se pun pe rând. Locul ocupat și numărul din afara tablei nu schimbă jucătorul.  
- `trei` verifică trei poziții. `castig` verifică opt linii.  
- La câștig, jocul se oprește și spune cine a câștigat.  
- Bonusul scrie `Remiza.` când tabla este plină și nimeni nu are trei în linie.  

---

## Quiz scurt
- De ce căsuța 1 este `t[0]`?  
- Ce caracter punem pentru jucătorul cu zero?  
- Când nu ai voie să schimbi jucătorul?  
- Câte linii verifică `castig`?  
- Când se scrie `Remiza.`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Câștigă pe diagonală, cu X.  
3. Umple tabla fără trei la rând și fă să apară `Remiza.`  
4. Salvează tot ca `Tema_M4L7_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Tabla**
```cpp
#include <iostream>
#include <string>
using namespace std;

void arata(string t) {
    cout << t[0] << " " << t[1] << " " << t[2] << endl;
    cout << t[3] << " " << t[4] << " " << t[5] << endl;
    cout << t[6] << " " << t[7] << " " << t[8] << endl;
}

int main() {
    arata("123456789");
    return 0;
}
```
```
1 2 3
4 5 6
7 8 9
```

**Acasă 2 — Mijlocul**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string t = "123456789";
    t[5 - 1] = 'X';
    cout << t[4] << endl;
    return 0;
}
```
```
X
```

**Acasă 3 — Rândul de sus**
```cpp
#include <iostream>
#include <string>
using namespace std;

bool trei(string t, int a, int b, int c, char j) {
    return t[a] == j && t[b] == j && t[c] == j;
}

int main() {
    cout << trei("XXX456789", 0, 1, 2, 'X') << endl;
    cout << trei("X0X456789", 0, 1, 2, 'X') << endl;
    return 0;
}
```
```
1
0
```

**Acasă 4 — Nimeni nu a câștigat**
```cpp
#include <iostream>
#include <string>
using namespace std;

bool trei(string t, int a, int b, int c, char j) {
    return t[a] == j && t[b] == j && t[c] == j;
}

bool castig(string t, char j) {
    if (trei(t, 0, 1, 2, j)) return true;
    if (trei(t, 3, 4, 5, j)) return true;
    if (trei(t, 6, 7, 8, j)) return true;
    if (trei(t, 0, 3, 6, j)) return true;
    if (trei(t, 1, 4, 7, j)) return true;
    if (trei(t, 2, 5, 8, j)) return true;
    if (trei(t, 0, 4, 8, j)) return true;
    if (trei(t, 2, 4, 6, j)) return true;
    return false;
}

int main() {
    string t = "X0XXX00X0";
    if (castig(t, 'X') || castig(t, '0')) cout << "Cineva a castigat." << endl;
    else cout << "Remiza." << endl;
    return 0;
}
```
```
Remiza.
```

---

## Ce urmează — Lecția 8
X și 0 se șterge când închizi programul. Agenda nu are voie să se șteargă. La lecția următoare, contactele rămân într-un fișier. Este agenda salvată.
