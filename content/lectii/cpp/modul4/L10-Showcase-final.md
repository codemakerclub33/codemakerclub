# LECȚIA 10 — Jurnalul secret
### Întâi parola, apoi textul
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Jurnalul din prima lecție se deschidea oricui. Azi programul cere o parolă. Dacă nu este `secret`, se oprește și nu arată textul. Dacă este, meniul scrie un rând nou sau citește jurnalul.  
> Fișierul programului: `Prenume_Nume_M4L10.cpp`  
> Fișier nou. Biblioteca din L9 rămâne salvată.

---

## Ce facem azi
La final parola este un `string` comparat cu `secret`. Literele mari și mici diferă: `Secret` nu deschide jurnalul. După parola bună, meniul rămâne deschis. `1` adaugă un rând la sfârșitul fișierului, `2` îl citește, `0` închide. Rândurile vechi rămân, pentru că scrierea folosește `ios::app`.

Nu generăm o parolă nouă la fiecare rulare. Parola este cuvântul scris în program. Fișierul de azi este `jurnal-secret.txt`, nu `jurnal.txt` din lecția 1.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Parola bună și parola greșită (**Exemplele 1–2**) |
| 20–45 | Citim jurnalul și adăugăm un rând (**Exemplele 3–4**) |
| 45–70 | Jurnal gol și meniul (**Exemplul 5**) |
| 70–115 | Proiectul: Jurnalul secret + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `if (parola != "secret")` | Parola nu este cea din program | mesaj, apoi `return 0;` înainte de fișier |
| `ofstream fout("jurnal-secret.txt", ios::app);` | Adaugă un rând la sfârșit. Nu golește jurnalul | `fout << linie << endl;` |
| `if (!fin)` | Jurnalul nu există încă | `Jurnal gol.` |
| `do { ... } while (optiune != 0);` | Meniul se repetă până la 0 | `1` scrie, `2` citește |
| `cin.ignore();` | Aruncă Enter-ul rămas după număr | înainte de `getline` pentru rând |

`cin >> optiune` lasă Enter în așteptare. Fără `cin.ignore()`, `getline` citește un rând gol și nu așteaptă textul tău.

---

## Pas cu pas

### Exemplul 1 — Aceeași parolă, alte litere

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string buna = "secret";
    string scrisa = "secret";
    if (scrisa == buna) {
        cout << "Jurnal deschis." << endl;
    } else {
        cout << "Parola gresita." << endl;
    }

    scrisa = "Secret";
    if (scrisa == buna) {
        cout << "Jurnal deschis." << endl;
    } else {
        cout << "Parola gresita." << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Jurnal deschis.
Parola gresita.
```

`==` între două `string` este adevărat doar când toate literele coincid. `Secret` are S mare, deci nu este `secret`. Comparația nu deschide încă niciun fișier. Doar decide dacă ai voie să continui.

**Încearcă tu (8 min)**  
- [ ] Schimbi a doua parolă în `secret` și vezi două mesaje de deschidere  
- [ ] Încerci `SECRET`  
- [ ] Pui un rând gol în `scrisa` și spui ce mesaj iese  

### Exemplul 2 — Parola greșită nu citește jurnalul

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal-secret.txt");
    fout << "Am citit o pagina." << endl;
    fout.close();

    string parola = "nu";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }

    ifstream fin("jurnal-secret.txt");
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
Parola gresita.
```

Rândul este în fișier. Nu apare pe ecran, pentru că `return 0` stă înainte de citire. Dacă ai muta citirea deasupra lui `if`, jurnalul s-ar vedea și cu parola greșită.

**Încearcă tu (8 min)**  
- [ ] Deschizi `jurnal-secret.txt` și vezi rândul, deși ecranul nu l-a arătat  
- [ ] Schimbi `nu` în `secret` și rulezi din nou  
- [ ] Muți citirea deasupra lui `if` și spui de ce nu mai este secret  

### Exemplul 3 — Parola bună arată textul

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal-secret.txt");
    fout << "Am citit o pagina." << endl;
    fout.close();

    string parola = "secret";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }

    cout << "Jurnal deschis." << endl;
    ifstream fin("jurnal-secret.txt");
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
Jurnal deschis.
Am citit o pagina.
```

Întâi comparația, apoi fișierul. `close` de la scriere stă înainte de citire, ca în jurnalul din lecția 1. Aici `ofstream` fără `ios::app` golește fișierul și lasă un singur rând. La proiect, adăugarea nu mai golește.

**Încearcă tu (8 min)**  
- [ ] Schimbi propoziția și o vezi pe ecran doar după parola bună  
- [ ] Pui parola `Secret` și vezi că textul nu mai apare  
- [ ] Adaugi un al doilea `fout <<` înainte de `close`  

### Exemplul 4 — Un rând nou, zilele vechi rămân

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string parola = "secret";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }

    ofstream primul("jurnal-secret.txt");
    primul << "Ieri." << endl;
    primul.close();

    ofstream alDoilea("jurnal-secret.txt", ios::app);
    alDoilea << "Azi." << endl;
    alDoilea.close();

    ifstream fin("jurnal-secret.txt");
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
Ieri.
Azi.
```

