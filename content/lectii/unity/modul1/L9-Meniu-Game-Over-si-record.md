# LECȚIA 9 — Meniu, Game Over și record
### Începutul, sfârșitul și memoria jocului
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Până acum jocul pornea imediat și, după o lovitură, apăsai **R**. Azi îi dai o față de joc adevărat: un **ecran de start**, un **ecran Game Over** cu butonul **Joacă din nou** și un **record** pe care jocul îl ține minte chiar dacă îl închizi.  
> Proiect: `Alergator_Prenume` (continuăm de la L8)

---

## Ce facem azi
La finalul orei jocul începe cu un ecran de start, se termină cu Game Over și afișează **recordul** salvat. Jocul tău devine unul pe care îl poți da altcuiva: un prieten știe să apese un buton, nu tasta **R**. Azi nu avem încă sunete, muzică sau alegerea personajului. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici viteza din L8 · moneda bonus, dacă ai făcut-o |
| 10–25 | Cele trei stări ale jocului · `Time.timeScale` · `PlayerPrefs` |
| 25–55 | **Proiectul 1** · ecranul Game Over și butonul |
| 55–85 | **Proiectul 2** · ecranul Start |
| 85–100 | Recordul salvat · teste |
| 100–110 | Aspect, culori · **Bonus ★★★** pentru cine termină devreme |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Panel** | Dreptunghi pe ecran, pentru un meniu | **UI → Panel** |
| **Button** | Buton care cheamă o metodă | **UI → Button - TextMeshPro** |
| **`SetActive`** | Arată sau ascunde un obiect | `panouStart.SetActive(false)` |
| **`Time.timeScale`** | Viteza timpului: `0` = oprit, `1` = normal | `Time.timeScale = 0f;` |
| **`PlayerPrefs`** | Memoria jocului, rămâne după închidere | `PlayerPrefs.SetInt("Record", 120)` |
| **`GetInt`** | Citește un număr din memorie | `PlayerPrefs.GetInt("Record", 0)` |
| **On Click** | Ce metodă cheamă butonul | `JocManager → Porneste()` |

---

## Schița — cele trei stări

```
        ┌─────────┐   apeși START      ┌─────────┐   lovești     ┌─────────────┐
        │  START  │ ─────────────────▶ │  JOCUL  │ ────────────▶ │  GAME OVER  │
        │ timp 0  │                    │ timp 1  │               │ scor+record │
        └─────────┘                    └─────────┘               └──────┬──────┘
             ▲                                                          │
             └────────────── Joacă din nou (reîncarcă scena) ◀──────────┘
```

---

## Pas cu pas

### 1) Ideea
Jocul are trei stări: **start** (timpul stă), **joc** (timpul merge), **Game Over** (eroul a lovit). Fiecare stare are un panou. Arătăm sau ascundem panourile cu `SetActive`.

**Încearcă tu — stări (3 min)**  
- [ ] Te uiți la schiță și verifici ce panou se vede în fiecare stare  

### 2) Panoul Game Over — Proiectul 1
1. Click dreapta pe **Canvas** → **UI → Panel** · numele **`PanouGameOver`**. În **Image**, culoarea neagră cu **A** (alpha) `200`  
2. În el adaugi (click dreapta pe panou → **UI → Text - TextMeshPro**), toate cu ancora la **centru**:

| Nume | Text | Pos Y | Font Size |
|------|------|-------|-----------|
| `TextGameOver` | `GAME OVER` | `250` | `120` |
| `TextScorFinal` | `Scor: 0` | `100` | `70` |
| `TextRecord` | `Record: 0` | `0` | `70` |

3. Tot în panou: **UI → Button - TextMeshPro** · numele **`ButonDinNou`** · textul din el: `Joacă din nou` · **Pos Y** `-150` · **Width** `600`, **Height** `120`  
4. Alinierea textelor: **Center**  

**Încearcă tu — panoul (10 min)**  
- [ ] Panoul acoperă ecranul cu un negru transparent  
- [ ] Textele și butonul sunt centrate  

### 3) `JocManager` — Game Over
Înlocuiește tot `JocManager.cs` cu:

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
    public GameObject panouGameOver;
    public TextMeshProUGUI textScorFinal;
    public TextMeshProUGUI textRecord;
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
        panouGameOver.SetActive(false);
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
        textScorFinal.text = "Scor: " + scor;
        textRecord.text = "Record: " + scor;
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

