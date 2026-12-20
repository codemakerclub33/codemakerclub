# LECȚIA 8 — Agenda salvată
### Contactele rămân într-un fișier
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> În lecția 3, agenda dispărea când închideai programul. Azi fiecare contact se scrie în `agenda.txt`: un rând numele, rândul următor telefonul. La o nouă pornire, prietenii sunt încă acolo.  
> Fișierul programului: `Prenume_Nume_M4L8.cpp`  
> Fișier nou. X și 0 din L7 rămâne salvat.

---

## Ce facem azi
La final încarci agenda de pe disc, adaugi prieteni până scrii `gata` și salvezi lista întreagă înapoi. Numele poate avea spații. Telefonul rămâne text, ca să nu dispară zero de la început. Dacă fișierul lipsește, pornești cu o agendă goală și mesajul `Agenda noua.`

Nu căutăm după nume și nu punem un meniu cu cifre. Azi scrii un nume, apoi un telefon, iar `gata` închide lista.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | Un contact pe disc și citit înapoi (**Exemplul 1**) |
| 20–45 | Mai mulți prieteni, câte două rânduri (**Exemplele 2–3**) |
| 45–70 | Agenda lipsește, iar a doua scriere o golește (**Exemplele 4–5**) |
| 70–115 | Proiectul: Agenda salvată + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `vector<Contact> agenda;` | Lista de fișe. Pornește goală | ca raftul de cărți, dar cu prieteni |
| `fout << c.nume << endl;` apoi telefonul | Un contact ocupă două rânduri în `agenda.txt` | numele deasupra, telefonul dedesubt |
| `getline(fin, c.nume)` apoi `getline(fin, c.telefon)` | Citește o pereche. Dacă al doilea rând lipsește, te oprești | `agenda.push_back(c);` |
| `if (!fin)` | Fișierul nu există încă | `Agenda noua.` și lista rămâne goală |
| `ofstream fout("agenda.txt");` | Rescrie toată agenda, după ce ai încărcat-o | `fout.close();` înainte de orice citire nouă |

Fișierul apare în folderul din care rulezi programul. Dacă nu îl vezi lângă `.cpp`, caută `agenda.txt` după nume.

---

## Pas cu pas

### Exemplul 1 — Un prieten pe disc

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    Contact c;
    c.nume = "Ana Pop";
    c.telefon = "0721000000";

    ofstream fout("agenda.txt");
    fout << c.nume << endl;
    fout << c.telefon << endl;
    fout.close();

    ifstream fin("agenda.txt");
    Contact citit;
    getline(fin, citit.nume);
    getline(fin, citit.telefon);
    fin.close();

    cout << citit.nume << endl;
    cout << citit.telefon << endl;
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
```

Pe ecran apare fișa citită din fișier, nu cea scrisă direct cu `cout`. `close` stă înainte de citire, altfel ultimul rând poate rămâne în așteptare. Telefonul este `string`: zero de la început rămâne în fișier.

**Încearcă tu (8 min)**  
- [ ] Deschizi `agenda.txt` și vezi cele două rânduri  
- [ ] Schimbi telefonul și rulezi din nou  
- [ ] Muți `close` după citire și spui dacă mai vezi numărul  

### Exemplul 2 — Doi prieteni, patru rânduri

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    ofstream fout("agenda.txt");
    fout << "Ana Pop" << endl;
    fout << "0721000000" << endl;
    fout << "Ion" << endl;
    fout << "0732000000" << endl;
    fout.close();

    ifstream fin("agenda.txt");
    Contact c;
    while (getline(fin, c.nume)) {
        if (!getline(fin, c.telefon)) {
            break;
        }
        cout << c.nume << endl;
        cout << c.telefon << endl;
    }
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Ana Pop
0721000000
Ion
0732000000
```

Bucla citește numele, apoi telefonul, apoi trece la următorul. Patru rânduri înseamnă doi prieteni. Dacă după un nume nu mai este telefon, `break` oprește bucla și nu afișezi o fișă pe jumătate.

**Încearcă tu (8 min)**  
- [ ] Adaugi un al treilea prieten, tot cu două rânduri  
- [ ] Ștergi ultimul telefon din scriere și vezi că bucla se oprește  
- [ ] Spui câți prieteni sunt dacă fișierul are șase rânduri  

