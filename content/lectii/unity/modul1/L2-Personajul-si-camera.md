# LECȚIA 2 — Personajul și camera
### Eroul aleargă singur, iar camera îl urmărește
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi aduci **personajul clubului** în scenă. Scrii scriptul care îl face să **alerge singur înainte** și un al doilea script pentru **camera** care rămâne în spatele lui, ca în jocurile de alergat.  
> Proiect: `Alergator_Prenume` (continuăm de la L1)

---

## Ce facem azi
La finalul orei personajul aleargă pe drum, cu animația de alergat, iar camera îl urmărește. Fiecare joc de alergat are aceeași idee: lumea stă pe loc, jucătorul merge înainte, camera îl ține în cadru. Scripturile `Jucator` și `CameraUrmareste` rămân în joc până la ultima lecție, iar noi le completăm mereu. Azi nu avem încă benzi, sărituri sau obstacole: doar mers înainte și camera. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici ce ai făcut în L1 |
| 10–25 | Importăm pachetul clubului · privim animațiile în Animator |
| 25–45 | Obiectul `Jucator` · CharacterController · eroul ca obiect copil |
| 45–70 | **Proiectul 1** · scriptul `Jucator` · `Time.deltaTime` |
| 70–90 | **Proiectul 2** · scriptul `CameraUrmareste` |
| 90–110 | Cadre · viteze · tura pe drum · curățenie · `Erou_B` și `Erou_C` · **Bonus ★★★** |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Prefab** | Obiect gata făcut, reutilizabil | `Erou_A` din pachet |
| **CharacterController** | Mișcă un personaj și simte pereții | componentă pe `Jucator` |
| **`GetComponent`** | Ia o componentă de pe același obiect | `GetComponent<CharacterController>()` |
| **`Move`** | Mută controllerul cu un pas | `controller.Move(...)` |
| **`Vector3`** | Trei numere: x, y, z | `Vector3.forward` = `0, 0, 1` |
| **`Time.deltaTime`** | Cât a durat ultima imagine | pași egali pe orice calculator |
| **`LateUpdate`** | Rulează după `Update` | camera, după ce s-a mișcat jucătorul |

---

## Schița — ce construim azi

```
Hierarchy                         Scena (privită de sus)

Jucator (CharacterController       ───▶  z (înainte)
 + script Jucator)                   ┌──────────┐
 └─ Erou_A                           │  Erou_A  │
Main Camera (script CameraUrmareste) └──────────┘
Drum                                      ▲
Decor                                camera: 4 sus, 7 în spate
Directional Light
```

---

## Pas cu pas

### 1) Importă pachetul clubului
Descarci pachetul clubului, apoi îl imporți în Unity.

<p>
<a href="/unity/CodeMakerClub_Alergator.unitypackage" download="CodeMakerClub_Alergator.unitypackage" style="display:inline-block;margin:8px 0 12px;padding:10px 16px;background:#0ea5e9;color:#ffffff;border-radius:12px;text-decoration:none;font-weight:700;">Descarcă CodeMakerClub_Alergator.unitypackage</a>
</p>

1. Apeși butonul de mai sus și salvezi `CodeMakerClub_Alergator.unitypackage` pe calculator  
2. **Assets → Import Package → Custom Package…**  
3. Alegi fișierul descărcat → **Import** → **Import**  
4. În Project apare folderul cu `Erou_A`, `Erou_B`, `Erou_C`, `Erou_Animator`, `Logo_Moneda`, sunete  

**Încearcă tu — pachetul (3 min)**  
- [ ] Ai descărcat pachetul  
- [ ] Vezi cei trei eroi în Project  
- [ ] Pachetul nu dă erori roșii  

### 2) Privește animațiile
1. **Window → Animation → Animator** (cu un erou ales în Project)  
2. Vezi cutiile: **Alearga**, **Sare**, **Aluneca**, **Cazut**  
3. În stânga, tabul **Parameters**: `Sari`, `Aluneca`, `Cazut`  

