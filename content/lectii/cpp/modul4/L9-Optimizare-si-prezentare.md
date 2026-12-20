# LECȚIA 9 — Biblioteca salvată
### Raftul rămâne într-un fișier
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> Agenda ține prieteni. Biblioteca ține cărți: titlu și autor, fiecare pe rândul lui, în `raft.txt`. Închizi programul, îl pornești din nou, iar cărțile sunt tot pe raft.  
> Fișierul programului: `Prenume_Nume_M4L9.cpp`  
> Fișier nou. Agenda din L8 rămâne salvată.

---

## Ce facem azi
La final încarci raftul de pe disc, adaugi cărți până scrii `gata` și salvezi lista întreagă. Titlul poate avea mai multe cuvinte. `Amintiri din copilarie` rămâne o singură carte, nu trei. Dacă `raft.txt` lipsește, pornești cu raftul gol și mesajul `Raft nou.`

Nu punem meniul cu cifre din lecția 5. Azi scrii un titlu, apoi un autor, iar `gata` închide raftul.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–20 | O carte pe disc și citită înapoi (**Exemplul 1**) |
| 20–45 | Mai multe cărți și lista din memorie (**Exemplele 2–3**) |
| 45–70 | Raftul lipsește, iar titlul cu spații rămâne întreg (**Exemplele 4–5**) |
| 70–115 | Proiectul: Biblioteca salvată + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `struct Carte { string titlu; string autor; };` | O fișă de carte. După acoladă stă punct și virgulă | ca `Contact`, cu alte câmpuri |
| `vector<Carte> carti;` | Raftul. Pornește gol | `carti.push_back(c);` |
| `fout << c.titlu << endl;` apoi autorul | O carte ocupă două rânduri în `raft.txt` | titlul deasupra, autorul dedesubt |
| `if (!fin)` | Fișierul nu există încă | `Raft nou.` și raftul rămâne gol |
| `ofstream fout("raft.txt");` | Rescrie tot raftul, după ce l-ai încărcat | `fout.close();` înainte de o citire nouă |

Fișierul apare în folderul din care rulezi programul. Dacă nu îl vezi lângă `.cpp`, caută `raft.txt` după nume.

---

## Pas cu pas

### Exemplul 1 — O carte pe disc

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    Carte c;
    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";

    ofstream fout("raft.txt");
    fout << c.titlu << endl;
    fout << c.autor << endl;
    fout.close();

    ifstream fin("raft.txt");
    Carte citita;
    getline(fin, citita.titlu);
    getline(fin, citita.autor);
    fin.close();

    cout << citita.titlu << " - " << citita.autor << endl;
    return 0;
}
```

**Ieșire:**
```
Amintiri - Ion Creanga
```

Pe ecran apare cartea citită din fișier. `close` stă înainte de citire, altfel autorul poate rămâne în așteptare și nu ajunge pe disc. Linia `-` doar leagă titlul de autor pe ecran. În fișier stau pe rânduri separate.

**Încearcă tu (8 min)**  
- [ ] Deschizi `raft.txt` și vezi cele două rânduri  
- [ ] Schimbi autorul și rulezi din nou  
- [ ] Muți `close` după citire și spui dacă mai vezi autorul  

### Exemplul 2 — Două cărți, patru rânduri

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    ofstream fout("raft.txt");
    fout << "Amintiri" << endl;
    fout << "Ion Creanga" << endl;
    fout << "Basme" << endl;
    fout << "Petre Ispirescu" << endl;
    fout.close();

    ifstream fin("raft.txt");
    Carte c;
    while (getline(fin, c.titlu)) {
        if (!getline(fin, c.autor)) {
            break;
        }
        cout << c.titlu << " - " << c.autor << endl;
    }
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Amintiri - Ion Creanga
Basme - Petre Ispirescu
```

Bucla citește titlul, apoi autorul, apoi trece la cartea următoare. Patru rânduri înseamnă două cărți. Dacă după un titlu nu mai este autor, `break` oprește bucla și nu afișezi o carte pe jumătate.

**Încearcă tu (8 min)**  
- [ ] Adaugi `Poezii` și `Mihai Eminescu`, tot cu două rânduri  
- [ ] Ștergi ultimul autor din scriere și vezi că bucla se oprește  
- [ ] Spui câte cărți sunt dacă fișierul are șase rânduri  