### Exemplul 3 — Lista, apoi fișierul

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    vector<Contact> agenda;
    Contact c;

    c.nume = "Ana Pop";
    c.telefon = "0721000000";
    agenda.push_back(c);

    c.nume = "Ion";
    c.telefon = "0732000000";
    agenda.push_back(c);

    ofstream fout("agenda.txt");
    for (int i = 0; i < (int)agenda.size(); i++) {
        fout << agenda[i].nume << endl;
        fout << agenda[i].telefon << endl;
    }
    fout.close();

    cout << agenda.size() << endl;
    cout << agenda[0].nume << endl;
    return 0;
}
```

**Ieșire:**
```
2
Ana Pop
```

`push_back` copiază fișa în listă înainte să schimbi `c`. Dacă ai schimba `c.nume` și abia apoi ai face un singur `push_back`, în listă ar intra doar Ion. `agenda[0]` este primul prieten. Pe ecran, numărul de ordine va fi `i + 1`, pentru că în memorie primul stă la 0.

**Încearcă tu (8 min)**  
- [ ] Afișezi și telefonul primului, și numele celui de-al doilea  
- [ ] Adaugi al treilea contact înainte de scriere  
- [ ] Schimbi `c.nume` după `push_back` și arăți că lista nu se schimbă  

### Exemplul 4 — Încă nu există agendă

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/agenda.txt");
    if (!fin) {
        cout << "Agenda noua." << endl;
        return 0;
    }
    cout << "Agenda este deschisa." << endl;
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Agenda noua.
```

Dosarul `dosar-lipsa` nu există, deci fișierul nu se poate deschide. Mesajul înseamnă „începem cu lista goală”, nu o eroare de compilare. Fără `if (!fin)`, programul ar citi din nimic și ar crede că agenda este goală fără să îți spună.

**Încearcă tu (6 min)**  
- [ ] Schimbi calea în `agenda.txt`, după Exemplul 1, și rulezi din nou  
- [ ] Spui ce mesaj vezi când fișierul există  
- [ ] Pui același `if` și la `ofstream`, dacă scrierea nu pornește  

### Exemplul 5 — A doua scriere golește agenda

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream primul("agenda.txt");
    primul << "Ana Pop" << endl;
    primul << "0721000000" << endl;
    primul.close();

    ofstream alDoilea("agenda.txt");
    alDoilea << "Ion" << endl;
    alDoilea << "0732000000" << endl;
    alDoilea.close();

    ifstream fin("agenda.txt");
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
Ion
0732000000
```

Ana nu mai este în fișier. `ofstream` fără `ios::app` deschide de la zero. În proiect nu adăugăm la sfârșit: întâi citim toți prietenii în `vector`, adăugăm acolo, apoi scriem lista întreagă. Așa Ana rămâne, pentru că a fost încărcată înainte de scriere.

**Încearcă tu (8 min)**  
- [ ] Deschizi fișierul și vezi că a rămas doar Ion  
- [ ] Pui `ios::app` la a doua deschidere și rulezi din nou  
- [ ] Spui de ce proiectul încarcă lista înainte să o rescrie  

### Exemplul 6 — Agenda salvată

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    vector<Contact> agenda;
    ifstream fin("agenda.txt");
    if (!fin) {
        cout << "Agenda noua." << endl;
    } else {
        Contact c;
        while (getline(fin, c.nume)) {
            if (!getline(fin, c.telefon)) {
                break;
            }
            agenda.push_back(c);
        }
        fin.close();
    }

    for (int i = 0; i < (int)agenda.size(); i++) {
        cout << i + 1 << ". " << agenda[i].nume << endl;
        cout << agenda[i].telefon << endl;
    }

    while (true) {
        Contact c;
        cout << "Nume: ";
        getline(cin, c.nume);
        if (c.nume == "gata") {
            break;
        }
        if (c.nume == "") {
            continue;
        }
        cout << "Telefon: ";
        getline(cin, c.telefon);
        agenda.push_back(c);
    }

    ofstream fout("agenda.txt");
    for (int i = 0; i < (int)agenda.size(); i++) {
        fout << agenda[i].nume << endl;
        fout << agenda[i].telefon << endl;
    }
    fout.close();

    cout << "Am salvat agenda." << endl;
    cout << agenda.size() << endl;
    return 0;
}
```

**Rulare** (nu există încă `agenda.txt`; tastezi `Ana Pop`, `0721000000`, `Ion`, `0732000000`, apoi `gata`):
```
Agenda noua.
Nume: Ana Pop
Telefon: 0721000000
Nume: Ion
Telefon: 0732000000
Nume: gata
Am salvat agenda.
2
```

