# LECȚIA 7 — Drumul fără sfârșit
### Bucăți de drum care apar în față și dispar în spate
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Până acum drumul avea **200 de metri** și se termina. Azi îl transformi într-un drum **fără sfârșit**: faci bucăți de drum (prefaburi), iar un script nou lipește bucăți **aleatorii** în fața eroului și le șterge pe cele rămase în urmă.  
> Proiect: `Alergator_Prenume` (continuăm de la L6)

---

## Ce facem azi
La finalul orei poți alerga cât vrei, iar drumul nu se termină: în Hierarchy nu sunt niciodată mai mult de **4 bucăți** în același timp. Faci bucăți de drum (prefaburi), iar un script lipește bucăți aleatorii în fața eroului și le șterge pe cele rămase în urmă. Așa lumea se reciclează, iar jucătorul nu observă. Azi nu avem încă meniu sau dificultate crescândă. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici scorul și monedele din L6 |
| 10–25 | Ideea: bucăți de 30 de metri · listă, aleatoriu, `Instantiate`, `Destroy` |
| 25–60 | **Proiectul 1** · cele patru bucăți de drum (prefaburi) |
| 60–90 | **Proiectul 2** · scriptul `GeneratorDrum` |
| 90–110 | Curățenie, teste de 60 s · **Bonus ★★★** pentru cine termină devreme |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **`GameObject[]`** | Un șir de obiecte (tablou) | `segmente[0]` |
| **`List<GameObject>`** | Listă care crește și scade | `segmenteActive.Add(nou)` |
| **`for`** | Repetă de un număr de ori | `for (int i = 0; i < 4; i++)` |
| **`Random.Range`** | Număr la întâmplare | `Random.Range(1, 4)` → `1`, `2` sau `3` |
| **`Instantiate`** | Face o copie a unui prefab | `Instantiate(model, poz, rot)` |
| **`Destroy`** | Șterge un obiect | `Destroy(segmenteActive[0])` |
| **prefab în editor** | Dublu-clic pe prefab îl deschide | adaugi copii în el |

---

## Schița — drumul care se reciclează

```
   în spate (se șterge)        eroul         în față (se adaugă)
┌────────┐┌────────┐┌────────┐┌────────┐┌────────┐
│ seg 0  ││ seg 1  ││ seg 2  ││ seg 3  ││ seg 4  │   ──▶ z
│ 0–30   ││ 30–60  ││ 60–90  ││ 90–120 ││ 120–150│
└────────┘└────────┘└────────┘└────────┘└────────┘
 ▲ eroul a trecut de        ▲ eroul                    ▲ apare nou
 start + 50 → Destroy
```

---

## Pas cu pas

### 1) Bucata de drum, ca idee
O bucată e un prefab de **30 de metri**: drum, linii și decor, plus obstacole sau monede puse în locuri știute. Punctul ei de plecare (originea) e la **începutul** bucății, la `z = 0`. Ca să se lipească una de alta, generatorul le pune la `z = 0, 30, 60, 90…`.

**Încearcă tu — idee (3 min)**  
- [ ] Te uiți la schiță și verifici de ce e mai bine să ai 4 bucăți mici refolosite decât un drum de 10 km  

### 2) `Drum_Gol` — prima bucată (Proiectul 1)
1. Hierarchy → **Create Empty** · numele **`Drum_Gol`** · Position `0, 0, 0`  
2. Copii (cuburi). Pozițiile sunt **locale**, față de `Drum_Gol`:

| Copil | Position | Scale | Material |
|-------|----------|-------|----------|
| `Drum` | `0, -0.1, 15` | `6, 0.2, 30` | `Mat_Drum` |
| `Linie1` | `-1, 0.01, 15` | `0.1, 0.02, 30` | `Mat_Linie` |
| `Linie2` | `1, 0.01, 15` | `0.1, 0.02, 30` | `Mat_Linie` |
| `Turn1` | `-6, 3, 10` | `3, 6, 3` | colorat |
| `Turn2` | `6, 4, 22` | `3, 8, 3` | colorat |

3. Tragi `Drum_Gol` în folderul **Prefabs**  
4. **Șterge din scenă** ce există din listă: vechile `Drum`, `Linii`, `Semne`, `Semne2`, `Decor`, `Masuratori`, toate obstacolele și toate liniile de monede puse la mână. Dacă un nume lipsește, treci mai departe. Prefaburile rămân în Project  

**Încearcă tu — prima bucată (10 min)**  
- [ ] `Drum_Gol` e în Prefabs și arată ca un drum de 30 m, cu linii și două turnuri  
- [ ] Scena nu mai are drumul lung  

