# Unity · Modul 1 — Alergătorul pe pistă (notă pentru profesor)

Nu se afișează elevilor. Descrie ce trebuie pregătit înainte de **L1**.

## Versiune și șablon
- Unity **6 LTS** (6000.0 sau mai nou), cont Unity Personal (gratuit) pe fiecare calculator.
- Șablon: **Universal 3D**. Dacă laboratorul folosește Built-In, culoarea materialului se numește **Albedo**, nu **Base Map**.
- Editor de cod: Visual Studio (Windows) sau Visual Studio Code cu extensia Unity (Mac).
- Primul pas în L1: `Edit → Project Settings → Player → Other Settings → Active Input Handling = Both` (altfel `Input.GetKeyDown` dă eroare).

## Pachetul clubului — `CodeMakerClub_Alergator.unitypackage`
Copilul și profesorul descarcă același fișier din lecția 2: `/unity/CodeMakerClub_Alergator.unitypackage`. Copilul îl descarcă, apoi îl importă în Unity. Conținut cerut de lecții:

| Element | Nume exact | Folosit în |
|---|---|---|
| Personaj (3 variante) | prefaburi `Erou_A`, `Erou_B`, `Erou_C` | L2, L10 |
| Animator Controller comun | `Erou_Animator` | L2, L4, L5 |
| Textură monedă (logo club) | `Logo_Moneda.png` | L6 |
| Sunete | `moneda.wav`, `lovitura.wav`, `muzica.mp3` | L10 |

**Animator Controller `Erou_Animator`:**
- Stări: `Alearga` (implicită), `Sare`, `Aluneca`, `Cazut`.
- Parametri: Trigger `Sari`, Trigger `Aluneca`, Bool `Cazut` (numele exacte, cu majuscula de la început).
- Tranziții: `Alearga → Sare` (Sari), `Alearga → Aluneca` (Aluneca), `Sare → Alearga` și `Aluneca → Alearga` la sfârșitul animației (Has Exit Time), `Any State → Cazut` când `Cazut` = true.
- Pe fiecare prefab: componenta **Animator** cu **Apply Root Motion** debifat și Controller = `Erou_Animator`; personajul privește spre **+Z**, cu picioarele la y = 0 față de origine.

Dacă pachetul nu e gata la prima ediție: se poate folosi orice personaj Humanoid cu animații de alergat, sărit și alunecat, legate la același Animator Controller și aceleași nume de parametri.

## Sumă de control pentru profesor
Codul final al celor 4 scripturi (`Jucator`, `CameraUrmareste`, `JocManager`, `GeneratorDrum`) plus `Roteste` se află la sfârșitul **L10** (secțiunea „Cod final”), ca să poți compara rapid un proiect blocat.
