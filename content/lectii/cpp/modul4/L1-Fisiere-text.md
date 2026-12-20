# LECȚIA 1 — Jurnalul
### Scriem și citim un fișier text
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Până acum, textul dispărea când închideai programul. Azi îl pui într-un fișier pe disc. Jurnalul rămâne acolo și data viitoare îl poți citi.  
> Fișierul programului: `Prenume_Nume_M4L1.cpp`  
> Fișier nou. Generatorul de parole din Modulul 3 rămâne salvat.

---

## Ce facem azi
La final întrebi ce ai făcut azi, scrii răspunsul în `jurnal.txt` și îl afișezi înapoi din fișier. `ofstream` scrie, ca `cout`. `ifstream` citește, ca `cin`. Închizi scrierea înainte să citești.

Nu ținem note și nu facem două fișiere. Azi jurnalul are linii de text.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Prima scriere pe disc (**Exemplul 1**) |
| 20–45 | Citim liniile înapoi (**Exemplele 2–3**) |
| 45–70 | Câte linii are jurnalul și de ce a doua scriere șterge (**Exemplele 4–5**) |
| 70–115 | Proiectul: Jurnalul + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `#include <fstream>` | Aduce `ofstream` și `ifstream` | lângă `iostream` |
| `ofstream fout("jurnal.txt");` | Deschide fișierul pentru scriere. Dacă există, îl golește | `fout << linie << endl;` |
| `ifstream fin("jurnal.txt");` | Deschide fișierul pentru citire | `getline(fin, linie);` |
| `if (!fin)` | Adevărat când fișierul nu s-a deschis | mesaj, apoi `return 0;` |
| `fout.close();` | Pune pe disc tot ce ai scris | înainte de citire |

Fișierul apare în folderul din care rulezi programul. Dacă nu îl vezi lângă `.cpp`, caută `jurnal.txt` după nume.

---

## Pas cu pas

### Exemplul 1 — Două rânduri pe disc

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Am inceput jurnalul." << endl;
    fout << "Azi am scris in C++." << endl;
    fout.close();

    cout << "Am scris jurnal.txt" << endl;
    return 0;
}
```

**Ieșire:**
```
Am scris jurnal.txt
```

**În fișierul `jurnal.txt`:**
```
Am inceput jurnalul.
Azi am scris in C++.
```

Pe ecran apare doar anunțul. Zilele stau în fișier. `fout` se folosește ca `cout`, dar scrie pe disc.

**Încearcă tu (8 min)**  
- [ ] Deschizi `jurnal.txt` și citești cele două rânduri  
- [ ] Schimbi a doua propoziție și rulezi din nou  
- [ ] Cauți fișierul dacă nu este lângă program  

### Exemplul 2 — Citim jurnalul înapoi

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Am inceput jurnalul." << endl;
    fout << "Azi am scris in C++." << endl;
    fout.close();

    ifstream fin("jurnal.txt");
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Am inceput jurnalul.
Azi am scris in C++.
```

`getline` citește un rând întreg, cu spații. Bucla se oprește când nu mai sunt rânduri. `fout.close()` stă înainte de citire: altfel ultimele litere pot rămâne în așteptare și nu apar în fișier.

**Încearcă tu (8 min)**  
- [ ] Adaugi un al treilea `fout <<` înainte de `close`  
- [ ] Muți `close` după citire și spui dacă mai vezi toate rândurile  
- [ ] Schimbi numele fișierului în `ziua.txt` și la scriere, și la citire  

### Exemplul 3 — Fișierul nu s-a deschis

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/jurnal.txt");
    if (!fin) {
        cout << "Nu pot deschide jurnalul." << endl;
        return 0;
    }
    cout << "Jurnalul este deschis." << endl;
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Nu pot deschide jurnalul.
```

Dosarul `dosar-lipsa` nu există, deci fișierul nu se poate deschide. Fără `if (!fin)`, programul continuă și citește din nimic.

**Încearcă tu (6 min)**  
- [ ] Schimbi numele în `jurnal.txt`, după ce Exemplul 1 l-a creat, și rulezi din nou  
- [ ] Pui mesajul și la un `ofstream`, dacă scrierea nu pornește  
- [ ] Spui de ce `return 0` stă în interiorul lui `if`  

### Exemplul 4 — Câte rânduri are jurnalul

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Prima zi." << endl;
    fout << "A doua zi." << endl;
    fout << "A treia zi." << endl;
    fout.close();

    ifstream fin("jurnal.txt");
    string linie;
    int cate = 0;
    while (getline(fin, linie)) {
        cate = cate + 1;
    }
    fin.close();

    cout << cate << endl;
    return 0;
}
```

