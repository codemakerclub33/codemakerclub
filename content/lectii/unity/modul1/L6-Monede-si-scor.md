# LECȚIA 6 — Monede și scor
### Ce se adună, ce se numără și ce se vede pe ecran
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi eroul adună **monede** care se învârt, iar jocul le **numără**. Faci prima ta **interfață** (Scor și Monede pe ecran) și un al treilea script, `JocManager`, care ține scorul.  
> Proiect: `Alergator_Prenume` (continuăm de la L5)

---

## Ce facem azi
La finalul orei pe drum sunt **30 de monede** care se învârt, iar pe ecran apar **Scor** și **Monede**. Faci prima interfață și un al treilea script, `JocManager`, care ține scorul. Monedele îi dau jucătorului un motiv să schimbe banda, iar scorul îl face să vrea să joace din nou. Azi nu avem încă meniu sau Game Over. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici obstacolele din L5 |
| 10–25 | Cum se face o monedă · scriptul `Roteste` |
| 25–50 | **Proiectul 1** · moneda prefab cu trigger și tag |
| 50–70 | Eroul adună moneda · scriptul `JocManager` |
| 70–100 | **Proiectul 2** · interfața: Scor și Monede |
| 100–110 | Cele 6 linii de monede · **Bonus ★★★** pentru cine termină devreme |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`transform.Rotate`** | Învârte un obiect | `Rotate(0, 120 * Time.deltaTime, 0)` |
| **`Destroy`** | Șterge un obiect din joc | `Destroy(other.gameObject)` |
| **metodă `public`** | Funcție pe care o pot apela alte scripturi | `joc.AdaugaMoneda()` |
| **Canvas** | Panoul pe care stau textele de pe ecran | **UI → Canvas** |
| **TextMeshPro** | Text frumos pe ecran | `TextMeshProUGUI` |
| **`int` + text** | Lipești un număr de un text | `"Scor: " + scor` |
| **cast `(int)`** | Taie partea zecimală | `(int)7.9` = `7` |

---

## Schița — cine vorbește cu cine

```
Moneda (tag: Moneda, trigger)
   │  eroul o atinge
   ▼
Jucator.OnTriggerEnter ──► joc.AdaugaMoneda() ──► JocManager
   │                                                │ monede = monede + 1
   └─► Destroy(moneda)                              ▼
                                         TextScor, TextMonede (pe ecran)
```

---

## Pas cu pas

### 1) Moneda — Proiectul 1
Moneda e un disc care se învârte.

1. Hierarchy → **Create Empty** · numele **`Moneda`** · Position `0, 1, 8`  
2. **Add Component → Sphere Collider** · bifezi **Is Trigger** · Radius `0.5`  
3. Tag nou: `Moneda` (Tag → **Add Tag…** → **+** → `Moneda`, apoi îl alegi)  
4. Click dreapta pe `Moneda` → **3D Object → Cylinder** · numele **`Disc`** (copil al lui `Moneda`)  
5. La `Disc`: Position `0, 0, 0` · **Rotation `90, 0, 0`** · **Scale `0.6, 0.05, 0.6`**  
6. La `Disc` **scoți** componenta **Capsule Collider** (cele trei puncte → **Remove Component**). Altfel monedele ar bloca eroul ca un zid  
7. Material auriu `Mat_Moneda` pe `Disc`  

**Încearcă tu — moneda (8 min)**  
- [ ] Vezi un disc auriu, ca o monedă pusă „în picioare”  
- [ ] `Moneda` are **Sphere Collider** cu **Is Trigger** bifat și tag `Moneda`  
- [ ] `Disc` **nu** mai are colider  

### 2) Scriptul `Roteste`
1. **Create → MonoBehaviour Script** · numele **`Roteste`**  
2. Scrie:

```csharp
using UnityEngine;

public class Roteste : MonoBehaviour
{
    public float vitezaRotire = 120f;

    void Update()
    {
        transform.Rotate(0, vitezaRotire * Time.deltaTime, 0);
    }
}
```

3. Tragi scriptul pe **`Moneda`** (nu pe `Disc`)  
4. Play: moneda se învârte în jurul axei verticale  

*De ce pe părinte?* `Disc` e deja culcat cu `90` pe X. Dacă l-am roti pe el, s-ar învârti „pe lateral”. Părintele `Moneda` e drept, deci se învârte cum trebuie.

### 3) Prefab și linia de monede
1. Tragi `Moneda` în folderul **Prefabs**  
2. Creezi **`Linie_Monede`**: obiect gol la `0, 0, 0`. Îi pui ca **copii** 5 monede (copii de prefab) la `x = 0`, `y = 1` și `z = 0, 2, 4, 6, 8`  
3. Tragi `Linie_Monede` în **Prefabs**, ștergi din scenă ce a rămas  

