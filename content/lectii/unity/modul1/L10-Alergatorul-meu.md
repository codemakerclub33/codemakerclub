# LECȚIA 10 — Alergătorul meu
### Personaj ales, sunete, aspect, construcție și verificare
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi termini jocul. Adaugi **alegerea personajului**, **sunete și muzică**, un **aspect** mai frumos, apoi îl **construiești** ca program de sine stătător, pe care îl poate juca oricine, și îl **verifici** singur.  
> Proiect: `Alergator_Prenume` (continuăm de la L9)  
> La final primești insigna **Unity Runner**.

---

## Ce facem azi
La finalul orei ai un joc terminat, cu meniu, sunete, personaj ales și un program pe care îl poți porni fără Unity. Adaugi alegerea personajului, sunete și muzică, un aspect mai frumos, apoi îl construiești și îl verifici singur. Un joc terminat se dă altcuiva, iar sunetul și aspectul fac diferența între un exercițiu și un joc. Azi nu mai adăugăm mecanici noi. La final primești insigna **Unity Runner**. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · lista de verificare a jocului din L9 |
| 10–35 | **Proiectul 1** · alegerea personajului în meniu |
| 35–60 | **Proiectul 2** · sunete: monedă, lovitură, muzică |
| 60–80 | Aspect: cer, ceață, culori |
| 80–95 | Construcția (Build) și testul programului |
| 95–118 | Verificarea finală a programului · **Bonus ★★★** |
| 118–120 | Insigna **Unity Runner** |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`AudioClip`** | Un sunet (fișier) | `moneda.wav` |
| **`AudioSource`** | Componenta care redă sunete | pe camera, pentru muzică |
| **`PlayClipAtPoint`** | Redă un sunet o singură dată | `AudioSource.PlayClipAtPoint(clip, poz)` |
| **`Camera.main`** | Camera principală | locul unde „ascultă” jocul |
| **`!= null`** | „Nu e gol” | `if (sunetMoneda != null)` |
| **Fog** | Ceață în depărtare | Lighting → Environment |
| **Build** | Face din proiect un program | **File → Build Profiles** |
| **`GameObject[]`** | Tablou de obiecte | cei trei eroi |

---

## Schița — ce adăugăm azi

```
ECRANUL START                              ÎN JOC
┌──────────────────────────┐              ┌──────────────────────────┐
│     ALERGĂTORUL          │              │ Scor   ·  Monede  ·  Viteză│
│     Record: 120          │              │         (ceață în față)   │
│  [ A ]  [ B ]  [ C ]     │ ← alegi eroul│            ☺              │
│        [ START ]         │              │  ♪ muzică, ♪ monede, ♪ bum│
└──────────────────────────┘              └──────────────────────────┘
```

---

## Pas cu pas

### 1) Lista de verificare *(10 min)*
Înainte să adaugi ceva, joci o rundă și bifezi:
- [ ] Ecranul Start apare, **START** pornește jocul  
- [ ] Săgețile schimbă banda, sus sare, jos alunecă  
- [ ] Monedele se adună și scorul crește  
- [ ] Dacă ai moneda bonus din L8, după `20` de secunde apare și, dacă o aduni, scorul crește cu `50`  
- [ ] Lovitura oprește jocul și apare **Game Over**  
- [ ] **Joacă din nou** reia jocul  
- [ ] Recordul se păstrează  
Ce nu merge, repari întâi.

### 2) Personajul ales — Proiectul 1
Toți cei trei eroi stau ca **copii** ai lui `Jucator`; doar unul e activ. Meniul îl alege.

1. Sub `Jucator` ai `Erou_A`, `Erou_B`, `Erou_C` (adaugi cei doi care lipsesc, toți la `0, 0, 0`, rotire `0, 0, 0`)  
2. În `Jucator.cs`, **scoți** linia `animator = GetComponentInChildren<Animator>();` din `Start()` și o muți într-o metodă nouă. Rezultatul:

