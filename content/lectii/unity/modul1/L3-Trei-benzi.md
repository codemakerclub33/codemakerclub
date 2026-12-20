# LECȚIA 3 — Trei benzi
### Stânga, mijloc, dreapta: eroul schimbă banda
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi eroul învață să **schimbe banda** cu săgețile. Înveți variabilele de tip număr întreg, `if` și cum se mută lin un obiect spre o țintă. Camera te urmărește mai blând, iar drumul primește linii de bandă.  
> Proiect: `Alergator_Prenume` (continuăm de la L2)

---

## Ce facem azi
La finalul orei eroul alege între trei benzi cu **săgeata stânga** și **săgeata dreapta**, fără să iasă de pe drum. Înveți numerele întregi, `if` și cum se mută lin un obiect spre o țintă. Cele trei benzi sunt inima jocului: obstacolele, monedele și dificultatea se bazează pe ele. Azi nu avem încă sărituri sau obstacole. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici ce ai făcut în L2 · Play |
| 10–25 | Ideea: o bandă = un număr · `int` și `if` |
| 25–55 | **Proiectul 1** · schimbarea benzii, întâi sărit, apoi lin |
| 55–75 | **Proiectul 2** · camera urmărește pe jumătate |
| 75–95 | Linii · reglaje · traseul · același traseu la două viteze de schimbare |
| 95–110 | Al doilea traseu · trei runde · **Bonus ★★★** |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`int`** | Număr întreg | `int banda = 1;` |
| **`if`** | Face ceva doar când e adevărat | `if (banda > 0) { … }` |
| **`&&`** | „și” între două condiții | `tasta && banda > 0` |
| **`Input.GetKeyDown`** | Adevărat o dată, când apeși tasta | `KeyCode.LeftArrow` |
| **`Mathf.MoveTowards`** | Un număr se apropie lin de o țintă | `MoveTowards(x, tinta, pas)` |
| **`transform.position`** | Unde e obiectul acum | `transform.position.x` |

---

## Schița — cele trei benzi

```
            banda 0        banda 1        banda 2
x =           -2              0              +2
            ┌──────┬──────────┬──────────┬──────┐
            │      │          │          │      │   ▲ înainte (z)
            │      │    ☺     │          │      │
            └──────┴──────────┴──────────┴──────┘
                   linie x=-1       linie x=+1
```

`x = (banda − 1) × 2` · banda 0 → `-2` · banda 1 → `0` · banda 2 → `2`

---

## Pas cu pas

### 1) O bandă = un număr
Eroul stă mereu pe una dintre cele trei benzi. Ținem minte care în variabila `banda`:

| `banda` | Unde e eroul | `x` |
|---------|--------------|-----|
| `0` | stânga | `-2` |
| `1` | mijloc | `0` |
| `2` | dreapta | `+2` |

Formula pentru `x`: `(banda - 1) * distantaBanda`, cu `distantaBanda = 2`.

**Încearcă tu — formula (3 min)**  
- [ ] Calculezi `x` pentru `banda = 0`, `1`, `2` și compari cu tabelul  
- [ ] Verifici în formulă de ce cu `banda = 1` eroul stă pe mijloc  

### 2) Primul pas — schimbarea benzii, sărit — Proiectul 1
Deschide scriptul `Jucator` și **completează** (partea nouă e marcată):

```csharp
using UnityEngine;

public class Jucator : MonoBehaviour
{
    public float vitezaInainte = 8f;
    public float distantaBanda = 2f;          // nou

    CharacterController controller;
    int banda = 1;                            // nou

    void Start()
    {
        controller = GetComponent<CharacterController>();
    }

    void Update()
    {
        // nou: citim săgețile
        if (Input.GetKeyDown(KeyCode.LeftArrow) && banda > 0)
        {
            banda = banda - 1;
        }
        if (Input.GetKeyDown(KeyCode.RightArrow) && banda < 2)
        {
            banda = banda + 1;
        }

        // nou: unde ar trebui să fie eroul
        float xTinta = (banda - 1) * distantaBanda;
        float deplasareX = xTinta - transform.position.x;

        controller.Move(new Vector3(deplasareX, 0, vitezaInainte * Time.deltaTime));
    }
}
```

