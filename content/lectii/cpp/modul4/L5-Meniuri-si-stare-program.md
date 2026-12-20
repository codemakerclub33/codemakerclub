# LECȚIA 5 — Meniul bibliotecii
### Raftul rămâne deschis
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> La biblioteca din L4, cărțile se citeau o dată și programul se închidea. Azi meniul rămâne pe ecran: adaugi o carte, te uiți la raft, mai adaugi una și ieși când vrei.  
> Fișierul programului: `Prenume_Nume_M4L5.cpp`  
> Fișier nou. Biblioteca din L4 rămâne salvată.

---

## Ce facem azi
La final ai un meniu cu trei opțiuni. `1` adaugă o carte, `2` arată raftul, `0` închide programul. `vector<Carte>` stă în `main`, în afara buclei, ca să nu se golească la fiecare alegere.

Nu salvăm raftul în fișier. Când programul se termină, cărțile dispar, ca la L4.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Meniul care se repetă (**Exemplul 1**) |
| 20–45 | Raftul trăiește în `main` (**Exemplele 2–3**) |
| 45–70 | Enter-ul rămas după număr (**Exemplele 4–5**) |
| 70–115 | Proiectul: Meniul bibliotecii + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `do { ... } while (optiune != 0);` | Arată meniul cel puțin o dată și se oprește la 0 | bucla meniului |
| `vector<Carte> carti;` deasupra buclei | Raftul rămâne între alegeri | în `main`, înainte de `do` |
| `cin >> optiune;` | Citește numărul opțiunii | 1, 2 sau 0 |
| `cin.ignore();` | Aruncă Enter-ul lăsat de citirea numărului | imediat după `cin >> optiune` |
| `cin.clear();` | Pornește din nou citirea, după un text în loc de număr | împreună cu `cin.ignore(1000, '\n')` |

`arata` primește o copie și doar afișează. Cartea nouă se pune cu `push_back` în `main`. Dacă `push_back` stă într-o funcție care a primit raftul copiat, în `main` nu apare nimic.

---

## Pas cu pas

### Exemplul 1 — Meniul se repetă

```cpp
#include <iostream>
using namespace std;

int main() {
    int optiune;
    do {
        cout << "1. Adauga" << endl;
        cout << "2. Arata" << endl;
        cout << "0. Iesire" << endl;
        cout << "Alege: ";
        cin >> optiune;
        if (optiune == 1) cout << "Adaug o carte." << endl;
        else if (optiune == 2) cout << "Arat raftul." << endl;
        else if (optiune != 0) cout << "Optiune necunoscuta." << endl;
    } while (optiune != 0);
    cout << "La revedere!" << endl;
    return 0;
}
```

**Rulare** (tastezi `1`, apoi `2`, apoi `9`, apoi `0`):
```
1. Adauga
2. Arata
0. Iesire
Alege: 1
Adaug o carte.
1. Adauga
2. Arata
0. Iesire
Alege: 2
Arat raftul.
1. Adauga
2. Arata
0. Iesire
Alege: 9
Optiune necunoscuta.
1. Adauga
2. Arata
0. Iesire
Alege: 0
La revedere!
```

`do-while` întreabă o dată, apoi iar, până când alegerea este 0. 9 nu închide meniul. Încă nu există cărți: opțiunile doar scriu un mesaj.

**Încearcă tu (8 min)**  
- [ ] Alegi 1 de două ori și numeri câte mesaje vezi  
- [ ] Alegi 4 și citești mesajul  
- [ ] Ieși cu 0 din prima și spui dacă meniul a apărut  

### Exemplul 2 — Raftul stă în afara buclei

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    int optiune;
    do {
        cout << "1. Adauga" << endl;
        cout << "2. Arata" << endl;
        cout << "0. Iesire" << endl;
        cout << "Alege: ";
        cin >> optiune;
        if (optiune == 1) {
            Carte c;
            c.titlu = "Amintiri";
            c.autor = "Ion Creanga";
            carti.push_back(c);
        } else if (optiune == 2) {
            arata(carti);
        }
    } while (optiune != 0);
    return 0;
}
```

**Rulare** (tastezi `1`, apoi `1`, apoi `2`, apoi `0`):
```
Alege: 1
Alege: 1
Alege: 2
1. Amintiri - Ion Creanga
2. Amintiri - Ion Creanga
Alege: 0
```

Meniul întreg se repetă la fiecare alegere. Mai sus este doar rândul care se schimbă. Două apăsări pe 1 lasă două cărți. Raftul este declarat înainte de `do`, deci nu o ia de la zero la fiecare tură.

**Încearcă tu (8 min)**  
- [ ] Adaugi de trei ori și arăți raftul  
- [ ] Arăți raftul înainte de orice adăugare  
- [ ] Muți `vector<Carte> carti;` în interiorul buclei și spui câte cărți mai vezi  

### Exemplul 3 — Copia nu păstrează cartea

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void adauga(vector<Carte> carti) {
    Carte c;
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    cout << carti.size() << endl;
}

int main() {
    vector<Carte> carti;
    adauga(carti);
    cout << carti.size() << endl;
    return 0;
}
```