*Mai târziu scriptul tău va spune: „acum sări!”, iar Animator-ul va porni animația potrivită.*

**Încearcă tu — Animator (3 min)**  
- [ ] Găsești cele 4 stări  
- [ ] Citești cele 3 parametri  

### 3) Obiectul `Jucator`
Jucătorul nu e personajul 3D în sine. E un obiect gol care **se mișcă**, iar eroul stă în el ca să fie desenat.

1. Hierarchy → **Create Empty** · numele **`Jucator`** · Position `0, 0.1, 0`  
2. **Add Component → Character Controller** și pui:

| Câmp | Valoare |
|------|---------|
| Center | `0, 1, 0` |
| Radius | `0.5` |
| Height | `2` |

3. Tragi `Erou_A` din Project **peste** `Jucator` (devine copil). Poziția lui: `0, 0, 0`, rotirea: `0, 0, 0`  
4. Alegi `Erou_A` și verifici la **Animator**: **Controller** = `Erou_Animator`, **Apply Root Motion** debifat  
5. Play: eroul aleargă **pe loc**, dar nu înaintează  

**Încearcă tu — jucătorul (6–8 min)**  
- [ ] `Erou_A` e **sub** `Jucator` în Hierarchy  
- [ ] La Play, eroul își mișcă picioarele  
- [ ] Capsula verde a controllerului ajunge de la podea până deasupra capului  

### 4) Scriptul `Jucator` — Proiectul 1
1. **Create → MonoBehaviour Script** · numele **`Jucator`**  
2. Scrie:

```csharp
using UnityEngine;

public class Jucator : MonoBehaviour
{
    public float vitezaInainte = 8f;

    CharacterController controller;

    void Start()
    {
        controller = GetComponent<CharacterController>();
    }

    void Update()
    {
        controller.Move(Vector3.forward * vitezaInainte * Time.deltaTime);
    }
}
```

3. Tragi scriptul pe **`Jucator`** (nu pe erou, nu pe cameră)  
4. Play: eroul aleargă înainte, dar camera rămâne în urmă  

*Cum merge:*
- `vitezaInainte` e viteza în metri pe secundă. E `public`, deci o schimbi din Inspector.  
- `GetComponent` caută controllerul pe același obiect și îl pune în variabila `controller`.  
- `Vector3.forward` e direcția `0, 0, 1`, adică înainte.  
- `Time.deltaTime` e timpul dintre două imagini, circa 0,017 s la 60 de imagini pe secundă. `8 × 0,017 = 0,13 m` pe imagine, deci 8 m pe secundă. Dacă imaginile sunt mai rare, pasul e mai mare, deci viteza rămâne aceeași.

**Încearcă tu — mișcare (6 min)**  
- [ ] Eroul înaintează la Play  
- [ ] Schimbi viteza în Inspector (`4`, `12`) și vezi diferența  
- [ ] Recitești textul de mai sus și verifici de ce înmulțim cu `Time.deltaTime`

### 5) Scriptul `CameraUrmareste` — Proiectul 2
1. **Create → MonoBehaviour Script** · numele **`CameraUrmareste`**  
2. Scrie:

```csharp
using UnityEngine;

public class CameraUrmareste : MonoBehaviour
{
    public Transform tinta;
    public Vector3 deplasare = new Vector3(0, 4, -7);

    void LateUpdate()
    {
        transform.position = tinta.position + deplasare;
    }
}
```

3. Tragi scriptul pe **Main Camera**  
4. În Inspector, la **Tinta**, tragi obiectul `Jucator` din Hierarchy  
5. Play: camera rămâne în spatele eroului  

*Cum merge:* `tinta` e un obiect de urmărit. `deplasare` spune unde stă camera față de el: 4 în sus, 7 în spate. `LateUpdate` rulează **după** `Update`, deci după ce jucătorul s-a mutat, și camera nu tremură.

