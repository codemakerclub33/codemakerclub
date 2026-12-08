# Exemplu pentru profesor. Se rulează lângă programul copilului.
# Nu se copiază în folderul copilului. Personajele sunt desenate din forme.

import math
import random
import pygame

pygame.init()
LATIME = 600
INALTIME = 650
ecran = pygame.display.set_mode((LATIME, INALTIME))
pygame.display.set_caption("Aparatorii galaxiei")
ceas = pygame.time.Clock()
font = pygame.font.Font(None, 32)
font_mare = pygame.font.Font(None, 70)

FISIER_RECORD = "record_galaxie.txt"
DURATA_SCUT = 5000

def citeste_record():
    try:
        with open(FISIER_RECORD, "r") as f:
            return int(f.read().strip())
    except (FileNotFoundError, ValueError):
        return 0

def salveaza_record(valoare):
    with open(FISIER_RECORD, "w") as f:
        f.write(str(valoare))

def scrie(text, x, y, culoare=(255, 255, 255), fnt=None, centrat=False):
    if fnt is None:
        fnt = font
    imagine = fnt.render(text, True, culoare)
    if centrat:
        x = x - imagine.get_width() // 2
    ecran.blit(imagine, (x, y))

def dificultate(nivel):
    return {
        "viteza_min": 2 + nivel,
        "viteza_max": 4 + nivel,
        "pauza": max(15, 60 - nivel * 8),
    }

def scut_activ(pana, acum):
    return pana > acum

def inima(x, y, culoare):
    pygame.draw.circle(ecran, culoare, (x - 6, y), 7)
    pygame.draw.circle(ecran, culoare, (x + 6, y), 7)
    pygame.draw.polygon(ecran, culoare, [(x - 13, y + 2), (x + 13, y + 2), (x, y + 18)])

