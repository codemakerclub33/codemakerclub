# LECȚIA 1 — Primul meu proiect Unity
### Cunoaștem programul, construim drumul și scriem primul cod
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi faci cunoștință cu **Unity**, programul cu care se fac jocuri 3D adevărate. Înveți să te miști în scenă, ce sunt **obiectele** și **componentele**, apoi construiești **drumul** pe care va alerga personajul tău și scrii **primul script** în C#.  
> Proiect: `Alergator_Prenume` (ex. `Alergator_Ana`)

---

## Ce facem azi
La finalul orei știi să te descurci în Unity și ai un proiect cu un drum, lumină și un script scris de tine. Toate jocurile din modul pornesc din acest proiect, iar un joc are două părți: **ce se vede** (scena) și **ce se întâmplă** (codul). Azi le faci pe amândouă, la scară mică. Azi nu avem încă personaj, sărituri sau monede: doar programul, scena și primul cod. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Ce este Unity · schița jocului · proiect nou · setări |
| 15–40 | Turul editorului: ferestre, mișcarea prin scenă, obiect și componentă, Play |
| 40–65 | Obiecte de bază: Cube, Sphere, Capsule, Cylinder, Plane · Transform |
| 65–85 | **Proiectul 1** · drumul, culoarea, lumina · salvăm scena |
| 85–110 | **Proiectul 2** · primul script în C# · **Bonus ★★★** pentru cine termină devreme |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **GameObject** | Orice obiect din scenă | un Cube, o lumină, o cameră |
| **Component** | O „bucată” de comportament pusă pe un obiect | Transform, Box Collider, un script |
| **Transform** | Poziție, rotire, mărime | `Position (0, -0.1, 100)` |
| **Material** | Culoarea unui obiect | un material gri pentru drum |
| **Rigidbody** | Face obiectul să cadă și să se ciocnească | o sferă care cade |
| **`Debug.Log`** | Scrie un mesaj în Console | `Debug.Log("Salut, Unity!");` |
| **`Start()`** | Rulează o dată, când începe jocul | scrii mesajul aici |
| **`Update()`** | Rulează la fiecare imagine | rotești cubul aici |

---

## Schița — ce vei construi în tot modulul

![Schița jocului la final: drum cu trei benzi, personaj, monede și obstacole](/unity/alergator-scena.svg)

Azi faci doar **drumul**, partea gri din mijloc.

---

## Pas cu pas

### 1) Ce este Unity
**Unity** este un **motor de joc**: un program care știe să deseneze lumi 3D, să aplice fizica (gravitația, ciocnirile) și să citească tastatura. Tu nu scrii totul de la zero, ci **pui obiecte în scenă** și le dai reguli prin cod.

Jocuri făcute cu Unity: **Among Us**, **Pokémon GO**, **Monument Valley**, **Fall Guys**.

În acest modul construiești un joc de alergat, **Alergătorul**. Schița de mai sus arată cum va arăta la final. În 10 lecții îl construiești singur, pas cu pas.

**Încearcă tu — idee (3 min)**  
- [ ] Te gândești la un joc pe care îl joci și verifici dacă ar putea fi făcut în Unity  
- [ ] Te uiți la schiță și găsești ce se mișcă, ce se numără și ce se poate greși în joc  

### 2) Proiect nou
1. Deschide **Unity Hub** → **New project**  
2. Alege șablonul **Universal 3D** · numele `Alergator_Prenume` · la **Location** lași folderul propus de Unity Hub
3. Apasă **Create project** și așteaptă (prima dată durează câteva minute)

**O setare importantă** (o faci o singură dată). Tastatura merge în codul nostru doar dacă:
1. **Edit → Project Settings → Player**  
2. **Other Settings** → **Active Input Handling** → **Both**  
3. Unity cere repornire → **Yes**

**Editorul de cod.** Scriptele se scriu în **Visual Studio** (Windows) sau **Visual Studio Code** (Mac):
1. **Edit → Preferences → External Tools** (pe Mac: **Unity → Settings → External Tools**)  
2. **External Script Editor** → alegi programul de cod al calculatorului  

**Încearcă tu — proiectul (10 min)**  
- [ ] Se deschide editorul Unity cu o scenă  
- [ ] Numele proiectului are prenumele tău  
- [ ] **Active Input Handling** = **Both**, editor de cod ales  

