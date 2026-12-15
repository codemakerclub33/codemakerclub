# Roblox Modul 2 — Script Starter (Luau pe Obby)

**Code Maker Club** · Roblox Studio · Badge: **Script Starter**  
**Public:** **12+ ani** · primul cod Luau pe **lumea din M1**  
**Convenție:** `Srv_` = Script (server) · `Cli_` = LocalScript (client)  
**Place:** copie a lumii din M1, salvată `Prenume_Nume_M2`. `_M1` rămâne copie de siguranță. Scripturile stau **pe** etapele deja construite (pod, casă, zgârie-nori, teren de joacă), nu pe o bază goală.

Fiecare lecție are schița din Modulul 1: desen ASCII, săgeți colorate (roșu = X, verde = Y, albastru = Z), două proiecte, plan de 120 de minute, **Bonus ★★★**. Dificultatea e peste M1: M1 așază piese; M2 face piesele să reacționeze, cu Output curat.

| # | Fișier | Titlu |
|---|--------|--------|
| 1 | L1-Script-si-LocalScript.md | Primul meu mesaj |
| 2 | L2-Client-vs-Server.md | Panoul roșu și panoul albastru |
| 3 | L3-Variabile.md | Platforma magică |
| 4 | L4-If-then-else.md | Semaforul și poarta |
| 5 | L5-Functii.md | Lampa de pe casă |
| 6 | L6-Touched.md | Platforma portocalie |
| 7 | L7-ClickDetector.md | Butonul magic |
| 8 | L8-For-While.md | Scara din cod |
| 9 | L9-Mini-proiect-Mecanism.md | Ușa sau moneda |
| 10 | L10-Completare-si-prezentare.md | Obby-ul meu + insignă Script Starter |

---

## Ce acoperă Modulul 2

| Concept | Unde |
|---------|------|
| Script / LocalScript, Output, erori | L1 |
| **Client vs server** (de ce contează) | L2 |
| Variabile, tipuri simple | L3 |
| if / else | L4 |
| **Funcții** (înainte de evenimente) | L5 |
| Touched (atingere Part) — folosește funcții din L5 | L6 |
| Click pe Part | L7 |
| Bucle simple | L8 |
| Capstone: **1 mecanism** pe Obby (ușă **sau** monedă) | L9–L10 |

**De ce funcții înainte de Touched:** `Touched:Connect(function(hit) … end)` e o funcție. Predăm L5, apoi L6 — nu „rețetă oarbă” înainte de concept (lecție învățată din Scratch: nu folosi formal ceva înainte să-l denumești).

**Nu în M2:** leaderstats pe ecran (GUI), RemoteEvent, DataStore, ModuleScript.

**Checkpoint special (recomandat pe fiecare L):** „Scriptul **rulează fără eroare** în Output” — separat de „face deja ce vreau”.

## Minim vs Complet (modul)

| | M2 |
|--|-----|
| **Minim** | Un mecanism (ex. monedă dispare la Touched) + prefix Srv_/Cli_ corect |
| **Complet** | + ușă **sau** al 2-lea mecanism + prezentare |

Modul 1: `../modul1/` · Modul 3: `../modul3/` · Curriculum: `../README.md`
