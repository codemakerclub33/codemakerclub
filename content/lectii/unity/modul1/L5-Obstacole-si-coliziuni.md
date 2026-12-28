# LECȚIA 5 — Obstacole și coliziuni
### Ce sărim, ce alunecăm și ce se întâmplă când greșim
**Modulul 1 · Alergătorul pe pistă · 2 ore**  
**Code Maker Club · Unity Runner**

> Azi punem **provocări** pe drum: cutii joase pe care le sari și bare înalte pe sub care aluneci. Înveți **tag-uri**, **triggere** și funcția care se trezește când eroul atinge ceva. Dacă greșești, eroul **cade**, iar jocul se oprește.  
> Proiect: `Alergator_Prenume` (continuăm de la L4)

---

## Ce facem azi
La finalul orei pe drum sunt **8 obstacole**, iar dacă atingi unul eroul cade și poți relua jocul cu tasta **R**. Înveți tag-uri, triggere și funcția care se trezește când eroul atinge ceva. Un obstacol bun poate fi depășit: cutia se sare, bara se alunecă, așa că mișcările din L4 devin utile. **Minim** merge și fără alunecare: cutia se sare sau se ocolește. **Complet** cere bara, deci și alunecarea din L4. Azi nu avem încă monede, scor sau meniu. Lucrezi singur, pe calculatorul tău. Dacă ceva nu merge, cauți cauza în **Greșeli frecvente**, la finalul lecției.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–10 | Deschizi proiectul · verifici săritura și alunecarea din L4 |
| 10–25 | Coliziuni: Collider, Is Trigger, tag · `OnTriggerEnter` |
| 25–50 | **Proiectul 1** · cutia, tagul și atingerea |
| 50–75 | **Proiectul 2** · căderea (`inViata`) și tasta R |
| 75–95 | Bara pentru alunecare · prefaburi |
| 95–110 | Cele 8 obstacole pe drum · teste · **Bonus ★★★** |
| 110–120 | Recap, quiz, salvare |

---

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Collider** | Forma „fizică” a unui obiect | `Box Collider` pe cub |
| **Is Trigger** | Colider prin care se trece, dar care anunță atingerea | bifat pe obstacol |
| **Tag** | Etichetă de grup | `Obstacol` |
| **`OnTriggerEnter`** | Se apelează când intri într-un trigger | `void OnTriggerEnter(Collider other)` |
| **`CompareTag`** | Verifică eticheta | `other.CompareTag("Obstacol")` |
| **`bool`** | Da/nu | `public bool inViata = true;` |
| **`SceneManager.LoadScene`** | Reîncarcă scena | tasta **R** |

---

## Schița — cele două obstacole

```
Cutia (se SARE)              Bara (se ALUNECĂ)
   înălțime                     înălțime
2.3 │                        2.3 │  ┌──────┐
    │                            │  │ bara │  ← începe la 1.3
1.3 │                        1.3 │  └──────┘
1.0 │ ┌──────┐ ← 1.0              │
    │ │cutie │                    │   ☺ alunecă (capsulă 1.0)
  0 └─┴──────┴─                0 └────────────
```

Săritura de `1,6 m` depășește cutia (`1 m`) · capsula alunecării (`1 m`) trece pe sub bara care începe la `1,3 m`.

---

## Pas cu pas

### 1) Ce e un trigger
Un colider **solid** oprește eroul ca un zid. Un **trigger** nu oprește pe nimeni, dar **anunță** scriptul: „cineva a intrat în mine!”.  
Obstacolele noastre sunt triggere: nu vrem ca eroul să se lovească de ele ca de un zid, ci ca jocul să afle că a greșit.

**Încearcă tu — idee (2 min)**  
- [ ] Recitești diferența dintre colider solid și trigger și o verifici pe cutie, la pasul următor  

### 2) Cutia — Proiectul 1
1. Hierarchy → **3D Object → Cube** · numele **`Obstacol_Cutie`**  
2. **Transform**:

| Câmp | Valoare |
|------|---------|
| Position | `0, 0.5, 30` |
| Scale | `1.6, 1, 1` |