### 3) Turul editorului

**Cele cinci ferestre**

| Fereastră | Ce arată | Ce faci acolo |
|-----------|----------|---------------|
| **Scene** | Lumea, văzută de oriunde | muți obiecte |
| **Game** | Jocul așa cum îl vede jucătorul | verifici cum arată |
| **Hierarchy** | Lista obiectelor din scenă | adaugi și ștergi obiecte |
| **Inspector** | Detaliile obiectului ales | schimbi Position, Scale, culoare |
| **Project** | Fișierele proiectului | scripturi, materiale |

**Cum te miști în Scene**

| Ce vrei | Cum |
|---------|-----|
| Apropii / depărtezi | roata mouse-ului |
| Te uiți în jur | **clic dreapta** apăsat + mouse |
| Zbori prin scenă | **clic dreapta** apăsat + **W, A, S, D** |
| Învârți scena în jurul unui obiect | **Alt** (pe Mac: **Option**) + **clic stânga** + mouse |
| Duci scena în lateral | **clic mijloc** apăsat + mouse |
| Te uiți exact la obiectul ales | **F** |

**Cele patru unelte** (colțul stânga-sus al Scene): **Q** mână, **W** mută, **E** rotește, **R** scalează.

**Obiect și componentă**
Alege **Main Camera** în Hierarchy. În Inspector vezi o listă de „bucăți”: **Transform**, **Camera**, **Audio Listener**. Fiecare bucată se numește **componentă**.
- Un **obiect** (GameObject) e un **suport gol**  
- **Componentele** îi dau ce poate face: unde stă (Transform), cum arată, ce sunet aude, ce cod rulează  
- Un script este tot o componentă

**Play**
Butonul **Play** (triunghiul de sus) pornește jocul. Cât timp rulează, vezi fereastra **Game**. **Oprești** cu același buton. Orice modifici **în timpul** Play se pierde la Stop.

**Încearcă tu — turul (10 min)**  
- [ ] Te miști în Scene cu toate rândurile din tabel  
- [ ] Alegi **Directional Light** și citești în Inspector din ce componente e făcută
- [ ] Apeși Play, apoi Stop  
- [ ] Explici cu cuvintele tale ce e un obiect și ce e o componentă  

### 4) Obiecte de bază
Unity vine cu forme gata făcute: **3D Object → Cube**, **Sphere**, **Capsule**, **Cylinder**, **Plane**. Din ele se face aproape orice, inclusiv drumul nostru.

Fă un **colț de joacă** lângă locul unde va fi drumul:

| Obiect | Position | Scale / note |
|--------|----------|--------------|
| `Podea` (Plane) | `12, 0, 10` | `1, 1, 1` (10 × 10) |
| `CubJoaca` (Cube) | `9.5, 0.5, 8` | `1, 1, 1` |
| `SferaJoaca` (Sphere) | `12, 5, 10` | `1, 1, 1` |
| `CapsulaJoaca` (Capsule) | `14.5, 1, 8` | `1, 1, 1` |
| `CilindruJoaca` (Cylinder) | `12, 1, 13` | `1, 1, 1` |

Pune-le într-un obiect gol **`Joaca`** (Hierarchy → **Create Empty**, apoi tragi obiectele peste el).

1. Alege `SferaJoaca` → **Add Component** → **Rigidbody**  
2. **Play**: sfera **cade** pe podea  
3. **Stop**: revine sus  

*De ce?* **Rigidbody** e componenta care aduce **gravitația**. Fără ea, obiectul stă în aer. Mai târziu eroul nostru nu va avea Rigidbody: gravitația lui o scrii tu, în cod.

**Încearcă tu — obiecte (10–12 min)**  
- [ ] Cele 5 obiecte, în `Joaca`  
- [ ] Sfera cade la Play și se oprește pe podea  
- [ ] Schimbi **Scale** la un obiect și vezi ce se întâmplă  
- [ ] Încerci tastele **W**, **E**, **R** pe un obiect și îl muți, rotești, scalezi  

### 5) Drumul — Proiectul 1
1. Hierarchy → clic dreapta → **3D Object → Cube** · numele **`Drum`**  
2. În Inspector, **Transform**:

| Câmp | Valoare |
|------|---------|
| Position | `0, -0.1, 100` |
| Scale | `6, 0.2, 200` |