```csharp
    void Start()
    {
        controller = GetComponent<CharacterController>();
        GasesteAnimator();
    }

    public void GasesteAnimator()
    {
        animator = GetComponentInChildren<Animator>();
    }
```

3. În `JocManager.cs`, adaugă variabila:

```csharp
    public GameObject[] personaje;
```

4. Adaugă metoda:

```csharp
    public void AlegePersonaj(int index)
    {
        for (int i = 0; i < personaje.Length; i++)
        {
            personaje[i].SetActive(i == index);
        }

        PlayerPrefs.SetInt("Personaj", index);
        jucator.GasesteAnimator();
    }
```

5. La sfârșitul lui `Start()` din `JocManager`, adaugă:

```csharp
        AlegePersonaj(PlayerPrefs.GetInt("Personaj", 0));
```

6. În Inspector, la `JocManager`, **Personaje**: **Size** `3` · `Element 0` = `Erou_A`, `Element 1` = `Erou_B`, `Element 2` = `Erou_C` (din Hierarchy)  
7. În `PanouStart` creezi 3 butoane (**UI → Button - TextMeshPro**): `ButonA`, `ButonB`, `ButonC` (texte **A**, **B**, **C**), la **Pos Y** `-250` și **Pos X** `-250`, `0`, `250`  
8. La fiecare buton, în **On Click**: `JocManager → AlegePersonaj (int)`, iar în câmpul de sub funcție scrii `0`, `1`, respectiv `2`  

*Cum merge:* `i == index` e adevărat doar pentru eroul ales, deci doar el rămâne activ. `PlayerPrefs` ține minte alegerea. `GasesteAnimator` îl anunță pe `Jucator` că eroul activ s-a schimbat.

**Încearcă tu — eroul (15 min)**  
- [ ] Apeși pe **A**, **B**, **C** și eroul se schimbă pe ecran  
- [ ] La Play, aleargă cu eroul ales  
- [ ] Închizi și redeschizi Play: alegerea rămâne  
- [ ] Animațiile de săritură și alunecare merg la toți trei  

### 3) Sunetele de monedă și lovitură — Proiectul 2
Dacă tagul `MonedaBonus` nu e încă în listă, creează-l acum: **Tag → Add Tag…** → `MonedaBonus`. Nu trebuie să pui moneda în joc.

În `Jucator.cs`, adaugă variabilele:

```csharp
    public AudioClip sunetMoneda;
    public AudioClip sunetLovitura;
```

Înlocuiește `OnTriggerEnter` cu:

```csharp
    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Obstacol"))
        {
            inViata = false;
            animator.SetBool("Cazut", true);

            if (sunetLovitura != null)
            {
                AudioSource.PlayClipAtPoint(sunetLovitura, Camera.main.transform.position);
            }

            joc.JocTerminat();
        }

        if (other.CompareTag("Moneda"))
        {
            joc.AdaugaMoneda();

            if (sunetMoneda != null)
            {
                AudioSource.PlayClipAtPoint(sunetMoneda, Camera.main.transform.position);
            }

            Destroy(other.gameObject);
        }

        if (other.tag == "MonedaBonus")
        {
            joc.AdaugaMonedaBonus();

            if (sunetMoneda != null)
            {
                AudioSource.PlayClipAtPoint(sunetMoneda, Camera.main.transform.position);
            }

            Destroy(other.gameObject);
        }
    }
```

În Inspector, la `Jucator`: **Sunet Moneda** ← `moneda`, **Sunet Lovitura** ← `lovitura` (din pachet). `CompareTag("MonedaBonus")` aruncă eroare dacă tagul lipsește din proiect. De aceea verificăm `other.tag`, care nu aruncă dacă tagul nu e creat. Tot creezi tagul `MonedaBonus`, chiar dacă n-ai făcut bonusul din L8.

*Cum merge:* `!= null` înseamnă „nu e gol”, deci jocul nu dă eroare dacă ai uitat un sunet. Sunetul se redă **la camera**, nu la monedă, ca să se audă tare: un sunet 3D de la `8 m` ar fi foarte slab.