Play: apeși **săgeata stânga**. Eroul **sare** pe banda din stânga. Apeși din nou: nu mai iese în afară.

*Cum merge:*
- `Input.GetKeyDown` e adevărat **o singură dată**, când apeși tasta.  
- `&& banda > 0` înseamnă „și nu sunt deja pe prima bandă”. De asta eroul nu iese de pe drum.  
- `xTinta` e unde trebuie să stea. `deplasareX` e **cât mai are de mers** pe x.  
- `new Vector3(x, y, z)` face un pas pe cele trei direcții deodată.

**Încearcă tu — schimbarea benzii (8–10 min)**  
- [ ] Săgețile mută eroul între cele 3 benzi  
- [ ] Nu poți ieși în stânga de tot sau în dreapta de tot  
- [ ] Citești în cod ce face fiecare `if` și verifici la Play  

### 3) Trecere lină — Proiectul 1, partea a doua
Săritura laterală e prea bruscă. Îl facem să **alunece** spre țintă:

1. Adaugă variabila **`public float vitezaSchimbare = 12f;`** lângă celelalte  
2. Înlocuiește cele două linii cu `xTinta` și `deplasareX` cu:

```csharp
        float xTinta = (banda - 1) * distantaBanda;
        float xNou = Mathf.MoveTowards(transform.position.x, xTinta, vitezaSchimbare * Time.deltaTime);
        float deplasareX = xNou - transform.position.x;
```

Play: eroul **alunecă** pe banda nouă în circa o șesime de secundă.

*Cum merge:* `MoveTowards(acum, tinta, pas)` apropie numărul de țintă cu **cel mult** `pas`. Cu `12 × 0,017 = 0,2` pe imagine, eroul face 2 unități (o bandă) în circa 0,17 secunde.

**Încearcă tu — trecere lină (6 min)**  
- [ ] Eroul alunecă între benzi, nu sare  
- [ ] Schimbi `vitezaSchimbare` în Inspector (`4`, `25`) și vezi diferența  
- [ ] Alegi o valoare care ți se pare bună pentru joc  

### 4) Camera pe jumătate — Proiectul 2
Acum camera se leagănă cu eroul, ca într-un tren. O facem să urmărească **doar jumătate** din mișcarea laterală.

În `CameraUrmareste`, înlocuiește `LateUpdate` cu:

```csharp
    void LateUpdate()
    {
        Vector3 pozitie = tinta.position + deplasare;
        pozitie.x = tinta.position.x * 0.5f;
        transform.position = pozitie;
    }
```

Play: când treci pe banda din dreapta, camera se mută cu **1** (jumătate din 2). Jocul pare mai stabil.

*Cum merge:* `pozitie` e o copie a poziției dorite. Îi schimbăm doar `x` (la `0,5` din cât a mers eroul) și apoi o dăm camerei.

**Încearcă tu — cameră (5 min)**  
- [ ] Camera se mișcă mai puțin decât eroul  
- [ ] Schimbi `0.5f` în `1f` (camera urmărește tot) și în `0f` (stă pe loc) și compari  
- [ ] Revii la `0.5f`  

### 5) Liniile de bandă *(Complet)*
Linii albe între benzi, ca să se vadă unde sunt:

1. **3D Object → Cube** · numele `Linie1` · Position `-1, 0.01, 100` · Scale `0.1, 0.02, 200`  
2. A doua: `Linie2` · Position `1, 0.01, 100` · aceeași mărime  
3. Material alb `Mat_Linie` pe ambele  
4. Le pui într-un obiect gol `Linii`  

**Încearcă tu — linii (5 min)**  
- [ ] Vezi 3 benzi clare în Game  
- [ ] Eroul alunecă **între** linii, nu peste ele  

