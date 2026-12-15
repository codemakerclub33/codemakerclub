# LECȚIA 2 — Panoul roșu și panoul albastru
### Două panouri: ce vede toată lumea și ce vezi doar tu
**Modulul 2 · Script Starter**  
**Code Maker Club · Roblox Studio**

> Azi înțelegi **cea mai importantă idee** din Roblox: jocul rulează în **două locuri** deodată — **serverul** și **calculatorul jucătorului** (clientul).  
> Place: `Prenume_Nume_M2` (ex. `Ana_Pop_M2`)  
> *Facem un experiment cu două panouri colorate: unul schimbat de server, unul schimbat de client. Vezi pe viu cine „vede” ce.*

---

## Obiectiv
La finalul orei poți **explica în două propoziții** diferența dintre Script și LocalScript și ai demonstrat-o într-un experiment.  
**Minimum:** `Srv_Panou` colorează `Panou_Server` albastru · `Cli_Panou` colorează `Panou_Client` roșu · ambele scripturi rulează fără eroare în Output.  
**Ținta orei (Complet):** Minim + treci în Play pe vederea **Server** și vezi că panoul „roșu” e **gri/original** acolo + descoperi că un LocalScript pus în Workspace **nu rulează**.

## De ce contează
Când joci un joc online, nu toți jucătorii văd „același calculator”. Roblox ține **o lume adevărată** pe **server**, iar fiecare jucător are pe ecran **o copie** a ei.

- Ce schimbă **serverul** → **toți** văd schimbarea.  
- Ce schimbă **un client** → vede **doar** acel jucător (serverul nu știe).

Dacă nu înțelegi asta, vei scrie coduri care „merg la mine, dar nu și la colegi”. Aproape toate bug-urile de începător în Roblox vin de aici.

**Azi fără concepte noi de cod:** doar `print` și o linie care colorează un Part. Accentul e pe **unde** rulează codul.

---

## Planul orei (120 minute)

| Minute | Ce facem |
|--------|----------|
| 0–15 | Arbitrul și tableta · copia `_M2` deschisă pe Etapa 1 |
| 15–45 | Două panouri lângă Spawn · `Srv_Panou` și `Cli_Panou` |
| 45–75 | **Proiectul 1** · albastru pentru toți, roșu doar la tine |
| 75–105 | **Proiectul 2** · vederea Server și LocalScript în locul greșit |
| 105–120 | Recap, quiz, salvare · **Bonus ★★★** pentru cine termină devreme |

## Instrucțiuni noi azi

| Ce folosim | Ce face | Exemplu |
|------------|---------|---------|
| **Script** pe server | Schimbarea o văd **toți** | `workspace.Panou_Server.Color = …` |
| **LocalScript** | Schimbarea o vezi **doar tu** | `workspace:WaitForChild("Panou_Client")` |
| **Current: Server** | Te uiți la lumea adevărată, nu la copia ta | Test → **Current: Client** → **Server** |
| **Color3.fromRGB** | Culoare din trei numere, 0–255 | `(0, 120, 255)` = albastru |

Săgețile rămân cele din M1: <span style="color:#D62828;font-weight:700">roșu</span> = X · <span style="color:#2E9E3E;font-weight:700">verde</span> = Y · <span style="color:#1F6FEB;font-weight:700">albastru</span> = Z. Panourile stau lângă Spawn, nu pe pod.

## Schița — același loc, două priviri

```
lângă Spawn, în fața Etapa1_Pod

   CLIENT (ecranul tău)          SERVER (arbitrul)
   ┌──────────────┐              ┌──────────────┐
   │ Panou_Server │ albastru     │ Panou_Server │ albastru
   │ Panou_Client │ ROȘU         │ Panou_Client │ GRI
   └──────────────┘              └──────────────┘
        doar tu vezi roșul            toți văd albastrul
```

---

## Pas cu pas

### 1) Analogia: jocul de masă
Imaginează-ți un joc de masă online:

- **Serverul** = **arbitrul**. Ține **tabla adevărată** și decide ce e valid.  
- **Clientul** = **tableta ta**. Îți arată tabla, trimite mutarea ta, poate adăuga efecte doar pentru tine (o animație, un sunet).

| | **Server** (Script) | **Client** (LocalScript) |
|--|---------------------|---------------------------|
| **Rulează pe** | serverul Roblox | calculatorul jucătorului |
| **Cine vede schimbarea** | **toți** jucătorii | **doar** jucătorul respectiv |
| **Bun pentru** | reguli, scor, monede, uși, salvare | cameră, efecte, butoane de ecran, ce vede doar el |
| **Prefix la noi** | `Srv_` | `Cli_` |
| **Unde stă** | ServerScriptService / Workspace | StarterPlayerScripts, StarterGui etc. |

**Regula de mână:** dacă schimbarea trebuie să conteze pentru **joc** (o monedă dispare pentru toți), o face **serverul**.