**Ieșire:**
```
1
0
```

În funcție, raftul copiat are o carte. În `main`, raftul adevărat are zero. `push_back` dintr-o copie nu umple raftul pe care îl arăți după aceea. De aceea adăugarea din meniu stă în `main`.

**Încearcă tu (8 min)**  
- [ ] Mai chemi o dată `adauga` și te uiți la lungimea din `main`  
- [ ] Pui `push_back` direct în `main` și vezi lungimea 1  
- [ ] Spui de ce `arata` poate primi o copie, iar adăugarea nu  

### Exemplul 4 — Enter-ul rămas

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int optiune;
    string titlu;
    cout << "Alege: ";
    cin >> optiune;
    cout << "Titlu: ";
    getline(cin, titlu);
    cout << optiune << endl;
    cout << titlu.length() << endl;
    return 0;
}
```

**Rulare** (tastezi `1` și Enter):
```
Alege: 1
Titlu: 1
0
```

Programul scrie `Titlu:` și trece mai departe, fără să te lase să tastezi. `1` de după `Titlu:` este opțiunea, nu titlul. `0` este lungimea. `cin >> optiune` a luat cifra și a lăsat Enter-ul. `getline` a citit Enter-ul și a primit un titlu gol.

**Încearcă tu (8 min)**  
- [ ] Rulezi și scrii titlul pe rândul lui. Te uiți la lungime  
- [ ] Pui același `getline` încă o dată, după primul, și vezi unde ajunge `Amintiri`  
- [ ] Spui care citire a lăsat Enter-ul  

### Exemplul 5 — Aruncăm Enter-ul

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int optiune;
    string titlu;
    cout << "Alege: ";
    cin >> optiune;
    cin.ignore();
    cout << "Titlu: ";
    getline(cin, titlu);
    cout << optiune << endl;
    cout << titlu << endl;
    return 0;
}
```

**Rulare** (tastezi `1`, Enter, apoi `Amintiri`):
```
Alege: 1
Titlu: Amintiri
1
Amintiri
```

`cin.ignore()` aruncă un caracter: Enter-ul. `getline` citește abia rândul următor, titlul întreg. Linia aceasta stă imediat după `cin >> optiune`, înainte de orice `getline`.

**Încearcă tu (8 min)**  
- [ ] Scrii un titlu cu două cuvinte  
- [ ] Ștergi `cin.ignore()` și compari cu Exemplul 4  
- [ ] Pui `cin.ignore()` după `getline` și spui de ce este prea târziu  

### Exemplul 6 — Meniul bibliotecii (proiectul orei)

`1` citește titlul și autorul și pune cartea pe raft. `2` arată raftul. `0` iese. Dacă scrii litere în loc de număr, programul nu se blochează.

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    int optiune = -1;
    do {
        cout << "1. Adauga" << endl;
        cout << "2. Arata" << endl;
        cout << "0. Iesire" << endl;
        cout << "Alege: ";
        if (!(cin >> optiune)) {
            cout << "Scrie un numar." << endl;
            cin.clear();
            cin.ignore(1000, '\n');
            optiune = -1;
            continue;
        }
        cin.ignore();

        if (optiune == 1) {
            Carte c;
            cout << "Titlu: ";
            getline(cin, c.titlu);
            if (c.titlu == "") continue;
            cout << "Autor: ";
            getline(cin, c.autor);
            carti.push_back(c);
        } else if (optiune == 2) {
            arata(carti);
        } else if (optiune != 0) {
            cout << "Optiune necunoscuta." << endl;
        }
    } while (optiune != 0);
    cout << "La revedere!" << endl;
    return 0;
}
```

**Rulare** (tastezi `1`, `Amintiri`, `Ion Creanga`, `2`, `0`):
```
1. Adauga
2. Arata
0. Iesire
Alege: 1
Titlu: Amintiri
Autor: Ion Creanga
1. Adauga
2. Arata
0. Iesire
Alege: 2
1. Amintiri - Ion Creanga
1. Adauga
2. Arata
0. Iesire
Alege: 0
La revedere!
```

Titlul a ajuns întreg pentru că `cin.ignore()` a stat înainte de `getline`. Raftul era în `main`, deci la opțiunea 2 cartea era încă acolo.

**Încearcă tu (15 min)**  
- [ ] Adaugi două cărți și le arăți împreună  
- [ ] Pui un titlu cu două cuvinte  
- [ ] Scrii `abc` la meniu și vezi mesajul `Scrie un numar.`  

---

## De făcut azi — „Meniul bibliotecii”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Meniul cu 1, 2 și 0, în `do-while`. La 1 se adaugă o carte scrisă în cod. La 2 se afișează raftul. La 0 programul iese |
| **Complet** | Minim + titlul și autorul citite cu `getline`, `cin.ignore()` după număr, raftul declarat înainte de buclă |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Poți adăuga două cărți una după alta și le vezi pe amândouă  
- [ ] Un titlu cu spații rămâne un singur titlu  
- [ ] (Complet) `cin.ignore()` este imediat după citirea numărului  
- [ ] (Complet) `vector<Carte> carti;` este în afara buclei  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L5.cpp`