**Încearcă tu — sunete (10 min)**  
- [ ] Fiecare monedă sună  
- [ ] Lovitura are alt sunet  
- [ ] Nu apar erori când nu ai sunet pus într-un slot  

### 4) Muzica *(Complet)*
1. Selectezi **Main Camera** → **Add Component → Audio Source**  
2. **AudioClip** ← `muzica` · bifezi **Play On Awake** și **Loop** · **Volume** `0.4`  
3. Play: muzica merge și în meniu, și în joc  

**Încearcă tu — muzica (5 min)**  
- [ ] Muzica pornește și se repetă  
- [ ] Nu acoperă sunetele de monedă  

### 5) Aspect: ceață și culori *(Complet)*
1. **Window → Rendering → Lighting** → tabul **Environment**  
2. La **Other Settings** (sau **Fog**): bifezi **Fog** · **Mode** `Linear` · **Start** `50` · **End** `110` · culoarea aproape de cea a cerului  
3. Play: bucățile noi de drum apar „din ceață”, nu din senin  
4. Alegi culorile jocului: drum, decor, monede, fundal. Un singur stil: calde **sau** reci, nu amestecate la întâmplare  

**Încearcă tu — aspect (10 min)**  
- [ ] Nu se vede cum apar bucățile noi de drum  
- [ ] Culorile arată ca un singur joc  

### 6) Construiești programul *(Complet)*
1. **File → Build Profiles** · alegi platforma calculatorului (**Windows** sau **macOS**)  
2. **Scene List**: scena `Joc` bifată  
3. **Build** → un folder nou **`Build_Prenume`**  
4. Aștepți. Deschizi programul din folder  
5. Joci în el: meniul, săgețile, sunetele  

**Încearcă tu — build (10 min)**  
- [ ] Programul pornește fără Unity  
- [ ] Recordul și eroul ales se păstrează în program  
- [ ] Compari jocul din program cu cel din editor: dimensiunea ecranului și lipsa ferestrei Console  

### 7) Verificarea finală *(Complet)*
Programul e construit. Îl verifici singur, pe calculatorul tău, ca și cum l-ai da altcuiva.

| Parte | Ce verifici |
|-------|-------------|
| Demo | meniul, o alergare, Game Over |
| Trei lucruri învățate | De exemplu: gravitația din cod, prefaburi, `PlayerPrefs` |
| O problemă rezolvată | Ce nu mergea și cum ai găsit cauza în **Greșeli frecvente** |
| O îmbunătățire | Ce ai mai adăuga |
| Un lucru care îți place | Ce ți se pare cel mai reușit la jocul tău |

**Încearcă tu — verificarea (15 min)**  
- [ ] Ai jucat programul tău 2 minute, singur  
- [ ] Ai bifat toate cele cinci părți  
- [ ] Jocul pornește, se joacă și se termină fără să fie nevoie de ajutor

---

## De făcut azi — „Alergătorul meu”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Alegerea eroului · sunet de monedă și de lovitură · jocul merge fără erori roșii |
| **Complet (ținta orei)** | Minim + muzică + ceață + Build testat + verificarea finală |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Eroul *(Minim)*
- [ ] 3 eroi · 3 butoane · alegerea salvată  

### Pasul 2 — Sunetele *(Minim)*
- [ ] Moneda și lovitura au sunet · fără erori  

**→ Minim când:** alegi un erou, aduni o monedă, auzi sunetul, lovești, auzi alt sunet și vezi Game Over.

### Pasul 3 — Finisarea *(Complet)*
- [ ] Muzică · ceață · Build · verificarea finală  

**Gata Complet când:** joci programul tău 2 minute, singur, și cele cinci părți ale verificării sunt bifate.

---

## Bonus ★★★ — Provocare: Eroul din cuburi
*Doar dacă ai terminat Complet.*

- [ ] Construiești un al patrulea erou, **`Erou_Cuburi`**, copil al lui `Jucator`, la `0, 0, 0`:

| Obiect | Position | Scale |
|--------|----------|-------|
| `Corp` (cub) | `0, 1.2, 0` | `0.8, 1, 0.4` |
| `Cap` (cub) | `0, 2, 0` | `0.6, 0.6, 0.6` |
| `PivotStang` (gol) | `-0.2, 0.8, 0` | `1, 1, 1` |
| `PiciorStang` (cub, copil al pivotului) | `0, -0.4, 0` | `0.3, 0.8, 0.3` |
| `PivotDrept` (gol) | `0.2, 0.8, 0` | `1, 1, 1` |
| `PiciorDrept` (cub, copil al pivotului) | `0, -0.4, 0` | `0.3, 0.8, 0.3` |

- [ ] Scriptul `Picior`, pus pe **fiecare pivot**:

```csharp
using UnityEngine;

public class Picior : MonoBehaviour
{
    public float viteza = 6f;
    public float unghi = 40f;
    public float faza = 0f;

    void Update()
    {
        float x = Mathf.Sin(Time.time * viteza + faza) * unghi;
        transform.localRotation = Quaternion.Euler(x, 0, 0);
    }
}
```

- [ ] La pivotul stâng `Faza` = `0`, la cel drept `Faza` = `3.14` (picioarele se mișcă în opoziție)  
- [ ] Adaugi o componentă **Animator** goală (fără Controller) pe `Erou_Cuburi`. Vei vedea avertismente galbene la săritură, nu sunt erori  
- [ ] Îl adaugi în `personaje` (Size `4`) și un al patrulea buton **D**  
- [ ] Spui: ce face `Mathf.Sin`? De ce picioarele merg înainte și înapoi?

---

## Greșeli frecvente
1. **Un erou nu se schimbă** — slotul **Personaje** e gol sau ai pus eroii în ordine greșită.  
2. **Mereu eroul A** — butonul **On Click** nu are numărul în câmpul de parametru.  
3. **Animațiile nu merg la al doilea erou** — `Erou_B` nu are **Erou_Animator** pe Animator.  
4. **Sunetele nu se aud** — sloturile `Sunet Moneda` / `Sunet Lovitura` sunt goale sau **Mute Audio** e bifat în fereastra Game.  
5. **Sunetul monedei e foarte slab** — redai sunetul la poziția monedei, nu la `Camera.main`.  
6. **`NullReferenceException` la `Camera.main`** — camera nu are tagul **MainCamera**.  
7. **Build-ul nu pornește** — scena nu e în **Scene List** sau platforma greșită.  
8. **Recordul e 0 în program** — în Build, `PlayerPrefs` începe de la zero; scorul îl bați din nou. E normal.

---

## Recapitulare pe scurt
1. Un joc terminat are: meniu, sunete, Game Over, record, aspect îngrijit  
2. `AudioSource.PlayClipAtPoint` redă un sunet o dată  
3. `!= null` te ferește de erori când lipsește ceva  
4. **Build** face din proiect un program de sine stătător  
5. Un joc terminat se **verifică**: demo, ce ai învățat, ce ai rezolvat, ce ai îmbunătăți

---

## Quiz scurt
- De ce redăm sunetul la poziția camerei?  
- Ce face linia `personaje[i].SetActive(i == index)`?  
- Ce păstrează `PlayerPrefs` între două porniri ale jocului?

---

## Răspunsuri la quiz
- Ca să se audă tare. Un sunet 3D redat la `8 m` de cameră ar fi foarte slab.  
- Activează doar eroul cu numărul ales și dezactivează ceilalți.  
- Numere salvate pe calculator: recordul și alegerea eroului.

---

## Cod final — pentru verificare
*(Folosește-l doar la final, ca să compari un proiect blocat.)*

