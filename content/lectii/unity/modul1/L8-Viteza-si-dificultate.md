# LECȚIA 8 — Viteză și dificultate
### Jocul se accelerează, iar tu îl reglezi să fie corect
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi jocul devine **tot mai greu**: eroul accelerează, camera se „deschide” ca să se simtă viteza, iar viteza apare pe ecran. Apoi faci ce fac designerii de jocuri adevărați: **testezi jocul tău** și reglezi numerele până când e corect.  
> Proiect: `Alergator_Prenume` (continuăm de la L7)

---

## Ce facem azi
La finalul orei viteza crește de la `8` la `16`, o vezi pe ecran, iar camera se deschide când mergi repede. Apoi faci ce fac designerii de jocuri: testezi jocul tău, pe calculatorul tău, și reglezi numerele până când e corect. Un joc prea ușor plictisește, unul prea greu enervează. Azi nu avem încă meniu, Game Over frumos sau record. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici drumul fără sfârșit din L7 |
| 10–25 | Accelerația: calcule · `Mathf.Min` |
| 25–50 | **Proiectul 1** · accelerația în `Jucator` |
| 50–70 | **Proiectul 2** · viteza pe ecran |
| 70–85 | Camera care se deschide cu viteza |
| 85–95 | Limita de corectitudine · `vitezaMax` nu trece de `17` |
| 95–110 | Două serii de runde · alergare până la viteza maximă · a treia serie · **Bonus ★★★** |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`Mathf.Min`** | Alege numărul mai mic dintre două | `Mathf.Min(17, 16)` = `16` |
| **accelerație** | Cât crește viteza pe secundă | `0.15` |
| **`Mathf.RoundToInt`** | Rotunjește la un număr întreg | `Mathf.RoundToInt(11.6f)` = `12` |
| **`Mathf.InverseLerp`** | Spune cât de departe ești între două valori (0–1) | `InverseLerp(8, 16, 12)` = `0.5` |
| **`Mathf.Lerp`** | Alege o valoare între două, după un procent | `Lerp(60, 75, 0.5f)` = `67.5` |
| **`fieldOfView`** | Câmpul vizual al camerei | `60` → `75` |

---

## Schița — viteza în timp

```
viteza
  16 │                         ┌───────────  vitezaMax
     │                    ╱
  12 │               ╱
     │          ╱
   8 │───────╱  pornește de la 8, crește cu 0,15 pe secundă
     └─────────────────────────────────▶ timp
     0 s        26 s          53 s
```

Cu `acceleratie = 0.15`: `(16 − 8) ÷ 0.15 = 53 s` până la viteza maximă.

---

## Pas cu pas

### 1) Calcule înainte de cod
| `acceleratie` | `vitezaMax` | Timp până la maxim |
|---------------|-------------|--------------------|
| `0.15` | `16` | `8 ÷ 0.15 = 53 s` |
| `0.3` | `14` | îl calculezi tu |
| `0.1` | `16` | îl calculezi tu |

Calculezi cu aplicația **Calculator**, înainte să scrii cod: `(vitezaMax − 8) ÷ acceleratie`.

**Încearcă tu — calcule (5 min)**  
- [ ] Ai calculat timpul pentru rândurile 2 și 3  
- [ ] Compari cele trei timpuri și vezi care joc crește mai repede la început  

### 2) Accelerația — Proiectul 1
În `Jucator.cs`, adaugă variabilele (lângă `vitezaInainte`):

```csharp
    public float acceleratie = 0.15f;
    public float vitezaMax = 16f;
```

În `Update()`, **imediat după** blocul `if (!inViata) { … return; }`, adaugă:

```csharp
        vitezaInainte = Mathf.Min(vitezaInainte + acceleratie * Time.deltaTime, vitezaMax);
```

Play: eroul pornește de la `8` și devine tot mai rapid. Privește câmpul **Viteza Inainte** din Inspector cât joci: crește până la `16` și rămâne acolo.

