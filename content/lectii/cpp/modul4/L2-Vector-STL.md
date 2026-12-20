# LECȚIA 2 — Lista de făcut
### `vector`: lista care crește singură
**Modulul 4 · Proiecte și autonomie · 2 ore**  
**Code Maker Club · CodeMaker Graduate**

> În Modulul 2, o listă avea lungimea aleasă de la început. Azi lista de sarcini crește când adaugi una și știe singură câte are.  
> Fișierul programului: `Prenume_Nume_M4L2.cpp`  
> Fișier nou. Jurnalul din L1 rămâne salvat.

---

## Ce facem azi
La final citești sarcini până scrii `gata`, le ții într-un `vector<string>` și le afișezi numerotate. `push_back` adaugă la sfârșit. `size` spune câte sunt. Prima sarcină stă pe poziția 0.

Nu sortăm și nu salvăm încă în fișier. Azi lista trăiește cât rulează programul.

Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–25 | Trei sarcini și lungimea listei (**Exemplele 1–2**) |
| 25–50 | O funcție care arată lista și citirea până la `gata` (**Exemplele 3–4**) |
| 50–70 | Scoatem ultima sarcină (**Exemplul 5**) |
| 70–115 | Proiectul: Lista de făcut + Provocarea (**Exemplul 6**) |
| 115–120 | Recap și temă |

---

## Instrucțiuni noi azi

| Ce scriem | Ce face | Exemplu |
|-----------|---------|---------|
| `#include <vector>` | Aduce `vector` | lângă `iostream` |
| `vector<string> sarcini;` | O listă goală de texte | lungimea este 0 |
| `sarcini.push_back("Fa tema");` | Pune un text la sfârșit. Lista crește cu 1 | după trei apeluri, `size` este 3 |
| `sarcini.size()` | Câte elemente sunt | îl compari cu un `int` prin `(int)sarcini.size()` |
| `sarcini[0]` | Primul element. Ultimul este `sarcini[size - 1]` | pozițiile încep de la 0 |
| `sarcini.pop_back();` | Șterge ultimul element | doar dacă lista nu este goală |

`vector<string>` înseamnă: listă în care fiecare element este un `string`. Pentru numere ai scrie `vector<int>`.

---

## Pas cu pas

### Exemplul 1 — Trei sarcini

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    sarcini.push_back("Aduna jucariile");

    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << sarcini[i] << endl;
    }
    return 0;
}
```

**Ieșire:**
```
Fa tema
Citeste
Aduna jucariile
```

Lista a pornit goală. Fiecare `push_back` a adăugat un rând la sfârșit. Nu ai scris nicăieri că vor fi trei. Bucla merge de la 0 până la `size - 1`.

**Încearcă tu (8 min)**  
- [ ] Mai adaugi o sarcină, `Iesi afara`  
- [ ] Afișezi și lungimea, cu `sarcini.size()`  
- [ ] Schimbi a doua sarcină: `sarcini[1] = "Deseneaza";` și rulezi din nou  

### Exemplul 2 — Prima și ultima

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    sarcini.push_back("Aduna jucariile");

    cout << sarcini.size() << endl;
    cout << sarcini[0] << endl;
    cout << sarcini[(int)sarcini.size() - 1] << endl;
    return 0;
}
```

**Ieșire:**
```
3
Fa tema
Aduna jucariile
```

`size` este 3. Pozițiile sunt 0, 1 și 2. Ultima este `size - 1`, deci 2, textul `Aduna jucariile`. `sarcini[3]` nu există. Pe o listă goală nu citești `sarcini[0]`.

**Încearcă tu (8 min)**  
- [ ] Afișezi și sarcina din mijloc, de pe poziția 1  
- [ ] Ștergi al treilea `push_back` și spui cine devine ultima  
- [ ] Faci o listă cu o singură sarcină: prima și ultima sunt același text  

