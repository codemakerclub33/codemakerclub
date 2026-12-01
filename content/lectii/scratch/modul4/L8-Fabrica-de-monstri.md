# Lecția 8 — Fabrica de monștri
### Profesorul îți arată schema doar o clipă, iar tu construiești monstrul din memorie
**Modulul 4 · Proiecte & autonomie**  
**Code Maker Club · Scratch Creator**

> Azi faci un joc de **memorie**: Profesorul îți arată schema unui monstru (ce **cap**, ce **corp**, ce **accesoriu**), apoi o ascunde. Tu construiești monstrul prin click pe părți. Dacă l-ai făcut corect, **prinde viață și dansează**. Dacă nu, pierzi o viață. Câștigi cu **5 monștri reușiți**, pierzi când rămâi fără **3 vieți**.  
> Proiect: **„Fabrica de monștri”** · fișier: `Prenume_Nume_M4_L8` (ex. `Ana_Pop_M4_L8`)  
> **Joc de sine stătător**, într-un fișier nou, cu start, final și restart.

---

## Obiectiv
La finalul orei joci o fabrică care merge: schema apare aleatoriu, tu o ții minte, construiești monstrul și Profesorul îl verifică. Cu fiecare monstru reușit, schema se vede mai puțin. Cu steagul verde, jocul pornește mereu curat.  
**Minim:** Profesorul, Capul, Corpul, Accesoriul și butonul Gata, cu **2 liste** (`schema` și `alegere`) și un **bloc propriu** care compară. Profesorul are cel puțin **10 blocuri diferite**.  
**Ținta orei (Complet):** personajele 6 și 7 (Robotul-Ajutor și Ceasul), scrise **după o schemă**, cu cel puțin **12 blocuri diferite** pe Robot. Tu alegi cum arată monștrii și cum dansează.

## De ce contează
Aici lista nu ține doar numere de afișat: ține **ce trebuie** (`schema`) și **ce ai făcut tu** (`alegere`), iar jocul le **compară element cu element**. Asta e ideea din spatele multor jocuri: parole, coduri, verificări. Părțile monstrului sunt personaje care **își schimbă costumul** la click. Tu decizi cum arată monștrii: jocul e și creativ, nu doar logic.

**În clasă:** variabilele pentru toate personajele sunt `vieți`, `scor`, `timp_vedere` și `trimis`. Variabilele `potrivite` și `i` sunt **doar pentru Profesor**.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–5 | Obiectiv + schema și alegerea, două liste cu 3 numere |
| 5–35 | Pas cu pas: **4** mini-verificări (**Încearcă tu**) |
| 35–105 | Proiectul „Fabrica de monștri” (vezi **Minim vs Complet**) |
| 105–120 | Recap, bonus, salvare |

**Capitole azi (9):**  
<span style="color:#FF8C1A;font-weight:700">Variabile</span> · <span style="color:#FFAB19;font-weight:700">Control</span> · <span style="color:#E6A800;font-weight:700">Evenimente</span> · <span style="color:#9966FF;font-weight:700">Aspect</span> · <span style="color:#59C059;font-weight:700">Operatori</span> · <span style="color:#CF63CF;font-weight:700">Sunet</span> · <span style="color:#4C97FF;font-weight:700">Mișcare</span> · <span style="color:#FF6680;font-weight:700">Blocurile mele</span> · <span style="color:#5CB1D1;font-weight:700">Detectare</span>  
*(Folosești ce ai învățat în M1–M3.)*

**Blocuri noi azi:** niciunul. Reluăm listele din M3, `alătură` din M2 și blocul propriu din M2.

---

## Pas cu pas

| Capitol | Ce reluăm azi |
|---------|---------------|
| <span style="color:#FF8C1A;font-weight:700">Variabile</span> | `adaugă ( ) la [listă]`, `șterge tot din [listă]`, `înlocuiește item ( ) din [listă] cu ( )`, `element ( ) din [listă]`, `setează … la`, `modifică … cu` |
| <span style="color:#FFAB19;font-weight:700">Control</span> | `repetă`, `repetă până când`, `dacă … atunci … altfel`, `așteaptă până când`, `așteaptă`, `stop [totul]` |
| <span style="color:#E6A800;font-weight:700">Evenimente</span> | `când se dă click pe acest personaj`, `când primesc`, `difuzează`, `difuzează … și așteaptă` |
| <span style="color:#9966FF;font-weight:700">Aspect</span> | `costumul următor`, `schimbă costumul la`, `costumul [număr]`, `spune … pentru … secunde`, `alătură ( ) ( )` |
| <span style="color:#59C059;font-weight:700">Operatori</span> | `( ) = ( )`, `( ) > ( )`, `( ) < ( )`, `sau`, `alege aleator între ( ) și ( )` |