*Cum merge:* în fiecare imagine adunăm `acceleratie × Time.deltaTime`. `Mathf.Min` alege numărul **mai mic**, deci nu trece de `vitezaMax`.

**Încearcă tu — accelerația (8–10 min)**  
- [ ] Viteza crește în Inspector în timpul Play  
- [ ] Se oprește la `16`  
- [ ] Măsori cu cronometrul cât durează până la `16`. Se potrivește cu calculul?  

### 3) Viteza pe ecran — Proiectul 2
1. Dublezi `TextMonede` (**Ctrl+D**) · numele **`TextViteza`** · textul `Viteză: 8` · **Pos Y** `-200`  
2. În `JocManager.cs` adaugi variabila:

```csharp
    public TextMeshProUGUI textViteza;
```

3. În `Update()`, sub celelalte două texte:

```csharp
        textViteza.text = "Viteză: " + Mathf.RoundToInt(jucator.vitezaInainte);
```

4. Tragi `TextViteza` în slotul **Text Viteza** al lui `JocManager`  

Play: viteza apare pe ecran și crește de la `8` la `16`.

**Încearcă tu — afișajul (8 min)**  
- [ ] Textul arată numere întregi, fără zecimale  
- [ ] Textul se oprește la `16`  

### 3b) Tagul `MonedaBonus` *(Minim)*
L10 folosește tagul `MonedaBonus`. Creează-l acum, chiar dacă nu faci moneda bonus.

1. În Inspector, la orice obiect: **Tag → Add Tag…** → **+** → scrii `MonedaBonus` → **Save**  
2. Nu trebuie să pui tagul pe un obiect acum. Moneda bonus rămâne opțională, la finalul lecției  

**Încearcă tu — tagul (2 min)**  
- [ ] În lista de taguri apare `MonedaBonus`  

### 4) Camera care se deschide — *Complet*
Când mergi repede, camera „deschide” imaginea, cu un câmp vizual mai larg. Înlocuiește tot `CameraUrmareste.cs` cu:

```csharp
using UnityEngine;

public class CameraUrmareste : MonoBehaviour
{
    public Transform tinta;
    public Vector3 deplasare = new Vector3(0, 4, -7);
    public float fovMin = 60f;
    public float fovMax = 75f;

    Camera cam;
    Jucator jucator;

    void Start()
    {
        cam = GetComponent<Camera>();
        jucator = tinta.GetComponent<Jucator>();
    }

    void LateUpdate()
    {
        Vector3 pozitie = tinta.position + deplasare;
        pozitie.x = tinta.position.x * 0.5f;
        transform.position = pozitie;

        float procent = Mathf.InverseLerp(8f, jucator.vitezaMax, jucator.vitezaInainte);
        cam.fieldOfView = Mathf.Lerp(fovMin, fovMax, procent);
    }
}
```

*Cum merge:* `InverseLerp(8, 16, viteza)` dă `0` la viteza `8` și `1` la `16`. Cu `Lerp` transformăm acel procent într-un câmp vizual între `60` și `75`.

**Încearcă tu — camera (8 min)**  
- [ ] La început imaginea e „strânsă”, la viteză mare e mai largă  
- [ ] Schimbi `fovMax` la `90` și compari. Cât e prea mult?  
- [ ] Revii la `75`  

### 5) O limită de corectitudine *(Complet)*
Înainte să testezi, afli până unde ai voie să urci viteza. Săritura durează `0,8 s`. Distanța parcursă în aer: `0,8 × viteza`.

| `vitezaMax` | Distanța în aer | Spațiu între rânduri | E corect? |
|-------------|-----------------|----------------------|-----------|
| `16` | `12,8 m` | `14 m` | da |
| `17` | `13,6 m` | `14 m` | da, la limită |
| `20` | o calculezi tu (`0,8 × 20`) | `14 m` | verifici tu |

Cu rândurile la `14 m`, `vitezaMax` nu trebuie să treacă de `17`. Mai sus ar trebui schimbate bucățile de drum.