`2` este numărul de contacte salvate. În fișier stau patru rânduri: nume, telefon, nume, telefon. La a doua pornire nu mai apare `Agenda noua.` Dacă scrii imediat `gata`, pe ecran sunt cei doi prieteni și tot `2`. Un rând gol la nume este sărit și nu întreabă telefonul. `gata` nu intră în agendă.

**Încearcă tu (12 min)**  
- [ ] Adaugi doi prieteni, închizi programul și îl pornești din nou  
- [ ] La a doua pornire scrii doar `gata` și numeri prietenii de pe ecran  
- [ ] Apeși Enter fără nume și vezi că nu ți se cere telefonul  

---

## De făcut azi — „Agenda salvată”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Contact` cu `nume` și `telefon`, un contact scris în `agenda.txt` pe două rânduri și citit înapoi |
| **Complet** | Minim + `vector<Contact>`, încărcare la pornire, prieteni noi până la `gata`, apoi toată lista scrisă din nou |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <fstream>`, `<string>` și `<vector>`  
- [ ] Numele cu spațiu rămâne un singur contact  
- [ ] Telefonul este `string`  
- [ ] (Complet) Fără fișier, vezi `Agenda noua.`  
- [ ] (Complet) A doua pornire arată prietenii vechi înainte să întrebe `Nume:`  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L8.cpp`

---

## Bonus ★★★ — Provocare: Șterge ultimul
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași `agenda.txt`.*

Dacă la `Nume:` scrii `sterge`, scoți ultimul contact cu `pop_back` și nu întrebi telefonul. Apoi salvezi lista rămasă. `gata` închide, ca înainte.

- [ ] `sterge` nu cere telefon  
- [ ] `pop_back` se face doar dacă `agenda.size()` este mai mare decât 0  
- [ ] După salvare, în fișier nu mai este ultimul prieten  
- [ ] Ceilalți prieteni rămân, în aceeași ordine  

Modelul de mai jos scrie întâi doi prieteni, ca să aibă ce șterge. În proiectul tău, prietenii vin din fișierul deja salvat.

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    ofstream primul("agenda.txt");
    primul << "Ana Pop" << endl;
    primul << "0721000000" << endl;
    primul << "Ion" << endl;
    primul << "0732000000" << endl;
    primul.close();

    vector<Contact> agenda;
    ifstream fin("agenda.txt");
    Contact c;
    while (getline(fin, c.nume)) {
        if (!getline(fin, c.telefon)) {
            break;
        }
        agenda.push_back(c);
    }
    fin.close();

    for (int i = 0; i < (int)agenda.size(); i++) {
        cout << i + 1 << ". " << agenda[i].nume << endl;
        cout << agenda[i].telefon << endl;
    }

    while (true) {
        cout << "Nume: ";
        getline(cin, c.nume);
        if (c.nume == "gata") {
            break;
        }
        if (c.nume == "sterge") {
            if (agenda.size() > 0) {
                agenda.pop_back();
                cout << "Am sters ultimul." << endl;
            }
            continue;
        }
        if (c.nume == "") {
            continue;
        }
        cout << "Telefon: ";
        getline(cin, c.telefon);
        agenda.push_back(c);
    }

    ofstream fout("agenda.txt");
    for (int i = 0; i < (int)agenda.size(); i++) {
        fout << agenda[i].nume << endl;
        fout << agenda[i].telefon << endl;
    }
    fout.close();

    cout << "Am salvat agenda." << endl;
    for (int i = 0; i < (int)agenda.size(); i++) {
        cout << i + 1 << ". " << agenda[i].nume << endl;
        cout << agenda[i].telefon << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `sterge`, apoi `gata`):
```
1. Ana Pop
0721000000
2. Ion
0732000000
Nume: sterge
Am sters ultimul.
Nume: gata
Am salvat agenda.
1. Ana Pop
0721000000
```