### Exemplul 3 — Raftul din memorie, apoi fișierul

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    vector<Carte> carti;
    Carte c;

    c.titlu = "Amintiri";
    c.autor = "Ion Creanga";
    carti.push_back(c);

    c.titlu = "Basme";
    c.autor = "Petre Ispirescu";
    carti.push_back(c);

    ofstream fout("raft.txt");
    for (int i = 0; i < (int)carti.size(); i++) {
        fout << carti[i].titlu << endl;
        fout << carti[i].autor << endl;
    }
    fout.close();

    cout << carti.size() << endl;
    cout << carti[0].titlu << " - " << carti[0].autor << endl;
    return 0;
}
```

**Ieșire:**
```
2
Amintiri - Ion Creanga
```

`push_back` copiază fișa înainte să schimbi `c`. Dacă ai schimba titlul și abia apoi ai face un singur `push_back`, pe raft ar intra doar Basme. `carti[0]` este prima carte. Pe ecran, numărul de ordine va fi `i + 1`, pentru că în memorie prima stă la 0. A doua carte este în fișier, chiar dacă acest exemplu o arată doar pe prima.

**Încearcă tu (8 min)**  
- [ ] Afișezi și a doua carte, cu titlu și autor  
- [ ] Adaugi a treia carte înainte de scriere  
- [ ] Schimbi `c.titlu` după `push_back` și arăți că raftul nu se schimbă  

### Exemplul 4 — Încă nu există raft

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/raft.txt");
    if (!fin) {
        cout << "Raft nou." << endl;
        return 0;
    }
    cout << "Raftul este deschis." << endl;
    fin.close();
    return 0;
}
```

**Ieșire:**
```
Raft nou.
```

Dosarul `dosar-lipsa` nu există, deci fișierul nu se poate deschide. Mesajul înseamnă „începem cu raftul gol”, nu o eroare de compilare. Fără `if (!fin)`, programul ar citi din nimic și nu ți-ar spune că pornești de la zero.

**Încearcă tu (6 min)**  
- [ ] Schimbi calea în `raft.txt`, după Exemplul 1, și rulezi din nou  
- [ ] Spui ce mesaj vezi când fișierul există  
- [ ] Pui același `if` și la `ofstream`, dacă scrierea nu pornește  

### Exemplul 5 — Titlul cu spații rămâne o carte

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    ofstream fout("raft.txt");
    fout << "Amintiri din copilarie" << endl;
    fout << "Ion Creanga" << endl;
    fout.close();

    ifstream fin("raft.txt");
    Carte c;
    getline(fin, c.titlu);
    getline(fin, c.autor);
    fin.close();

    cout << c.titlu << endl;
    cout << c.autor << endl;
    return 0;
}
```

**Ieșire:**
```
Amintiri din copilarie
Ion Creanga
```

`getline` ia rândul întreg. Cele trei cuvinte sunt un singur titlu, iar autorul este rândul următor. `cin >> c.titlu` s-ar opri la primul spațiu: în titlu ar rămâne `Amintiri`, iar `din` ar ajunge în autor.

**Încearcă tu (8 min)**  
- [ ] Deschizi `raft.txt` și numeri rândurile: sunt două, nu patru  
- [ ] Schimbi titlul într-o propoziție mai lungă  
- [ ] Spui ce s-ar întâmpla cu autorul dacă ai citi titlul cu `cin >>`  

### Exemplul 6 — Biblioteca salvată

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    vector<Carte> carti;
    ifstream fin("raft.txt");
    if (!fin) {
        cout << "Raft nou." << endl;
    } else {
        Carte c;
        while (getline(fin, c.titlu)) {
            if (!getline(fin, c.autor)) {
                break;
            }
            carti.push_back(c);
        }
        fin.close();
    }

    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu << " - " << carti[i].autor << endl;
    }

    while (true) {
        Carte c;
        cout << "Titlu: ";
        getline(cin, c.titlu);
        if (c.titlu == "gata") {
            break;
        }
        if (c.titlu == "") {
            continue;
        }
        cout << "Autor: ";
        getline(cin, c.autor);
        carti.push_back(c);
    }

    ofstream fout("raft.txt");
    for (int i = 0; i < (int)carti.size(); i++) {
        fout << carti[i].titlu << endl;
        fout << carti[i].autor << endl;
    }
    fout.close();

    cout << "Am salvat raftul." << endl;
    cout << carti.size() << endl;
    return 0;
}
```

**Rulare** (nu există încă `raft.txt`; tastezi `Amintiri`, `Ion Creanga`, `Basme`, `Petre Ispirescu`, apoi `gata`):
```
Raft nou.
Titlu: Amintiri
Autor: Ion Creanga
Titlu: Basme
Autor: Petre Ispirescu
Titlu: gata
Am salvat raftul.
2
```