---

## Bonus ★★★ — Provocare: Caută titlul
*Doar dacă ai terminat Complet. Lucrezi în același fișier, în același meniu.*

Mai adaugi opțiunea `3`. Întrebi un titlu cu `getline` și cauți cartea. Dacă titlul este pe raft, afișezi autorul. Dacă nu este, afișezi `Nu este pe raft.` Căutarea cere același titlu, cu aceleași litere mari și mici.

- [ ] `Basme` găsește autorul `Petre Ispirescu`, dacă acea carte a fost adăugată  
- [ ] Un titlu lipsă scrie `Nu este pe raft.`  
- [ ] Opțiunile 1, 2 și 0 merg mai departe  
- [ ] `cin.ignore()` rămâne și înainte de titlul căutat  

Modelul de mai jos caută pe un raft scris în cod. În proiectul tău, funcția este chemată din opțiunea 3.

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void cauta(vector<Carte> carti, string titlu) {
    for (int i = 0; i < (int)carti.size(); i++) {
        if (carti[i].titlu == titlu) {
            cout << carti[i].autor << endl;
            return;
        }
    }
    cout << "Nu este pe raft." << endl;
}

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);

    cauta(carti, "Basme");
    cauta(carti, "Poezii");
    return 0;
}
```

**Ieșire:**
```
Petre Ispirescu
Nu este pe raft.
```

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| La opțiunea 2 raftul este gol, deși ai adăugat | `vector` este declarat în interiorul buclei | `vector<Carte> carti;` înainte de `do` |
| Titlul iese gol | Enter-ul a rămas după `cin >>` | `cin.ignore();` imediat după număr |
| Meniul se repetă la nesfârșit pe litere | `cin >>` a eșuat și a rămas eșuat | `cin.clear();` și `cin.ignore(1000, '\n');` |
| În `main` lungimea rămâne 0 | `push_back` a fost pe o copie | Adăugarea stă în `main` |
| `basme` nu găsește `Basme` | Literele mari și mici diferă | Cauți titlul exact |
| Opțiunea 9 închide programul | Bucla se oprește la orice număr | `while (optiune != 0)` |
| Autorul se lipește de titlu | Ai uitat `getline` pentru autor | Două `getline`, unul pentru titlu și unul pentru autor |

---

## Recapitulare pe scurt
- Meniul este un `do-while` care se oprește la 0.  
- Raftul stă în `main`, în afara buclei.  
- `push_back` pe o copie nu umple raftul adevărat.  
- `cin.ignore()` aruncă Enter-ul înainte de `getline`.  
- Literele în loc de număr se curăță cu `cin.clear()`.  
- Căutarea compară titlul exact și, dacă îl găsește, afișează autorul.  

---

## Quiz scurt
- De ce raftul nu este declarat în interiorul buclei?  
- Ce caracter aruncă `cin.ignore()` după `cin >> optiune`?  
- De ce `push_back` dintr-o funcție cu copie nu se vede în `main`?  
- Ce face programul dacă la meniu scrii `abc` și ai `cin.clear()`?  
- Ce afișează căutarea când titlul nu este pe raft?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Adaugă trei cărți din meniu și afișează raftul.  
3. Caută una care există și una care nu există.  
4. Salvează tot ca `Tema_M4L5_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Două cărți**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void arata(vector<Carte> carti) {
    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu;
        cout << " - " << carti[i].autor << endl;
    }
}

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    arata(carti);
    return 0;
}
```
```
1. Amintiri - Ion Creanga
2. Basme - Petre Ispirescu
```

**Acasă 2 — Copia**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void adauga(vector<Carte> carti) {
    Carte c;
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    cout << carti.size() << endl;
}

int main() {
    vector<Carte> carti;
    adauga(carti);
    cout << carti.size() << endl;
    return 0;
}
```
```
1
0
```

**Acasă 3 — Titlul după număr**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int optiune;
    string titlu;
    cin >> optiune;
    cin.ignore();
    getline(cin, titlu);
    cout << titlu << endl;
    return 0;
}
```
Dacă tastezi `1` și apoi `Amintiri`, pe ecran apare `Amintiri`.

**Acasă 4 — Căutare**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

void cauta(vector<Carte> carti, string titlu) {
    for (int i = 0; i < (int)carti.size(); i++) {
        if (carti[i].titlu == titlu) {
            cout << carti[i].autor << endl;
            return;
        }
    }
    cout << "Nu este pe raft." << endl;
}

int main() {
    vector<Carte> carti;
    Carte c;
    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);
    cauta(carti, "Basme");
    cauta(carti, "Poezii");
    return 0;
}
```
```
Petre Ispirescu
Nu este pe raft.
```

---

## Ce urmează — Lecția 6
Meniul rămâne. În loc de cărți, ai un animal: îl hrănești, te joci cu el și îl pui la culcare. Foamea și energia stau într-o fișă. Este animalul virtual.