**Încearcă tu — cameră (6 min)**  
- [ ] Eroul rămâne în același loc pe ecran în Game  
- [ ] Schimbi `deplasare` în Inspector (`0, 6, -10`) și vezi cadrul  
- [ ] Revii la `0, 4, -7`  

### 6) Trei cadre de cameră *(Complet)*
Camera urmărește deja eroul. Acum alegi cadrul. Schimbi `deplasare` din Inspector, joci câteva secunde și te uiți în Game. La final lași cadrul care ți se pare cel mai bun.

| Încercare | `deplasare` | Ce verifici în Game |
|-----------|-------------|---------------------|
| 1 | `0, 4, -7` | vezi drumul din față și eroul întreg? |
| 2 | `0, 6, -10` | drumul e prea departe sau prea mic? |
| 3 | `0, 2, -4` | vezi destul de departe ca să reacționezi? |

**Încearcă tu — cadre (8 min)**  
- [ ] Ai încercat toate cele trei cadre  
- [ ] Pentru fiecare, ai verificat în Game dacă vezi bine drumul din față  
- [ ] Ai lăsat în Inspector cadrul ales  

### 7) Trei viteze *(Complet)*
Cadrul e ales. Acum verifici viteza, cu același cadru. Schimbi `vitezaInainte`, alergi câteva secunde și te uiți cum se simte alergarea. La final revii la `8`.

| `vitezaInainte` | Ce observi |
|-----------------|------------|
| `4` | prea încet, bine sau prea repede? |
| `8` | prea încet, bine sau prea repede? |
| `12` | prea încet, bine sau prea repede? |

**Încearcă tu — viteze (6 min)**  
- [ ] Ai alergat cu toate cele trei viteze  
- [ ] Ai văzut diferența dintre `4` și `12`  
- [ ] `vitezaInainte` e din nou `8`  

### 8) Tura pe drum *(Complet)*
Cadrul și viteza `8` sunt alese. Acum alergi o tură întreagă, de la start până la capătul drumului, și te uiți în Game.

Drumul e lung de `200`. La viteza `8`, tura durează cam `25` de secunde.

**Încearcă tu — tura (4 min)**  
- [ ] Ai pornit de la începutul drumului  
- [ ] Eroul a rămas în cadru până la capăt  
- [ ] Camera nu a rămas în urmă și nu a trecut în fața eroului  

### 9) Curățenie *(Complet)*
Eroul aleargă și camera îl urmărește. Acum cureți ce a rămas din L1, ca scena să aibă doar ce trebuie pentru joc.

1. Ștergi `CubTest` și obiectul `Joaca` din L1  
2. Scoți scriptul `Salut` (dacă a rămas pe vreun obiect)  
3. Dacă drumul pare prea scurt sau lung, e la scara 200 — rămâne așa până la L7  

### 10) Erou_B și Erou_C *(Complet)*
Scena e curată. Încerci pe rând ceilalți doi eroi, fără să schimbi scripturile. La final lași un singur erou activ.

1. Dezactivezi eroul activ (bifa din Inspector)  
2. Tragi `Erou_B` sub `Jucator`, pozițiile la `0, 0, 0`  
3. Play. Verifici că aleargă și că animația se vede  
4. Dezactivezi `Erou_B`, tragi `Erou_C` sub `Jucator`, tot la `0, 0, 0`  
5. Play. Alegi eroul care îți place și lași doar pe acela activ  

*Jucătorul are un singur erou activ.* În L10 vei alege eroul din meniu.

**Încearcă tu — erou (6 min)**  
- [ ] Ai încercat `Erou_B` și `Erou_C`  
- [ ] Un singur erou activ sub `Jucator`  
- [ ] Animația de alergat se vede la eroul ales

---

## De făcut azi — „Eroul aleargă”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | `Jucator` cu CharacterController și `Erou_A` · script `Jucator` care înaintează · script `CameraUrmareste` · **0 erori** |
| **Complet (ținta orei)** | Minim + trei cadre + trei viteze + tura pe drum + `Erou_B` și `Erou_C` încercați + `CubTest` și `Joaca` șterse |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Jucătorul *(Minim)*
- [ ] Pachet importat · `Jucator` cu controller · erou copil  