**Încearcă tu — corectitudine (6 min)**  
- [ ] Calculezi cu Calculatorul distanța în aer pentru `vitezaMax = 20`  
- [ ] Verifici de ce `vitezaMax = 20` ar face jocul nedrept fără alt drum  

### 6) Testele *(Complet)*
Acum știi limita: `vitezaMax` rămâne cel mult `17`. Joci tu, pe calculatorul tău, trei runde. După fiecare rundă te uiți la cronometru și la scorul de pe ecran.

| Runda | Ce urmărești |
|-------|----------------|
| 1 | timpul până la prima lovitură și scorul |
| 2 | la fel |
| 3 | la fel |

Reguli:
- Joci atent, ca și cum ai vedea jocul prima dată.  
- Dacă pierzi în sub `15 s` în toate cele trei runde, jocul e prea greu. Dacă nu pierzi deloc în `60 s`, e prea ușor.  
- Schimbi **un singur număr odată** (`acceleratie` sau `vitezaMax`) și mai joci trei runde. `vitezaMax` nu trece de `17`.

După a doua serie de trei runde, compari cu prima: a fost mai bine sau mai rău? Dacă a fost mai rău, pui numărul înapoi.

### 7) Alegi valorile finale
- [ ] Lași în Inspector `acceleratie` și `vitezaMax` alese, cu `vitezaMax` cel mult `17`  
- [ ] Verifici la Play că valorile alese se potrivesc cu ce ai văzut la teste  
- [ ] Salvezi scena

### 8) Până la viteza maximă *(Complet)*
Valorile finale sunt alese. Pornești o alergare și aștepți până când textul de pe ecran ajunge la `vitezaMax`. Te uiți la două lucruri deodată: viteza de pe ecran și camera, care trebuie să se deschidă pe măsură ce mergi mai repede.

**Încearcă tu — viteza maximă (4 min)**  
- [ ] Textul de viteză a urcat până la valoarea aleasă și s-a oprit acolo  
- [ ] Camera s-a deschis când viteza a crescut  
- [ ] Nu ai trecut de `17`  

### 9) A treia serie *(Complet)*
Cu aceleași valori finale, mai joci trei runde. Verifici că jocul a rămas corect: nu pierzi mereu în sub `15 s` și nu alergi `60 s` fără nicio lovitură.

| Runda | Ce urmărești |
|-------|----------------|
| 1 | timpul până la prima lovitură și scorul |
| 2 | la fel |
| 3 | la fel |

**Încearcă tu — confirmarea (6 min)**  
- [ ] Ai jucat cele trei runde cu valorile finale  
- [ ] Jocul nu e nici prea greu, nici prea ușor, după regulile de la teste  
- [ ] Scena e salvată

---

## De făcut azi — „Jocul accelerează”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | `acceleratie` și `vitezaMax` · viteza crește și se oprește la `16` · viteza pe ecran · tagul `MonedaBonus` creat · **0 erori** |
| **Complet (ținta orei)** | Minim + camera care se deschide + două serii de câte 3 runde + un reglaj + alergarea până la viteza maximă + a treia serie cu valorile finale |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Accelerația *(Minim)*
- [ ] Două variabile · `Mathf.Min` · viteza se oprește la maxim  

### Pasul 2 — Ecranul *(Minim)*
- [ ] `TextViteza` conectat · Console fără roșu  
- [ ] Tagul `MonedaBonus` e creat în **Add Tag…**, chiar dacă nu faci moneda bonus  

**→ Minim când:** pornești jocul, aștepți un minut și textul arată `16`.

### Pasul 3 — Camera și testele *(Complet)*
- [ ] Câmp vizual cu viteza · două serii · alergare până la maxim · a treia serie · salvat  

**Gata Complet când:** cu valorile finale, viteza ajunge la maxim, camera se deschide, iar a treia serie de runde rămâne corectă.

---