### 1) Schema aleatorie
1. Lista `schema` are **3 numere** între `1` și `3`: primul pentru cap, al doilea pentru corp, al treilea pentru accesoriu
2. La fiecare rundă golești lista (`șterge tot din [schema]`) și `repetă 3` cu `adaugă (alege aleator între 1 și 3) la [schema]`
3. Profesorul o spune pe rând: `spune (alătură [Cap ] (element 1 din [schema]))` pentru `timp_vedere` secunde, apoi corpul, apoi accesoriul
4. `timp_vedere` pornește de la `1,5` secunde pentru fiecare parte. Cu fiecare monstru reușit scade cu `0,25`, dar nu sub `0,5`

**Încearcă tu — schema (4–5 min)**  
- [ ] La fiecare rundă, lista `schema` are exact 3 elemente, nu mai multe  
- [ ] Profesorul spune „Cap 2”, „Corp 3”, „Accesoriu 1” (cu numerele din listă)  
- [ ] La o nouă rundă, numerele sunt altele  

### 2) Alegerea ta
1. Lista `alegere` are tot 3 numere. La început sunt `1, 1, 1`, adică fiecare parte are costumul `1`
2. Fiecare parte (Cap, Corp, Accesoriu) are **3 costume**, cu numărul scris în colț. La **click pe parte**: `costumul următor`, apoi `înlocuiește item (1) din [alegere] cu (costumul [număr])`. Capul scrie în poziția `1`, Corpul în `2`, Accesoriul în `3`
3. La `reset` fiecare parte revine la costumul `1`: `schimbă costumul la 1`
4. Butonul **Gata** pune `trimis` pe `1`: asta înseamnă că ai terminat monstrul

**Încearcă tu — alegerea (4–5 min)**  
- [ ] Click pe Cap → costumul se schimbă, iar primul element din `alegere` se schimbă la fel  
- [ ] La fel pentru Corp (elementul 2) și Accesoriu (elementul 3)  
- [ ] Click pe Gata → `trimis` devine `1`  

### 3) Comparația
1. Blocul propriu `compară` face tot: `setează potrivite la 0`, `setează i la 0`, apoi `repetă 3`: `modifică i cu 1` și, **dacă** `element (i) din [schema] = element (i) din [alegere]`, `modifică potrivite cu 1`
2. La final `potrivite` are valoarea `0`, `1`, `2` sau `3`
3. Dacă `potrivite = 3`, monstrul e corect: `scor` crește cu `1`
4. Altfel pierzi o viață (`vieți` scade cu `1`), iar Profesorul spune câte părți erau bune

**Încearcă tu — comparația (4–5 min)**  
- [ ] Alegi exact ca în schemă și `potrivite` e `3`  
- [ ] Schimbi o singură parte și `potrivite` e `2`  
- [ ] Ai făcut blocul `compară` și l-ai apelat din scriptul principal  

### 4) Runde, vieți și final
1. Profesorul conduce jocul: **repetă până când** `scor > 4` **sau** `vieți < 1`
2. În fiecare rundă: reset, schemă nouă, o arată, `construiește`, **așteaptă până când** `trimis = 1`, `compară`, apoi reacția
3. Monstrul reușit **prinde viață**: toate părțile primesc mesajul `viață` și dansează, iar Profesorul **așteaptă** până termină
4. La final: `câștigat` sau `pierdut`, un mesaj și `stop [totul]`

**Încearcă tu — finalul (3–4 min)**  
- [ ] Setezi `scor` pe `5` și apare „Ai construit 5 monștri! Fabrica e a ta!”  
- [ ] Setezi `vieți` pe `0` și apare „Fabrica s-a oprit!”  
- [ ] Steag din nou → `vieți` e `3`, `scor` e `0`  

---