Prima deschidere pornește jurnalul de la zero și scrie `Ieri.` A doua, cu `ios::app`, adaugă `Azi.` dedesubt. Fără `ios::app`, a doua deschidere ar fi șters ziua veche. Parola este verificată înainte de ambele scrieri.

**Încearcă tu (8 min)**  
- [ ] Deschizi fișierul și vezi ambele rânduri  
- [ ] Scoți `ios::app` și spui ce a rămas  
- [ ] Schimbi parola în `nu` și vezi că nu se mai scrie nimic nou  

### Exemplul 5 — Parola bună, jurnalul încă nu există

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string parola = "secret";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }

    ifstream fin("dosar-lipsa/jurnal-secret.txt");
    if (!fin) {
        cout << "Jurnal gol." << endl;
        return 0;
    }
    cout << "Jurnalul are text." << endl;
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Jurnal gol.
```

Parola este bună, dar dosarul `dosar-lipsa` nu există, deci fișierul nu se deschide. `Jurnal gol.` nu este `Parola gresita.` Sunt doi pași diferiți: poarta, apoi fișierul.

**Încearcă tu (6 min)**  
- [ ] Schimbi calea în `jurnal-secret.txt`, după Exemplul 3, și rulezi din nou  
- [ ] Spui care mesaj ține de parolă și care ține de fișier  
- [ ] Pui parola greșită și vezi că nu mai ajungi la `Jurnal gol.`  

### Exemplul 6 — Jurnalul secret

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string parola;
    cout << "Parola: ";
    getline(cin, parola);
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }
    cout << "Jurnal deschis." << endl;

    int optiune = -1;
    do {
        cout << "1. Scrie" << endl;
        cout << "2. Citeste" << endl;
        cout << "0. Iesire" << endl;
        cout << "Alege: ";
        if (!(cin >> optiune)) {
            cin.clear();
            cin.ignore(1000, '\n');
            optiune = -1;
            cout << "Scrie un numar." << endl;
            continue;
        }
        cin.ignore();

        if (optiune == 1) {
            cout << "Rand: ";
            string linie;
            getline(cin, linie);
            if (linie == "") {
                continue;
            }
            ofstream fout("jurnal-secret.txt", ios::app);
            fout << linie << endl;
            fout.close();
            cout << "Am scris." << endl;
        } else if (optiune == 2) {
            ifstream fin("jurnal-secret.txt");
            if (!fin) {
                cout << "Jurnal gol." << endl;
            } else {
                string linie;
                while (getline(fin, linie)) {
                    cout << linie << endl;
                }
                fin.close();
            }
        } else if (optiune != 0) {
            cout << "Optiune necunoscuta." << endl;
        }
    } while (optiune != 0);

    cout << "La revedere." << endl;
    return 0;
}
```

**Rulare** (tastezi `secret`, apoi `1`, `Am citit o pagina`, `2`, `0`):
```
Parola: secret
Jurnal deschis.
1. Scrie
2. Citeste
0. Iesire
Alege: 1
Rand: Am citit o pagina
Am scris.
1. Scrie
2. Citeste
0. Iesire
Alege: 2
Am citit o pagina
1. Scrie
2. Citeste
0. Iesire
Alege: 0
La revedere.
```

Dacă parola este `nu`, programul afișează `Parola gresita.` și nu mai arată meniul. Un rând gol la `Rand:` nu scrie nimic și nu afișează `Am scris.` A doua rulare, cu încă un rând, păstrează `Am citit o pagina` deasupra, pentru că scrierea este cu `ios::app`. Opțiunea `9` spune `Optiune necunoscuta.` și nu închide. Literele la meniu cer un număr, apoi meniul continuă.

**Încearcă tu (12 min)**  
- [ ] Scrii o propoziție, închizi programul și o citești la a doua pornire  
- [ ] Adaugi un al doilea rând și vezi că primul a rămas  
- [ ] Încerci parola `Secret`, opțiunea `9` și litere în loc de număr  

---

## De făcut azi — „Jurnalul secret”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Parola citită cu `getline` și comparată cu `secret`. Dacă nu coincide, mesaj și oprire, fără să citești fișierul |
| **Complet** | Minim + meniu: `1` adaugă un rând cu `ios::app`, `2` citește jurnalul, `0` iese |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <fstream>` și `#include <string>`  
- [ ] `Secret` nu deschide jurnalul  
- [ ] (Complet) Un rând nou nu șterge rândurile vechi  
- [ ] (Complet) `cin.ignore()` stă imediat după `cin >> optiune`  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L10.cpp`

---

## Bonus ★★★ — Provocare: Trei încercări
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe același jurnal.*

Parola nu se cere o singură dată. O ceri de cel mult trei ori. La fiecare greșeală crești un contor. Dacă după trei încercări tot nu este `secret`, afișezi `Prea multe incercari.` și te oprești. Jurnalul nu se deschide. Dacă una dintre cele trei este bună, te oprești din întrebat și treci la jurnal.

- [ ] Trei parole greșite nu arată textul  
- [ ] O parolă bună la a doua încercare deschide jurnalul  
- [ ] Contorul nu trece de trei întrebări  
- [ ] `Secret` tot nu este `secret`  

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    int incercari = 0;
    string parola;
    while (incercari < 3) {
        cout << "Parola: ";
        getline(cin, parola);
        if (parola == "secret") {
            break;
        }
        cout << "Parola gresita." << endl;
        incercari = incercari + 1;
    }

    if (parola != "secret") {
        cout << "Prea multe incercari." << endl;
        return 0;
    }

    cout << "Jurnal deschis." << endl;
    ifstream fin("jurnal-secret.txt");
    if (!fin) {
        cout << "Jurnal gol." << endl;
        return 0;
    }
    string linie;
    while (getline(fin, linie)) {
        cout << linie << endl;
    }
    fin.close();
    return 0;
}
```