**Ieșire:**
```
3
```

Fiecare `getline` reușit este un rând. Trei propoziții dau 3. Un rând gol, făcut cu `endl` în plus, se numără și el.

**Încearcă tu (8 min)**  
- [ ] Adaugi încă un rând și verifici că numărul crește  
- [ ] Afișezi și rândul, nu doar numărul  
- [ ] Ștergi toate scrierile, lași fișierul gol și spui ce număr iese  

### Exemplul 5 — A doua scriere golește jurnalul

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream primul("jurnal.txt");
    primul << "Ziua veche." << endl;
    primul.close();

    ofstream alDoilea("jurnal.txt");
    alDoilea << "Ziua noua." << endl;
    alDoilea.close();

    ifstream fin("jurnal.txt");
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Ziua noua.
```

`ofstream` fără alt argument deschide fișierul de la zero. „Ziua veche.” nu mai este acolo. Așa se șterge un jurnal din greșeală, la a doua rulare.

**Încearcă tu (8 min)**  
- [ ] Pui două rânduri în a doua scriere și vezi că primul tot lipsește  
- [ ] Deschizi fișierul după program și confirmi că ai un singur rând  
- [ ] Spui în ce ordine au fost închise cele două scrieri  

### Exemplul 6 — Jurnalul (proiectul orei)

Întrebi ce ai făcut azi. Scrii răspunsul în `jurnal.txt`, închizi scrierea, apoi citești fișierul și îl arăți.

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string linie;
    cout << "Ce ai facut azi? ";
    getline(cin, linie);

    ofstream fout("jurnal.txt");
    if (!fout) {
        cout << "Nu pot scrie jurnalul." << endl;
        return 0;
    }
    fout << linie << endl;
    fout.close();

    cout << "Jurnalul:" << endl;
    ifstream fin("jurnal.txt");
    if (!fin) {
        cout << "Nu pot deschide jurnalul." << endl;
        return 0;
    }
    string scrisa;
    while (getline(fin, scrisa)) {
        cout << scrisa << endl;
    }
    fin.close();
    return 0;
}
```

**Rulare** (tastezi `Am citit o pagina`):
```
Ce ai facut azi? Am citit o pagina
Jurnalul:
Am citit o pagina
```

Dacă propoziția are spații, `getline` o ia pe toată. `cin >> linie` s-ar opri la primul spațiu și în jurnal ar rămâne doar `Am`.

**Încearcă tu (12 min)**  
- [ ] Scrii o propoziție cu trei cuvinte  
- [ ] Rulezi a doua oară, cu alt text, și deschizi fișierul: a rămas doar textul nou  
- [ ] Verifici că `close` este înainte de citire  

---