`2` este numărul de cărți salvate. În fișier stau patru rânduri. La a doua pornire nu mai apare `Raft nou.` Dacă scrii imediat `gata`, pe ecran sunt cele două cărți și tot `2`. Un rând gol la titlu este sărit și nu întreabă autorul. `gata` nu intră pe raft. Scrierea se face după încărcare: altfel `ofstream` ar goli cărțile vechi, cum golea agenda.

**Încearcă tu (12 min)**  
- [ ] Adaugi două cărți, închizi programul și îl pornești din nou  
- [ ] La a doua pornire scrii doar `gata` și numeri cărțile de pe ecran  
- [ ] Pui titlul `Amintiri din copilarie` și vezi că autorul rămâne pe rândul lui  

---

## De făcut azi — „Biblioteca salvată”

| | Ce trebuie să ai |
|---|---|
| **Minim** | `struct Carte` cu `titlu` și `autor`, o carte scrisă în `raft.txt` pe două rânduri și citită înapoi |
| **Complet** | Minim + `vector<Carte>`, încărcare la pornire, cărți noi până la `gata`, apoi tot raftul scris din nou |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <fstream>`, `<string>` și `<vector>`  
- [ ] Titlul cu spații rămâne o singură carte  
- [ ] (Complet) Fără fișier, vezi `Raft nou.`  
- [ ] (Complet) A doua pornire arată cărțile vechi înainte să întrebe `Titlu:`  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L9.cpp`

---

## Bonus ★★★ — Provocare: Scoate o carte
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe același `raft.txt`.*

După ce raftul este încărcat, întrebi `Sterge titlul:`. Faci o listă nouă și copiezi în ea doar cărțile al căror titlu nu este cel scris. Apoi salvezi lista nouă. Titlul trebuie să fie la fel, cu aceleași litere mari. `basme` nu scoate `Basme`.

- [ ] Cartea cu titlul scris nu mai este în fișier  
- [ ] Celelalte cărți rămân, în aceeași ordine  
- [ ] Un titlu care nu este pe raft lasă lista neschimbată  
- [ ] Formatul rămâne două rânduri pentru fiecare carte  

Modelul de mai jos scrie întâi două cărți, ca să aibă ce scoate. În proiectul tău, cărțile vin din raftul deja salvat.

```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    ofstream primul("raft.txt");
    primul << "Amintiri" << endl;
    primul << "Ion Creanga" << endl;
    primul << "Basme" << endl;
    primul << "Petre Ispirescu" << endl;
    primul.close();

    vector<Carte> carti;
    ifstream fin("raft.txt");
    Carte c;
    while (getline(fin, c.titlu)) {
        if (!getline(fin, c.autor)) {
            break;
        }
        carti.push_back(c);
    }
    fin.close();

    for (int i = 0; i < (int)carti.size(); i++) {
        cout << i + 1 << ". " << carti[i].titlu << " - " << carti[i].autor << endl;
    }

    cout << "Sterge titlul: ";
    string sters;
    getline(cin, sters);

    vector<Carte> ramas;
    for (int i = 0; i < (int)carti.size(); i++) {
        if (carti[i].titlu != sters) {
            ramas.push_back(carti[i]);
        }
    }

    ofstream fout("raft.txt");
    for (int i = 0; i < (int)ramas.size(); i++) {
        fout << ramas[i].titlu << endl;
        fout << ramas[i].autor << endl;
    }
    fout.close();

    cout << "Am salvat raftul." << endl;
    for (int i = 0; i < (int)ramas.size(); i++) {
        cout << i + 1 << ". " << ramas[i].titlu << " - " << ramas[i].autor << endl;
    }
    return 0;
}
```

**Rulare** (tastezi `Basme`):
```
1. Amintiri - Ion Creanga
2. Basme - Petre Ispirescu
Sterge titlul: Basme
Am salvat raftul.
1. Amintiri - Ion Creanga
```