În Inspector, la `JocManager`, conectezi: **Panou Game Over**, **Text Scor Final**, **Text Record** (din panou). Dacă ai făcut Bonusul din L8, tragi din nou `Moneda_Bonus` în slotul **Moneda Bonus**. Dacă nu, lași slotul gol: jocul merge fără moneda bonus.

*Deocamdată „Record” arată chiar scorul de acum. Recordul adevărat îl facem la pasul 6.*

*Cum merge:* `JocTerminat()` arată panoul și scrie scorul. `JoacaDinNou()` reîncarcă scena, adică jocul de la zero. În `Update`, `return` oprește actualizarea textelor când eroul a căzut, deci scorul rămâne înghețat.

### 4) Butonul și lovitura
1. Alege `ButonDinNou`. În **Button → On Click ()** apasă **+** · tragi obiectul **`JocManager`** în slot · din meniul **No Function** alegi **JocManager → JoacaDinNou()**  
2. În `Jucator.cs`, la `OnTriggerEnter`, în ramura `Obstacol`, adaugă după `Debug.Log`:

```csharp
            joc.JocTerminat();
```

3. Din `Update()` șterge doar `if (Input.GetKeyDown(KeyCode.R)) { ... }`. Lași gravitația și `return`. Ștergi și `using UnityEngine.SceneManagement;` de sus, nu mai e nevoie de ea  

Play: lovești un obstacol → apare **GAME OVER** cu scorul. Apeși **Joacă din nou** și începi de la zero.

**Încearcă tu — Game Over (10 min)**  
- [ ] Panoul apare **doar** după lovitură  
- [ ] Scorul final e cel de la momentul loviturii  
- [ ] **Joacă din nou** reîncepe jocul  
- [ ] Nu ai erori roșii  

### 5) Panoul Start — Proiectul 2
1. **UI → Panel** în Canvas · numele **`PanouStart`** · aceeași culoare ca la Game Over  
2. Textele (centrate):

| Nume | Text | Pos Y | Font Size |
|------|------|-------|-----------|
| `TitluJoc` | `ALERGĂTORUL` | `250` | `120` |
| `TextRecordStart` | `Record: 0` | `60` | `70` |

3. Buton `ButonStart` · textul `START` · **Pos Y** `-120` · **Width** `500`, **Height** `120`  

În `JocManager.cs`, adaugă variabilele:

```csharp
    public GameObject panouStart;
    public TextMeshProUGUI textRecordStart;
```

Schimbă `Start()` în:

```csharp
    void Start()
    {
        Time.timeScale = 0f;
        panouStart.SetActive(true);
        panouGameOver.SetActive(false);
    }
```

Adaugă metoda:

```csharp
    public void Porneste()
    {
        Time.timeScale = 1f;
        panouStart.SetActive(false);
    }
```

La `ButonStart`, în **On Click** pui **JocManager → Porneste()**. Conectezi în Inspector **Panou Start** și **Text Record Start**.

În `Jucator.cs`, la începutul lui `Update()`, **primul lucru**:

```csharp
        if (Time.timeScale == 0f)
        {
            return;
        }
```

*Cum merge:* `Time.timeScale = 0` oprește timpul jocului (monedele nu se mai învârt, eroul stă). Butoanele funcționează oricum. Linia din `Jucator` împiedică tastele să schimbe banda cât timp meniul e deschis.

**Încearcă tu — Start (10 min)**  
- [ ] Jocul pornește cu ecranul **ALERGĂTORUL** și eroul stă pe loc  
- [ ] La **START** panoul dispare și jocul merge  
- [ ] Săgețile nu fac nimic cât timp meniul e pe ecran  

### 6) Recordul salvat
Recordul trebuie să rămână și după ce închizi jocul. Folosim **`PlayerPrefs`**.

În `JocManager.Start()`, adaugă:

```csharp
        textRecordStart.text = "Record: " + PlayerPrefs.GetInt("Record", 0);
```

Înlocuiește `JocTerminat()` cu:

```csharp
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
```

Play: joci, obții un scor, lovești. La **Joacă din nou**, pe ecranul Start apare recordul. Oprești Play, îl pornești din nou: recordul e **încă acolo**.

*Cum merge:* `GetInt("Record", 0)` citește numărul salvat. Al doilea număr (`0`) e valoarea dacă nu există încă niciun record. Dacă scorul nou e mai mare, `SetInt` îl scrie în memoria calculatorului.

**Încearcă tu — record (10 min)**  
- [ ] Recordul crește doar când bați recordul  
- [ ] La un scor mai mic recordul rămâne același  
- [ ] Recordul se păstrează după Stop și Play  

