# LECȚIA 4 — Săritura și alunecarea
### Gravitația din cod și animațiile pornite din script
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi eroul învață două mișcări: **sare** peste ce e jos și **alunecă** pe sub ce e sus. Scrii singur **gravitația**, calculezi cât de sus sare și pornești animațiile din cod.  
> Proiect: `Alergator_Prenume` (continuăm de la L3)

---

## Ce facem azi
La finalul orei eroul sare cu **săgeata sus** și alunecă cu **săgeata jos**, iar animațiile potrivite pornesc singure. Scrii singur gravitația, calculezi cât de sus sare și pornești animațiile din cod. În L5 apar obstacolele: cele joase se sar, cele de sus se alunecă. Azi nu avem încă obstacole sau scor. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici cele trei benzi din L3 |
| 10–25 | Fizica săriturii: viteză, gravitație, înălțime calculată |
| 25–55 | **Proiectul 1** · săritura și animația `Sari` |
| 55–80 | **Proiectul 2** · alunecarea cu timer și animația `Aluneca` |
| 80–100 | Cuburile de măsurat · reglăm forța și gravitația |
| 100–110 | Trei runde pe calculatorul tău · **Bonus ★★★** |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`vitezaVerticala`** | Cât de repede urcă sau coboară eroul | `8` = urcă, `-2` = apasă pe sol |
| **`isGrounded`** | Adevărat dacă stai pe pământ | `controller.isGrounded` |
| **gravitație** | O valoare negativă adunată în fiecare imagine | `-20` |
| **`Animator.SetTrigger`** | Pornește o animație | `animator.SetTrigger("Sari")` |
| **timer** | Un număr care scade până la zero | `timpAlunecare` |
| **`GetComponentInChildren`** | Ia componenta unui obiect copil | `Animator` din erou |

---

## Schița — o săritură

```
înălțime
   ▲
1.6 │         ● apex (după 0,4 s)
    │       ●   ●
    │     ●       ●
    │   ●           ●
  0 └─●───────────────●───▶ timp
    sare 0 s       aterizează 0,8 s
    vitezaVerticala = 8   →  0  →  -8
```

Cu `fortaSaritura = 8` și `gravitatie = -20`:
- timp până sus: `8 ÷ 20 = 0,4 s`  
- înălțime: `8 × 8 ÷ (2 × 20) = 1,6 m`  
- timp în aer: `0,8 s` · la viteza `8` înainte: `0,8 × 8 = 6,4 m` parcurși

---

## Pas cu pas

### 1) Gravitația din cod
Un obiect cade tot mai repede. Noi ținem minte viteza lui în `vitezaVerticala`. În fiecare imagine îi **scădem puțin**:

```csharp
vitezaVerticala = vitezaVerticala + gravitatie * Time.deltaTime;
```

Cu `gravitatie = -20`, după o secundă viteza ar fi `-20`. Pe sol nu vrem să crească la nesfârșit, deci o resetăm la un număr mic negativ, `-2`, care ține eroul lipit de drum.

**Încearcă tu — calcul (4 min)**  
- [ ] Calculezi înălțimea pentru `fortaSaritura = 10` și `gravitatie = -20` (formula: `forța² ÷ (2 × |gravitația|)`)  
- [ ] Calculezi cu Calculatorul ce s-ar întâmpla cu `gravitatie = -5`  

### 2) Săritura — Proiectul 1
În `Jucator`, la început adaugă variabilele și animatorul:

```csharp
    public float fortaSaritura = 8f;
    public float gravitatie = -20f;

    CharacterController controller;
    Animator animator;
    int banda = 1;
    float vitezaVerticala;
```

În `Start()` adaugă sub linia cu `controller`:

```csharp
        animator = GetComponentInChildren<Animator>();
```

În `Update()`, **înainte** de `controller.Move`, adaugă:

```csharp
        // pe sol: ținem eroul lipit de drum
        if (controller.isGrounded && vitezaVerticala < 0)
        {
            vitezaVerticala = -2f;
        }

        // săritura: doar de pe sol
        if (controller.isGrounded && Input.GetKeyDown(KeyCode.UpArrow))
        {
            vitezaVerticala = fortaSaritura;
            animator.SetTrigger("Sari");
        }

        vitezaVerticala = vitezaVerticala + gravitatie * Time.deltaTime;
```

Și schimbă `Move` să includă mișcarea pe verticală:

```csharp
        controller.Move(new Vector3(deplasareX, vitezaVerticala * Time.deltaTime, vitezaInainte * Time.deltaTime));
```

Play: **săgeata sus** → eroul sare și aterizează. În aer, săgeata sus nu mai face nimic.

*Cum merge:*
- `isGrounded` e adevărat când controllerul atinge drumul.  
- La săritură, `vitezaVerticala` devine `8` (în sus). Gravitația o scade în fiecare imagine, până devine negativă și eroul cade.  
- `SetTrigger("Sari")` pornește animația. Numele trebuie să fie **identic** cu parametrul din Animator.

