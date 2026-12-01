# Scratch Modul 6 — Lume de cuburi

**Code Maker Club** · **8–10 ani** · Badge / **insignă:** **Cube Crafter**  
**Proiecte:** 1 proiect pe toate 10 lecțiile (Lume de cuburi).  
**Stil:** schelet M1–M5 (Obiectiv, Minim/Complet, Pas cu pas, Schema pe scurt) · **ștachetă avansată** pe tot modulul.  
**Premisă:** **un singur joc** pe 10 ședințe · `Prenume_Nume_M6_LumeCuburi`  
**Nu** e Minecraft oficial — inspirat din idee (grilă / sparge / pune / inventar / craft).  
**Culori blocuri:** [`_culori-scratch.md`](../_culori-scratch.md)

| # | Fișier | Titlu / focus |
|---|--------|----------------|
| 1 | [L1-Pamant-sub-picioare.md](./L1-Pamant-sub-picioare.md) | Pământ sub picioare (hartă din listă + erou pe grilă) |
| 2 | [L2-Spargem-piatra.md](./L2-Spargem-piatra.md) | Spargem piatra (minat, rază, lovituri, resurse) |
| 3 | [L3-Construim-adapost.md](./L3-Construim-adapost.md) | Construim un adăpost (snap, tasta E, resurse) |
| 4 | [L4-Rucsacul-exploratorului.md](./L4-Rucsacul-exploratorului.md) | Rucsacul exploratorului (inventar în listă, capacitate, cristal) |
| 5 | [L5-Doua-lumi.md](./L5-Doua-lumi.md) | Două lumi (pădure + peșteră, portal) |
| 6 | [L6-Noaptea-vin-creaturile.md](./L6-Noaptea-vin-creaturile.md) | Noaptea vin creaturile (clone, urmărire, viață) |
| 7 | [L7-Masa-de-lucru.md](./L7-Masa-de-lucru.md) | Masa de lucru (crafting 2→1, rețete din liste) |
| 8 | [L8-Misiunea-exploratorului.md](./L8-Misiunea-exploratorului.md) | Misiunea exploratorului (misiuni din date, câștig) |
| 9 | [L9-Meniu-ajutor-restart.md](./L9-Meniu-ajutor-restart.md) | Meniu, ajutor și restart (stare, Start, ghid) |
| 10 | [L10-Finisari-prezentare-Cube-Crafter.md](./L10-Finisari-prezentare-Cube-Crafter.md) | Finisări + prezentare: Cube Crafter (sunete, record, insignă) |

**Flux:** același fișier L1→L10.  
**Ce trebuie să știi:** Modul 3–5 (ideal **M5 Reguli de joc** — grilă / liste / clone).

---

## Ce acoperă Modulul 6 (harta)

| Idee | Unde |
|------|------|
| Hartă din listă + erou pe grilă | L1 |
| Spargi + rază de minat + resurse | L2 |
| Pui pe grilă (snap) + consum resurse | L3 |
| Rucsac în listă (3 tipuri, capacitate) | L4 |
| 2 zone (pădure + peșteră), portal | L5 |
| Zi/noapte, creaturi din clone, viață | L6 |
| Crafting din rețete în liste | L7 |
| Misiuni din date + victorie + timp | L8 |
| Meniu Start (stare), ghid, restart curat | L9 |
| Sunete, record de timp, prezentare, **Cube Crafter** | L10 |

### 3 reguli tehnice (pe tot modulul)

1. **Snap la grilă (32):**  
   `x_grilă = rotunjește(poziție_mouse_x / 32) × 32` (la fel pe y) — blocurile se așază drept.  
2. **Rază de minat:** minezi / construiești doar dacă `distanța până la Erou < 100` (sau similar).  
3. **Controale separate:** **clic stânga** = sparge · **tasta E** (sau `C`) = pune. *(Clic dreapta = Complet/Bonus — nestabil pe unele PC-uri.)*

**Nu facem:** 3D, multiplayer online, lume infinită, craft cu zeci de rețete.

### Minim pe blocuri (ștachetă)

| Bloc | Minim |
|------|--------|
| L1–L3 | Hartă + spargi + pui **rulează** (cu rază) |
| L4–L6 | Rucsac + 2 zone + creaturi/viață pe **același** joc |
| L7–L9 | Craft + misiuni + meniu; coleg joacă fără ajutor |
| L10 | Sunete + record + prezentare 1–2 min + insignă |

Module: `../modul1/` · `../modul2/` · `../modul3/` · `../modul4/` · `../modul5/` (Reguli de joc)