Ion a ieșit din listă. Ana a rămas prima. În `agenda.txt` au rămas doar cele două rânduri ale Anei.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| La a doua pornire Ana a dispărut | Ai scris fișierul fără să încarci lista veche | Întâi `ifstream`, apoi prieteni noi, apoi `ofstream` |
| În nume a rămas un singur cuvânt | `cin >> c.nume` se oprește la spațiu | `getline(cin, c.nume)` |
| Telefonul a pierdut zero | Câmpul este `int` | `string telefon` |
| Citirea nu arată ultimul telefon | Scrierea nu a fost închisă | `fout.close();` înainte de `ifstream` |
| `Agenda noua.` deși fișierul există | Numele din cod nu este `agenda.txt` | Același nume la scriere și la citire |
| Programul nu știe `vector` | Lipsește biblioteca | `#include <vector>` |
| `sterge` cere telefon | `pop_back` stă după întrebarea de telefon | `continue` imediat după ștergere |
| Lista se strică la `sterge` pe agenda goală | `pop_back` pe `size` 0 | Doar dacă `agenda.size() > 0` |

---

## Recapitulare pe scurt
- Un contact ocupă două rânduri: nume, apoi telefon.  
- `vector<Contact>` ține toți prietenii în memorie.  
- La pornire citești fișierul. Dacă nu se deschide, agenda este nouă.  
- `gata` oprește adăugarea și nu intră în listă.  
- Salvezi lista întreagă după ce ai încărcat-o, altfel scrierea golește prietenii vechi.  
- `push_back` copiază fișa. `pop_back` scoate ultimul, doar dacă lista nu este goală.  

---

## Quiz scurt
- Câte rânduri din fișier fac un contact?  
- De ce încarci agenda înainte să o scrii din nou?  
- Ce apare pe ecran când `agenda.txt` nu există?  
- De ce telefonul este `string`?  
- Ce face `sterge` și de ce nu întreabă telefonul?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Salvează trei prieteni, închide programul și pornește-l din nou.  
3. Șterge ultimul cu `sterge` și deschide `agenda.txt`.  
4. Salvează tot ca `Tema_M4L8_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Deschide și fișierul, nu doar ecranul.

**Acasă 1 — Un prieten**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    ofstream fout("agenda.txt");
    fout << "Ana Pop" << endl;
    fout << "0721000000" << endl;
    fout.close();

    ifstream fin("agenda.txt");
    Contact c;
    getline(fin, c.nume);
    getline(fin, c.telefon);
    fin.close();
    cout << c.nume << endl;
    cout << c.telefon << endl;
    return 0;
}
```
```
Ana Pop
0721000000
```

**Acasă 2 — Câți prieteni, nu câte rânduri**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("agenda.txt");
    fout << "Ana Pop" << endl;
    fout << "0721000000" << endl;
    fout << "Ion" << endl;
    fout << "0732000000" << endl;
    fout.close();

    ifstream fin("agenda.txt");
    string nume;
    string telefon;
    int cate = 0;
    while (getline(fin, nume)) {
        if (!getline(fin, telefon)) {
            break;
        }
        cate = cate + 1;
    }
    fin.close();
    cout << cate << endl;
    return 0;
}
```
Ieșirea este `2`. În fișier sunt patru rânduri.

**Acasă 3 — Agenda nu se deschide**
```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/agenda.txt");
    if (!fin) {
        cout << "Agenda noua." << endl;
        return 0;
    }
    cout << "Agenda este deschisa." << endl;
    fin.close();
    return 0;
}
```
```
Agenda noua.
```

**Acasă 4 — Rămâne Ana**
```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Contact {
    string nume;
    string telefon;
};

int main() {
    ofstream fout("agenda.txt");
    fout << "Ana Pop" << endl;
    fout << "0721000000" << endl;
    fout << "Ion" << endl;
    fout << "0732000000" << endl;
    fout.close();

    vector<Contact> agenda;
    ifstream fin("agenda.txt");
    Contact c;
    while (getline(fin, c.nume)) {
        if (!getline(fin, c.telefon)) {
            break;
        }
        agenda.push_back(c);
    }
    fin.close();

    if (agenda.size() > 0) {
        agenda.pop_back();
    }

    ofstream salvat("agenda.txt");
    for (int i = 0; i < (int)agenda.size(); i++) {
        salvat << agenda[i].nume << endl;
        salvat << agenda[i].telefon << endl;
    }
    salvat.close();

    cout << agenda[0].nume << endl;
    cout << agenda[0].telefon << endl;
    return 0;
}
```
```
Ana Pop
0721000000
```

---

## Ce urmează — Lecția 9
Agenda își amintește prietenii. Raftul de cărți, încă nu. La lecția următoare, biblioteca se încarcă din fișier și se salvează la loc. Este biblioteca salvată.