**Încearcă tu — săritura (10 min)**  
- [ ] Eroul sare la **săgeata sus** și aterizează pe drum  
- [ ] În aer nu poți sări a doua oară  
- [ ] Animația de săritură se vede  
- [ ] Schimbi `fortaSaritura` la `5` și `11` și vezi diferența  

### 3) Alunecarea — Proiectul 2
Eroul se face **mai mic** (capsula controllerului scade de la 2 la 1) pentru `0,8` secunde. Cu un timer.

Adaugă variabila (lângă `vitezaVerticala`):

```csharp
    float timpAlunecare;
```

În `Update()`, tot înainte de `Move`, adaugă:

```csharp
        // alunecarea: doar de pe sol, doar dacă nu alunecăm deja
        if (Input.GetKeyDown(KeyCode.DownArrow) && controller.isGrounded && timpAlunecare <= 0)
        {
            timpAlunecare = 0.8f;
            controller.height = 1f;
            controller.center = new Vector3(0, 0.5f, 0);
            animator.SetTrigger("Aluneca");
        }

        // timerul scade; când ajunge la zero, eroul se ridică
        if (timpAlunecare > 0)
        {
            timpAlunecare = timpAlunecare - Time.deltaTime;
            if (timpAlunecare <= 0)
            {
                controller.height = 2f;
                controller.center = new Vector3(0, 1f, 0);
            }
        }
```

Play: **săgeata jos** → eroul alunecă, capsula verde se micșorează 0,8 secunde, apoi revine.

*Cum merge:* `timpAlunecare` pornește de la `0,8` și scade cu `Time.deltaTime` în fiecare imagine. Când ajunge la `0`, readucem capsula la `height = 2`. `center` se schimbă odată cu înălțimea, ca picioarele să rămână la sol.

**Încearcă tu — alunecare (10 min)**  
- [ ] Capsula se micșorează la jumătate la **săgeata jos**  
- [ ] Revine singură după 0,8 s  
- [ ] Nu poți aluneca în timpul săriturii  
- [ ] Animația `Aluneca` pornește  

### 4) Cuburile de măsurat *(Complet)*
Trei cuburi lângă drum ca să vezi **cât de sus** sare eroul:

| Cub | Position | Scale |
|-----|----------|-------|
| `Masura1` | `-4, 0.5, 10` | `1, 1, 1` |
| `Masura2` | `-4, 0.75, 14` | `1, 1.5, 1` |
| `Masura3` | `-4, 1, 18` | `1, 2, 1` |

Colorezi-le (verde, galben, roșu). Pune-le într-un obiect gol `Masuratori`.

Rulează eroul pe banda din stânga, **pe lângă ele** (stau lângă drum, nu pe el), și compari de lângă: sare mai sus de verde (`1 m`)? de galben (`1,5 m`)? De roșu (`2 m`) nu, pentru că săritura e de `1,6 m`.

**Încearcă tu — măsurători (8 min)**  
- [ ] Vezi că săritura depășește cubul verde și pe cel galben  
- [ ] Verifici în Game de ce nu depășește cubul roșu  
- [ ] Calculezi cu aplicația **Calculator** ce `fortaSaritura` ai nevoie ca să treci peste cubul roșu: radical din `2 × 20 × 2`, adică aproximativ `9`. Apoi pui `9` în Inspector și verifici la Play  

### 5) Reglaje *(Complet)*
Încerci trei perechi de valori. Pentru fiecare, calculezi înălțimea cu aplicația **Calculator**, după formula `forța × forța ÷ (2 × gravitația fără minus)`, apoi verifici săritura la Play.

| `fortaSaritura` | `gravitatie` | Cum se simte săritura | Înălțime |
|-----------------|--------------|------------------------|----------|
| `8` | `-20` | normală | `1,6 m` |
| `8` | `-10` | plutește | o calculezi tu |
| `12` | `-30` | rapidă, sus | o calculezi tu |

La final pui înapoi `8` și `-20`. Obstacolele din L5 și L8 se bazează pe aceste valori.

### 6) Trei runde *(Complet)*
Joci pe calculatorul tău:

| Runda | Ce faci |
|-------|---------|
| 1 | Sari de 5 ori la rând, pe trei benzi |
| 2 | Aluneci de 5 ori la rând |
| 3 | Alternezi: sari, apoi aluneci, apoi sari |

După fiecare rundă verifici dacă a mers.

Dacă o mișcare nu merge, te uiți la **Greșeli frecvente** și încerci din nou.

---