## Greșeli frecvente
1. **Eroare la `înlocuiește item`** — lista `alegere` nu are cele 3 elemente la început.  
2. **Schema are 6, 9, 12 elemente** — lipsește `șterge tot din [schema]` la fiecare rundă.  
3. **Costumul se schimbă, dar lista nu** — lipsește `înlocuiește item` după `costumul următor`.  
4. **Jocul compară înainte să termini** — lipsește `așteaptă până când trimis = 1`.  
5. **Runda a doua începe singură** — `trimis` nu se pune pe `0` la începutul rundei.  
6. **`potrivite` e mereu 0** — `i` nu crește sau compari lista cu ea însăși.  
7. **Părțile nu revin la costumul 1** — lipsește `când primesc reset`.  
8. **Monstrul nu dansează** — lipsește `când primesc viață` pe o parte, sau Profesorul nu difuzează.  
9. **Jocul nu se oprește** — Profesorul nu are `stop [totul]` după mesaj.  
10. **Fișier greșit** — azi e `Prenume_Nume_M4_L8`, nu un fișier vechi.  

---

## De făcut azi — „Fabrica de monștri”
Salvat: `Prenume_Nume_M4_L8`

### Minim vs Complet *(citește înainte să începi)*

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | **Pasul 1 + Pasul 2 + Pasul 3** — decor, Profesor, 3 părți cu 3 costume, buton Gata · listele `schema` și `alegere` · blocul `compară` · dans · vieți și scor · final câștigat sau pierdut · restart la steag |
| **Complet (ținta orei)** | Minim + **Robotul-Ajutor** (≥ 12 blocuri diferite) + **Ceasul**, scrise **după schemă** |

Dacă rămâi în urmă: salvează la **Minim**. Nu e eșec.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Lumea *(Minim)*
**Decorul:** un decor de laborator sau unul desenat de tine, redenumit `Laborator`.  
**Personajele:**
- `Profesorul`: un personaj din bibliotecă, de exemplu `Cat`, mic, jos-stânga
- `Cap`, `Corp` și `Accesoriu`: le **desenezi tu**, fiecare cu **3 costume** diferite. De exemplu, capul: cerc, pătrat, oval; corpul: dreptunghi înalt, pătrat, oval mare; accesoriul: o pălărie, o coroană, niște ochelari. **În colțul fiecărui costum scrii cu Text numărul** `1`, `2` sau `3`, ca să știi ce alegi. Tu hotărăști cum arată monștrii
- `Gata`: un dreptunghi verde cu cuvântul `Gata`, desenat de tine

La Complet adaugi `Robotul` și `Ceasul`. Adaugi sunete scurte pe Cap (de exemplu `Pop`).  
**Variabilele:** `vieți`, `scor`, `timp_vedere` și `trimis`, **pentru toate personajele**; bifezi `vieți` și `scor`. Pe Profesor adaugi `potrivite` și `i`, **doar pentru acest personaj**. **Listele:** `schema` și `alegere`, pentru toate personajele.

- [ ] Decorul `Laborator`  
- [ ] `Profesorul`, `Cap`, `Corp`, `Accesoriu` (fiecare cu 3 costume numerotate) și `Gata`  
- [ ] Variabilele (4 pentru toate, 2 pe Profesor) și listele `schema` și `alegere`  

### Pasul 2 — Părțile și butonul *(Minim)*
Ordinea e un **model**: poți schimba pozițiile, mărimile și dansul.

**Capul** are 4 scripturi. Pe **Corp** și pe **Accesoriu** copiezi scripturile și schimbi poziția și elementul din listă (`2` la Corp, `3` la Accesoriu):

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `1`  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `0` <span style="color:#4C97FF;font-weight:700">y:</span> `90`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#9966FF;font-weight:700">costumul următor</span>  
<span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `1` <span style="color:#FF8C1A;font-weight:700">din [alegere] cu</span> <span style="color:#9966FF;font-weight:700">(costumul [număr])</span>  
<span style="color:#CF63CF;font-weight:700">pornește sunetul</span> `[Pop]`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `reset`  
<span style="color:#9966FF;font-weight:700">schimbă costumul la</span> `1`  