### Exemplul 3 — Funcția care arată lista

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void arata(vector<string> sarcini) {
    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << i + 1 << ". " << sarcini[i] << endl;
    }
}

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    arata(sarcini);
    cout << sarcini.size() << endl;
    return 0;
}
```

**Ieșire:**
```
1. Fa tema
2. Citeste
2
```

Pe ecran numerotarea începe de la 1. În listă, `Fa tema` rămâne pe poziția 0. Funcția primește o copie: `arata` poate citi sarcinile, iar lista din `main` rămâne cu lungimea 2.

**Încearcă tu (8 min)**  
- [ ] Afișezi lista de două ori, cu două apeluri `arata`  
- [ ] Adaugi a treia sarcină după primul `arata` și o arăți din nou  
- [ ] Chemi `arata` pe o listă goală și spui câte rânduri apar  

### Exemplul 4 — Până scrii `gata`

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    string linie;
    while (true) {
        cout << "Sarcina (gata = stop): ";
        getline(cin, linie);
        if (linie == "gata") break;
        if (linie == "") continue;
        sarcini.push_back(linie);
    }
    cout << sarcini.size() << endl;
    return 0;
}
```

**Rulare** (tastezi `Fa tema`, apoi `Citeste`, apoi `gata`):
```
Sarcina (gata = stop): Fa tema
Sarcina (gata = stop): Citeste
Sarcina (gata = stop): gata
2
```

`gata` oprește bucla și nu intră în listă. Un Enter gol este sărit: nu păstrăm o sarcină fără text. `getline` ia toată propoziția. `cin >> linie` s-ar opri la primul spațiu.

**Încearcă tu (10 min)**  
- [ ] Adaugi trei sarcini, una cu două cuvinte  
- [ ] Apeși Enter fără text și verifici că lungimea nu crește  
- [ ] Scrii `gata` din prima și spui ce lungime apare  

### Exemplul 5 — Scoatem ultima sarcină

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");

    cout << sarcini.size() << endl;
    sarcini.pop_back();
    cout << sarcini[0] << endl;
    cout << sarcini.size() << endl;
    return 0;
}
```

**Ieșire:**
```
2
Fa tema
1
```

`pop_back` șterge ultimul element, aici `Citeste`. `Fa tema` rămâne. Dacă lista este goală, `pop_back` nu are ce șterge: îl chemi doar când `size` este cel puțin 1.

**Încearcă tu (8 min)**  
- [ ] Mai chemi o dată `pop_back` și afișezi lungimea 0  
- [ ] Pui un `if` în jurul lui `pop_back`, cu `sarcini.size() > 0`  
- [ ] Adaugi trei sarcini și scoți doar ultima  

### Exemplul 6 — Lista de făcut (proiectul orei)

Citești sarcini până la `gata`, sari peste rândurile goale și le arăți numerotate.

```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void arata(vector<string> sarcini) {
    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << i + 1 << ". " << sarcini[i] << endl;
    }
}

int main() {
    vector<string> sarcini;
    string linie;
    while (true) {
        cout << "Sarcina (gata = stop): ";
        getline(cin, linie);
        if (linie == "gata") break;
        if (linie == "") continue;
        sarcini.push_back(linie);
    }

    cout << "Lista:" << endl;
    arata(sarcini);
    return 0;
}
```

**Rulare** (tastezi `Fa tema`, apoi `Citeste o pagina`, apoi `gata`):
```
Sarcina (gata = stop): Fa tema
Sarcina (gata = stop): Citeste o pagina
Sarcina (gata = stop): gata
Lista:
1. Fa tema
2. Citeste o pagina
```

`Citeste o pagina` rămâne o singură sarcină, cu spațiul din mijloc.

**Încearcă tu (12 min)**  
- [ ] Scrii trei sarcini și verifici numerotarea 1, 2, 3  
- [ ] Pui o sarcină cu două cuvinte  
- [ ] Oprești din prima cu `gata` și vezi că sub `Lista:` nu apare niciun rând  

---

## De făcut azi — „Lista de făcut”

| | Ce trebuie să ai |
|---|---|
| **Minim** | Un `vector<string>`, trei `push_back` și afișarea fiecărei sarcini |
| **Complet** | Minim + citire cu `getline` până la `gata`, rândurile goale sărite, lista numerotată de la 1 |

**Gata când:**
- [ ] Programul compilează fără erori  
- [ ] Ai `#include <vector>` și `#include <string>`  
- [ ] O sarcină cu spații intră întreagă în listă  
- [ ] `gata` nu apare ca sarcină  
- [ ] (Complet) Pe ecran, prima sarcină are numărul 1, deși stă pe poziția 0  
- [ ] Fișierul programului se numește `Prenume_Nume_M4L2.cpp`