## De făcut azi — „Sări și alunecă”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Săritură cu gravitație, doar de pe sol, cu animație · alunecare 0,8 s cu animație · **0 erori** |
| **Complet (ținta orei)** | Minim + cele trei cuburi de măsurat + cele două înălțimi calculate cu Calculatorul |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Săritura *(Minim)*
- [ ] Variabilele noi · `isGrounded` · `SetTrigger("Sari")`  
- [ ] Play: sari și aterizezi  

### Pasul 2 — Alunecarea *(Minim)*
- [ ] `timpAlunecare` · capsula mică · `SetTrigger("Aluneca")`  
- [ ] Play: alunecă 0,8 s și se ridică  

### Pasul 3 — Măsurători *(Complet)*
- [ ] Trei cuburi · două înălțimi calculate · valorile `8` și `-20` puse înapoi · scena salvată  

**→ Minim când:** poți sări și aluneca pe toate cele trei benzi fără erori roșii.  
**Gata Complet când:** uitându-te la cuburi, vezi cât de sus sare eroul și de ce nu trece de cubul roșu.

---

## Bonus ★★★ — Provocare: Săritura dublă
*Doar dacă ai terminat Complet.*

- [ ] Adaugi `int sarituriRamase` și `public int sarituriMaxime = 2`  
- [ ] Când `isGrounded`, `sarituriRamase = sarituriMaxime`  
- [ ] Săritura merge dacă `sarituriRamase > 0`, iar după fiecare săritură `sarituriRamase` scade cu 1  
- [ ] Testezi: sari în aer a doua oară  
- [ ] Gândește-te: obstacolele din L5 mai sunt corecte cu săritura dublă?

---

## Greșeli frecvente
1. **Săritura în aer** — ai uitat `controller.isGrounded &&` la `if`.  
2. **Eroul nu cade înapoi** — ai uitat `vitezaVerticala + gravitatie * Time.deltaTime`.  
3. **Eroul tremură pe sol** — nu ai linia cu `-2f` când `isGrounded`.  
4. **`NullReferenceException` la `animator`** — eroul copil e dezactivat sau nu are Animator. Verifici că un erou e **activ** sub `Jucator`.  
5. **Animația nu pornește** — numele din `SetTrigger("Sari")` nu e identic cu cel din Animator (litere mari, mici).  
6. **Eroul rămâne mic** — timerul nu ajunge la `0` (`timpAlunecare` nu scade) sau ai uitat să readuci `height`.  
7. **Se alunecă în aer** — ai uitat `controller.isGrounded &&` la alunecare.

---

## Recapitulare pe scurt
1. `vitezaVerticala` + `gravitatie * Time.deltaTime` face eroul să cadă  
2. Pe sol (`isGrounded`) ținem viteza la `-2`  
3. Săritura = `vitezaVerticala = fortaSaritura`, doar de pe sol  
4. Un **timer** scade cu `Time.deltaTime` până la `0`  
5. `SetTrigger` pornește animațiile din cod

---

## Quiz scurt
- De ce setăm `vitezaVerticala` la `-2` pe sol?  
- Cât sare eroul cu `fortaSaritura = 8` și `gravitatie = -20`?  
- De ce alunecarea e permisă doar când `isGrounded`?

---

## Răspunsuri la quiz
- Ca eroul să rămână lipit de drum și `isGrounded` să fie adevărat în fiecare imagine.  
- `8 × 8 ÷ (2 × 20) = 1,6 m`.  
- Ca să nu poți aluneca în aer, pentru că ar însemna o a doua mișcare deodată cu săritura.  
- Calculele din lecție: pentru `fortaSaritura = 10` și `gravitatie = -20`: `100 ÷ 40 = 2,5 m`. Cu `gravitatie = -5`, săritura ar fi de `64 ÷ 10 = 6,4 m` și eroul ar pluti. Tabelul de reglaje: `8` și `-10` dau `3,2 m`; `12` și `-30` dau `2,4 m`.

---

## Cod de verificat — `Jucator` la sfârșitul lecției 4
*(Folosește-l doar la final, ca să compari.)*

```csharp
using UnityEngine;

public class Jucator : MonoBehaviour
{
    public float vitezaInainte = 8f;
    public float distantaBanda = 2f;
    public float vitezaSchimbare = 12f;
    public float fortaSaritura = 8f;
    public float gravitatie = -20f;

    CharacterController controller;
    Animator animator;
    int banda = 1;
    float vitezaVerticala;
    float timpAlunecare;

    void Start()
    {
        controller = GetComponent<CharacterController>();
        animator = GetComponentInChildren<Animator>();
    }

    void Update()
    {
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
}
```

---

## Temă
Opțional: acasă calculezi cu Calculatorul, după formula `forța × forța ÷ (2 × gravitația fără minus)`, cât ar sări eroul pe Lună, unde gravitația e de șase ori mai mică (`-20 ÷ 6`, aproximativ `-3,3`), cu aceeași forță de `8`.

---

## Ce urmează — Lecția 5
Punem **obstacole** pe drum.