### Pasul 2 — Mișcare *(Minim)*
- [ ] Script `Jucator` pe obiectul `Jucator`  
- [ ] Play: eroul aleargă înainte  

### Pasul 3 — Camera *(Minim)*
- [ ] Script `CameraUrmareste` pe camera principală, slotul `Tinta` plin  
- [ ] Play: camera urmărește · Console fără roșu · scena salvată  

**→ Minim când:** schimbi viteza din Inspector și vezi că eroul aleargă mai repede sau mai încet.

### Pasul 4 — Alegerea ta *(Complet)*
- [ ] Trei cadre · trei viteze · tura pe drum · `Erou_B` și `Erou_C` · curățenie · salvat  

**Gata Complet când:** eroul ales a rămas în cadru pe toată tura, iar în scenă e un singur erou activ.

---

## Bonus ★★★ — Provocare: Linia de sosire
*Doar dacă ai terminat Complet.*

- [ ] Un cub plat (`6, 0.05, 1`) la `0, 0.01, 0`: **Start**, alb  
- [ ] Un al doilea la `0, 0.01, 190`: **Sosire**, verde  
- [ ] Pentru fiecare viteză din tabel, calculezi timpul cu aplicația **Calculator** (`190 ÷ viteza`), apoi măsori cu cronometrul de pe calculator și verifici dacă se potrivește

| `vitezaInainte` | Calcul |
|-----------------|--------|
| `8` | `190 ÷ 8` |
| `10` | `190 ÷ 10` |
| `6` | `190 ÷ 6` |

- [ ] La final pui viteza înapoi la `8`

---

## Greșeli frecvente
1. **Scriptul pus pe erou** — eroul se mișcă, dar `Jucator` nu: camera nu mai are ce urmări. Scriptul stă pe `Jucator`.  
2. **Controller lipsă** — *NullReferenceException: Object reference not set…* pe linia cu `controller.Move`. Adaugi componenta **Character Controller** pe `Jucator`.  
3. **Slotul `Tinta` gol** — aceeași eroare, la cameră. Tragi `Jucator` în slot.  
4. **Fără `Time.deltaTime`** — eroul zboară de rapid, 8 metri pe imagine.  
5. **Eroul se mișcă de unul singur, deasupra drumului** — **Apply Root Motion** e bifat pe Animator. Îl debifezi.  
6. **Eroul privește în altă parte** — rotirea lui e diferită de `0, 0, 0`. O pui la zero.  
7. **Eroul cade prin drum** — `Drum` nu are colider (Cube are implicit). Verifici că nu l-ai șters.

---

## Recapitulare pe scurt
1. `Jucator` e obiectul care se mișcă · eroul e **copilul** lui  
2. **CharacterController** + `Move` mută personajul  
3. `Vector3.forward` = înainte · `Time.deltaTime` = pași egali pe orice calculator  
4. Camera urmărește un `Transform` din `LateUpdate`  
5. Variabilele `public` se schimbă din Inspector

---

## Quiz scurt
- De ce înmulțim viteza cu `Time.deltaTime`?  
- De ce scriptul camerei folosește `LateUpdate` și nu `Update`?  
- Ce se întâmplă dacă slotul `Tinta` rămâne gol?

---

## Răspunsuri la quiz
- Ca viteza să fie aceeași pe orice calculator, indiferent câte imagini desenează pe secundă.  
- Ca să ruleze după ce jucătorul s-a mutat, și camera să nu tremure.  
- Apare o eroare, *NullReferenceException*, pentru că scriptul nu are ce urmări.

---

## Temă
Opțional: acasă schimbi culoarea drumului și verifici în Game dacă eroul se vede mai bine sau mai rău.

---

## Ce urmează — Lecția 3
Adăugăm **cele trei benzi**.
