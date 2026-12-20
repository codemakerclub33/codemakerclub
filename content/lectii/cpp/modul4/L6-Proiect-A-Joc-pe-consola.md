# LECȚIA 6 — Animalul virtual
### Foame, joacă și somn
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Animalul are un nume, o foame și o energie. Meniul rămâne deschis, ca la bibliotecă. Fiecare alegere îi schimbă starea și îți dă fișa înapoi.  
> Fișierul programului: `Prenume_Nume_M4L6.cpp`  
> Fișier nou. Meniul bibliotecii din L5 rămâne salvat.

---

## Ce facem azi
La final îi pui numele, apoi alegi: îl hrănești, te joci cu el, îl culci sau îi vezi starea. Foamea scade când mănâncă și crește când se joacă. Energia scade la joacă și crește la somn. Ambele rămân între 0 și 10.

Funcția primește o copie, o modifică și o dă înapoi cu `return`. În `main` scrii `a = hraneste(a);`. Fără egal, fișa din `main` rămâne cea veche. Asta ai văzut la raft: `push_back` pe o copie nu umplea raftul adevărat.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Fișa animalului (**Exemplul 1**) |
| 20–50 | Mâncare, joacă și somn (**Exemplele 2–4**) |
| 50–70 | Limitele 0 și 10 (**Exemplul 5**) |
| 70–115 | Proiectul: Animalul virtual + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `struct Animal { string nume; int foame; int energie; };` | Fișa. După acoladă stă punct și virgulă | deasupra funcțiilor |
| `Animal hraneste(Animal a)` | Primește o copie, schimbă foamea și o returnează | `a = hraneste(a);` |
| `if (a.foame > 10) a.foame = 10;` | Foamea nu trece de 10 | la fel pentru energie |
| `if (a.energie == 0) return a;` | Prea obosit ca să se joace | mesaj, apoi ieși din funcție |
| `a = joaca(a);` | Pune în `main` fișa venită din funcție | fără egal, numerele nu se schimbă |

La început `foame` este 4 și `energie` este 6. 0 înseamnă sătul sau fără energie. 10 este foamea maximă sau energia maximă.

---

## Pas cu pas

### Exemplul 1 — Fișa

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;
    cout << a.nume << endl;
    cout << a.foame << endl;
    cout << a.energie << endl;
    return 0;
}
```

**Ieșire:**
```
Pufi
4
6
```

`Animal` este tipul. `a` este fișa. Numele este text. Foamea și energia sunt numere. Nu poți scrie `cout << a`. Afișezi câmpurile, unul câte unul.

**Încearcă tu (6 min)**  
- [ ] Schimbi numele în `Kiki`  
- [ ] Pui foamea pe 1 și energia pe 10  
- [ ] Ștergi punctul și virgula de după `struct` și o pui la loc  

### Exemplul 2 — A mâncat, dacă pui rezultatul înapoi

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal hraneste(Animal a) {
    if (a.foame == 0) {
        cout << a.nume << " nu mai poate manca." << endl;
        return a;
    }
    if (a.foame >= 2) a.foame = a.foame - 2;
    else a.foame = 0;
    cout << a.nume << " a mancat." << endl;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;
    a = hraneste(a);
    cout << a.foame << endl;
    return 0;
}
```

**Ieșire:**
```
Pufi a mancat.
2
```

Foamea a scăzut cu 2, de la 4 la 2. Energia a rămas 6, pentru că funcția nu s-a atins de ea. `a = hraneste(a)` înlocuiește fișa din `main` cu fișa returnată.

**Încearcă tu (8 min)**  
- [ ] Mai hrănești o dată și vezi foamea 0  
- [ ] Scoți egalul din `a = hraneste(a)` și spui ce foame rămâne  
- [ ] Pornești de la foamea 0 și citești mesajul  

### Exemplul 3 — Joacă și somn

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal joaca(Animal a) {
    if (a.energie == 0) {
        cout << a.nume << " e prea obosit." << endl;
        return a;
    }
    a.energie = a.energie - 1;
    a.foame = a.foame + 1;
    if (a.foame > 10) a.foame = 10;
    cout << a.nume << " se joaca." << endl;
    return a;
}