### 3) `Drum_Monede` și `Drum_Obstacole`
1. În Project, **selectezi** `Drum_Gol` și apeși **Ctrl+D** → numele **`Drum_Monede`**. E o copie independentă  
2. **Dublu-clic** pe `Drum_Monede` (se deschide modul de editare al prefabului) și tragi în Hierarchy-ul lui, din Prefabs, trei `Linie_Monede`:

| Copie | Position (x, y, z) |
|-------|---------------------|
| Linie A | `0, 0, 2` |
| Linie B | `2, 0, 12` |
| Linie C | `-2, 0, 20` |

3. Ieși din editarea prefabului (săgeata din colțul de sus-stânga al scenei)  
4. Același lucru: **Ctrl+D** pe `Drum_Gol` → **`Drum_Obstacole`**. Pui în el, din Prefabs:

| Prefab | Position (x, y, z) |
|--------|---------------------|
| Cutie | `-2, 0.5, 8` |
| Cutie | `0, 0.5, 8` |
| Bară | `2, 1.8, 22` |
| Bară | `0, 1.8, 22` |

*Primul rând blochează benzile 0 și 1, deci rămâne liberă banda 2. Al doilea blochează benzile 1 și 2, deci rămâne liberă banda 0. Bara se poate ocoli pe banda liberă.*

**Încearcă tu — două bucăți (12 min)**  
- [ ] `Drum_Monede` are 15 monede în zigzag (mijloc → dreapta → stânga)  
- [ ] `Drum_Obstacole` are 2 rânduri de obstacole, cu o bandă liberă la fiecare  
- [ ] Ambele sunt în Prefabs  

### 4) `Drum_Mix` și distanțele *(Complet)*
**Ctrl+D** pe `Drum_Gol` → **`Drum_Mix`**:

| Prefab | Position (x, y, z) |
|--------|---------------------|
| Linie_Monede | `-2, 0, 2` |
| Cutie | `0, 0.5, 10` |
| Cutie | `2, 0.5, 10` |
| Linie_Monede | `0, 0, 18` |
| Bară | `-2, 1.8, 24` |

**Regula de aur:** între două rânduri de obstacole, minim **14 m**. La viteza maximă (`16`), o săritură durează `0,8 s` = `12,8 m`. Cu `14 m` rămâne timp de aterizare.  
Verifici tabelele: `8 → 22` (14 m), `10 → 24` (14 m), iar de la ultimul rând al unei bucăți (`22` sau `24`) la primul din următoarea (`8 + 30 = 38` sau `10 + 30 = 40`): `16 m` și mai mult. Toate respectă regula.

**Încearcă tu — verificare (6 min)**  
- [ ] Calculezi un exemplu, `Drum_Obstacole` urmat de `Drum_Mix`: de la `22` la `10 + 30 = 40` sunt `18 m`  

### 5) Scriptul `GeneratorDrum` — Proiectul 2
1. **Create Empty** · numele **`Generator`**  
2. Script nou **`GeneratorDrum`** (pe `Generator`):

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

3. În Inspector, la `Generator`:
   - **Jucator** ← obiectul `Jucator`  
   - **Segmente**: **Size** = `4` (sau `3` la Minim), apoi: `Element 0` = `Drum_Gol`, `Element 1` = `Drum_Monede`, `Element 2` = `Drum_Obstacole`, `Element 3` = `Drum_Mix`  
4. Play: drumul continuă. În Hierarchy vezi `Drum_Gol(Clone)`, `Drum_Obstacole(Clone)` etc. Cele din spate dispar singure  

*Cum merge:*
- `Start` pune 4 bucăți: prima e mereu `Drum_Gol`, ca să ai timp să te obișnuiești.  
- `AdaugaSegment` alege la întâmplare din celelalte (`Random.Range(1, 4)` dă `1`, `2` sau `3`, limita de sus nu se include) și le face copii cu `Instantiate`.  
- `Update` calculează unde începe prima bucată. Când eroul a trecut de ea cu `50 m`, o șterge cu `Destroy` și adaugă una nouă în față.

**Încearcă tu — generatorul (12 min)**  
- [ ] Drumul nu se mai termină  
- [ ] În Hierarchy sunt mereu **4** bucăți `(Clone)`  
- [ ] Prima bucată e goală  

### 6) Teste *(Complet)*
1. Joci **60 de secunde** (cu cronometrul de pe calculator) și verifici în Hierarchy dacă ai întâlnit toate cele 3 tipuri de bucăți  
2. Schimbi `segmenteInFata` la `2`: vezi „sfârșitul” drumului în față? Revii la `4`  
3. Schimbi `distantaStergere` la `10`: dispar bucățile prea repede? Revii la `50`  
4. Salvezi scena