*Drumul e lat de 6 (trei benzi de câte 2), gros de 0,2 și lung de 200. Fața de sus e exact la înălțimea 0.*

3. Project → clic dreapta → **Create → Material** · numele `Mat_Drum` · culoarea (**Base Map**) gri închis  
   Dacă nu vezi **Base Map**, culoarea se numește **Albedo**.
4. Tragi `Mat_Drum` din Project peste `Drum`  
5. Mută **Main Camera** la `0, 4, -7` și rotește-o la `20, 0, 0`  
6. **Play** → în Game vezi drumul · **Stop**  

**Încearcă tu — drumul (8 min)**  
- [ ] `Drum` are valorile din tabel  
- [ ] Drumul e gri în Game  

### 6) Lumina și salvarea
1. Alege **Directional Light** → **Rotation** `50, -30, 0`  
2. Opțional: **Window → Rendering → Lighting** → **Skybox Material** → alt cer  
3. **File → Save As** → `Joc` în folderul **Scenes**  
4. **File → Build Profiles → Scene List → Add Open Scenes** *(ai nevoie mai târziu, la „Joacă din nou”)*  
5. **Ctrl+S** după fiecare pas important  

**Încearcă tu — scena (4 min)**  
- [ ] Scena `Joc` salvată  
- [ ] Scena apare în **Scene List**

### 7) Primul script — Proiectul 2
1. Project → clic dreapta → **Create → Scripting → MonoBehaviour Script**  
   Dacă laboratorul arată altfel, profesorul spune varianta de pe ecran.  
2. **Numele: `Salut`**, scris **imediat**, înainte să apeși Enter  
3. Dublu-clic → se deschide editorul de cod  
4. Șterge tot și scrie:

```csharp
using UnityEngine;

public class Salut : MonoBehaviour
{
    void Start()
    {
        Debug.Log("Salut, Unity!");
    }
}
```

5. Salvezi în editor (**Ctrl+S**)  
6. Înapoi în Unity: tragi `Salut` din Project peste **Main Camera** *(scriptul e o componentă nouă pe cameră)*  
7. Fereastra **Console** (**Window → General → Console**) → **Play**  
8. Citești **Salut, Unity!**

*Cum merge:* numele clasei (`Salut`) trebuie să fie **identic** cu numele fișierului. `Start()` rulează o singură dată. `Debug.Log` scrie în Console.

**Încearcă tu — scriptul (8 min)**  
- [ ] Console arată **Salut, Unity!**  
- [ ] Nu e niciun mesaj roșu  
- [ ] Schimbi textul, salvezi, apeși Play, vezi textul nou  

### 8) Variabilă și rotire *(Complet)*
Înlocuiește tot scriptul cu:

```csharp
using UnityEngine;

public class Salut : MonoBehaviour
{
    public string numeJucator = "Ana";
    public float vitezaRotire = 90f;

    void Start()
    {
        Debug.Log("Salut, " + numeJucator + "!");
    }

    void Update()
    {
        transform.Rotate(0, vitezaRotire * Time.deltaTime, 0);
    }
}
```

1. Hierarchy → **3D Object → Cube** · numele `CubTest` · Position `0, 1, 5`  
2. Scoți `Salut` de pe cameră (cele trei puncte → **Remove Component**) și îl tragi pe `CubTest`  
3. În Inspector, la `Salut`, apar două câmpuri: **Nume Jucator** și **Viteza Rotire**. Pui numele tău  
4. **Play**: cubul se învârte, în Console apare numele tău  

*Cum merge:* o variabilă `public` apare în Inspector, deci o schimbi fără să mai scrii cod. `Update()` rulează la fiecare imagine. `Time.deltaTime` face ca rotirea să fie la fel de rapidă pe orice calculator (la L2 afli de ce).

**Încearcă tu — variabila (6 min)**  
- [ ] Cubul se învârte la Play  
- [ ] Schimbi **Viteza Rotire** din Inspector **în timpul Play** și vezi cum se schimbă viteza  
- [ ] Numele tău apare în Console

---

## De făcut azi — „Drumul meu”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Proiect nou · tur făcut (obiect, componentă, Play) · `Drum` cu valorile din tabel · material gri · scena `Joc` salvată · script `Salut` în Console · **0 erori** |
| **Complet (ținta orei)** | Minim + `Joaca` cu 5 obiecte și sfera care cade + cubul care se învârte + numele tău din variabilă |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Proiect și tur *(Minim)*
- [ ] Proiect `Alergator_Prenume` · setări · mișcare în scenă  