**Încearcă tu — cu vocea (2–3 min)**  
- [ ] Spui în cuvintele tale: „Serverul e …, clientul e …”  
- [ ] Dai un exemplu: ce ar trebui să facă serverul într-un Obby? (monedă, ușă, scor)  

### 2) Pregătim două panouri
În Obby-ul tău (`Prenume_Nume_M2`):

1. Home → **Part** → un cub mic lângă Spawn  
2. Nume: **`Panou_Server`** · **Anchor** activ · culoare gri  
3. Încă un Part, lângă primul: **`Panou_Client`** · **Anchor** · tot **gri**  
4. Le pui ca să le vezi imediat când porniți Play (nu în spatele unui zid)

**Încearcă tu — panourile (3–4 min)**  
- [ ] Două Parts: `Panou_Server` și `Panou_Client`  
- [ ] Amândouă **ancorate**, **gri**, lângă Spawn  
- [ ] Numele exact (literele mari/mici contează)

### 3) Proiectul 1 — `Srv_Panou` (server)
1. **ServerScriptService** → **+** → **Script** → redenumește `Srv_Panou`  
2. Șterge ce e în el și scrie:

```lua
-- Serverul colorează panoul lui în albastru
workspace.Panou_Server.Color = Color3.fromRGB(0, 120, 255)
print("Srv_Panou: am colorat Panou_Server")
```

Cum se citește prima linie utilă:  
- `workspace` = lumea ta (Workspace din Explorer)  
- `.Panou_Server` = obiectul cu numele ăsta din lume  
- `.Color` = proprietatea culoare (o vezi și în Properties)  
- `= Color3.fromRGB(0, 120, 255)` = îi dăm o culoare nouă, din trei numere: roșu, verde, albastru (0–255)

*De ce `Color3.fromRGB`? E felul Roblox de a „amesteca” culoarea din trei numere. Pentru azi o copiezi; la L3 o punem într-o variabilă.*

**Încearcă tu — Script server (3–4 min)**  
- [ ] `Srv_Panou` creat · codul scris fără roșu în editor  
- [ ] Play → `Panou_Server` devine **albastru**  
- [ ] În Output apare mesajul scriptului  

### 4) `Cli_Panou` — LocalScript (client)
1. **StarterPlayer → StarterPlayerScripts** → **+** → **LocalScript** → redenumește `Cli_Panou`  
2. Scrie:

```lua
-- Clientul colorează panoul lui în roșu (doar pentru mine)
local panou = workspace:WaitForChild("Panou_Client")
panou.Color = Color3.fromRGB(255, 0, 0)
print("Cli_Panou: am colorat Panou_Client (doar pe ecranul meu)")
```

*Nou:* `WaitForChild("…")` = „așteaptă până apare obiectul cu numele ăsta în lume”. În LocalScript e mai sigur, pentru că lumea încă se încarcă pe calculatorul tău când pornește scriptul.  
`local panou = …` = pui panoul într-o „cutie” numită `panou`, ca să nu repeți lungul `workspace:WaitForChild(…)`. (Cutiile se numesc **variabile**; le facem pe larg la **L3**.)

**Încearcă tu — LocalScript client (3–4 min)**  
- [ ] `Cli_Panou` în **StarterPlayerScripts**  
- [ ] Play → `Panou_Client` devine **roșu**, `Panou_Server` e **albastru**  
- [ ] Output: ai ambele mesaje (`Srv_Panou` și `Cli_Panou`)  

### 5) Proiectul 2 — Ce vede serverul *(Complet)*
Cât timp rulează Play:

1. Tab **Test** → butonul **Current: Client** (arată de unde „privești” lumea)  
2. Click → treci pe **Server**  
3. Uită-te la cele două panouri:  
   - `Panou_Server` — **albastru** (serverul l-a schimbat; „adevărat” pentru toți)  
   - `Panou_Client` — **gri** (serverul **nu știe** că tu l-ai făcut roșu)  
4. Revii pe **Client**: `Panou_Client` e iar roșu

> **Concluzie:** ce face clientul **rămâne la client**. De aceea monedele, ușile, scorul le facem pe **server**.

*(Dacă butonul „Current” nu apare în versiunea ta de Studio, profesorul arată experimentul cu **Test → Clients and Servers** — cu **2 jucători**, în care al doilea **nu** vede panoul roșu al primului.)*

**Încearcă tu — vederea Server (3–4 min)**  
- [ ] Ai văzut `Panou_Client` **gri** pe vederea Server  
- [ ] Poți explica în **2 propoziții** de ce  

### 6) LocalScript în locul greșit *(Complet)*
LocalScript are o listă scurtă de locuri unde **rulează** (printre ele: **StarterPlayerScripts**, **StarterGui**, **StarterCharacterScripts**). Într-un Part din Workspace **nu** rulează.