3. Material roșu `Mat_Obstacol` (Create → Material)  
4. La **Box Collider** bifezi **Is Trigger**  
5. În Inspector, sus, la **Tag** → **Add Tag…** → **+** → scrii `Obstacol` → **Save**. Revii la cutie și alegi tagul `Obstacol` din listă  

**Încearcă tu — cutia (8 min)**  
- [ ] Cutia roșie stă pe drum, pe banda din mijloc  
- [ ] **Is Trigger** e bifat  
- [ ] Tagul este exact `Obstacol`  

### 3) Atingerea — Proiectul 1
La începutul `Jucator.cs`, adaugă o linie nouă **sus**:

```csharp
using UnityEngine.SceneManagement;
```

Adaugă variabila (lângă celelalte):

```csharp
    public bool inViata = true;
```

**La finalul clasei** (după `Update`, înainte de ultima `}`), adaugă:

```csharp
    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Obstacol"))
        {
            inViata = false;
            animator.SetBool("Cazut", true);
            Debug.Log("Ai lovit un obstacol!");
        }
    }
```

Play: alergi pe banda din mijloc, intri în cutie → Console scrie **Ai lovit un obstacol!** și eroul face animația de cădere. Dar încă merge înainte.

*Cum merge:* `OnTriggerEnter` e o funcție specială. Unity o apelează singur când controllerul intră într-un trigger. `other` e obiectul atins. `CompareTag` verifică eticheta. `bool` ține minte „da” sau „nu”.

**Încearcă tu — atingerea (8 min)**  
- [ ] Mesajul apare când atingi cutia  
- [ ] **Nu** apare când eviți cutia (alegi altă bandă sau sari)  
- [ ] Animația de cădere pornește  

### 4) Eroul se oprește — Proiectul 2
La începutul lui `Update()`, **înainte** de orice altceva, pui:

```csharp
        if (!inViata)
        {
            // eroul a căzut: doar gravitația mai lucrează
            if (controller.isGrounded && vitezaVerticala < 0)
            {
                vitezaVerticala = -2f;
            }
            vitezaVerticala = vitezaVerticala + gravitatie * Time.deltaTime;
            controller.Move(new Vector3(0, vitezaVerticala * Time.deltaTime, 0));

            if (Input.GetKeyDown(KeyCode.R))
            {
                SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);
            }
            return;
        }
```

Play: lovești cutia → eroul **se oprește pe loc**. Apeși **R** și scena pornește de la capăt.

*Cum merge:* `!inViata` înseamnă „nu e în viață”. `return` oprește restul funcției, deci săgețile, săritura și alunecarea nu mai lucrează. Dacă eroul a fost lovit în aer, mai cade până jos. `LoadScene` reîncarcă scena (de asta ai adăugat-o în **Build Profiles**, în L1).

**Încearcă tu — oprirea (8 min)**  
- [ ] Eroul se oprește după lovitură  
- [ ] **R** reia jocul  
- [ ] Lovești din săritură și eroul cade jos, nu rămâne în aer  

### 5) Bara — pentru alunecare
1. **Duplici** cutia (**Ctrl+D**) · numele **`Obstacol_Bara`**  
2. **Transform**:

| Câmp | Valoare |
|------|---------|
| Position | `0, 1.8, 45` |
| Scale | `1.8, 1, 0.5` |

3. Material portocaliu `Mat_Bara` · tag `Obstacol` · **Is Trigger** bifat  
4. Play: pe banda din mijloc, la `45`, **alunecă** pe sub bară. Dacă stai în picioare sau sari, o lovești  

*De ce `1,8`?* Bara are grosime `1`, deci acoperă înălțimile de la `1,3` la `2,3`. Eroul în picioare e înalt de `2`, deci o lovește. Alunecând e înalt de `1`, deci trece pe sub ea.

**Încearcă tu — bara (8 min)**  
- [ ] Treci pe sub bară cu **săgeata jos**  
- [ ] Dacă sari, o lovești  
- [ ] Cutia se sare, bara se alunecă  

### 6) Prefaburi
Vrei 8 obstacole, nu 2. Faci **prefab**:

1. În Project creezi un folder **Prefabs**  
2. Tragi `Obstacol_Cutie` din Hierarchy în Prefabs (devine prefab)  
3. La fel pentru `Obstacol_Bara`  
4. Ștergi cele două obiecte din scenă  
5. Acum tragi prefaburile din Project în scenă de câte ori vrei, apoi le dai Position  

*Un prefab e un „tipar”. Dacă schimbi culoarea prefabului, se schimbă la toate copiile.*

### 7) Cele 8 obstacole *(Complet)*
Pune pe drum, cu aceste valori:

| Nr. | Prefab | Banda | Position (x, y, z) |
|-----|--------|-------|---------------------|
| 1 | Cutie | 0 | `-2, 0.5, 30` |
| 2 | Cutie | 1 | `0, 0.5, 30` |
| 3 | Bară | 2 | `2, 1.8, 45` |
| 4 | Bară | 1 | `0, 1.8, 45` |
| 5 | Cutie | 2 | `2, 0.5, 60` |
| 6 | Cutie | 0 | `-2, 0.5, 60` |
| 7 | Bară | 0 | `-2, 1.8, 75` |
| 8 | Cutie | 1 | `0, 0.5, 90` |

Distanța între rânduri e `15 m`. La viteza `8`, ai circa `1,9 s` între două obstacole, destul pentru o săritură (`0,8 s`) și o schimbare de bandă.

**Încearcă tu — drumul cu obstacole (10 min)**  
- [ ] Toate cele 8 obstacole sunt la locul lor  
- [ ] La fiecare rând există cel puțin o bandă liberă sau un obstacol care se poate trece  
- [ ] Poți parcurge tot drumul fără să lovești

---

## De făcut azi — „Obstacolele mele”
Salvat: `Alergator_Prenume`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | Cutie cu tag și trigger · `OnTriggerEnter` · eroul cade și se oprește · **R** reia · **0 erori**. Minim merge și fără alunecare |
| **Complet (ținta orei)** | Minim + bara + 8 obstacole din tabel + cele două prefaburi. Complet cere alunecarea din L4 |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Cutia *(Minim)*
- [ ] Tag `Obstacol` · trigger · `OnTriggerEnter` care scrie în Console  

### Pasul 2 — Căderea *(Minim)*
- [ ] `inViata` · `if (!inViata)` cu `return` · tasta **R**  

**→ Minim când:** lovești cutia, eroul cade, apeși **R** și jocul reîncepe fără erori.

### Pasul 3 — Bara și prefaburile *(Complet)*
- [ ] `Obstacol_Bara` · prefaburile · cele 8 obstacole  

**Gata Complet când:** parcurgi drumul până la `z = 100` fără să lovești și știi, pentru fiecare rând, ce mișcare trebuie făcută.

---

## Bonus ★★★ — Provocare: Obstacolul care se mișcă
*Doar dacă ai terminat Complet.*

- [ ] Un script nou `Pendul` pe un obstacol: `transform.position = new Vector3(Mathf.PingPong(Time.time * 2, 4) - 2, 0.5f, 100);`  
- [ ] Obstacolul trece de la `x = -2` la `x = 2` și înapoi  
- [ ] Îi pui tagul `Obstacol` și trigger  
- [ ] Trece peste toate cele 3 benzi. Verifici de ce nu poate fi ocolit mereu  
- [ ] Lași o regulă ca jocul să rămână corect: de exemplu, se mișcă doar pe două benzi

### Recomandare — alternativă la cuburi
*Opțional. Nu face parte din Minim, Complet sau Bonus.*

În locul cutiei poți pune o **mașină**, un **copac** sau un **tren**. Bara rămâne pentru alunecare. Forma se schimbă, mărimea de joc rămâne cea de mai jos, ca săritura și schimbarea benzii să meargă la fel.

Reguli neschimbate: tag `Obstacol`, **Is Trigger**, cel puțin o bandă liberă pe fiecare rând și minim `14 m` între rânduri. Banda are lățimea `2`, deci obstacolul stă pe `x = -2`, `0` sau `2`.

**Mașină** — alternativă la cutie. Se sare sau se ocolește.