<span style="color:#E6A800;font-weight:700">când primesc</span> `viață`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `6`  
↳ <span style="color:#4C97FF;font-weight:700">rotește ↻</span> `10` grade  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,1` secunde  
↳ <span style="color:#4C97FF;font-weight:700">rotește ↺</span> `20` grade  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă</span> `0,1` secunde  
↳ <span style="color:#4C97FF;font-weight:700">rotește ↻</span> `10` grade  

Pozițiile: Cap `y: 90`, Corp `y: 20`, Accesoriu `y: 140`, toate la `x: 0`.

**Butonul Gata** are 2 scripturi:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `170` <span style="color:#4C97FF;font-weight:700">y:</span> `-120`  
<span style="color:#9966FF;font-weight:700">arată</span>  

<span style="color:#E6A800;font-weight:700">când se dă click pe acest personaj</span>  
<span style="color:#FF8C1A;font-weight:700">setează trimis la</span> `1`  

- [ ] Fiecare parte are 3 costume și se schimbă la click  
- [ ] Când schimbi costumul, elementul potrivit din `alegere` se schimbă (bifezi lista și vezi)  
- [ ] La mesajul `viață` părțile dansează  
- [ ] Click pe Gata pune `trimis` pe `1`  

### Pasul 3 — Profesorul *(Minim)*
**Profesorul** are 4 scripturi. Primul e **blocul tău**:

<span style="color:#FF6680;font-weight:700">definește compară</span>  
<span style="color:#FF8C1A;font-weight:700">setează potrivite la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează i la</span> `0`  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">modifică i cu</span> `1`  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">element</span> <span style="color:#FF8C1A;font-weight:700">(i)</span> <span style="color:#FF8C1A;font-weight:700">din [schema]</span> <span style="color:#59C059;font-weight:700">=</span> <span style="color:#FF8C1A;font-weight:700">element</span> <span style="color:#FF8C1A;font-weight:700">(i)</span> <span style="color:#FF8C1A;font-weight:700">din [alegere]</span> <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică potrivite cu</span> `1`  

Scriptul principal conduce jocul:

<span style="color:#E6A800;font-weight:700">când se dă click pe</span> <span style="color:#3F8F2A;font-weight:700">steagul verde</span>  
<span style="color:#9966FF;font-weight:700">setează mărimea la</span> `40` %  
<span style="color:#4C97FF;font-weight:700">mergi la x:</span> `-180` <span style="color:#4C97FF;font-weight:700">y:</span> `-80`  
<span style="color:#FF8C1A;font-weight:700">setează vieți la</span> `3`  
<span style="color:#FF8C1A;font-weight:700">setează scor la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">setează timp_vedere la</span> `1,5`  
<span style="color:#FF8C1A;font-weight:700">setează trimis la</span> `0`  
<span style="color:#FF8C1A;font-weight:700">șterge tot din [alegere]</span>  
<span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
↳ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `1` <span style="color:#FF8C1A;font-weight:700">la [alegere]</span>  
<span style="color:#FFAB19;font-weight:700">repetă până când</span> <span style="color:#59C059;font-weight:700">&lt;&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `4` <span style="color:#59C059;font-weight:700">&gt; sau &lt;</span><span style="color:#FF8C1A;font-weight:700">(vieți)</span> <span style="color:#59C059;font-weight:700">&lt;</span> `1` <span style="color:#59C059;font-weight:700">&gt;&gt;</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează</span> `reset`  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `1` <span style="color:#FF8C1A;font-weight:700">din [alegere] cu</span> `1`  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `2` <span style="color:#FF8C1A;font-weight:700">din [alegere] cu</span> `1`  
↳ <span style="color:#FF8C1A;font-weight:700">înlocuiește item</span> `3` <span style="color:#FF8C1A;font-weight:700">din [alegere] cu</span> `1`  
↳ <span style="color:#FF8C1A;font-weight:700">șterge tot din [schema]</span>  
↳ <span style="color:#FFAB19;font-weight:700">repetă</span> `3`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">adaugă</span> `(alege aleator între 1 și 3)` <span style="color:#FF8C1A;font-weight:700">la [schema]</span>  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Cap ] (element 1 din [schema]))` <span style="color:#9966FF;font-weight:700">pentru</span> <span style="color:#FF8C1A;font-weight:700">(timp_vedere)</span> secunde  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Corp ] (element 2 din [schema]))` <span style="color:#9966FF;font-weight:700">pentru</span> <span style="color:#FF8C1A;font-weight:700">(timp_vedere)</span> secunde  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură [Accesoriu ] (element 3 din [schema]))` <span style="color:#9966FF;font-weight:700">pentru</span> <span style="color:#FF8C1A;font-weight:700">(timp_vedere)</span> secunde  
↳ <span style="color:#9966FF;font-weight:700">spune</span> `Construiește!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secundă  
↳ <span style="color:#FF8C1A;font-weight:700">setează trimis la</span> `0`  
↳ <span style="color:#FFAB19;font-weight:700">așteaptă până când</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(trimis)</span> <span style="color:#59C059;font-weight:700">=</span> `1` <span style="color:#59C059;font-weight:700">&gt;</span>  
↳ <span style="color:#FF6680;font-weight:700">compară</span>  
↳ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(potrivite)</span> <span style="color:#59C059;font-weight:700">=</span> `3` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică scor cu</span> `1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `Perfect! Monstrul prinde viață!` <span style="color:#9966FF;font-weight:700">pentru</span> `1` secundă  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `viață`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(timp_vedere)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `0,5` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↳ <span style="color:#FF8C1A;font-weight:700">modifică timp_vedere cu</span> `-0,25`  
↳ <span style="color:#FFAB19;font-weight:700">altfel</span>  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#FF8C1A;font-weight:700">modifică vieți cu</span> `-1`  
&nbsp;&nbsp;&nbsp;&nbsp;→ <span style="color:#9966FF;font-weight:700">spune</span> `(alătură (potrivite) [ din 3 părți bune])` <span style="color:#9966FF;font-weight:700">pentru</span> `2` secunde  
<span style="color:#E6A800;font-weight:700">difuzează</span> `final`  
<span style="color:#FFAB19;font-weight:700">dacă</span> <span style="color:#59C059;font-weight:700">&lt;</span><span style="color:#FF8C1A;font-weight:700">(scor)</span> <span style="color:#59C059;font-weight:700">&gt;</span> `4` <span style="color:#59C059;font-weight:700">&gt;</span> <span style="color:#FFAB19;font-weight:700">atunci</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `câștigat`  
<span style="color:#FFAB19;font-weight:700">altfel</span>  
↳ <span style="color:#E6A800;font-weight:700">difuzează … și așteaptă</span> `pierdut`  
<span style="color:#FFAB19;font-weight:700">stop [totul]</span>  