**Încearcă tu — prefaburi (8 min)**  
- [ ] `Moneda` și `Linie_Monede` sunt în Prefabs  
- [ ] O linie are 5 monede, la 2 metri una de alta  

### 4) Scriptul `JocManager` — numără monedele
1. **Create Empty** · numele **`JocManager`**  
2. Script nou **`JocManager`**:

```csharp
using UnityEngine;

public class JocManager : MonoBehaviour
{
    int monede;

    public void AdaugaMoneda()
    {
        monede = monede + 1;
        Debug.Log("Monede: " + monede);
    }
}
```

3. Îl tragi pe obiectul `JocManager`  

*Cum merge:* `public` înaintea metodei `AdaugaMoneda` o face **vizibilă din alte scripturi**. Variabila `monede` rămâne a lui, nimeni altcineva nu o schimbă direct.

### 5) Eroul adună moneda
În `Jucator.cs`, adaugă variabila (lângă `inViata`):

```csharp
    public JocManager joc;
```

Completează `OnTriggerEnter` astfel (partea nouă e a doua):

```csharp
    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Obstacol"))
        {
            inViata = false;
            animator.SetBool("Cazut", true);
            Debug.Log("Ai lovit un obstacol!");
        }

        if (other.CompareTag("Moneda"))
        {
            joc.AdaugaMoneda();
            Destroy(other.gameObject);
        }
    }
```

În Inspector, la `Jucator`, slotul **Joc**: tragi obiectul `JocManager`.

Play: adună moneda → dispare, iar în Console scrie **Monede: 1**.

*Cum merge:* `other.gameObject` e obiectul atins (`Moneda`). `Destroy` îl scoate din scenă. `joc.AdaugaMoneda()` cheamă metoda din `JocManager`.

**Încearcă tu — adunarea (8 min)**  
- [ ] Moneda dispare la atingere  
- [ ] Console numără: `Monede: 1`, `Monede: 2`…  
- [ ] Eroul **nu** se oprește când atinge moneda  

### 6) Interfața — Proiectul 2
1. Hierarchy → **UI → Canvas** (apare și un **EventSystem**, nu-l șterge)  
2. La **Canvas**, componenta **Canvas Scaler**: **UI Scale Mode** = **Scale With Screen Size**, **Reference Resolution** `1920 × 1080`  
3. În fereastra **Game**, aspectul de sus: **16:9** sau **Full HD**  
4. Click dreapta pe **Canvas** → **UI → Text - TextMeshPro**. Prima dată apare o fereastră **Import TMP Essentials** → **Import**  
5. Numele **`TextScor`**, textul `Scor: 0`, **Font Size** `60`, culoare albă  
6. La **Rect Transform**: ancora sus-stânga (clic pe pătratul de ancorare, apoi **Alt + Shift** + sus-stânga) · **Pos X** `40`, **Pos Y** `-40` · **Width** `600`, **Height** `80`  
7. Duplică (**Ctrl+D**) · numele **`TextMonede`** · textul `Monede: 0` · **Pos Y** `-120`  

**Încearcă tu — textele (8 min)**  
- [ ] În Game vezi cele două texte în colțul din stânga-sus  
- [ ] Rămân la locul lor când schimbi dimensiunea ferestrei Game  

### 7) Conectăm interfața
Înlocuiește tot `JocManager.cs` cu:

```csharp
using UnityEngine;
using TMPro;

public class JocManager : MonoBehaviour
{
    public Jucator jucator;
    public TextMeshProUGUI textScor;
    public TextMeshProUGUI textMonede;

    int monede;

    void Update()
    {
        textScor.text = "Scor: " + CalculeazaScor();
        textMonede.text = "Monede: " + monede;
    }

    public void AdaugaMoneda()
    {
        monede = monede + 1;
    }

    int CalculeazaScor()
    {
        return monede * 10 + (int)jucator.transform.position.z;
    }
}
```

În Inspector, la `JocManager`, completezi cele trei sloturi:
- **Jucator** ← obiectul `Jucator`  
- **Text Scor** ← `TextScor`  
- **Text Monede** ← `TextMonede`  

Play: pe măsură ce alergi, **Scor** crește de la sine (metrii), iar fiecare monedă adaugă **10**.

*Cum merge:* `Update` rescrie textele în fiecare imagine. `"Scor: " + număr` lipește textul de număr. `(int)` taie zecimalele (de la `7,9` rămâne `7`). `CalculeazaScor` e o funcție mică, doar a scriptului.

**Încearcă tu — scorul (8–10 min)**  
- [ ] Scorul crește cât alergi  
- [ ] Fiecare monedă adaugă `10` și contorul de monede crește cu `1`  
- [ ] Calculezi: la `z = 40` și 3 monede, scorul e `40 + 30 = 70`  

### 8) Textura clubului *(Complet)*
1. Project → **Create → Material** · `Mat_MonedaLogo`  
2. **Base Map** (textura de culoare): tragi `Logo_Moneda` din pachet  
3. Pui materialul pe `Disc`  
4. Aplici modificările în prefab: în Hierarchy, **Overrides → Apply All**  