---

## Bonus ★★★ — Provocare: Șterge ultima
*Doar dacă ai terminat Complet. Lucrezi în același fișier, pe aceeași listă.*

După `arata`, dacă lista are cel puțin o sarcină, scoate ultima cu `pop_back` și arată lista încă o dată.

- [ ] Ultima sarcină tastată dispare  
- [ ] Celelalte rămân, numerotate din nou de la 1  
- [ ] Dacă ai oprit din prima cu `gata`, `pop_back` nu este chemat  
- [ ] `arata` rămâne funcție și nu primește sarcini noi  

---

## Greșeli frecvente

| Ce vezi | Cauza | Corect |
|---------|-------|--------|
| Programul nu știe `vector` | Lipsește biblioteca | `#include <vector>` |
| În listă a rămas un singur cuvânt | `cin >> linie` se oprește la spațiu | `getline(cin, linie)` |
| `gata` apare ca sarcină | Ai dat `push_back` înainte de verificare | Întâi `if (linie == "gata") break;` |
| Poziția 3 la o listă de 3 | Pozițiile sunt 0, 1 și 2 | Ultima este `size - 1` |
| Eroare la `sarcini[0]` | Lista este goală | Citești un element doar dacă `size` este cel puțin 1 |
| `pop_back` pe lista goală | Nu mai este nimic de șters | `if ((int)sarcini.size() > 0)` |
| Numerotarea începe de la 0 pe ecran | Ai afișat chiar `i` | Pe ecran afișezi `i + 1` |

---

## Recapitulare pe scurt
- `vector<string>` este o listă de texte care pornește goală.  
- `push_back` adaugă la sfârșit. `size` spune câte sunt.  
- Prima poziție este 0. Ultima este `size - 1`.  
- `getline` citește toată sarcina. `gata` oprește. Rândul gol se sare.  
- Pe ecran numeri de la 1.  
- `pop_back` șterge ultima sarcină, doar dacă lista nu este goală.  

---

## Quiz scurt
- Cu ce adaugi o sarcină la sfârșitul listei?  
- Ce poziție are prima sarcină și ce număr vede copilul pe ecran?  
- De ce `gata` nu intră în listă?  
- Ce se întâmplă dacă citești `sarcini[0]` când lista este goală?  
- Ce șterge `pop_back`?  

---

## Temă
1. Refă **Exemplele 1–6** pe calculatorul tău.  
2. Fă o listă cu patru sarcini, scoate ultima și arată ce a rămas.  
3. Numără câte sarcini au mai mult de 5 litere.  
4. Salvează tot ca `Tema_M4L2_Prenume_Nume.cpp`.

### Exemple pentru acasă
Aceste exemple folosesc exact ce ai învățat azi.

**Acasă 1 — Trei rânduri**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    sarcini.push_back("Aduna jucariile");
    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << sarcini[i] << endl;
    }
    return 0;
}
```
```
Fa tema
Citeste
Aduna jucariile
```

**Acasă 2 — Lungimea**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    cout << sarcini.size() << endl;
    sarcini.push_back("Fa tema");
    cout << sarcini.size() << endl;
    return 0;
}
```
```
0
1
```

**Acasă 3 — Numerotate**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void arata(vector<string> sarcini) {
    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << i + 1 << ". " << sarcini[i] << endl;
    }
}

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    arata(sarcini);
    return 0;
}
```
```
1. Fa tema
2. Citeste
```

**Acasă 4 — Fără ultima**
```cpp
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> sarcini;
    sarcini.push_back("Fa tema");
    sarcini.push_back("Citeste");
    sarcini.push_back("Aduna jucariile");
    sarcini.pop_back();
    for (int i = 0; i < (int)sarcini.size(); i++) {
        cout << i + 1 << ". " << sarcini[i] << endl;
    }
    return 0;
}
```
```
1. Fa tema
2. Citeste
```

---

## Ce urmează — Lecția 3
O sarcină este un text. Un contact are mai multe lucruri deodată: nume și telefon. Le grupăm într-un `struct`. Este agenda.