### Pasul 2 — Drumul *(Minim)*
- [ ] `Drum` + `Mat_Drum` · camera la `0, 4, -7`, rotire `20, 0, 0` · scena salvată  

### Pasul 3 — Scriptul *(Minim)*
- [ ] `Salut` cu `Debug.Log` · Console fără roșu  

**→ Minim când:** schimbi textul din cod și vezi alt mesaj la Play.

### Pasul 4 — Joacă și rotire *(Complet)*
- [ ] `Joaca` cu 5 obiecte · Rigidbody · cub care se învârte · numele tău în Console · salvat  

**Gata Complet când:** fără să te uiți în lecție, găsești în Inspector componentele fiecărui obiect și schimbi viteza cubului.

---

## Bonus ★★★ — Provocare: Decor și noapte
*Doar dacă ai terminat Complet.*

**Decor din 6 cuburi** (grupate în obiectul `Decor`, fiecare cu alt material colorat):

| Cub | Position | Scale |
|-----|----------|-------|
| Turn1 | `-6, 3, 15` | `3, 6, 3` |
| Turn2 | `-7, 5, 35` | `3, 10, 3` |
| Turn3 | `-6, 4, 60` | `4, 8, 4` |
| Turn4 | `6, 3, 20` | `3, 6, 3` |
| Turn5 | `7, 6, 45` | `3, 12, 3` |
| Turn6 | `6, 4, 70` | `4, 8, 4` |

**Zi și noapte:**
- [ ] **Directional Light** → **Intensity** `0.3` și culoare albastră  
- [ ] **Window → Rendering → Lighting** → cerul întunecat  
- [ ] **Light → Point Light** lângă un turn  
- [ ] Salvezi scena ca `Joc_Noapte` și compari cu `Joc`

---

## Greșeli frecvente
1. **Numele clasei diferă de numele fișierului** — eroare *„The class name 'X' is different from the filename”*. Redenumești fișierul sau clasa, să fie la fel.  
2. **Script neatașat** — Console e goală pentru că scriptul nu e pe niciun obiect. Îl tragi pe un obiect din Hierarchy.  
3. **`;` uitat** — eroare roșie *„; expected”*. Dublu-clic pe eroare te duce la linia cu problema.  
4. **Literă mare sau mică greșită** — `debug.log` nu merge, trebuie `Debug.Log`.  
5. **Modificări făcute în Play** — la Stop se pierd. Oprești întâi, apoi schimbi.  
6. **Eroare cu `Input`** (mai târziu) — nu ai pus **Active Input Handling** pe **Both**.  
7. **Sfera nu cade** — lipsește **Rigidbody** sau podeaua nu are colider (Plane are implicit).  
8. **Te-ai „pierdut” în scenă** — alegi un obiect în Hierarchy și apeși **F**.

---

## Recapitulare pe scurt
1. **Unity** = motor de joc: scenă, fizică, cod  
2. **GameObject** = obiect gol · **componente** = ce poate face (Transform, Rigidbody, script…)  
3. **Hierarchy** listează obiectele, **Inspector** le arată detaliile  
4. Un **script** are numele clasei **identic** cu numele fișierului  
5. `Start()` rulează o dată · `Update()` rulează la fiecare imagine  
6. Modificările din **Play** se pierd la Stop

---

## Quiz scurt
- Care e diferența dintre un obiect și o componentă?  
- Ce face componenta **Rigidbody**?  
- Care e diferența între `Start()` și `Update()`?

---

## Răspunsuri la quiz
- Obiectul e un suport; componentele îi dau ce poate face (poziție, formă, fizică, cod).  
- Face obiectul să cadă cu gravitația și să se ciocnească de alte obiecte.  
- `Start()` rulează o singură dată, la începutul jocului. `Update()` rulează la fiecare imagine, de multe ori pe secundă.

---

## Temă
Opțional: acasă deschizi proiectul, schimbi **culoarea drumului** și **culoarea cerului** și faci o captură de ecran din fereastra Game.

---

## Ce urmează — Lecția 2
Aducem **personajul** și camera care îl urmărește.