| Parte | Position local | Scale |
|-------|----------------|-------|
| Corp | `0, 0.4, 0` | `1.6, 0.8, 2` |
| Cabină | `0, 0.95, -0.2` | `1.2, 0.5, 1` |

Obiectul părinte `Obstacol_Masina` stă pe bandă, la `y = 0`. Înălțimea totală e `1,2 m`, sub săritura de `1,6 m`. Lățimea `1.6` încape pe o bandă.

**Copac** — alternativă la un cub pe care nu-l sari. Schimbi banda.

| Parte | Position local | Scale |
|-------|----------------|-------|
| Trunchi | `0, 0.6, 0` | `0.4, 1.2, 0.4` |
| Coroană | `0, 1.7, 0` | `1.2, 1.2, 1.2` |

Obiectul părinte `Obstacol_Copac` stă pe bandă, la `y = 0`. Înălțimea totală e `2,3 m`, peste săritura de `1,6 m`. Lățimea `1.2` încape pe o bandă.

**Tren** — alternativă lungă la cub. Schimbi banda înainte să ajungi la el.

| Parte | Position local | Scale |
|-------|----------------|-------|
| Vagon | `0, 1, 0` | `1.6, 2, 8` |

Obiectul `Obstacol_Tren` stă pe bandă. Înălțimea `2 m` e peste săritură. Lungimea `8 m` cere schimbarea benzii din timp. Cei `14 m` se măsoară de la **capătul** trenului până la obstacolul următor.

Pe fiecare formă: tag `Obstacol` și **Is Trigger** pe toate cuburile, sau un singur colider pe părinte, cât forma întreagă. Apoi o faci prefab, ca pe cutie.

---

## Greșeli frecvente
1. **Nu se întâmplă nimic la atingere** — obstacolul nu are tagul `Obstacol` sau **Is Trigger** nu e bifat.  
2. **Eroare „Tag: Obstacol is not defined”** — tagul nu a fost creat în **Add Tag…**.  
3. **Eroarea apare doar uneori** — `animator` e gol (eroul copil dezactivat).  
4. **`CompareTag` scris cu literă mică** — trebuie `CompareTag`, nu `comparetag`.  
5. **Eroul trece prin obstacol ca și cum n-ar exista** — scriptul `OnTriggerEnter` e pe obiectul greșit. Stă în `Jucator`.  
6. **Eroul nu se oprește** — lipsește blocul cu `if (!inViata)` din `Update` sau `return;`.  
7. **R nu merge** — scena nu e în **Build Profiles → Scene List** sau nu ai apăsat pe fereastra Game.  
8. **Obstacolele sunt prea apropiate** — nu mai poți sări peste unul și să reacționezi la următorul. Păstrează `15 m` între rânduri.

---

## Recapitulare pe scurt
1. **Trigger** = colider care anunță atingerea, dar nu oprește  
2. **Tag** = etichetă; `CompareTag("Obstacol")` verifică  
3. `OnTriggerEnter` se apelează singură la atingere  
4. `bool inViata` ține minte dacă eroul mai joacă  
5. **Prefab** = tipar reutilizabil

---

## Quiz scurt
- De ce obstacolele sunt triggere și nu coliziuni solide?  
- De ce bara e la înălțimea `1,8` și nu la `0,5`?  
- Ce face `return;` în blocul `if (!inViata)`?

---

## Răspunsuri la quiz
- Ca eroul să nu se lovească de ele ca de un zid, ci scriptul să afle atingerea și jocul să hotărască ce se întâmplă.  
- Ca să stea **deasupra** capului eroului care alunecă: acoperă înălțimile de la `1,3` la `2,3`, iar eroul care alunecă are `1`.  
- Oprește restul funcției `Update`, deci eroul nu se mai mișcă și nu mai citește tastele (în afară de **R**).

---

## Temă
Opțional: acasă pui în scenă 4 rânduri noi de obstacole, la 15 m unul de altul. Pentru fiecare rând, verifici la Play mișcarea corectă: sari, aluneci sau schimbi banda. La final le ștergi, ca să nu rămână în drumul de la L7.

---

## Ce urmează — Lecția 6
Punem **monede** și un **scor**.