1. Inserezi un LocalScript **în** `Panou_Client` (în Explorer: **+** lângă Part → **LocalScript**)  
2. Scrie: `print("Mă auzi?")`  
3. Play → mesajul **nu apare** în Output  
4. **Mută** scriptul în **StarterPlayerScripts** → mesajul apare  
5. Pune-l la loc / șterge-l (nu rămâne script duplicat)

**Încearcă tu — loc greșit (3 min)**  
- [ ] Ai văzut că „Mă auzi?” **nu** apare când LocalScript e într-un Part  
- [ ] Ai curățat: un singur loc corect, fără scripturi în plus  

---

## Greșeli frecvente
1. **Numele panoului diferă** (`panou_server`, `Panou server`) — Luau caută **exact** numele; eroare în Output cu *„… is not a valid member of Workspace”*. Verifică în Explorer.  
2. **LocalScript în ServerScriptService** — nu rulează acolo.  
3. **Script (server) în StarterPlayerScripts** — nu e locul lui; mută-l în ServerScriptService.  
4. **Două scripturi care schimbă același Part** — al doilea „bate” primul; azi fiecare panou are un singur script.  
5. **„Merge la mine, nu la coleg”** — verifică: schimbarea e făcută de **Script** (server) sau de **LocalScript** (client)?  
6. **Panourile de test stau în mijlocul traseului** — pune-le lângă Spawn, nu pe drumul spre Finish; le mutăm sau le ștergem când spune profesorul.

---

## De făcut azi — „Două panouri”
Salvat: `Prenume_Nume_M2`

### Minim vs Complet

| | Ce trebuie |
|--|------------|
| **Minim („am reușit”)** | `Panou_Server` albastru (din `Srv_Panou`) + `Panou_Client` roșu (din `Cli_Panou`) + **0 erori** în Output |
| **Complet (ținta orei)** | Minim + vederea **Server** (panoul roșu e gri acolo) + LocalScript-ul din Part **nu rulează** + explici în 2 propoziții |

Dacă rămâi în urmă: salvează la **Minim**.  
Cei rapizi: Complet, apoi Bonus.

### Pasul 1 — Panourile
- [ ] `Panou_Server` + `Panou_Client` · ancorate · gri  

### Pasul 2 — Cele două scripturi *(Minim)*
- [ ] `Srv_Panou` (Script) în ServerScriptService  
- [ ] `Cli_Panou` (LocalScript) în StarterPlayerScripts  
- [ ] Play → albastru + roșu · Output fără roșu · Stop · salvat  

**→ Minim când:** vezi cele două culori și Output-ul e curat.

### Pasul 3 — Dovada *(Complet)*
- [ ] Test → **Current: Server** → `Panou_Client` e gri  
- [ ] LocalScript în Part: nu rulează · l-ai mutat / șters  
- [ ] Explici colegului: „Clientul schimbă doar la el; serverul schimbă pentru toți”  

**Gata Complet când:** un coleg te întreabă „de ce n-o vede și celălalt jucător?” și îi răspunzi corect.

---

## Bonus ★★★ — Provocare: Noaptea doar la tine
*Doar dacă ai terminat Complet. E peste M1: aceeași lume, două adevăruri.*

- [ ] Al treilea panou, `Panou_Test`, colorat **verde** de `Srv_Panou`. Pe vederea Server rămâne verde  
- [ ] În `Cli_Panou`: `print("Salut,", game.Players.LocalPlayer.Name)`. Apare **numele tău**  
- [ ] În același LocalScript: `game.Lighting.ClockTime = 0`. La tine e noapte. Pe vederea Server e ziua de dinainte  
- [ ] Pe foaie: trei lucruri dintr-un Obby care trebuie făcute de **server** (scor, monedă, ușă)  

## Recapitulare rapidă
1. **Server** = arbitrul · schimbările lui le văd **toți**  
2. **Client** = calculatorul tău · schimbările lui le vezi **doar tu**  
3. Reguli de joc (monede, uși, scor) → **Script (server)**  
4. Efecte pentru un singur jucător → **LocalScript (client)**  
5. LocalScript merge doar în locuri speciale (ex. **StarterPlayerScripts**), nu în orice Part  

**Quiz scurt (cu profesorul):**  
- Cine „vede” schimbarea făcută de un Script?  
- De ce apare `Panou_Client` gri pe vederea Server?  
- Un LocalScript pus într-un Part din Workspace rulează?

## Exemplu / referință (opțional, la final)
*(Parcurge **întâi** lecția. Dacă ai nevoie de un model, profesorul arată pe proiector cele două scripturi și vederea Current: Server.)*

## Temă
Opțional: gândește-te la jocul tău preferat din Roblox și scrie pe o foaie **2 lucruri** pe care le face serverul și **2** pe care le face clientul.  
La **L3** învățăm **variabile** — cutiile în care păstrăm numere și texte.