Animal culca(Animal a) {
    a.energie = a.energie + 2;
    if (a.energie > 10) a.energie = 10;
    cout << a.nume << " doarme." << endl;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;
    a = joaca(a);
    cout << a.foame << " " << a.energie << endl;
    a = culca(a);
    cout << a.foame << " " << a.energie << endl;
    return 0;
}
```

**Ieșire:**
```
Pufi se joaca.
5 5
Pufi doarme.
5 7
```

Joaca scade energia cu 1 și crește foamea cu 1. Somnul crește energia cu 2 și nu se atinge de foame. De la 6, după joacă rămân 5, iar după somn 7.

**Încearcă tu (8 min)**  
- [ ] Îl culci de două ori și vezi energia  
- [ ] Îl pui la joacă de două ori, fără somn  
- [ ] Schimbi ordinea: întâi somn, apoi joacă  

### Exemplul 4 — Prea obosit

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal joaca(Animal a) {
    if (a.energie == 0) {
        cout << a.nume << " e prea obosit." << endl;
        return a;
    }
    a.energie = a.energie - 1;
    a.foame = a.foame + 1;
    if (a.foame > 10) a.foame = 10;
    cout << a.nume << " se joaca." << endl;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 3;
    a.energie = 0;
    a = joaca(a);
    cout << a.foame << endl;
    cout << a.energie << endl;
    return 0;
}
```

**Ieșire:**
```
Pufi e prea obosit.
3
0
```

Energia era 0, deci funcția a ieșit înainte să scadă ceva. Foamea a rămas 3. `return` oprește funcția și dă înapoi fișa neschimbată.

**Încearcă tu (8 min)**  
- [ ] Pui energia pe 1, îl joci o dată, apoi încă o dată  
- [ ] Îl culci când energia este 0 și vezi că somnul merge  
- [ ] Spui de ce mâncarea nu se uită la energie  

### Exemplul 5 — Nu trece de 0 și de 10

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal hraneste(Animal a) {
    if (a.foame == 0) {
        cout << a.nume << " nu mai poate manca." << endl;
        return a;
    }
    if (a.foame >= 2) a.foame = a.foame - 2;
    else a.foame = 0;
    cout << a.nume << " a mancat." << endl;
    return a;
}

Animal culca(Animal a) {
    a.energie = a.energie + 2;
    if (a.energie > 10) a.energie = 10;
    cout << a.nume << " doarme." << endl;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 1;
    a.energie = 9;
    a = hraneste(a);
    a = culca(a);
    cout << a.foame << endl;
    cout << a.energie << endl;
    return 0;
}
```

**Ieșire:**
```
Pufi a mancat.
Pufi doarme.
0
10
```

Foamea era 1, mai mică decât 2, deci a ajuns la 0, nu la un număr negativ. Energia era 9. Somnul voia să adauge 2, dar 11 nu este permis: rămâne 10.

**Încearcă tu (8 min)**  
- [ ] Mai hrănești o dată, de la foamea 0  
- [ ] Îl mai culci o dată, de la energia 10  
- [ ] Pui foamea pe 10, îl joci și spui dacă trece de 10  

### Exemplul 6 — Animalul virtual (proiectul orei)

Îi citești numele. Dacă apeși Enter fără nume, rămâne `Pufi`. Apoi meniul schimbă fișa și ți-o arată.

```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

void stare(Animal a) {
    cout << a.nume << endl;
    cout << "Foame: " << a.foame << endl;
    cout << "Energie: " << a.energie << endl;
}

Animal hraneste(Animal a) {
    if (a.foame == 0) {
        cout << a.nume << " nu mai poate manca." << endl;
        return a;
    }
    if (a.foame >= 2) a.foame = a.foame - 2;
    else a.foame = 0;
    cout << a.nume << " a mancat." << endl;
    return a;
}