### `Jucator.cs`
```csharp
using UnityEngine;

public class Jucator : MonoBehaviour
{
    public float vitezaInainte = 8f;
    public float acceleratie = 0.15f;
    public float vitezaMax = 16f;
    public float distantaBanda = 2f;
    public float vitezaSchimbare = 12f;
    public float fortaSaritura = 8f;
    public float gravitatie = -20f;
    public bool inViata = true;
    public JocManager joc;
    public AudioClip sunetMoneda;
    public AudioClip sunetLovitura;

    CharacterController controller;
    Animator animator;
    int banda = 1;
    float vitezaVerticala;
    float timpAlunecare;

    void Start()
    {
        controller = GetComponent<CharacterController>();
        GasesteAnimator();
    }

    public void GasesteAnimator()
    {
        animator = GetComponentInChildren<Animator>();
    }

    void Update()
    {
        if (Time.timeScale == 0f)
        {
            return;
        }

        if (!inViata)
        {
            if (controller.isGrounded && vitezaVerticala < 0)
            {
                vitezaVerticala = -2f;
            }
            vitezaVerticala = vitezaVerticala + gravitatie * Time.deltaTime;
            controller.Move(new Vector3(0, vitezaVerticala * Time.deltaTime, 0));
            return;
        }

        vitezaInainte = Mathf.Min(vitezaInainte + acceleratie * Time.deltaTime, vitezaMax);

        if (Input.GetKeyDown(KeyCode.LeftArrow) && banda > 0)
        {
            banda = banda - 1;
        }
        if (Input.GetKeyDown(KeyCode.RightArrow) && banda < 2)
        {
            banda = banda + 1;
        }

        float xTinta = (banda - 1) * distantaBanda;
        float xNou = Mathf.MoveTowards(transform.position.x, xTinta, vitezaSchimbare * Time.deltaTime);
        float deplasareX = xNou - transform.position.x;

        if (controller.isGrounded && vitezaVerticala < 0)
        {
            vitezaVerticala = -2f;
        }

        if (controller.isGrounded && Input.GetKeyDown(KeyCode.UpArrow))
        {
            vitezaVerticala = fortaSaritura;
            animator.SetTrigger("Sari");
        }

        vitezaVerticala = vitezaVerticala + gravitatie * Time.deltaTime;

        if (Input.GetKeyDown(KeyCode.DownArrow) && controller.isGrounded && timpAlunecare <= 0)
        {
            timpAlunecare = 0.8f;
            controller.height = 1f;
            controller.center = new Vector3(0, 0.5f, 0);
            animator.SetTrigger("Aluneca");
        }

        if (timpAlunecare > 0)
        {
            timpAlunecare = timpAlunecare - Time.deltaTime;
            if (timpAlunecare <= 0)
            {
                controller.height = 2f;
                controller.center = new Vector3(0, 1f, 0);
            }
        }

        controller.Move(new Vector3(deplasareX, vitezaVerticala * Time.deltaTime, vitezaInainte * Time.deltaTime));
    }

    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Obstacol"))
        {
            inViata = false;
            animator.SetBool("Cazut", true);

            if (sunetLovitura != null)
            {
                AudioSource.PlayClipAtPoint(sunetLovitura, Camera.main.transform.position);
            }

            joc.JocTerminat();
        }

        if (other.CompareTag("Moneda"))
        {
            joc.AdaugaMoneda();

            if (sunetMoneda != null)
            {
                AudioSource.PlayClipAtPoint(sunetMoneda, Camera.main.transform.position);
            }

            Destroy(other.gameObject);
        }

        if (other.tag == "MonedaBonus")
        {
            joc.AdaugaMonedaBonus();

            if (sunetMoneda != null)
            {
                AudioSource.PlayClipAtPoint(sunetMoneda, Camera.main.transform.position);
            }

            Destroy(other.gameObject);
        }
    }
}
```

### `CameraUrmareste.cs`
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