### 9) Cele 6 linii *(Complet)*
Pune pe drum instanțe de `Linie_Monede` (din Prefabs), cu `Position`:

| Nr. | Banda | Position (x, y, z) |
|-----|-------|--------------------|
| 1 | 1 | `0, 0, 8` |
| 2 | 2 | `2, 0, 34` |
| 3 | 0 | `-2, 0, 49` |
| 4 | 1 | `0, 0, 62` |
| 5 | 2 | `2, 0, 78` |
| 6 | 0 | `-2, 0, 92` |

Fiecare linie are monedele între `z` și `z + 8`. Verifică: niciuna nu se suprapune cu un obstacol din tabelul de la L5.

**Încearcă tu — drumul cu monede (8 min)**  
- [ ] 6 linii, 30 de monede în total  
- [ ] Poți aduna aproape toate monedele **și** să eviți obstacolele

---

## De făcut azi — „Strâng monede”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Moneda prefab, trigger, tag, se învârte · eroul o adună · **Monede** și **Scor** pe ecran · sloturile `Text Scor` și `Text Monede` pline · **0 erori** |
| **Complet (ținta orei)** | Minim + textura clubului · 6 linii de monede |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Moneda *(Minim)*
- [ ] `Moneda` cu `Disc` · trigger · tag · `Roteste` · prefab  

### Pasul 2 — Adunarea *(Minim)*
- [ ] `JocManager` · `AdaugaMoneda` · `OnTriggerEnter` pentru `Moneda`  

### Pasul 3 — Ecranul *(Minim)*
- [ ] Canvas · `TextScor` · `TextMonede` · cele trei sloturi conectate · fără erori roșii  

**→ Minim când:** aduni 3 monede și pe ecran apar **Monede: 3** și **Scor**.

### Pasul 4 — Textură și drum *(Complet)*
- [ ] textura clubului · 6 linii · salvat  

**Gata Complet când:** dacă aduni toate cele 30 de monede, scorul de pe ecran e mai mare decât dacă nu aduni niciuna.

---

## Bonus ★★★ — Provocare: Moneda specială
*Doar dacă ai terminat Complet.*

- [ ] Duplici prefabul `Moneda` → `Moneda_Bonus` (scale `1.0, 0.05, 1.0`, culoare roșie)  
- [ ] Tag `MonedaBonus`  
- [ ] În `JocManager` adaugi `public void AdaugaMonedaBonus()` care adună `5` monede  
- [ ] În `OnTriggerEnter` adaugi un al treilea `if` pentru `MonedaBonus`  
- [ ] Pui 3 monede bonus pe drum, în locuri greu de atins

---

## Greșeli frecvente
1. **Moneda blochează eroul** — `Disc` mai are **Capsule Collider**, sau `Moneda` nu e trigger.  
2. **Moneda nu se adună** — lipsește tagul `Moneda` sau **Is Trigger**.  
3. **`NullReferenceException` la `joc`** — slotul **Joc** din `Jucator` e gol.  
4. **`NullReferenceException` la `textScor`** — un slot din `JocManager` e gol.  
5. **Moneda se învârte pe lateral** — scriptul `Roteste` e pe `Disc`, nu pe `Moneda`.  
6. **Textele nu se văd** — Canvas nu e **Screen Space - Overlay** sau textul e prea departe de colț.  
7. **`TextMeshProUGUI` roșu în cod** — lipsește `using TMPro;` sau n-ai importat **TMP Essentials**.  
8. **Scorul crește foarte repede** — `CalculeazaScor` folosește `position.z`; la `z = 100` ai deja `100` puncte. E normal.

---

## Recapitulare pe scurt
1. Moneda = trigger + tag + `Destroy` la atingere  
2. `Roteste` învârte cu `Time.deltaTime`  
3. O metodă `public` poate fi chemată din alt script  
4. `Canvas` + `TextMeshPro` arată text pe ecran  
5. `"Scor: " + număr` lipește textul de număr

---

## Quiz scurt
- De ce scriptul `Roteste` stă pe părinte și nu pe `Disc`?  
- Ce face `Destroy(other.gameObject)`?  
- Câte puncte are un jucător care a ajuns la `z = 60` și a adunat 4 monede?

---

## Răspunsuri la quiz
- Pentru că `Disc` e rotit cu `90` pe X. Părintele e drept și se învârte în jurul axei verticale.  
- Șterge din scenă obiectul atins (moneda).  
- `4 × 10 + 60 = 100` puncte.

---

## Temă
Opțional: acasă calculezi cu Calculatorul o regulă nouă de scor: moneda dă `5`, iar fiecare `10` metri dau `1`. Cât e scorul pentru `z = 80` și 12 monede?

---

## Ce urmează — Lecția 7
Facem **drumul fără sfârșit**.