---

## De făcut azi — „Drumul meu fără sfârșit”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | `Drum_Gol`, `Drum_Monede`, `Drum_Obstacole` · `GeneratorDrum` · drum fără sfârșit · max. 4 bucăți în Hierarchy · **0 erori**. Bara din `Drum_Obstacole` se poate ocoli pe banda liberă |
| **Complet (ținta orei)** | Minim + `Drum_Mix` + test de 60 s + cele două încercări din tabel (mai puține bucăți, ștergere mai rapidă) |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Bucățile *(Minim)*
- [ ] Trei prefaburi, curățenie în scenă  

### Pasul 2 — Generatorul *(Minim)*
- [ ] Script + sloturi · Play: drumul continuă  

**→ Minim când:** alergi 30 de secunde și drumul nu se termină.

### Pasul 3 — Mix și teste *(Complet)*
- [ ] `Drum_Mix` · 60 s de joc · cele două încercări · salvat  

**Gata Complet când:** joci un minut pe calculatorul tău și găsești o bucată care ți s-a părut grea sau ușoară.

---

## Bonus ★★★ — Provocare: Bucata ta
*Doar dacă ai terminat Complet.*

- [ ] Faci `Drum_Eu` din `Drum_Gol`: minim 2 rânduri de obstacole și o linie de monede  
- [ ] Respecți regula de **14 m** între rânduri și lași în fiecare rând cel puțin o bandă liberă  
- [ ] O adaugi în `Segmente` (`Size` = `5`) și joci până apare  
- [ ] O joci de trei ori, pe calculatorul tău. Verifici dacă e de trecut. Dacă nu, schimbi un obstacol și mai joci o dată

### Recomandare — dacă vrei jocul mai animat
*Opțional. Nu face parte din Minim, Complet sau Bonus.*

În `Drum_Eu`, în locul cutiei poți pune mașina, copacul sau trenul din recomandarea de la L5, cu dimensiunile de acolo. Bara rămâne pentru alunecare. Păstrezi tagul `Obstacol`, **Is Trigger**, o bandă liberă pe fiecare rând și regula de `14 m`. La tren, distanța se măsoară de la capătul lui.

---

## Greșeli frecvente
1. **Drumul se termină** — `Segmente` e gol sau ai pus `Size` fără prefaburi.  
2. **`IndexOutOfRangeException`** — `Segmente` are `Size = 0`.  
3. **Golurile dintre bucăți** — prefabul `Drum` nu e la `z = 15` și lung de `30`, deci nu acoperă de la `0` la `30`.  
4. **Două drumuri suprapuse** — nu ai șters vechiul `Drum` de 200 m.  
5. **Mereu aceeași bucată** — `Segmente` conține de mai multe ori aceeași bucată sau `Random.Range` nu pornește de la `1`.  
6. **Obstacole „în aer” sau în drum** — pozițiile din tabel sunt **locale**: le scrii cu prefabul deschis, sub `Drum_...`.  
7. **Jocul încetinește după un timp** — în Hierarchy se adună tot mai multe bucăți `(Clone)`. `Destroy` nu rulează: verifici `distantaStergere` și slotul **Jucator**.  
8. **Bucățile apar în spate** — `urmatorulZ` pornește greșit. Rămâne `0` la început.

---

## Recapitulare pe scurt
1. Un **prefab** poate avea copii și se editează cu dublu-clic  
2. `Instantiate` face o copie în joc · `Destroy` o șterge  
3. `Random.Range(1, 4)` dă `1`, `2` sau `3`  
4. Un **tablou** (`[]`) are mărime fixă · o **listă** (`List`) crește și scade  
5. Între rândurile de obstacole: minim **14 m**

---

## Quiz scurt
- De ce prima bucată e mereu `Drum_Gol`?  
- Ce valori poate da `Random.Range(1, 4)`?  
- De ce ștergem bucățile din spate?

---

## Răspunsuri la quiz
- Ca jucătorul să aibă timp să se obișnuiască, fără obstacole la început.  
- `1`, `2` sau `3`. Limita de sus nu se include.  
- Ca jocul să nu țină în memorie sute de bucăți și să nu încetinească.

---

## Cod de verificat — `GeneratorDrum`
*(Folosește-l doar la final, ca să compari.)* Codul complet e chiar cel din pasul 5.

---

## Temă
Opțional: acasă faci în Unity o bucată nouă de drum de 30 m, cu 2 rânduri de obstacole, și verifici cu Calculatorul regula de **14 m**.

---

## Ce urmează — Lecția 8
Jocul **se accelerează** și devine tot mai greu.