**Rulare** (tastezi `nu` de trei ori):
```
Parola: nu
Parola gresita.
Parola: nu
Parola gresita.
Parola: nu
Parola gresita.
Prea multe incercari.
```

Jurnalul nu apare. Dacă a doua parolă este `secret`, vezi `Jurnal deschis.` și textul din fișier, sau `Jurnal gol.` când fișierul încă nu există.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| `Secret` deschide jurnalul | Ai comparat fără să ții cont de litera mare | Parola din program este `secret`, cu s mic |
| Textul apare și cu parola greșită | Citirea stă înainte de `if` | `return 0` înainte de `ifstream` |
| A doua rulare șterge rândul vechi | `ofstream` fără `ios::app` | `ofstream fout("jurnal-secret.txt", ios::app);` |
| La `Rand:` nu apuci să scrii | `getline` a luat Enter-ul rămas după număr | `cin.ignore();` imediat după `cin >> optiune` |
| Meniul se blochează pe litere | `cin >>` a eșuat și a rămas eșuat | `cin.clear();` și `cin.ignore(1000, '\n');` |
| `Jurnal gol.` deși ai scris | Numele fișierului diferă la scriere și la citire | Același `jurnal-secret.txt` |
| Trei greșeli și tot intri | Ai ieșit din buclă fără să mai verifici parola | După buclă, `if (parola != "secret")` |

---

## Recapitulare pe scurt
- Parola este un `string`. `secret` și `Secret` nu sunt egale.  
- Dacă parola este greșită, te oprești înainte de fișier.  
- `ios::app` adaugă un rând și lasă jurnalul vechi.  
- Meniul: `1` scrie, `2` citește, `0` iese.  
- `cin.ignore()` după număr, altfel rândul nou este gol.  
- Bonusul cere parola de cel mult trei ori.  

---

## Quiz scurt
- De ce `Secret` nu deschide jurnalul?  
- Unde stă `return 0` când parola este greșită?  
- Ce face `ios::app` la a doua rulare?  
- De ce `cin.ignore()` stă după `cin >> optiune`?  
- Ce se afișează după trei parole greșite?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Scrie două rânduri, la două porniri, și citește-le împreună.  
3. Încearcă de trei ori o parolă greșită și spune dacă vezi textul.  
4. Salvează tot ca `Tema_M4L10_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Două comparații**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string buna = "secret";
    if ("secret" == buna) {
        cout << "Jurnal deschis." << endl;
    } else {
        cout << "Parola gresita." << endl;
    }
    if ("Secret" == buna) {
        cout << "Jurnal deschis." << endl;
    } else {
        cout << "Parola gresita." << endl;
    }
    return 0;
}
```
```
Jurnal deschis.
Parola gresita.
```

**Acasă 2 — Poarta stă înainte**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("jurnal-secret.txt");
    fout << "Am citit o pagina." << endl;
    fout.close();

    string parola = "nu";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }
    cout << "Am citit o pagina." << endl;
    return 0;
}
```
```
Parola gresita.
```

**Acasă 3 — Ieri rămâne**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string parola = "secret";
    if (parola != "secret") {
        cout << "Parola gresita." << endl;
        return 0;
    }
    ofstream primul("jurnal-secret.txt");
    primul << "Ieri." << endl;
    primul.close();
    ofstream alDoilea("jurnal-secret.txt", ios::app);
    alDoilea << "Azi." << endl;
    alDoilea.close();

    ifstream fin("jurnal-secret.txt");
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

**Acasă 4 — Trei încercări**
```cpp
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> incercate;
    incercate.push_back("nu");
    incercate.push_back("nu");
    incercate.push_back("nu");

    string parola;
    for (int i = 0; i < (int)incercate.size(); i++) {
        parola = incercate[i];
        if (parola == "secret") {
            break;
        }
        cout << "Parola gresita." << endl;
    }
    if (parola != "secret") {
        cout << "Prea multe incercari." << endl;
    } else {
        cout << "Jurnal deschis." << endl;
    }
    return 0;
}
```
```
Parola gresita.
Parola gresita.
Parola gresita.
Prea multe incercari.
```

---

## Ce urmează — Modulul 5
Cele zece proiecte din modulul acesta stau fiecare în fișierul lui. Modulul 5 este un singur joc, pe zece lecții: hartă, erou, inventar și salvare. Pornește de la idee și de la hartă.