class Nava:
    def __init__(self):
        self.rect = pygame.Rect(0, 0, 50, 40)
        self.viteza = 7
        self.reseteaza()

    def reseteaza(self):
        self.rect.midbottom = (LATIME // 2, INALTIME - 25)

    def muta(self, taste):
        if taste[pygame.K_LEFT] or taste[pygame.K_a]:
            self.rect.x -= self.viteza
        if taste[pygame.K_RIGHT] or taste[pygame.K_d]:
            self.rect.x += self.viteza
        self.rect.clamp_ip(ecran.get_rect())

    def deseneaza(self):
        r = self.rect
        pygame.draw.polygon(ecran, (255, 160, 0), [(r.centerx - 8, r.bottom), (r.centerx + 8, r.bottom), (r.centerx, r.bottom + 14)])
        pygame.draw.polygon(ecran, (0, 200, 255), [(r.centerx, r.top), (r.left, r.bottom), (r.right, r.bottom)])

class Glont:
    def __init__(self, x, y):
        self.rect = pygame.Rect(0, 0, 6, 16)
        self.rect.midbottom = (x, y)
        self.viteza = 10

    def muta(self):
        self.rect.y -= self.viteza

    def a_iesit(self):
        return self.rect.bottom < 0

    def deseneaza(self):
        pygame.draw.rect(ecran, (255, 240, 100), self.rect, border_radius=3)

class Meteorit:
    def __init__(self, x, y, raza, viteza):
        self.raza = raza
        self.viteza = viteza
        self.rect = pygame.Rect(0, 0, 2 * raza, 2 * raza)
        self.rect.center = (x, y)

    def muta(self):
        self.rect.y += self.viteza

    def a_iesit(self):
        return self.rect.top > INALTIME

    def deseneaza(self):
        pygame.draw.circle(ecran, (130, 125, 120), self.rect.center, self.raza)
        pygame.draw.circle(ecran, (95, 90, 85), (self.rect.centerx - self.raza // 3, self.rect.centery - self.raza // 4), self.raza // 4)
        pygame.draw.circle(ecran, (95, 90, 85), (self.rect.centerx + self.raza // 3, self.rect.centery + self.raza // 3), self.raza // 5)

class Particula:
    def __init__(self, x, y, dx, dy, viata, culoare):
        self.x = x
        self.y = y
        self.dx = dx
        self.dy = dy
        self.viata = viata
        self.culoare = culoare

    def muta(self):
        self.x += self.dx
        self.y += self.dy
        self.viata -= 1

    def deseneaza(self):
        pygame.draw.circle(ecran, self.culoare, (int(self.x), int(self.y)), max(1, self.viata // 8))

class Buton:
    def __init__(self, text, x, y, latime, inaltime):
        self.text = text
        self.rect = pygame.Rect(x, y, latime, inaltime)

    def este_apasat(self, pozitie):
        return self.rect.collidepoint(pozitie)

    def deseneaza(self):
        if self.rect.collidepoint(pygame.mouse.get_pos()):
            culoare = (70, 140, 255)
        else:
            culoare = (40, 90, 200)
        pygame.draw.rect(ecran, culoare, self.rect, border_radius=12)
        pygame.draw.rect(ecran, (255, 255, 255), self.rect, 2, border_radius=12)
        imagine = font.render(self.text, True, (255, 255, 255))
        ecran.blit(imagine, imagine.get_rect(center=self.rect.center))

nava = Nava()
gloante = []
meteoriti = []
particule = []
stele = []
for i in range(60):
    stele.append([random.randint(0, LATIME), random.randint(0, INALTIME), random.randint(1, 3)])

butoane_meniu = [Buton("Joaca", 200, 330, 200, 55), Buton("Iesire", 200, 410, 200, 55)]
butoane_final = [Buton("Din nou", 200, 400, 200, 55), Buton("Meniu", 200, 480, 200, 55)]

joc = {"stare": "meniu", "scor": 0, "vieti": 3, "nivel": 1, "record": citeste_record(),
       "scut_pana": 0, "ultimul_foc": 0, "orb": None}

def joc_nou():
    joc["stare"] = "joc"
    joc["scor"] = 0
    joc["vieti"] = 3
    joc["nivel"] = 1
    joc["scut_pana"] = 0
    joc["ultimul_foc"] = 0
    joc["orb"] = None
    gloante.clear()
    meteoriti.clear()
    particule.clear()
    nava.reseteaza()

def explozie(x, y, culoare, cate=14):
    for i in range(cate):
        unghi = random.uniform(0, 2 * math.pi)
        viteza = random.uniform(1, 5)
        particule.append(Particula(x, y, math.cos(unghi) * viteza, math.sin(unghi) * viteza, random.randint(20, 40), culoare))

cadru = 0
ruleaza = True
while ruleaza:
    acum = pygame.time.get_ticks()

    for eveniment in pygame.event.get():
        if eveniment.type == pygame.QUIT:
            ruleaza = False
        if eveniment.type == pygame.KEYDOWN:
            if eveniment.key == pygame.K_ESCAPE:
                ruleaza = False
            if eveniment.key == pygame.K_p:
                if joc["stare"] == "joc":
                    joc["stare"] = "pauza"
                elif joc["stare"] == "pauza":
                    joc["stare"] = "joc"
        if eveniment.type == pygame.MOUSEBUTTONDOWN:
            if joc["stare"] == "meniu":
                if butoane_meniu[0].este_apasat(eveniment.pos):
                    joc_nou()
                elif butoane_meniu[1].este_apasat(eveniment.pos):
                    ruleaza = False
            elif joc["stare"] == "final":
                if butoane_final[0].este_apasat(eveniment.pos):
                    joc_nou()
                elif butoane_final[1].este_apasat(eveniment.pos):
                    joc["stare"] = "meniu"

    if joc["stare"] != "pauza":
        for s in stele:
            s[1] += s[2]
            if s[1] > INALTIME:
                s[1] = 0
                s[0] = random.randint(0, LATIME)
        for p in particule:
            p.muta()
        particule[:] = [p for p in particule if p.viata > 0]

    if joc["stare"] == "joc":
        cadru += 1
        dif = dificultate(joc["nivel"])
        nava.muta(pygame.key.get_pressed())

        if pygame.key.get_pressed()[pygame.K_SPACE] and acum - joc["ultimul_foc"] > 220:
            gloante.append(Glont(nava.rect.centerx, nava.rect.top))
            joc["ultimul_foc"] = acum

        if cadru % dif["pauza"] == 0:
            r = random.randint(15, 35)
            meteoriti.append(Meteorit(random.randint(r, LATIME - r), -r, r, random.randint(dif["viteza_min"], dif["viteza_max"])))

        for g in gloante:
            g.muta()
        for m in meteoriti:
            m.muta()
        gloante[:] = [g for g in gloante if not g.a_iesit()]
        meteoriti[:] = [m for m in meteoriti if not m.a_iesit()]

        for g in gloante[:]:
            for m in meteoriti[:]:
                if g.rect.colliderect(m.rect):
                    gloante.remove(g)
                    meteoriti.remove(m)
                    joc["scor"] += 1
                    joc["nivel"] = joc["scor"] // 10 + 1
                    explozie(m.rect.centerx, m.rect.centery, (255, 160, 0))
                    break

        for m in meteoriti[:]:
            if m.rect.colliderect(nava.rect):
                meteoriti.remove(m)
                explozie(m.rect.centerx, m.rect.centery, (255, 160, 0))
                if not scut_activ(joc["scut_pana"], acum):
                    joc["vieti"] -= 1
                    explozie(nava.rect.centerx, nava.rect.centery, (255, 60, 60), 24)

        if joc["orb"] is None and random.randint(1, 600) == 1:
            joc["orb"] = pygame.Rect(random.randint(20, LATIME - 44), -24, 24, 24)
        if joc["orb"] is not None:
            joc["orb"].y += 3
            if joc["orb"].colliderect(nava.rect):
                joc["scut_pana"] = acum + DURATA_SCUT
                joc["orb"] = None
            elif joc["orb"].top > INALTIME:
                joc["orb"] = None

        if joc["vieti"] <= 0:
            joc["stare"] = "final"
            if joc["scor"] > joc["record"]:
                joc["record"] = joc["scor"]
                salveaza_record(joc["record"])

    ecran.fill((5, 5, 25))
    for s in stele:
        stralucire = 80 + 50 * s[2]
        pygame.draw.rect(ecran, (stralucire, stralucire, stralucire), (s[0], s[1], s[2], s[2]))

    if joc["stare"] == "meniu":
        scrie("APARATORII", LATIME // 2, 130, (255, 220, 0), font_mare, True)
        scrie("GALAXIEI", LATIME // 2, 195, (255, 220, 0), font_mare, True)
        scrie("Stanga/Dreapta = mergi, SPATIU = tragi", LATIME // 2, 270, (200, 200, 200), None, True)
        for b in butoane_meniu:
            b.deseneaza()
        scrie("Record: " + str(joc["record"]), LATIME // 2, 500, (120, 255, 120), None, True)
    else:
        for m in meteoriti:
            m.deseneaza()
        for g in gloante:
            g.deseneaza()
        if joc["orb"] is not None:
            pygame.draw.circle(ecran, (80, 200, 255), joc["orb"].center, 12)
            pygame.draw.circle(ecran, (255, 255, 255), joc["orb"].center, 12, 2)
        for p in particule:
            p.deseneaza()
        if joc["stare"] != "final":
            nava.deseneaza()
            if scut_activ(joc["scut_pana"], acum):
                pygame.draw.circle(ecran, (120, 220, 255), nava.rect.center, 42, 3)

        scrie("Scor: " + str(joc["scor"]), 10, 10)
        scrie("Nivel: " + str(joc["nivel"]), 10, 40)
        scrie("Record: " + str(joc["record"]), 10, 70, (255, 220, 0))
        for i in range(3):
            if i < joc["vieti"]:
                inima(LATIME - 30 - i * 35, 22, (230, 30, 60))
            else:
                inima(LATIME - 30 - i * 35, 22, (80, 80, 90))
        if scut_activ(joc["scut_pana"], acum):
            ramas = (joc["scut_pana"] - acum) / DURATA_SCUT
            pygame.draw.rect(ecran, (80, 200, 255), (10, INALTIME - 24, int(150 * ramas), 14))
            scrie("SCUT", 170, INALTIME - 28)

        if joc["stare"] == "pauza":
            scrie("PAUZA", LATIME // 2, 280, (255, 255, 255), font_mare, True)
        if joc["stare"] == "final":
            scrie("GAME OVER", LATIME // 2, 200, (255, 90, 90), font_mare, True)
            scrie("Scor final: " + str(joc["scor"]), LATIME // 2, 290, (255, 255, 255), None, True)
            scrie("Record: " + str(joc["record"]), LATIME // 2, 330, (255, 220, 0), None, True)
            for b in butoane_final:
                b.deseneaza()

    pygame.display.flip()
    ceas.tick(60)

pygame.quit()