## Bonus ★★★ — Provocare: Moneda care apare la timp
*Doar dacă ai terminat Complet. Moneda rămâne în joc și în lecțiile următoare.*

După `20` de secunde de alergare apare o monedă bonus, în fața eroului. Dacă o aduni, primești `50` de puncte. Dacă nu o aduni în `8` secunde, dispare. Viteza nu se schimbă.

### Moneda bonus
1. În Project, selectezi prefabul `Moneda` și apeși **Ctrl+D** · numele **`Moneda_Bonus`**  
2. Dublu-clic pe `Moneda_Bonus`. La `Disc`, material nou `Mat_MonedaBonus`, culoare albastră. Scale la `Disc`: `0.8, 0.05, 0.8`  
3. Pe obiectul `Moneda_Bonus` (părintele): dacă tagul `MonedaBonus` nu e încă în listă, **Tag → Add Tag…** → `MonedaBonus`. Revii și alegi tagul `MonedaBonus`  
4. Lași **Is Trigger** bifat și scriptul `Roteste` pe părinte  
5. Nu lași nicio copie în scenă. Moneda apare doar din cod  

### Codul din `JocManager`
Adaugi variabilele:

```csharp
    public GameObject monedaBonus;
    public float timpAparitie = 20f;
    public float timpViata = 8f;
    public float distantaInFata = 25f;

    int bonusPuncte;
    float timpJoc;
    bool bonusAparut;
```

În `Update()`, după textele de scor, monede și viteză:

```csharp
        if (jucator.inViata && monedaBonus != null && !bonusAparut)
        {
            timpJoc = timpJoc + Time.deltaTime;

            if (timpJoc >= timpAparitie)
            {
                bonusAparut = true;
                Vector3 pozitie = new Vector3(0f, 1f, jucator.transform.position.z + distantaInFata);
                GameObject bonus = Instantiate(monedaBonus, pozitie, Quaternion.identity);
                Destroy(bonus, timpViata);
            }
        }
```

Adaugi metoda (dacă `AdaugaMonedaBonus` există deja din bonusul L6, înlocuiește-i conținutul) și schimbi `CalculeazaScor`:

```csharp
    public void AdaugaMonedaBonus()
    {
        bonusPuncte = bonusPuncte + 50;
    }

    int CalculeazaScor()
    {
        return monede * 10 + (int)jucator.transform.position.z + bonusPuncte;
    }
```

În Inspector, la `JocManager`: **Moneda Bonus** ← prefabul `Moneda_Bonus` din Project.

### Codul din `Jucator`
În `OnTriggerEnter`, după ramura `Moneda`:

```csharp
        if (other.CompareTag("MonedaBonus"))
        {
            joc.AdaugaMonedaBonus();
            Destroy(other.gameObject);
        }
```

*Cum merge:* `timpJoc` crește cu `Time.deltaTime`, ca timerul de la alunecare. După `20` de secunde, `Instantiate` pune moneda pe banda din mijloc, cu `25 m` în fața eroului. `Destroy(bonus, timpViata)` o șterge după `8` secunde dacă n-ai adunat-o. `bonusAparut` oprește a doua apariție în aceeași rundă.

**Încearcă tu — moneda bonus (8 min)**  
- [ ] Pornești Play și aștepți `20` de secunde, cu cronometrul de pe calculator  
- [ ] Moneda albastră apare în față, pe banda din mijloc  
- [ ] Dacă o aduni, scorul crește cu `50`  
- [ ] Într-o rundă nouă, lași moneda să treacă: după `8` secunde dispare  
- [ ] Viteza de pe ecran nu sare când apare moneda  
- [ ] Salvezi scena. Moneda bonus rămâne pentru Lecția 9  

---

## Bonus ★★★ — Provocare: Trepte de viteză
*Doar dacă ai terminat Complet.*