### 6) Reglaje finale *(Complet)*
- [ ] Încerci `vitezaSchimbare` la `8`, apoi la `16`. Alegi o valoare și lași valoarea aleasă în Inspector  
- [ ] Schimbi `distantaBanda` la `3` și vezi că liniile nu mai sunt la mijloc. O pui la loc la `2`  
- [ ] Salvezi scena

### 7) Traseul de antrenament *(Complet)*
Pui pe drum șase cuburi-semn, ca să ai un motiv să schimbi banda. Scoți de pe fiecare **Box Collider**, ca eroul să treacă prin ele.

| Semn | Bandă | Position |
|------|-------|----------|
| `Semn1` | 1 | `0, 0.5, 20` |
| `Semn2` | 0 | `-2, 0.5, 35` |
| `Semn3` | 2 | `2, 0.5, 50` |
| `Semn4` | 1 | `0, 0.5, 65` |
| `Semn5` | 0 | `-2, 0.5, 80` |
| `Semn6` | 2 | `2, 0.5, 95` |

Le colorezi și le pui într-un obiect gol `Semne`.

**Încearcă tu — traseul (8 min)**  
- [ ] Cele șase semne sunt pe benzile din tabel  
- [ ] Niciun semn nu are **Box Collider**  
- [ ] Treci pe lângă fiecare semn, pe banda lui, fără să ieși de pe drum

### 8) Același traseu, două viteze *(Complet)*
Traseul e gata. Îl joci de două ori, ca să vezi cum se simte schimbarea benzii. La final pui înapoi valoarea aleasă la reglaje.

| Încercare | `vitezaSchimbare` | Ce verifici |
|-----------|-------------------|-------------|
| 1 | `8` | ajungi pe banda semnului înainte să treci de el? |
| 2 | `16` | schimbarea e prea bruscă? |

**Încearcă tu — două viteze (6 min)**  
- [ ] Ai parcurs traseul cu `vitezaSchimbare = 8`  
- [ ] Ai parcurs traseul cu `vitezaSchimbare = 16`  
- [ ] Ai pus înapoi valoarea aleasă  

### 9) Al doilea traseu *(Complet)*
Faci un al doilea traseu, cu aceleași reguli: șase semne, fără **Box Collider**, fiecare pe o bandă. Ordinea benzilor e alta decât la primul traseu. Le pui în obiectul `Semne2`.

**Încearcă tu — al doilea traseu (8 min)**  
- [ ] Șase semne noi, în altă ordine a benzilor  
- [ ] Niciun semn nou nu are **Box Collider**  
- [ ] Treci pe lângă fiecare semn nou, pe banda lui  
- [ ] La final lași în scenă un singur traseu, cel pe care vrei să-l păstrezi, și îl salvezi  

### 10) Trei runde *(Complet)*
Joci pe calculatorul tău, fără să te ridici de la bancă:

| Runda | Ce faci |
|-------|---------|
| 1 | 30 de secunde, doar săgeți |
| 2 | 30 de secunde, schimbi banda cât de des poți |
| 3 | 30 de secunde, încerci să rămâi pe mijloc cât mai mult |

După fiecare rundă verifici dacă ai ieșit de pe drum. Dacă ai ieșit, verifici `&& banda > 0` și `&& banda < 2`, apoi mai joci o rundă.

---

## De făcut azi — „Trei benzi”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Variabila `banda` · săgețile schimbă banda · trecere lină cu `MoveTowards` · eroul nu iese de pe drum · **0 erori** |
| **Complet (ținta orei)** | Minim + camera pe jumătate + linii + `vitezaSchimbare` ales + traseul jucat la `8` și la `16` + al doilea traseu + trei runde |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Benzile *(Minim)*
- [ ] `banda`, `distantaBanda`, cele două `if`, formula pentru `x`  
- [ ] Play: eroul sare pe cele 3 benzi  