### `JocManager.cs`
```csharp
using UnityEngine;
using UnityEngine.SceneManagement;
using TMPro;

public class JocManager : MonoBehaviour
{
    public Jucator jucator;
    public TextMeshProUGUI textScor;
    public TextMeshProUGUI textMonede;
    public TextMeshProUGUI textViteza;
    public GameObject panouStart;
    public GameObject panouGameOver;
    public TextMeshProUGUI textRecordStart;
    public TextMeshProUGUI textScorFinal;
    public TextMeshProUGUI textRecord;
    public GameObject[] personaje;
    public GameObject monedaBonus;
    public float timpAparitie = 20f;
    public float timpViata = 8f;
    public float distantaInFata = 25f;

    int monede;
    int bonusPuncte;
    float timpJoc;
    bool bonusAparut;

    void Start()
    {
        Time.timeScale = 0f;
        panouStart.SetActive(true);
        panouGameOver.SetActive(false);
        textRecordStart.text = "Record: " + PlayerPrefs.GetInt("Record", 0);
        AlegePersonaj(PlayerPrefs.GetInt("Personaj", 0));
    }

    void Update()
    {
        if (!jucator.inViata)
        {
            return;
        }

        textScor.text = "Scor: " + CalculeazaScor();
        textMonede.text = "Monede: " + monede;
        textViteza.text = "Viteză: " + Mathf.RoundToInt(jucator.vitezaInainte);

        if (monedaBonus != null && !bonusAparut)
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
    }

    public void Porneste()
    {
        Time.timeScale = 1f;
        panouStart.SetActive(false);
    }

    public void AlegePersonaj(int index)
    {
        for (int i = 0; i < personaje.Length; i++)
        {
            personaje[i].SetActive(i == index);
        }

        PlayerPrefs.SetInt("Personaj", index);
        jucator.GasesteAnimator();
    }

    public void AdaugaMoneda()
    {
        monede = monede + 1;
    }

    public void AdaugaMonedaBonus()
    {
        bonusPuncte = bonusPuncte + 50;
    }

    public void JocTerminat()
    {
        int scor = CalculeazaScor();
        int record = PlayerPrefs.GetInt("Record", 0);

        if (scor > record)
        {
            record = scor;
            PlayerPrefs.SetInt("Record", record);
        }

        textScorFinal.text = "Scor: " + scor;
        textRecord.text = "Record: " + record;
        panouGameOver.SetActive(true);
    }

    public void JoacaDinNou()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
    }

    int CalculeazaScor()
    {
        return monede * 10 + (int)jucator.transform.position.z + bonusPuncte;
    }
}
```

### `GeneratorDrum.cs`
```csharp
using System.Collections.Generic;
using UnityEngine;

public class GeneratorDrum : MonoBehaviour
{
    public Transform jucator;
    public GameObject[] segmente;
    public float lungimeSegment = 30f;
    public int segmenteInFata = 4;
    public float distantaStergere = 50f;

    List<GameObject> segmenteActive = new List<GameObject>();
    float urmatorulZ = 0f;

    void Start()
    {
        for (int i = 0; i < segmenteInFata; i++)
        {
            AdaugaSegment();
        }
    }

    void Update()
    {
        float inceputPrimul = urmatorulZ - segmenteActive.Count * lungimeSegment;

        if (jucator.position.z > inceputPrimul + distantaStergere)
        {
            Destroy(segmenteActive[0]);
            segmenteActive.RemoveAt(0);
            AdaugaSegment();
        }
    }

    void AdaugaSegment()
    {
        GameObject model = segmente[0];

        if (urmatorulZ > 0)
        {
            model = segmente[Random.Range(1, segmente.Length)];
        }

        GameObject nou = Instantiate(model, new Vector3(0, 0, urmatorulZ), Quaternion.identity);
        segmenteActive.Add(nou);
        urmatorulZ = urmatorulZ + lungimeSegment;
    }
}
```

### `Roteste.cs` (pe `Moneda`)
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

---

## Insigna
Ai terminat **Alergătorul pe pistă**. Primești insigna **Unity Runner**.

---

## Temă
Opțional: acasă deschizi din nou programul (`Build_Prenume`) și mai joci două minute. Verifici că meniul, sunetele și recordul merg și în afara Unity.

---

## Ce urmează — Modulul 2
Felicitări! La **Modulul 2** construim ceva complet diferit.