Basme a ieșit. Amintiri a rămas prima. În `raft.txt` au rămas doar cele două rânduri ale ei.

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| La a doua pornire Amintiri a dispărut | Ai scris fișierul fără să încarci raftul vechi | Întâi `ifstream`, apoi cărți noi, apoi `ofstream` |
| Autorul a devenit `din` | `cin >> c.titlu` se oprește la spațiu | `getline(cin, c.titlu)` |
| Citirea nu arată ultimul autor | Scrierea nu a fost închisă | `fout.close();` înainte de `ifstream` |
| `Raft nou.` deși fișierul există | Numele din cod nu este `raft.txt` | Același nume la scriere și la citire |
| Programul nu știe `vector` | Lipsește biblioteca | `#include <vector>` |
| Toate cărțile au ultimul autor | `push_back` a fost făcut după ce ai schimbat `c` | Copiezi fișa înainte să o schimbi |
| `Basme` rămâne după ștergere | Ai scris `basme`, cu altă literă | Titlul trebuie să fie identic |
| Raftul nou este gol, dar programul se oprește | Ai folosit `carti[0]` când `size` este 0 | Afișezi în `for`, care nu intră dacă raftul este gol |

---

## Recapitulare pe scurt
- O carte ocupă două rânduri: titlu, apoi autor.  
- `vector<Carte>` ține raftul în memorie.  
- La pornire citești fișierul. Dacă nu se deschide, raftul este nou.  
- `gata` oprește adăugarea și nu intră pe raft.  
- Salvezi lista întreagă după ce ai încărcat-o.  
- Ca să scoți o carte, copiezi în altă listă doar titlurile diferite, apoi salvezi lista aceea.  

---

## Quiz scurt
- Câte rânduri din fișier fac o carte?  
- De ce încarci raftul înainte să îl scrii din nou?  
- Ce apare pe ecran când `raft.txt` nu există?  
- De ce `Amintiri din copilarie` nu se rupe în trei cărți?  
- Cum scoți `Basme` fără să o pierzi pe `Amintiri`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Salvează trei cărți, închide programul și pornește-l din nou.  
3. Scoate una după titlu și deschide `raft.txt`.  
4. Salvează tot ca `Tema_M4L9_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi. Deschide și fișierul, nu doar ecranul.

**Acasă 1 — O carte**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    ofstream fout("raft.txt");
    fout << "Amintiri" << endl;
    fout << "Ion Creanga" << endl;
    fout.close();

    ifstream fin("raft.txt");
    Carte c;
    getline(fin, c.titlu);
    getline(fin, c.autor);
    fin.close();
    cout << c.titlu << " - " << c.autor << endl;
    return 0;
}
```
```
Amintiri - Ion Creanga
```

**Acasă 2 — Câte cărți, nu câte rânduri**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("raft.txt");
    fout << "Amintiri" << endl;
    fout << "Ion Creanga" << endl;
    fout << "Basme" << endl;
    fout << "Petre Ispirescu" << endl;
    fout.close();

    ifstream fin("raft.txt");
    string titlu;
    string autor;
    int cate = 0;
    while (getline(fin, titlu)) {
        if (!getline(fin, autor)) {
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

**Acasă 3 — Raftul nu se deschide**
```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream fin("dosar-lipsa/raft.txt");
    if (!fin) {
        cout << "Raft nou." << endl;
        return 0;
    }
    cout << "Raftul este deschis." << endl;
    fin.close();
    return 0;
}
```
```
Raft nou.
```

**Acasă 4 — Rămâne Amintiri**
```cpp
#include <iostream>
#include <fstream>
#include <string>
#include <vector>
using namespace std;

struct Carte {
    string titlu;
    string autor;
};

int main() {
    ofstream fout("raft.txt");
    fout << "Amintiri" << endl;
    fout << "Ion Creanga" << endl;
    fout << "Basme" << endl;
    fout << "Petre Ispirescu" << endl;
    fout.close();

    vector<Carte> carti;
    ifstream fin("raft.txt");
    Carte c;
    while (getline(fin, c.titlu)) {
        if (!getline(fin, c.autor)) {
            break;
        }
        carti.push_back(c);
    }
    fin.close();

    vector<Carte> ramas;
    for (int i = 0; i < (int)carti.size(); i++) {
        if (carti[i].titlu != "Basme") {
            ramas.push_back(carti[i]);
        }
    }

    ofstream salvat("raft.txt");
    for (int i = 0; i < (int)ramas.size(); i++) {
        salvat << ramas[i].titlu << endl;
        salvat << ramas[i].autor << endl;
    }
    salvat.close();

    cout << ramas[0].titlu << " - " << ramas[0].autor << endl;
    return 0;
}
```
```
Amintiri - Ion Creanga
```

---

## Ce urmează — Lecția 10
Raftul și agenda se deschid direct. Jurnalul de la prima lecție, la fel. La lecția următoare, întâi scrii parola, și abia apoi vezi textul. Este jurnalul secret.