Animal joaca(Animal a) {
    if (a.energie == 0) {
        cout << a.nume << " e prea obosit." << endl;
        return a;
    }
    a.energie = a.energie - 1;
    a.foame = a.foame + 1;
    if (a.foame > 10) a.foame = 10;
    cout << a.nume << " se joaca." << endl;
    return a;
}

Animal culca(Animal a) {
    a.energie = a.energie + 2;
    if (a.energie > 10) a.energie = 10;
    cout << a.nume << " doarme." << endl;
    return a;
}

int main() {
    Animal a;
    cout << "Nume: ";
    getline(cin, a.nume);
    if (a.nume == "") a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;

    int optiune = -1;
    do {
        cout << "1. Hraneste" << endl;
        cout << "2. Joaca" << endl;
        cout << "3. Culca" << endl;
        cout << "4. Stare" << endl;
        cout << "0. Iesire" << endl;
        cout << "Alege: ";
        if (!(cin >> optiune)) {
            cout << "Scrie un numar." << endl;
            cin.clear();
            cin.ignore(1000, '\n');
            optiune = -1;
            continue;
        }
        if (optiune == 1) a = hraneste(a);
        else if (optiune == 2) a = joaca(a);
        else if (optiune == 3) a = culca(a);
        else if (optiune == 4) stare(a);
        else if (optiune != 0) cout << "Optiune necunoscuta." << endl;
    } while (optiune != 0);
    cout << "La revedere!" << endl;
    return 0;
}
```

**Rulare** (tastezi `Kiki`, apoi `1`, apoi `4`, apoi `0`):
```
Nume: Kiki
1. Hraneste
2. Joaca
3. Culca
4. Stare
0. Iesire
Alege: 1
Kiki a mancat.
1. Hraneste
2. Joaca
3. Culca
4. Stare
0. Iesire
Alege: 4
Kiki
Foame: 2
Energie: 6
1. Hraneste
2. Joaca
3. Culca
4. Stare
0. Iesire
Alege: 0
La revedere!
```

Numele citit este folosit în mesaje. Foamea a devenit 2. Energia a rămas 6. Fiecare funcție a fost pusă înapoi în `a`.

**Încearcă tu (15 min)**  
- [ ] Îl hrănești, îl joci și îi vezi starea  
- [ ] Apeși Enter fără nume și verifici că rămâne `Pufi`  
- [ ] Scrii `abc` la meniu și citești `Scrie un numar.`  

---

## De făcut azi — „Animalul virtual”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Animal` cu nume, foame și energie. O funcție `hraneste` returnează fișa, iar `main` o pune înapoi cu `a = hraneste(a)` |
| **Complet** | Minim + `joaca`, `culca` și un meniu. Numele este citit. Foamea și energia rămân între 0 și 10 |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] După o hrănire, foamea este mai mică cu 2, dacă era cel puțin 2  
- [ ] După joacă, energia scade cu 1 și foamea crește cu 1  
- [ ] La energia 0, joaca afișează mesajul și nu schimbă numerele  
- [ ] (Complet) `a = hraneste(a)`, `a = joaca(a)` și `a = culca(a)` sunt în meniu  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L6.cpp`

---

## Bonus ★★★ — Provocare: Starea rămâne în fișier
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe același animal.*

La ieșire scrii foamea și energia în `animal.txt`. La pornire, dacă fișierul există, citești cele două numere și nu mai pornești de la 4 și 6. Numele se citește în continuare de la tastatură.

- [ ] După hrănire și ieșire, fișierul are foamea nouă și energia  
- [ ] A doua pornire arată aceleași numere la opțiunea 4  
- [ ] Dacă fișierul lipsește, foamea este 4 și energia este 6  
- [ ] În fișier sunt doar cele două numere, nu meniul  

Modelul de mai jos scrie două numere și le citește înapoi.

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream fout("animal.txt");
    fout << 2 << endl;
    fout << 7 << endl;
    fout.close();

    int foame = 4;
    int energie = 6;
    ifstream fin("animal.txt");
    if (fin) {
        fin >> foame;
        fin >> energie;
        fin.close();
    }
    cout << foame << endl;
    cout << energie << endl;
    return 0;
}
```

