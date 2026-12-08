// Exemplu pentru profesor. Se compilează lângă lucrarea copilului.
// Nu se copiază în folderul copilului. Nava rămâne litera N.

#include <iostream>
#include <fstream>
#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

struct Batalie {
    vector<string> hartaTa;
    vector<string> hartaLui;
};

struct Pachet {
    Batalie joc;
    bool incarcat;
};

struct Casuta {
    int randul;
    int coloana;
};

Batalie noua() {
    Batalie b;
    for (int i = 0; i < 5; i++) {
        b.hartaTa.push_back(".....");
        b.hartaLui.push_back(".....");
    }
    b.hartaTa[1][2] = 'N';
    b.hartaTa[3][4] = 'N';
    b.hartaLui[0][0] = 'N';
    b.hartaLui[4][4] = 'N';
    return b;
}

string puneSemn(string randul, int col, char semn) {
    randul[col] = semn;
    return randul;
}

string puneN(string randul, int col) {
    if (randul[col] == '.') {
        randul[col] = 'N';
    }
    return randul;
}

int cateNave(vector<string> harta) {
    int cate = 0;
    for (int i = 0; i < (int)harta.size(); i++) {
        for (int j = 0; j < (int)harta[i].size(); j++) {
            if (harta[i][j] == 'N') {
                cate = cate + 1;
            }
        }
    }
    return cate;
}

void arata(vector<string> harta) {
    cout << "  1 2 3 4 5" << endl;
    for (int i = 0; i < (int)harta.size(); i++) {
        cout << i + 1;
        for (int j = 0; j < (int)harta[i].size(); j++) {
            char c = harta[i][j];
            if (c == 'N') {
                c = '.';
            }
            cout << " " << c;
        }
        cout << endl;
    }
}


void prezinta(Batalie b) {
    cout << "Batalia spatiala" << endl;
    cout << cateNave(b.hartaTa) << endl;
    cout << cateNave(b.hartaLui) << endl;
}

void salveaza(Batalie b) {
    ofstream fout("batalie.txt");
    for (int i = 0; i < (int)b.hartaTa.size(); i++) {
        fout << b.hartaTa[i] << endl;
    }
    for (int i = 0; i < (int)b.hartaLui.size(); i++) {
        fout << b.hartaLui[i] << endl;
    }
    fout.close();
}

Pachet deschide() {
    Pachet p;
    p.incarcat = false;
    p.joc = noua();
    ifstream fin("batalie.txt");
    if (!fin) {
        return p;
    }
    vector<string> linii;
    string linie;
    while (getline(fin, linie)) {
        linii.push_back(linie);
    }
    fin.close();
    int n = (int)linii.size();
    if (n < 10) {
        return p;
    }
    int start = 0;
    if (n >= 20) {
        start = n - 10;
    }
    bool bune = true;
    for (int i = 0; i < 10; i++) {
        if ((int)linii[start + i].size() != 5) {
            bune = false;
        }
    }
    if (!bune) {
        return p;
    }
    p.joc.hartaTa.clear();
    p.joc.hartaLui.clear();
    for (int i = 0; i < 5; i++) {
        p.joc.hartaTa.push_back(linii[start + i]);
        p.joc.hartaLui.push_back(linii[start + 5 + i]);
    }
    p.joc.hartaTa[1] = puneN(p.joc.hartaTa[1], 2);
    p.joc.hartaTa[3] = puneN(p.joc.hartaTa[3], 4);
    p.joc.hartaLui[0] = puneN(p.joc.hartaLui[0], 0);
    p.joc.hartaLui[4] = puneN(p.joc.hartaLui[4], 4);
    p.incarcat = true;
    return p;
}

Casuta alege(vector<string> harta) {
    Casuta c;
    char loc;
    do {
        c.randul = rand() % 5 + 1;
        c.coloana = rand() % 5 + 1;
        loc = harta[c.randul - 1][c.coloana - 1];
    } while (loc == 'X' || loc == 'o');
    return c;
}

int main() {
    Pachet p = deschide();
    if (p.incarcat) {
        cout << "Batalie incarcata." << endl;
    } else {
        cout << "Batalie noua." << endl;
    }
    prezinta(p.joc);
    srand(1);
    while (cateNave(p.joc.hartaLui) > 0 && cateNave(p.joc.hartaTa) > 0) {
        cout << "Harta ta" << endl;
        arata(p.joc.hartaTa);
        cout << "Harta lui" << endl;
        arata(p.joc.hartaLui);
        int opt;
        cout << "1 trage, 0 iesire: ";
        if (!(cin >> opt)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        if (opt == 0) {
            break;
        }
        if (opt != 1) {
            cout << "Alege 1 sau 0." << endl;
            continue;
        }
        int randul;
        int coloana;
        cout << "Rand: ";
        if (!(cin >> randul)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        cout << "Coloana: ";
        if (!(cin >> coloana)) {
            cin.clear();
            cin.ignore(1000, '\n');
            cout << "Scrie un numar." << endl;
            continue;
        }
        if (randul < 1 || randul > 5 || coloana < 1 || coloana > 5) {
            cout << "Alege intre 1 si 5." << endl;
            continue;
        }
        char loc = p.joc.hartaLui[randul - 1][coloana - 1];
        if (loc == 'X' || loc == 'o') {
            cout << "Deja ai tras." << endl;
            continue;
        }
        if (loc == 'N') {
            p.joc.hartaLui[randul - 1] = puneSemn(p.joc.hartaLui[randul - 1], coloana - 1, 'X');
            if (cateNave(p.joc.hartaLui) == 0) {
                cout << "Ai castigat." << endl;
                cout << "Harta ta" << endl;
                arata(p.joc.hartaTa);
                cout << "Harta lui" << endl;
                arata(p.joc.hartaLui);
                break;
            }
            cout << "Mai are o nava." << endl;
        } else {
            p.joc.hartaLui[randul - 1] = puneSemn(p.joc.hartaLui[randul - 1], coloana - 1, 'o');
            cout << "Rata!" << endl;
        }
        Casuta c = alege(p.joc.hartaTa);
        loc = p.joc.hartaTa[c.randul - 1][c.coloana - 1];
        cout << "Calculatorul trage la " << c.randul << " " << c.coloana << endl;
        if (loc == 'N') {
            p.joc.hartaTa[c.randul - 1] = puneSemn(p.joc.hartaTa[c.randul - 1], c.coloana - 1, 'X');
            cout << "Calculatorul: Lovit!" << endl;
            if (cateNave(p.joc.hartaTa) == 0) {
                cout << "Calculatorul a scufundat flota." << endl;
                cout << "Harta ta" << endl;
                arata(p.joc.hartaTa);
                cout << "Harta lui" << endl;
                arata(p.joc.hartaLui);
                break;
            }
        } else {
            p.joc.hartaTa[c.randul - 1] = puneSemn(p.joc.hartaTa[c.randul - 1], c.coloana - 1, 'o');
            cout << "Calculatorul: Rata!" << endl;
        }
    }
    salveaza(p.joc);
    return 0;
}