## De făcut azi — „Jurnalul”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Programul întreabă ce ai făcut azi și scrie răspunsul în `jurnal.txt`, cu `ofstream` și `close` |
| **Complet** | Minim + citește fișierul cu `getline` și afișează fiecare rând. Verifici că fișierul s-a deschis |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <fstream>` și `#include <string>`  
- [ ] În `jurnal.txt` apare propoziția tastată, cu spațiile ei  
- [ ] (Complet) Pe ecran, sub `Jurnalul:`, apare același text  
- [ ] (Complet) `fout.close()` este înainte de `ifstream`  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L1.cpp`

---

## Bonus ★★★ — Provocare: Încă o zi în același jurnal
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe același `jurnal.txt`.*

`ofstream` fără alt argument deschide fișierul de la zero. Ca să adaugi un rând la sfârșit, deschizi cu `ios::app`:

`ofstream fout("jurnal.txt", ios::app);`

- [ ] Prima rulare scrie o zi  
- [ ] A doua rulare adaugă o zi nouă, iar prima rămâne deasupra  
- [ ] După două rulări, citirea arată ambele zile  
- [ ] `close` rămâne înainte de citire  

Modelul de mai jos scrie întâi o zi, apoi o deschide din nou cu `ios::app` și adaugă a doua. La proiectul tău, fiecare rulare adaugă câte o zi.

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream primul("jurnal.txt");
    primul << "Luni: am citit." << endl;
    primul.close();

    ofstream alDoilea("jurnal.txt", ios::app);
    alDoilea << "Marti: am scris cod." << endl;
    alDoilea.close();

    ifstream fin("jurnal.txt");
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Luni: am citit.
Marti: am scris cod.
```

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| În jurnal a rămas un singur cuvânt | `cin >> linie` se oprește la spațiu | `getline(cin, linie)` |
| Citirea nu arată ultimul rând | Scrierea nu a fost închisă | `fout.close();` înainte de `ifstream` |
| A doua rulare șterge zilele vechi | `ofstream` deschide de la zero | `ofstream fout("jurnal.txt", ios::app);` |
| „Nu pot deschide jurnalul.” | Numele este greșit sau dosarul lipsește | Același nume la scriere și la citire |
| Programul nu știe `ofstream` | Lipsește biblioteca | `#include <fstream>` |
| `getline` nu compilează | Lipsește textul | `#include <string>` |
| Fișierul nu este lângă `.cpp` | Programul l-a pus în folderul de rulare | Caută `jurnal.txt` după nume |

---

## Recapitulare pe scurt
- `ofstream` scrie în fișier. `ifstream` citește din fișier.  
- Ambele vin din `<fstream>`.  
- `getline` ia un rând întreg.  
- Închizi scrierea înainte să citești.  
- O deschidere nouă cu `ofstream` golește fișierul. `ios::app` adaugă la sfârșit.  
- Dacă `!fin` este adevărat, fișierul nu s-a deschis.  

---

## Quiz scurt
- Unde ajunge textul scris cu `ofstream`?  
- Cu ce citești un rând care are spații?  
- De ce apeși `close` înainte de citire?  
- Ce se întâmplă cu zilele vechi dacă deschizi jurnalul din nou, fără `ios::app`?  
- Ce îți spune `if (!fin)`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Scrie în jurnal trei zile, una după alta, cu `ios::app`.  
3. Numără rândurile și afișează numărul.  
4. Salvează tot ca `Tema_M4L1_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Scrie-le și deschide și fișierul, nu doar ecranul.

**Acasă 1 — Două rânduri**
```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Buna ziua." << endl;
    fout << "Acesta este jurnalul meu." << endl;
    fout.close();
    cout << "Gata." << endl;
    return 0;
}
```
Pe ecran: `Gata.` În fișier, două rânduri.

**Acasă 2 — Le citim**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Buna ziua." << endl;
    fout << "Acesta este jurnalul meu." << endl;
    fout.close();

    ifstream fin("jurnal.txt");
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```
```
Buna ziua.
Acesta este jurnalul meu.
```

**Acasă 3 — Trei rânduri numărate**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal.txt");
    fout << "Unu." << endl;
    fout << "Doi." << endl;
    fout << "Trei." << endl;
    fout.close();

    ifstream fin("jurnal.txt");
    string linie;
    int cate = 0;
    while (getline(fin, linie)) {
        cate = cate + 1;
    }
    fin.close();
    cout << cate << endl;
    return 0;
}
```
Ieșirea este `3`.

**Acasă 4 — A doua zi rămâne**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream primul("jurnal.txt");
    primul << "Ieri." << endl;
    primul.close();

    ofstream alDoilea("jurnal.txt", ios::app);
    alDoilea << "Azi." << endl;
    alDoilea.close();

    ifstream fin("jurnal.txt");
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```
```
Ieri.
Azi.
```

---

## Ce urmează — Lecția 2
Jurnalul are rânduri pe disc. Lista de făcut ține sarcinile în memorie, într-un `vector` care crește când adaugi una nouă.