**Ieșire:**
```
2
7
```

Fără fișier, pe ecran ar fi apărut 4 și 6. Pentru că fișierul s-a deschis, numerele din el le-au înlocuit.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Foamea rămâne 4 după hrănire | Ai chemat funcția fără să pui rezultatul înapoi | `a = hraneste(a);` |
| Foamea este -1 | Ai scăzut din 0 sau din 1 fără limită | Sub 2, foamea devine 0 |
| Energia este 12 | Somnul a adunat peste 10 | `if (a.energie > 10) a.energie = 10;` |
| Se joacă și cu energia 0 | Lipsește oprirea | `if (a.energie == 0) return a;` |
| Meniul se blochează pe litere | `cin >>` a eșuat | `cin.clear()` și `cin.ignore(1000, '\n')` |
| A doua pornire uită starea | Nu ai scris fișierul la ieșire | `ofstream` cu foamea și energia, apoi `close` |
| La pornire rămâne 4 și 6, deși fișierul există | Nu ai citit fișierul înainte de meniu | `ifstream` și `fin >> foame >> energie` |

---

## Recapitulare pe scurt
- `Animal` ține numele, foamea și energia.  
- Funcția returnează fișa nouă. `main` o primește cu egal.  
- Hrana scade foamea cu 2. Joaca mută energia în jos și foamea în sus. Somnul urcă energia cu 2.  
- Numerele stau între 0 și 10.  
- La energia 0 nu se mai joacă. La foamea 0 nu mai mănâncă.  
- Bonusul scrie cele două numere în `animal.txt` și le citește la pornire.  

---

## Quiz scurt
- De ce scrii `a = hraneste(a)`, nu doar `hraneste(a)`?  
- Ce se întâmplă cu foamea și cu energia la joacă?  
- Ce face somnul când energia este 9?  
- De ce joaca se oprește la energia 0?  
- Ce două numere salvează bonusul?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Hrănește-l de trei ori și uită-te la foame.  
3. Salvează starea, închide programul și pornește-l din nou.  
4. Salvează tot ca `Tema_M4L6_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Fișa**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;
    cout << a.nume << endl;
    cout << a.foame << endl;
    cout << a.energie << endl;
    return 0;
}
```
```
Pufi
4
6
```

**Acasă 2 — O masă**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal hraneste(Animal a) {
    if (a.foame >= 2) a.foame = a.foame - 2;
    else a.foame = 0;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 4;
    a.energie = 6;
    a = hraneste(a);
    cout << a.foame << endl;
    return 0;
}
```
```
2
```

**Acasă 3 — Obosit**
```cpp
#include <iostream>
#include <string>
using namespace std;

struct Animal {
    string nume;
    int foame;
    int energie;
};

Animal joaca(Animal a) {
    if (a.energie == 0) {
        cout << a.nume << " e prea obosit." << endl;
        return a;
    }
    a.energie = a.energie - 1;
    a.foame = a.foame + 1;
    return a;
}

int main() {
    Animal a;
    a.nume = "Pufi";
    a.foame = 3;
    a.energie = 0;
    a = joaca(a);
    cout << a.energie << endl;
    return 0;
}
```
```
Pufi e prea obosit.
0
```

**Acasă 4 — Numerele din fișier**
```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream fout("animal.txt");
    fout << 2 << endl;
    fout << 7 << endl;
    fout.close();

    int foame = 4;
    int energie = 6;
    ifstream fin("animal.txt");
    if (fin) {
        fin >> foame;
        fin >> energie;
        fin.close();
    }
    cout << foame << endl;
    cout << energie << endl;
    return 0;
}
```
```
2
7
```

---

## Ce urmează — Lecția 7
Lăsăm animalul și desenăm o tablă de trei pe trei. Doi jucători pun, pe rând, X și 0. Este jocul X și 0.