### Pasul 2 — Trecerea lină *(Minim)*
- [ ] `vitezaSchimbare` și `MoveTowards`  
- [ ] Play: alunecă, nu sare · Console fără roșu  

**→ Minim când:** eroul trece pe toate cele 3 benzi, dus-întors, și nu iese niciodată de pe drum.

### Pasul 3 — Camera, liniile și traseul *(Complet)*
- [ ] Camera pe jumătate · linii · două trasee · traseul la două viteze · trei runde · salvat  

**Gata Complet când:** treci pe ambele trasee și joci trei runde de câte 30 de secunde fără să ieși de pe drum.

---

## Bonus ★★★ — Provocare: Tastele A și D
*Doar dacă ai terminat Complet.*

- [ ] La fiecare `if` adaugi și tasta A (stânga) sau D (dreapta) cu `||` (care înseamnă „sau”). Exemplu: `if ((Input.GetKeyDown(KeyCode.LeftArrow) || Input.GetKeyDown(KeyCode.A)) && banda > 0)`  
- [ ] Atenție la paranteze: `||` între taste, `&&` după  
- [ ] Testezi cu ambele mâini  
- [ ] Pentru un drum cu **4 benzi**, calculezi `x` cu aplicația **Calculator**, după formula `(banda - 1) * 2`, pentru `banda` `0`, `1`, `2` și `3`  
- [ ] Verifici ce condiții ar opri eroul la margini: `banda > …` și `banda < …`

---

## Greșeli frecvente
1. **`Input` dă eroare** — *InvalidOperationException … Input System package* — ai uitat să pui **Active Input Handling** pe **Both** (L1).  
2. **Codul nou nu se vede în joc** — Unity încă recompilează (cerc care se rotește în colțul de jos-dreapta) sau scriptul nu e salvat în editor. Salvezi și aștepți.  
3. **Acolade nepotrivite** — fiecare `{` are un `}`. Visual Studio le subliniază.  
4. **Eroul trece pe lângă drum** — `banda` ajunge la `-1` sau `3` fiindcă ai uitat `&& banda > 0` sau `&& banda < 2`.  
5. **Stânga și dreapta inversate** — ai schimbat semnul din `banda`. Verifici `LeftArrow` → `banda - 1`.  
6. **Eroul tremură** — ai mutat `controller.Move` în două locuri. Trebuie **un singur** `Move` în `Update`.  
7. **Camera nu mai urmărește** — ai șters `deplasare.y` sau `deplasare.z` din script. Verifici că `pozitie` pleacă de la `tinta.position + deplasare`.

---

## Recapitulare pe scurt
1. `banda` e un număr întreg: `0`, `1` sau `2` · `x = (banda − 1) × distantaBanda`  
2. `if` face ceva doar când condiția e adevărată · `&&` = „și”  
3. `Input.GetKeyDown` e adevărat o singură dată  
4. `Mathf.MoveTowards` apropie un număr lin de o țintă  
5. Camera poate urmări doar o parte din mișcare

---

## Quiz scurt
- Cât e `x` pentru `banda = 2` și `distantaBanda = 2`?  
- De ce avem `&& banda < 2` la săgeata dreapta?  
- Care e diferența între `GetKeyDown` și un buton ținut apăsat?

---

## Răspunsuri la quiz
- `x = (2 − 1) × 2 = 2`.  
- Ca eroul să nu iasă din drum: `banda` nu poate trece de `2`.  
- `GetKeyDown` e adevărat doar în imaginea în care apeși tasta. Un buton ținut apăsat ar da mai multe schimbări de bandă la rând.

---

## Temă
Opțional: acasă calculezi cu Calculatorul valorile `x` pentru un drum cu **5 benzi**, `banda` de la `0` la `4`, cu formula `(banda - 2) * 2`. Verifici de ce formula folosește `2`, nu `1`: banda din mijloc trebuie să iasă `0`.

---

## Ce urmează — Lecția 4
Învățăm **săritura** și **alunecarea**.