- [ ] Înlocuiești accelerația continuă cu **trepte**: la fiecare `100 m`, `vitezaInainte` crește cu `1`  
- [ ] Ai nevoie de o variabilă `float urmatoareaTrepta = 100f;` și un `if (transform.position.z > urmatoareaTrepta) { vitezaInainte = vitezaInainte + 1; urmatoareaTrepta = urmatoareaTrepta + 100; }`  
- [ ] Nu uita `Mathf.Min` cu `vitezaMax`  
- [ ] Joci două runde cu trepte și te uiți la timpul până la prima lovitură și la scor  
- [ ] Pui la loc accelerația continuă din lecție, ca Lecția 9 să pornească din jocul de azi  
- [ ] Joci încă o rundă cu accelerația continuă și alegi varianta care ți se pare mai bună

---

## Greșeli frecvente
1. **Viteza crește la infinit** — ai uitat `Mathf.Min(…, vitezaMax)`.  
2. **Viteza nu crește deloc** — linia nu e **după** blocul `if (!inViata)` sau `acceleratie` e `0` în Inspector.  
3. **`NullReferenceException` la `textViteza`** — slotul din `JocManager` e gol.  
4. **`cam` e nul** — scriptul nu e pe obiectul cu componenta **Camera** (Main Camera).  
5. **Mereu `Viteză: 0`** — `jucator` din `JocManager` e gol sau pe alt obiect.  
6. **Valori din script ignorate** — Unity păstrează valorile din **Inspector**, nu din cod. Schimbi în Inspector.  
7. **Schimbi trei numere odată** — nu mai știi ce a făcut diferența. Un singur număr pe test.  
8. **Moneda bonus nu apare** — slotul **Moneda Bonus** e gol, tagul nu e `MonedaBonus`, sau n-ai așteptat `20` de secunde.  
9. **Moneda bonus apare în spate** — ai pus un `z` fix. Folosești `jucator.transform.position.z + distantaInFata`.  
10. **Scorul nu crește cu `50`** — lipsește `bonusPuncte` din `CalculeazaScor`, sau `OnTriggerEnter` nu verifică tagul `MonedaBonus`.

---

## Recapitulare pe scurt
1. Accelerație = cât crește viteza pe secundă · timp până la maxim = `(max − start) ÷ acceleratie`  
2. `Mathf.Min` limitează o valoare de sus  
3. `InverseLerp` dă un procent, `Lerp` transformă procentul într-o valoare  
4. Dificultatea se **măsoară** (teste) și se **reglează** (un număr odată)  
5. Spațiul dintre obstacole trebuie să fie mai mare decât `0,8 × viteza`

---

## Quiz scurt
- În cât timp ajunge viteza la `16` cu `acceleratie = 0.2`?  
- De ce schimbăm un singur număr odată la teste?  
- Ce face `Mathf.Min(vitezaInainte + …, vitezaMax)`?

---

## Răspunsuri la quiz
- `(16 − 8) ÷ 0.2 = 40 s`.  
- Ca să știm exact ce schimbare a făcut diferența.  
- Alege numărul mai mic dintre viteza nouă și `vitezaMax`, deci viteza nu trece de maxim.  
- Tabelele din lecție: `0.3` și `14` → `6 ÷ 0.3 = 20 s`; `0.1` și `16` → `8 ÷ 0.1 = 80 s`; `vitezaMax = 20` → `16 m` în aer, mai mult decât cei `14 m` dintre rânduri, deci jocul ar fi nedrept.

---

## Cod de verificat — `Jucator` la sfârșitul lecției 8
*(Doar liniile noi față de L4–L6.)*

```csharp
    public float acceleratie = 0.15f;
    public float vitezaMax = 16f;
    // în Update(), imediat după blocul if (!inViata) { ... return; }
    vitezaInainte = Mathf.Min(vitezaInainte + acceleratie * Time.deltaTime, vitezaMax);
```

---

## Temă
Opțional: acasă joci din nou trei runde și verifici dacă valorile alese la oră încă ți se par bune.

---

## Ce urmează — Lecția 9
Facem **meniul**, **Game Over** și **recordul**.