<span style="color:#E6A800;font-weight:700">când primesc</span> `câștigat`  
<span style="color:#9966FF;font-weight:700">spune</span> `Ai construit 5 monștri! Fabrica e a ta!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

<span style="color:#E6A800;font-weight:700">când primesc</span> `pierdut`  
<span style="color:#9966FF;font-weight:700">spune</span> `Fabrica s-a oprit!` <span style="color:#9966FF;font-weight:700">pentru</span> `3` secunde  

- [ ] Profesorul spune schema și apoi „Construiește!”  
- [ ] Alegi părțile, apeși Gata, iar Profesorul verifică  
- [ ] Monstrul corect dansează, `scor` crește, iar schema se vede mai puțin  
- [ ] Monstrul greșit costă o viață și Profesorul spune câte părți erau bune  
- [ ] La `scor` `5` sau `vieți` `0` jocul se termină  
- [ ] Steag din nou → totul de la zero  
- [ ] Salvat: `Prenume_Nume_M4_L8`  

**→ Minim când:** joci un joc întreg, de la prima schemă până la un final (câștigat sau pierdut), iar steagul verde pornește mereu un joc curat.

### Pasul 4 — Robotul și Ceasul *(Complet, după schemă)*
Aici nu mai primești scripturile. Primești **ce trebuie să facă** personajele, iar blocurile le alegi tu. Scripturile din Pașii 2 și 3 rămân, doar adaugi.

**Robotul-Ajutor** (≥ 12 blocuri diferite): un robot mic, desenat sau din bibliotecă. Poți cere **un singur indiciu pe joc**: schema se vede încă o dată, mai scurt.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| La steag stă mic, într-un colț, cu `ajutor = 1` | `setează mărimea la`, `mergi la x: y:`, `arată`, variabila `ajutor` (pentru toate) |
| Când apeși **h** în timpul construirii, dacă `ajutor = 1`, scade la `0` | `când tasta [h] este apăsată`, `dacă ajutor = 1`, `modifică ajutor cu -1` |
| Robotul spune cele 3 numere ale schemei, câte o secundă | `spune (alătură [Cap ] (element 1 din [schema]))`, `pentru 1 secundă`, apoi corp și accesoriu |
| Apoi spune ce mai ai de făcut | `spune … pentru …` |

**Ceasul** (≥ 8 blocuri): ai **25 de secunde** la dispoziție pentru fiecare monstru.

| Ce trebuie să facă | Indiciu |
|--------------------|---------|
| Profesorul difuzează `construiește` după schemă (adaugi blocul în scriptul lui) | `difuzează construiește` |
| Ceasul pornește cronometrul la `construiește` | `când primesc construiește`, `resetează cronometru` |
| Dacă a trecut timpul și n-ai apăsat Gata, trimite singur | `așteaptă până când (trimis = 1 sau cronometru > 25)`, `dacă trimis = 0`, `setează trimis la 1` |

**Tu alegi:** cum arată monștrii, cum dansează și dacă merită să ceri indiciul chiar acum.

- [ ] Tasta `h` arată din nou schema, o singură dată pe joc  
- [ ] După 25 de secunde monstrul se verifică singur  
- [ ] Steag din nou → `ajutor` e `1`  
- [ ] Salvat din nou: `Prenume_Nume_M4_L8`  

**Gata Complet când:** joci un joc întreg în care ai folosit indiciul o dată și ai avut cel puțin un monstru verificat de Ceas.

---

## Bonus ★★★ — Provocare
*Doar dacă ai terminat Complet.*

- [ ] **A patra parte:** adaugi `Culoare`, un buton care schimbă culoarea întregului monstru în 3 feluri. `alegere` și `schema` au acum **4** elemente.  
- [ ] ★★★ **Provocare:** **runda pe sunet.** În ultima rundă schema nu se mai **vede**, ci se **aude**: fiecare parte are un sunet diferit pentru fiecare costum. Scrii singur scripturile.

## Recapitulare rapidă
1. `schema` ține ce trebuie, `alegere` ține ce ai făcut  
2. Fiecare parte își schimbă costumul la click și scrie în lista `alegere`  
3. Blocul `compară` numără părțile potrivite în `potrivite`  
4. `potrivite = 3` → scor și dans; altfel pierzi o viață  
5. Jocul se termină la `scor > 4` **sau** `vieți < 1`  
6. Nume: **`Prenume_Nume_M4_L8`**  

## Schema pe scurt *(pe foaie)*

**Cap / Corp / Accesoriu** *(4 scripturi pe fiecare)*  
la steag → `costum 1` → `mergi la` → `arată`  
click → `costumul următor` → `înlocuiește item (1, 2 sau 3) din alegere` → sunet  
reset → `costum 1`  
viață → `rotește` (dans)

**Gata** *(2 scripturi)*: la steag → `mergi la` → `arată` · click → `trimis = 1`

**Profesor** *(4 scripturi)*  
definește compară → `potrivite 0` → `i 0` → `repetă 3`: `i + 1` → `dacă element i din schema = element i din alegere` → `potrivite + 1`  
la steag → variabile → `alegere` 1·1·1 → (`repetă până când scor > 4 sau vieți < 1`: `reset` → `schema` nouă → 3 × `spune` → `construiește` → `așteaptă până când trimis = 1` → `compară` → `dacă potrivite = 3` scor + dans `altfel` viață − 1) → `final` → `câștigat` / `pierdut` → `stop`  
câștigat → `spune` · pierdut → `spune`

**Robot** *(Complet)*: tasta h → `ajutor − 1` → spune schema din liste  
**Ceas** *(Complet)*: `construiește` → `cronometru` → la 25 s `trimis = 1`

**Quiz scurt (cu profesorul):**  
- Ce ține minte lista `schema`? Dar `alegere`?  
- Ce face blocul `compară`?  
- De ce `trimis` se pune pe `0` la începutul fiecărei runde?  
- Când se oprește jocul?

## Temă (opțional)
- Dacă ai doar Minim: adaugi acasă Robotul sau Ceasul, în același `Prenume_Nume_M4_L8`.  
- Dacă ai Complet: faci Bonusul cu a patra parte.  
- Dacă ai terminat Bonusul: schimbi monștrii în roboți sau în animale de pe fermă și păstrezi aceleași scripturi.