### 7) Aspect *(Complet)*
- [ ] Culorile textelor se citesc pe fundal  
- [ ] Verifici în Game aspectele **16:9**, **16:10** și **Free Aspect**: textele rămân în ecran  
- [ ] Butoanele sunt destul de mari ca să le nimerești

---

## De făcut azi — „Meniul meu”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Panou **Game Over** cu scor și **Joacă din nou** · panou **Start** · record salvat cu `PlayerPrefs` · `JocTerminat`, `JoacaDinNou` și `Porneste` · **0 erori** |
| **Complet (ținta orei)** | Minim + aspect: culori, texte în ecran, butoane ușor de nimerit |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Game Over *(Minim)*
- [ ] `PanouGameOver` · sloturi · buton cu **On Click**  

### Pasul 2 — Lovitura *(Minim)*
- [ ] `joc.JocTerminat()` în `Jucator` · doar `if`-ul tastei **R** scos  

### Pasul 3 — Start și record *(Minim)*
- [ ] `PanouStart` · `Time.timeScale` · `PlayerPrefs`  

**→ Minim când:** apeși **START**, lovești, vezi **GAME OVER**, apeși **Joacă din nou**, iar recordul rămâne după Stop și Play.

### Pasul 4 — Aspect *(Complet)*
- [ ] Culori · texte în ecran · butoane ușor de nimerit · salvat  

**Gata Complet când:** în Game, textele rămân în ecran la **16:9**, **16:10** și **Free Aspect**.

---

## Bonus ★★★ — Provocare: Șterge recordul
*Doar dacă ai terminat Complet.*

- [ ] Pe `PanouStart`, un al doilea buton: **Șterge recordul**  
- [ ] Metodă nouă în `JocManager`: `public void StergeRecord()` cu `PlayerPrefs.DeleteKey("Record");` și `textRecordStart.text = "Record: 0";`  
- [ ] Îl conectezi la buton în **On Click**  
- [ ] Gândește-te: e bine ca un copil mic să poată șterge recordul din greșeală? Ce ai schimba (o confirmare, un buton mic)?

---

## Greșeli frecvente
1. **Butonul nu face nimic** — lipsește intrarea din **On Click**, ai ales obiectul greșit sau metoda nu e `public`.  
2. **Metoda nu apare în lista butonului** — nu e `public` sau are mai mulți parametri (butonul poate trimite cel mult unul).  
3. **`NullReferenceException` la `panouGameOver`** — slot gol. Verifici toate sloturile din `JocManager`.  
4. **Jocul rămâne înghețat după „Joacă din nou”** — `Time.timeScale` e încă `0`; la început `Start()` îl pune la `0`, iar **START** îl readuce la `1`.  
5. **Scena nu se reîncarcă** — nu e în **Build Profiles → Scene List**.  
6. **Recordul nu se salvează** — scorul nu e mai mare decât recordul, sau ai scris cheia diferit (`"Record"` și `"record"` sunt două chei).  
7. **Panourile acoperă butonul** — **PanouStart** e peste **PanouGameOver** sau invers. Doar unul e activ la un moment dat.  
8. **Textele ies din ecran la alt aspect** — ancora nu e pusă la centru.  
9. **Moneda bonus nu mai apare după ce ai înlocuit `JocManager`** — slotul **Moneda Bonus** e gol. Tragi din nou prefabul `Moneda_Bonus`.

---

## Recapitulare pe scurt
1. Jocul are 3 stări: **start**, **joc**, **Game Over**  
2. `SetActive` arată sau ascunde un panou  
3. `Time.timeScale = 0` oprește timpul, `1` îl pornește  
4. Un buton cheamă o metodă **`public`** din **On Click**  
5. `PlayerPrefs` ține minte numerele după închiderea jocului

---

## Quiz scurt
- Ce face `Time.timeScale = 0f`?  
- De ce metoda chemată de un buton trebuie să fie `public`?  
- Ce înseamnă al doilea număr din `PlayerPrefs.GetInt("Record", 0)`?

---

## Răspunsuri la quiz
- Oprește timpul din joc: nimic nu se mai mișcă, dar butoanele merg.  
- Ca să o poată vedea și apela alt obiect (butonul), nu doar scriptul ei.  
- Valoarea de folosit dacă nu există încă un record salvat.

---

## Temă
Opțional: acasă mai joci câteva runde și verifici că recordul de pe ecranul Start rămâne cel mai mare scor.

---

## Ce urmează — Lecția 10
Adăugăm **sunete**, **alegerea personajului** și prezentăm proiectul.
