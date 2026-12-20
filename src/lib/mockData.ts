export const cursuri = [
  { id: 'c1', nume: 'C++', descriere: 'Programare în C++ de la zero', culoare: '#2563EB' },
  { id: 'c2', nume: 'Arduino', descriere: 'Electronică și programare cu Arduino', culoare: '#F59E0B' },
  { id: 'c3', nume: 'Blender', descriere: 'Modelare 3D cu Blender', culoare: '#7C3AED' },
  { id: 'c4', nume: 'Python', descriere: 'Programare Python - teorie și jocuri', culoare: '#3776AB' },
  { id: 'c5', nume: 'HTML CSS JavaScript', descriere: 'Site-uri de la zero: HTML, CSS și JavaScript', culoare: '#10B981' },
  { id: 'c6', nume: 'Robotică Lego WeDo 2.0', descriere: 'Robotică cu LEGO WeDo 2.0 — construcție + programare vizuală (2 module)', culoare: '#DC2626' },
  { id: 'c7', nume: 'Scratch', descriere: 'Programare vizuală cu Scratch — jocuri și povești', culoare: '#F97316' },
  { id: 'c8', nume: 'micro:bit', descriere: 'BBC micro:bit — programare cu blocuri MakeCode: LED, butoane, senzori, busolă, liste și funcții (2 module)', culoare: '#00A86B' },
  { id: 'c9', nume: 'Tinkercad 3D', descriere: 'Design 3D simplu cu Tinkercad — forme, print și creativitate', culoare: '#0EA5E9' },
  { id: 'c10', nume: 'micro:bit Python', descriere: 'Python pe micro:bit — senzori, LED și proiecte pe placă', culoare: '#8B5CF6' },
  { id: 'c11', nume: 'Unity', descriere: 'Jocuri 3D cu Unity — scene, scripturi și proiecte interactive', culoare: '#64748B' },
  { id: 'c12', nume: 'Roblox Studio', descriere: 'Jocuri pe Roblox cu Luau — pentru 12+: Studio, scripturi, scor și publicare', culoare: '#E11D48' },
  { id: 'c13', nume: 'AI pentru copii', descriere: 'Ce este inteligența artificială, cum învață și cum o folosim în siguranță — jocuri, discuții și mici experimente', culoare: '#0D9488' },
]

/** Iconuri pe cardurile de landing (opțional) */
export const cursIconLanding: Record<string, string> = {
  c1: '/icons/cpp.png',
  c2: '/icons/arduino.png',
  c3: '/icons/blender.png',
  c4: '/icons/python.png',
  c5: '/icons/html.png',
  c6: '/icons/lego.png',
  c7: '/icons/scratch.png',
  c8: '/icons/microbit.png',
  c9: '/icons/tinkercad.png',
  c10: '/icons/microbit-python.png',
  c11: '/icons/unity.png',
  c12: '/icons/roblox.png',
  c13: '/icons/ai.png',
}

/** Grupe vârstă pe landing — un curs poate apărea în mai multe benzi */
export const grupeVarsta = [
  {
    id: '8-10',
    label: 'Micii Exploratori (8–10 ani)',
    blurb: 'Primii pași în tehnologie prin joacă logică, gândire creativă și construcții\u00A0interactive.',
    curs_ids: ['c6', 'c7', 'c8', 'c9', 'c13'],
  },
  {
    id: '10-14',
    label: 'Micii Creatori Digitali (10–12 ani)',
    blurb: 'De la joacă la proiecte reale: site-uri web, programe în Python, gadgeturi inteligente și modele\u00A03D.',
    curs_ids: ['c5', 'c4', 'c10', 'c3', 'c13'],
  },
  {
    id: '14plus',
    label: 'Micii Programatori (12+ ani)',
    blurb: 'Proiecte și autonomie: C++, Python, site-uri web, Arduino, Unity și Roblox Studio.',
    curs_ids: ['c1', 'c4', 'c5', 'c2', 'c11', 'c12', 'c13'],
  },
] as const

export const cursBlurbLanding: Record<string, string> = {
  c1: 'Logică, algoritmi și primul limbaj serios, de la „Hello World” la proiecte pe consolă.',
  c2: 'LED-uri, senzori și circuite: electronica prinde viață sub mâinile lor.',
  c3: 'Modele 3D, materiale și animații simple într-un studio creativ.',
  c4: 'Primele programe în Python: desenăm cu Turtle, creăm jocuri cu Pygame și învățăm să gândim ca un programator.',
  c5: 'De la pagină goală la site interactiv: HTML, CSS și JavaScript.',
  c6: 'Construim roboți interactivi cu motoare și senzori, apoi le dăm viață prin programare vizuală.',
  c7: 'Blocuri colorate, personaje animate și primele jocuri create de la zero.',
  c8: 'Matrice LED, senzori și proiecte pe o singură placă: învățăm mai întâi cu blocuri vizuale, apoi trecem la Python pe placa fizică.',
  c9: 'Dezvoltăm gândirea spațială: învățăm să construim, să combinăm forme 3D și să proiectăm propriile modele pe calculator.',
  c10: 'Scriem Python direct pe micro:bit: LED, senzori și proiecte pe placa fizică.',
  c11: 'Jocuri și lumi 3D: învățăm crearea scenelor, fizica obiectelor și logica de joc în Unity (C#).',
  c13: 'Ce este inteligența artificială, cum învață din exemple și cum o folosim în siguranță: jocuri, discuții și mici experimente.',
  c12: 'Pentru 12+: Obby pas cu pas — construiești în Studio, apoi Luau, scor pe ecran și publici jocul.',
}

/** Texte diferite pentru același curs, pe categorie de vârstă (au prioritate față de cursBlurbLanding). */
export const cursBlurbLandingPeGrupa: Record<string, Record<string, string>> = {
  '14plus': {
    c4: 'Python, un limbaj folosit și în inteligența artificială: logică, algoritmi, desen cu Turtle și jocuri proprii cu Pygame, pe care le poți arăta prietenilor.',
    c5: 'Pentru cei care știu deja bazele: un site complet cu meniu, galerie și formular, apoi jocuri web: clicker, cuvântul zilei, dino și păsărica zburătoare.',
  },
}

export const module = [
  // C++ — curriculum 5 module × 10 lecții (12+ ani; M5 = bătălia spațială)
  { id: 'm1', curs_id: 'c1', nume: 'Modul 1 — Bazele C++', ordine: 1, badge: 'Junior Coder', descriere: '10 lecții cu un mic proiect în fiecare: afișezi text, folosești variabile, citești date de la tastatură și faci programul să ia decizii cu if și switch. La final: un quiz sau un calculator al tău.' },
  { id: 'm2', curs_id: 'c1', nume: 'Modul 2 — Bucle și vectori', ordine: 2, badge: 'Loop Master', descriere: '10 lecții despre repetare și liste: bucle for, while și do-while, bucle una în alta, apoi vectori, cu care parcurgi, cauți și sortezi date. La final: o arcadă cu meniu.' },
  { id: 'm14', curs_id: 'c1', nume: 'Modul 3 — Funcții, string, algoritmi', ordine: 3, badge: 'Problem Solver', descriere: '10 lecții în care împarți programul în funcții, lucrezi cu texte (string) și rezolvi probleme cu cifre, numere prime și numere aleatoare. Înveți să cauți și să repari greșelile. La final: un generator de parole.' },
  { id: 'm15', curs_id: 'c1', nume: 'Modul 4 — Proiecte și autonomie', ordine: 4, badge: 'CodeMaker Graduate', descriere: '10 lecții, fiecare un proiect: jurnal, listă, agendă, bibliotecă și meniul ei, un animal, X și 0. La final agenda, raftul și jurnalul secret rămân pe disc.' },
  { id: 'm34', curs_id: 'c1', nume: 'Modul 5 — Bătălia spațială', ordine: 5, badge: 'RPG Creator', descriere: '10 lecții, un singur joc în consolă: două hărți în spațiu. Tragi la navele lui, el trage la ale tale, apoi salvezi bătălia. La final o prezinți.' },
  // Arduino — 4 module × 10 lecții (10+ ani; Tinkercad Circuits)
  { id: 'm3', curs_id: 'c2', nume: 'Modul 1 — Primele circuite', ordine: 1, badge: 'Circuit Starter', descriere: '10 lecții cu un mic proiect în fiecare: aprinzi LED-uri, faci semnalizatorul de bicicletă, lumina de veghe, trecerea de pietoni, lampa cu reglaj, lampa colorată, soneria, pianul cu 4 clape și duelul de reflexe. La final: Panoul de lumini.' },
  { id: 'm4', curs_id: 'c2', nume: 'Modul 2 — Senzori', ordine: 2, badge: 'Sensor Scout', descriere: '10 lecții în care placa simte lumea: jurnalul plăcii, veioza automată, termometrul, avertizorul de căldură, parcarea inteligentă, santinela, ghiveciul inteligent, nivela digitală și mini-stația meteo. La final: Casa protejată.' },
  { id: 'm35', curs_id: 'c2', nume: 'Modul 3 — Afișaj și mișcare', ordine: 3, badge: 'Display Maker', descriere: '10 lecții despre afișaj și mișcare: cartea de vizită, panoul de informații, lansarea rachetei, robotul care salută, bariera automată, radarul cu servo, ventilatorul inteligent, seiful cu cod și panglica magică. La final: Telecomanda magică.' },
  { id: 'm36', curs_id: 'c2', nume: 'Modul 4 — Proiecte complete', ordine: 4, badge: 'Arduino Creator', descriere: '10 lecții pentru proiecte complete: planul de inventator, casa inteligentă cu lumini și cu securitate, arena reflexelor, cronometrul de joc, oracolul cu zar, stația meteo de exterior, robotul care ocolește, proiectul final și Consola de comandă.' },
  // Blender
  { id: 'm5', curs_id: 'c3', nume: 'Modul 1 — Primii pași în Blender', ordine: 1, badge: 'Blender Starter', descriere: '10 lecții în care înveți să te miști în Blender: primul fișier 3D, turul obiectului, scara spre cer, racheta spațială, omulețul de zăpadă, căsuța din cuburi, casa colorată, regizorul de lumini și poza finală. La final: mini-diorama.' },
  { id: 'm37', curs_id: 'c3', nume: 'Modul 2 — Modelare în Edit Mode', ordine: 2, badge: 'Mesh Modeler', descriere: '10 lecții de modelare: cubul care se transformă, peisajul din grilă, turnul de castel, robotul cutie, cana de ceai, dealuri și nori, fluturele, pădurea și vulpea. La final: raftul cu robotul, cana, fluturele, bradul și vulpea.' },
  { id: 'm38', curs_id: 'c3', nume: 'Modul 3 — Modificatori și materiale', ordine: 3, badge: 'Modifier Maker', descriere: '10 lecții cu modificatori și materiale: gogoașa, ghiveciul cu cactus, ceasul de perete, cufărul cu comori, cheia veche, bărcuța, ochelarii, acvariul și lanterna. La final: dormitorul.' },
  { id: 'm39', curs_id: 'c3', nume: 'Modul 4 — Proiecte 3D complete', ordine: 4, badge: 'Blender Creator', descriere: '10 lecții, fiecare cu un proiect gata: coroana, scutul, sabia, cavalerul, pălăria de vrăjitor, insula plutitoare, focul de tabără, dragonul și castelul. La final, în expoziție: coroana, scutul, cavalerul, dragonul și castelul.' },
  // Python
  { id: 'm6', curs_id: 'c4', nume: 'Modul 1 — Primii pași în Python', ordine: 1, badge: 'Python Starter', descriere: '10 lecții cu un mic proiect în fiecare: cartea mea de vizită, fișa de jucător, fișa de tipuri, interviul, calculatorul de buzunar, laboratorul de cuvinte, chestionarul, poarta parcului de distracții și oracolul. La final: meniul meu de proiecte.' },
  { id: 'm7', curs_id: 'c4', nume: 'Modul 2 — Repetăm, colecționăm, organizăm', ordine: 2, badge: 'Python Builder', descriere: '10 lecții despre repetare, liste și funcții: numărătoarea rachetei, atelierul de modele, pușculița, păzitorul tezaurului, lista de cumpărături, clasamentul, agenda mea, cutia cu unelte și calculatorul cu funcții. La final: Ghicește numărul.' },
  { id: 'm8', curs_id: 'c4', nume: 'Modul 3 — Desenăm cu Turtle', ordine: 3, badge: 'Turtle Artist', descriere: '10 lecții în care desenezi cu țestoasa: scara țestoasei, omul de zăpadă, galaxia mea, satul meu, mandala mea, tabla de desen, Paint-ul meu, cursa țestoaselor și Prinde steaua. La final: galeria mea de artă.' },
  { id: 'm40', curs_id: 'c4', nume: 'Modul 4 — Jocuri cu Pygame', ordine: 4, badge: 'Game Creator', descriere: '10 lecții în care faci jocuri: ecranul de start, orășelul meu, mingile care ricoșează, nava mea, strânge monedele, ploaia de stele, arena monedelor, Click rapid și jocul meu. La final: expoziția.' },
  // HTML CSS JavaScript — 6 module, câte 10 lecții fiecare (10+ ani, lucru în VS Code)
  { id: 'm9', curs_id: 'c5', nume: 'Modul 1 — HTML I: Prima mea pagină', ordine: 1, badge: 'HTML Starter', descriere: '10 lecții cu un mic proiect în fiecare: prima mea pagină, cartea mea de vizită, povestea mea, rețeta mea, colecția de linkuri, colțul cu poze, pagina colorată, mini-site despre mine și pagina stricată. La final: Site-ul meu de proiecte.' },
  { id: 'm42', curs_id: 'c5', nume: 'Modul 2 — HTML II: Pagini mai bogate', ordine: 2, badge: 'HTML Builder', descriere: '10 lecții în care paginile devin mai bogate: orarul de weekend, programul turneului, clubul secret, votul preferat, paznicul de la intrare, sunetele orașului, excursia imaginară, casa cu camere și cărțile de colecție. La final: Mica enciclopedie.' },
  { id: 'm10', curs_id: 'c5', nume: 'Modul 3 — CSS: Stil și culoare', ordine: 3, badge: 'CSS Stylist', descriere: '10 lecții de CSS: primul fișier de stil, paleta de culori, litere cu personalitate, cutiile paginii, meniul pe un rând, capitole în grilă, pagina prinde viață, apariții pe rând și ecranul de telefon. La final: Pagina a doua.' },
  { id: 'm11', curs_id: 'c5', nume: 'Modul 4 — JavaScript pentru începători', ordine: 4, badge: 'JavaScript Starter', descriere: '10 lecții de JavaScript: fișa în consolă, fișa personajului, zarul și calculatorul, Ghicește numărul, tabla înmulțirii, mai multe încercări, trusa de unelte, clasamentul jocurilor și pagina care reacționează. La final: Testul cu scor.' },
  { id: 'm43', curs_id: 'c5', nume: 'Modul 5 — Site complet: HTML + CSS + JavaScript', ordine: 5, badge: 'Web Designer', descriere: '10 lecții, un singur site: planul, scheletul, antetul cu meniu, secțiunea de intrare, cardurile, galeria, formularul, modul întunecat și raportul de teste. La final: Site-ul publicat.' },
  { id: 'm44', curs_id: 'c5', nume: 'Modul 6 — Jocuri web', ordine: 6, badge: 'Web Game Maker', descriere: '10 lecții în care faci jocuri web: vânătoare de monștri, clicker, Simon spune, Cuvântul zilei pe tablă și la litere, mingea pe canvas, dinozaurul care sare și dinozaurul cu obstacole, și păsărica zburătoare. La final: Colecția mea de jocuri.' },
  { id: 'm45', curs_id: 'c13', nume: 'Modul 1 — AI pentru copii', ordine: 1, badge: 'AI Explorer', descriere: '10 lecții despre inteligența artificială: ce este, cum învață un calculator din exemple, datele ca hrană pentru AI, clasificarea pisică sau câine, predicțiile și de ce mai greșește, greșelile și prejudecățile, AI în viața de zi cu zi, cum vorbim cu un asistent și siguranța datelor personale. La final: Ghidul meu despre AI.' },
  { id: 'm46', curs_id: 'c13', nume: 'Modul 2 — Antrenăm modele AI', ordine: 2, badge: 'AI Maker', descriere: '10 lecții în care lucrezi cu AI pe calculator: laboratorul meu AI, primul meu model, mai multe exemple, testăm și măsurăm, trei categorii și „nu știu”, alt fel de date cu sunet sau mișcare, păcălim modelul, asistentul AI în practică și regulile mele de AI responsabil. La final: Aplicația mea cu AI.' },
  { id: 'm47', curs_id: 'c11', nume: 'Modul 1 — Alergătorul pe pistă', ordine: 1, badge: 'Unity Runner', descriere: '10 lecții în care construiești un joc de alergat în Unity: primul proiect, personajul și camera, trei benzi, săritura și alunecarea, obstacolele și coliziunile, monedele și scorul, drumul fără sfârșit, viteza și dificultatea, meniul, Game Over și recordul. La final: Alergătorul meu.' },
  // Robotică WeDo 2.0
  { id: 'm12', curs_id: 'c6', nume: 'Modul 1 — Construcție și senzori (WeDo 2.0)', ordine: 1, badge: 'Robot Starter', descriere: '10 lecții în care construiești roboți LEGO WeDo 2.0 pas cu pas și îi programezi cu blocuri colorate: motor, viteză, timp, repetări, semnale și senzori. Pornești de la roverul Milo și ajungi la un rover lunar cu misiune. La final îți prezinți robotul și primești insigna Robot Starter.' },
  { id: 'm13', curs_id: 'c6', nume: 'Modul 2 — Proiecte avansate (WeDo 2.0)', ordine: 2, badge: 'Robot Inventor', descriere: '10 lecții în care continui cu Milo: brațul cu senzorul de mișcare și floarea, apoi cleștele care prinde, alarma vulcanului, o alarmă de paznic și un robot care sortează. La final îți prezinți proiectul și primești insigna Robot Inventor.' },
  // Scratch — 6 module × 10 lecții (8–10 ani; M5 și M6 = 10+)
  {
    id: 'm16',
    curs_id: 'c7',
    nume: 'Modul 1 — Primii pași',
    ordine: 1,
    badge: 'Scratch Starter',
    nivel: 'Starter',
    descriere: '10 lecții cu un mic proiect în fiecare: cardul meu animat, lumea mea, plimbarea mea, butonul magic, interviul, concertul, comoara, dansul meu și personajul meu. La final: Galeria Scratch Starter.',
  },
  {
    id: 'm17',
    curs_id: 'c7',
    nume: 'Modul 2 — Logică',
    ordine: 2,
    badge: 'Logic Explorer',
    nivel: 'Explorer',
    descriere: '10 lecții în care proiectele încep să gândească: meciul de fotbal, acvariul, robotul prieten, magazinul de dulciuri, zaruri și calcule, poarta secretă, atelierul de desen, blocurile mele și vânătoarea de bile. La final: Galeria Logic Explorer.',
  },
  {
    id: 'm18',
    curs_id: 'c7',
    nume: 'Modul 3 — Jocuri',
    ordine: 3,
    badge: 'Game Builder',
    nivel: 'Builder',
    descriere: '10 lecții cu jocuri mai mari: pădurea fermecată, sistemul solar în cursă, invazia clonelor, trusa de prim ajutor, Formula 1, capsula timpului, cald și rece, salvează planeta și Zidul magic. La final: Galeria Game Builder.',
  },
  {
    id: 'm19',
    curs_id: 'c7',
    nume: 'Modul 4 — Proiecte și autonomie',
    ordine: 4,
    badge: 'Scratch Creator',
    nivel: 'Creator',
    descriere: '10 lecții, fiecare un joc: Cavalerul și Cheia, Comoara Piratului, curățenie pe orbită, Zidarul și furtuna, ferma de legume, cafeneaua pisicilor, duelul tancurilor, fabrica de monștri și jocul tău, de la idee la publicare. La final: Galeria Scratch Creator.',
  },
  {
    id: 'm28',
    curs_id: 'c7',
    nume: 'Modul 5 — Mecanici de joc · 10+ ani',
    ordine: 5,
    badge: 'Maestru de jocuri',
    nivel: 'Master',
    descriere: '10 lecții despre cum funcționează un joc: gravitație și săritură, lumea mai mare decât ecranul, gardienii castelului, nivele și checkpoint, dragonul de la capăt și magazinul cu upgrade-uri. Apoi proiectul mare: schița, inamicii și jocul complet. La final: prezentarea Maestru de jocuri.',
  },
  {
    id: 'm20',
    curs_id: 'c7',
    nume: 'Modul 6 — Lume de cuburi · 10+ ani',
    ordine: 6,
    badge: 'Cube Crafter',
    nivel: 'Crafter',
    descriere: '10 lecții, un singur joc de cuburi: pământ sub picioare, spargem piatra, construim un adăpost, rucsacul exploratorului, două lumi, noaptea vin creaturile, masa de lucru, misiunea exploratorului și meniul cu ajutor și restart. La final: prezentarea Cube Crafter.',
  },
  // micro:bit — c8: 2 module blocuri (8+) · c10: 2 module Python (10+)
  { id: 'm21', curs_id: 'c8', nume: 'Modul 1 — MakeCode (blocuri)', ordine: 1, badge: 'micro:bit Starter', descriere: '10 lecții cu un mic proiect în fiecare: inima mea, floarea care se deschide, comutatorul de emoții, contorul magic, scutul de energie, farul de pe mare, bila magică, sera inteligentă și seiful secret. La final: insigna inteligentă.' },
  { id: 'm22', curs_id: 'c8', nume: 'Modul 2 — Proiecte Maker (blocuri)', ordine: 2, badge: 'micro:bit Maker', descriere: '10 lecții cu proiecte mai mari, pe o singură placă: panoul de comandă, busola de buzunar, pedometrul, ceasul deșteptător, paznicul rucsacului, jurnalul de măsurători, thereminul cu lumină, doctorul de cod și șarpele de un pixel. La final: expoziția Maker.' },
  { id: 'm23', curs_id: 'c10', nume: 'Modul 1 — Python pe micro:bit', ordine: 1, badge: 'micro:bit Coder', descriere: '10 lecții cu un mic proiect în fiecare: de la blocuri la Python, galeria de imagini, semnalizatorul, cufărul cu monede, detectivul de cameră, roata norocului, biblioteca de desene, traducătorul de blocuri și prietenul de pe placă. La final: expoziția Coder.' },
  { id: 'm41', curs_id: 'c10', nume: 'Modul 2 — Proiecte Python', ordine: 2, badge: 'micro:bit Python Pro', descriere: '10 lecții cu proiecte mai mari: panoul de misiuni, cartea de glume, artistul cu bucle, pianul de buzunar, busola digitală, labirintul înclinat, mesajele secrete, recordul păstrat și Cutia Exploratorului. La final: expoziția Python Pro.' },
  // Roblox Studio — 4 module × 10 lecții (12+ ani; Obby pe verticală)
  { id: 'm24', curs_id: 'c12', nume: 'Modul 1 — Place Builder', ordine: 1, badge: 'Place Builder', descriere: '10 lecții cu un mic proiect în fiecare, încă fără cod: primul meu Place, casa cu trei camere, castelul, parcarea, pădurea, labirintul, zgârie-norul, terenul de joacă și alegerea ta. La final: lumea ta.' },
  { id: 'm25', curs_id: 'c12', nume: 'Modul 2 — Script Starter', ordine: 2, badge: 'Script Starter', descriere: '10 lecții cu primele programe pe lumea deja construită: primul meu mesaj, panoul roșu și panoul albastru, platforma magică, semaforul și poarta, lampa de pe casă, platforma portocalie, butonul magic, scara din cod și ușa sau moneda. La final: Obby-ul meu.' },
  { id: 'm26', curs_id: 'c12', nume: 'Modul 3 — Game Logic', ordine: 3, badge: 'Game Logic', descriere: '10 lecții în care aceeași lume devine un joc: tabelul cu scor, cifrele de pe ecran, butonul care cere voie, serverul verifică, punctul de salvare, cazi și revii, timpul sau viețile, jocul curat și Obby-ul cu scor. La final: Obby-ul meu.' },
  { id: 'm27', curs_id: 'c12', nume: 'Modul 4 — Game Creator', ordine: 4, badge: 'Roblox Creator', descriere: '10 lecții în care închei același joc: trusa de scor, monedele de mâine, paznicul de pe drum, taraba cu preț, lumini și sunete, colegul joacă, lista de greșeli, gata de publicat și Obby-ul gata. La final: Obby-ul publicat.' },
  // Tinkercad 3D — 5 module × 10 lecții (8–10; M5 Design Pro = 10+)
  {
    id: 'm29',
    curs_id: 'c9',
    nume: 'Modul 1 — Bazele Tinkercad',
    ordine: 1,
    badge: 'Shape Starter',
    descriere: '10 lecții cu un mic proiect în fiecare: căsuța din forme simple, omul de zăpadă, fluturele simetric, bucata de brânză, ștampila cu text, barca cu pânze, racheta spațială, castelul cu creneluri și cana cu toartă. La final: insula în miniatură.',
  },
  {
    id: 'm30',
    curs_id: 'c9',
    nume: 'Modul 2 — Obiecte utile',
    ordine: 2,
    badge: 'Object Maker',
    descriere: '10 lecții, în fiecare un obiect practic: șină și raft de perete, suport pentru căști, cutie cu capac, formă pentru biscuiți, săpunieră cu scurgere, suport pentru periuțe, abajur cu decupaje, ghiveci cu farfurie și carcasă cu măsurători precise. La final: un obiect util la alegere.',
  },
  {
    id: 'm31',
    curs_id: 'c9',
    nume: 'Modul 3 — Creativ și mecanic',
    ordine: 3,
    badge: 'Motion Maker',
    descriere: '10 lecții cu piese care se mișcă și se îmbină: roți dințate simple, mașinuță cu roți și axe, morișcă și ventilator, labirint cu bilă, puzzle 3D, set de piese de șah, zaruri personalizate, fortăreață cu pod mobil și carusel cu roată panoramică. La final: un mecanism la alegere.',
  },
  {
    id: 'm32',
    curs_id: 'c9',
    nume: 'Modul 4 — Orașul nostru',
    ordine: 4,
    badge: 'City Builder',
    descriere: '10 lecții în care insula devine un oraș: planul orașului, casa modulară, clădiri înalte, clădiri publice, străzi și intersecții, râul și podul, parcul, transportul în oraș și detaliile urbane. La final: asamblarea și prezentarea orașului comun.',
  },
  {
    id: 'm33',
    curs_id: 'c9',
    nume: 'Modul 5 — Design Pro · 10+ ani',
    ordine: 5,
    badge: 'Design Pro',
    descriere: '10 lecții pentru 10+: precizie în modelare, import SVG, toleranțe pentru printare 3D, piese care se îmbină, cutie cu balama, angrenaj funcțional, forme prin cod, obiect parametric și căruciorul teleghidat. La final: produsul complet.',
  },
]

const genLectii = (modulId: string, titluri: string[]) =>
  titluri.map((titlu, i) => ({ id: `${modulId}-l${i + 1}`, modul_id: modulId, titlu, ordine: i + 1, continut: null }))

export const lectii = [
  // C++ Modul 1 — Bazele
  ...genLectii('m1', [
    'Cartea mea de vizită',
    'Programul meu comentat',
    'Fișa jucătorului',
    'Calculatorul meu',
    'Cartea mea de identitate',
    'Ești admis?',
    'Calificativul tău',
    'Poarta jocului',
    'Meniul cafenelei',
    'Quiz sau Calculator',
  ]),
  // C++ Modul 2 — Bucle și vectori
  ...genLectii('m2', [
    'Lansarea rachetei',
    'Pușculița mea',
    'Codul de la ușă',
    'Automatul de dulciuri',
    'Constructorul de forme',
    'Cutia cu piese',
    'Stația meteo',
    'Colecția mea',
    'Recordurile mele',
    'Arcada de jocuri',
  ]),
  // C++ Modul 3 — Funcții, string, algoritmi
  ...genLectii('m14', [
    'Semaforul virtual',
    'Tabla înmulțirii',
    'Factorialul',
    'Numărător de vocale și consoane',
    'Oglinda cuvintelor',
    'Cifrele unui număr',
    'Verificator de numere prime',
    'Zaruri virtuale',
    'Clinica de cod',
    'Generator de parole',
  ]),
  // C++ Modul 4 — Proiecte
  ...genLectii('m15', [
    'Jurnalul',
    'Lista de făcut',
    'Agenda de contacte',
    'Biblioteca',
    'Meniul bibliotecii',
    'Animalul virtual',
    'X și 0',
    'Agenda salvată',
    'Biblioteca salvată',
    'Jurnalul secret',
  ]),
  // C++ Modul 5 — Bătălia spațială (un singur joc, 10 lecții)
  ...genLectii('m34', [
    'Harta spațială',
    'Nava ascunsă',
    'Două nave',
    'Calculatorul trage',
    'Pe rând',
    'Două hărți',
    'Bătălia salvată',
    'Clinica bătăliei',
    'Gata de arătat',
    'Prezentarea',
  ]),
  // Arduino Modul 1 — Primele circuite
  ...genLectii('m3', [
    'LED-ul care clipește',
    'Semnalizatorul de bicicletă',
    'Lumina de veghe',
    'Trecerea de pietoni',
    'Lampa cu reglaj',
    'Lampa colorată',
    'Soneria de la ușă',
    'Pianul cu 4 clape',
    'Duelul de reflexe',
    'Panoul de lumini',
  ]),
  // Arduino Modul 2 — Senzori
  ...genLectii('m4', [
    'Jurnalul plăcii',
    'Veioza automată',
    'Termometrul camerei',
    'Avertizor de căldură',
    'Parcare inteligentă',
    'Santinela',
    'Ghiveciul inteligent',
    'Nivela digitală',
    'Mini stație meteo',
    'Casa protejată',
  ]),
  // Arduino Modul 3 — Afișaj și mișcare
  ...genLectii('m35', [
    'Cartea de vizită',
    'Panou de informații',
    'Lansarea rachetei',
    'Robotul care salută',
    'Bariera automată',
    'Radar cu servo',
    'Ventilatorul inteligent',
    'Seiful cu cod',
    'Panglica magică',
    'Telecomanda magică',
  ]),
  // Arduino Modul 4 — Proiecte complete
  ...genLectii('m36', [
    'Planul de inventator',
    'Casa inteligentă: lumini și climat',
    'Casa inteligentă: securitate și acces',
    'Arena reflexelor',
    'Cronometru de joc',
    'Oracolul cu zar',
    'Stația meteo de exterior',
    'Robotul care ocolește',
    'Proiectul final',
    'Consola de comandă',
  ]),
  // Blender Modul 1 — Primii pași
  ...genLectii('m5', [
    'Primul fișier 3D',
    'Turul obiectului',
    'Scara spre cer',
    'Racheta spațială',
    'Omulețul de zăpadă',
    'Căsuța din cuburi',
    'Casa colorată',
    'Regizorul de lumini',
    'Poza finală',
    'Mini-diorama',
  ]),
  // Blender Modul 2 — Edit Mode
  ...genLectii('m37', [
    'Cubul care se transformă',
    'Peisajul din grilă',
    'Turnul de castel',
    'Robotul cutie',
    'Cana de ceai',
    'Dealuri și nori',
    'Fluturele',
    'Pădurea low-poly',
    'Vulpea low-poly',
    'Raftul cu figurine',
  ]),
  // Blender Modul 3 — Modificatori și materiale
  ...genLectii('m38', [
    'Gogoașa',
    'Ghiveciul cu cactus',
    'Ceasul de perete',
    'Cufărul cu comori',
    'Cheia veche',
    'Bărcuța',
    'Ochelarii',
    'Acvariul',
    'Lanterna',
    'Dormitorul',
  ]),
  // Blender Modul 4 — Proiecte complete
  ...genLectii('m39', [
    'Coroana',
    'Scutul',
    'Sabia',
    'Cavalerul',
    'Pălăria de vrăjitor',
    'Insula plutitoare',
    'Focul de tabără',
    'Dragonul',
    'Castelul',
    'Expoziția',
  ]),
  ...genLectii('m6', [
    'Cartea mea de vizită',
    'Fișa de jucător',
    'Fișa mea de tipuri',
    'Interviul',
    'Calculatorul de buzunar',
    'Laboratorul de cuvinte',
    'Chestionarul',
    'Poarta parcului de distracții',
    'Oracolul',
    'Meniul meu de proiecte',
  ]),
  ...genLectii('m7', [
    'Numărătoarea rachetei',
    'Atelierul de modele',
    'Pușculița',
    'Păzitorul tezaurului',
    'Lista de cumpărături',
    'Clasamentul',
    'Agenda mea',
    'Cutia cu unelte',
    'Calculatorul cu funcții',
    'Ghicește numărul',
  ]),
  ...genLectii('m8', [
    'Scara țestoasei',
    'Omul de zăpadă',
    'Galaxia mea',
    'Satul meu',
    'Mandala mea',
    'Tabla de desen',
    'Paint-ul meu',
    'Cursa țestoaselor',
    'Prinde steaua',
    'Galeria mea de artă',
  ]),
  ...genLectii('m40', [
    'Ecranul meu de start',
    'Orășelul meu',
    'Mingile care ricoșează',
    'Nava mea',
    'Strânge monedele',
    'Ploaia de stele',
    'Arena monedelor',
    'Click rapid',
    'Jocul meu',
    'Expoziția',
  ]),
  // HTML CSS JavaScript
  ...genLectii('m9', [
    'Prima mea pagină',
    'Cartea mea de vizită',
    'Povestea mea într-o pagină',
    'Rețeta mea',
    'Colecția mea de linkuri',
    'Colțul meu cu poze',
    'Pagina mea colorată',
    'Mini-site despre mine',
    'Repară pagina stricată',
    'Site-ul meu de proiecte',
  ]),
  ...genLectii('m42', [
    'Orarul de weekend',
    'Programul turneului',
    'Clubul secret',
    'Votul preferat',
    'Paznicul de la intrare',
    'Sunetele orașului',
    'Excursia imaginară',
    'Casa cu camere',
    'Cărțile de colecție',
    'Mica enciclopedie',
  ]),
  ...genLectii('m10', [
    'Primul fișier de stil',
    'Paleta de culori',
    'Litere cu personalitate',
    'Cutiile paginii',
    'Meniul pe un rând',
    'Capitole în grilă',
    'Pagina prinde viață',
    'Apariții pe rând',
    'Ecranul de telefon',
    'Pagina a doua',
  ]),
  ...genLectii('m43', [
    'Planul site-ului',
    'Scheletul site-ului',
    'Antetul cu meniu',
    'Secțiunea de intrare',
    'Cardurile',
    'Galeria',
    'Formularul',
    'Modul întunecat',
    'Raportul de teste',
    'Site-ul publicat',
  ]),
  ...genLectii('m11', [
    'Fișa în consolă',
    'Fișa personajului',
    'Zarul și calculatorul',
    'Ghicește numărul',
    'Tabla înmulțirii',
    'Mai multe încercări',
    'Trusa de unelte',
    'Clasamentul jocurilor',
    'Pagina care reacționează',
    'Testul cu scor',
  ]),
  ...genLectii('m44', [
    'Vânătoare de monștri: ținte, scor și cronometru',
    'Clicker: monede, upgrade-uri și salvare automată',
    'Simon spune: culori, secvențe și memorie',
    'Cuvântul zilei I: tabla de joc',
    'Cuvântul zilei II: verificarea literelor',
    'Canvas: desenăm și mișcăm o minge',
    'Dino în deșert I: personaj și salt',
    'Dino în deșert II: obstacole, scor și game over',
    'Păsărica zburătoare',
    'Proiect: Colecția mea de jocuri',
  ]),
  ...genLectii('m45', [
    'Ce este inteligența artificială',
    'Cum învață un calculator: din exemple, nu din reguli',
    'Date: hrana pentru AI',
    'Clasificare: pisică sau câine?',
    'Predicții și probabilități: de ce mai greșește AI',
    'Greșeli și prejudecăți',
    'AI în viața de zi cu zi',
    'Cum vorbim cu un asistent AI',
    'Siguranță și date personale',
    'Proiect: Ghidul meu despre AI',
  ]),
  ...genLectii('m46', [
    'Laboratorul meu AI',
    'Primul meu model',
    'Mai multe exemple, exemple mai bune',
    'Testăm și măsurăm',
    'Trei categorii și „nu știu”',
    'Alt fel de date: sunet sau mișcare',
    'Păcălim modelul',
    'Asistentul AI în practică',
    'AI responsabil: regulile mele',
    'Proiect: Aplicația mea cu AI',
  ]),
  // Unity Modul 1 — Alergătorul pe pistă
  ...genLectii('m47', [
    'Primul meu proiect Unity',
    'Personajul și camera',
    'Trei benzi',
    'Săritura și alunecarea',
    'Obstacole și coliziuni',
    'Monede și scor',
    'Drumul fără sfârșit',
    'Viteză și dificultate',
    'Meniu, Game Over și record',
    'Alergătorul meu + insignă Unity Runner',
  ]),
  ...genLectii('m12', [
    'Milo, roverul de știință',
    'Robotul care trage',
    'Mașina de curse',
    'Simulatorul de cutremur',
    'Broscuța care înoată',
    'Floarea care înflorește',
    'Stăvilarul',
    'Elicopterul de salvare',
    'Camionul de reciclare',
    'Roverul lunar + insigna Robot Starter',
  ]),
  ...genLectii('m13', [
    'Brațul lui Milo',
    'Cleștele',
    'Alarma vulcanului',
    'Proiect: Alarmă / paznic',
    'Proiect: Împingător / sortare',
    'Doi senzori, un robot',
    'Provocare pe echipe (pistă)',
    'Debugging + optimizare',
    'Proiect final WeDo',
    'Showcase + badge Robot Inventor',
  ]),
  // Scratch Modul 1
  ...genLectii('m16', [
    'Cardul meu animat',
    'Lumea mea',
    'Plimbarea mea',
    'Butonul magic',
    'Interviul',
    'Concertul',
    'Comoara',
    'Dansul meu',
    'Personajul meu',
    'Completare + prezentare: Galeria Scratch Starter',
  ]),
  // Scratch Modul 2
  ...genLectii('m17', [
    'Meciul de fotbal',
    'Acvariul',
    'Robotul prieten',
    'Magazinul de dulciuri',
    'Zaruri și calcule',
    'Poarta secretă',
    'Atelierul de desen',
    'Blocurile mele',
    'Vânătoarea de bile',
    'Completare + prezentare: Galeria Logic Explorer',
  ]),
  // Scratch Modul 3
  ...genLectii('m18', [
    'Pădurea fermecată',
    'Sistemul solar în cursă',
    'Invazia clonelor',
    'Trusa de prim ajutor',
    'Formula 1',
    'Capsula timpului',
    'Cald și rece',
    'Salvează planeta',
    'Zidul magic',
    'Completare + prezentare: Galeria Game Builder',
  ]),
  // Scratch Modul 4 — proiecte concrete (fără „greu” în fiecare titlu)
  ...genLectii('m19', [
    'Cavalerul și Cheia',
    'Comoara Piratului',
    'Curățenie pe orbită',
    'Zidarul și furtuna',
    'Ferma de legume',
    'Cafeneaua pisicilor',
    'Duelul tancurilor',
    'Fabrica de monștri',
    'Jocul meu: de la idee la publicare',
    'Galeria Scratch Creator',
  ]),
  // Scratch Modul 5 — Mecanici de joc
  ...genLectii('m28', [
    'Gravitație și săritură',
    'Lumea mai mare decât ecranul',
    'Gardienii castelului',
    'Nivele și checkpoint',
    'Dragonul de la capăt',
    'Magazin și upgrade-uri',
    'Proiectul mare: schița și scheletul',
    'Proiectul mare: inamici și nivele',
    'Proiectul mare: joc complet',
    'Finisări + prezentare: Maestru de jocuri',
  ]),
  // Scratch Modul 6 — Lume de cuburi (începe cu punte de recap)
  ...genLectii('m20', [
    'Pământ sub picioare',
    'Spargem piatra',
    'Construim un adăpost',
    'Rucsacul exploratorului',
    'Două lumi',
    'Noaptea vin creaturile',
    'Masa de lucru',
    'Misiunea exploratorului',
    'Meniu, ajutor și restart',
    'Finisări + prezentare: Cube Crafter',
  ]),
  // micro:bit Modul 1 — blocuri
  ...genLectii('m21', [
    'Inima mea',
    'Floarea care se deschide',
    'Comutatorul de emoții',
    'Contorul magic',
    'Scutul de energie',
    'Farul de pe mare',
    'Bila magică Da / Nu',
    'Sera inteligentă',
    'Seiful secret',
    'Insigna inteligentă + badge micro:bit Starter',
  ]),
  // micro:bit Modul 2 — proiecte blocuri
  ...genLectii('m22', [
    'Panoul de comandă',
    'Busola de buzunar',
    'Pedometrul',
    'Ceasul deșteptător',
    'Paznicul rucsacului',
    'Jurnalul de măsurători',
    'Theremin cu lumină',
    'Doctorul de cod',
    'Șarpele de un pixel',
    'Expoziția Maker + badge micro:bit Maker',
  ]),
  // micro:bit Modul 3 — Python
  ...genLectii('m23', [
    'De la blocuri la Python',
    'Galeria de imagini',
    'Semnalizatorul',
    'Cufărul cu monede',
    'Detectivul de cameră',
    'Roata norocului',
    'Biblioteca de desene',
    'Traducător de blocuri',
    'Prietenul de pe placă',
    'Expoziția Coder + badge',
  ]),
  // micro:bit Python Modul 2 — proiecte
  ...genLectii('m41', [
    'Panoul de misiuni',
    'Cartea de glume',
    'Artistul cu bucle',
    'Pianul de buzunar',
    'Busola digitală',
    'Labirintul înclinat',
    'Mesaje secrete',
    'Recordul păstrat',
    'Cutia Exploratorului',
    'Expoziția Python Pro + badge',
  ]),
  // Roblox Modul 1 — Place Builder
  ...genLectii('m24', [
    'Primul meu Place',
    'Casa cu trei camere',
    'Castelul',
    'Parcarea',
    'Pădurea',
    'Labirintul',
    'Zgârie-norul',
    'Terenul de joacă',
    'Alegerea ta',
    'Lumea ta + insignă Place Builder',
  ]),
  // Roblox Modul 2 — Script Starter
  ...genLectii('m25', [
    'Primul meu mesaj',
    'Panoul roșu și panoul albastru',
    'Platforma magică',
    'Semaforul și poarta',
    'Lampa de pe casă',
    'Platforma portocalie',
    'Butonul magic',
    'Scara din cod',
    'Ușa sau moneda',
    'Obby-ul meu + insignă Script Starter',
  ]),
  // Roblox Modul 3 — Game Logic
  ...genLectii('m26', [
    'Tabelul cu scor',
    'Cifrele de pe ecran',
    'Butonul care cere voie',
    'Serverul verifică',
    'Punctul de salvare',
    'Cazi și revii',
    'Timpul sau viețile',
    'Jocul curat',
    'Obby-ul cu scor',
    'Obby-ul meu + insignă Game Logic',
  ]),
  // Roblox Modul 4 — Game Creator
  ...genLectii('m27', [
    'Trusa de scor',
    'Monedele de mâine',
    'Paznicul de pe drum',
    'Taraba cu preț',
    'Lumini și sunete',
    'Colegul joacă',
    'Lista de greșeli',
    'Gata de publicat',
    'Obby-ul gata',
    'Obby-ul publicat + insignă Roblox Creator',
  ]),
  // Tinkercad Modul 1 — Shape Starter
  ...genLectii('m29', [
    'Căsuța din forme simple',
    'Omul de zăpadă',
    'Fluturele simetric',
    'Bucata de brânză',
    'Ștampila cu text',
    'Barca cu pânze',
    'Racheta spațială',
    'Castelul cu creneluri',
    'Cana cu toartă',
    'Insula în miniatură — mini-proiect + feedback',
  ]),
  // Tinkercad Modul 2 — Object Maker
  ...genLectii('m30', [
    'Șină și raft de perete',
    'Suport pentru căști',
    'Cutie cu capac',
    'Formă pentru biscuiți (cookie cutter)',
    'Săpunieră cu scurgere',
    'Suport pentru periuțe',
    'Abajur cu decupaje',
    'Ghiveci cu farfurie',
    'Carcasă cu măsurători precise',
    'Obiect util la alegere — proiect de modul',
  ]),
  // Tinkercad Modul 3 — Motion Maker
  ...genLectii('m31', [
    'Roți dințate simple',
    'Mașinuță cu roți și axe',
    'Morișcă și ventilator',
    'Labirint cu bilă',
    'Puzzle 3D',
    'Set de piese de șah',
    'Zaruri personalizate',
    'Fortăreață cu pod mobil',
    'Carusel și roată panoramică',
    'Proiect final de modul — mecanism la alegere',
  ]),
  // Tinkercad Modul 4 — City Builder
  ...genLectii('m32', [
    'Planul orașului',
    'Casa modulară',
    'Clădiri înalte',
    'Clădiri publice',
    'Străzi și intersecții',
    'Râul și podul',
    'Parcul',
    'Transport în oraș',
    'Detalii urbane',
    'Asamblare și prezentare — orașul comun',
  ]),
  // Tinkercad Modul 5 — Design Pro
  ...genLectii('m33', [
    'Precizie în modelare',
    'Import SVG',
    'Toleranțe pentru printare 3D',
    'Piese care se îmbină',
    'Cutie cu balama (print-in-place)',
    'Angrenaj funcțional',
    'Codeblocks I — forme prin cod',
    'Codeblocks II — obiect parametric',
    'Căruciorul teleghidat (Sim Lab)',
    'Produs complet — proiect final al cursului',
  ]),
]

export const cursanti: Array<{
  id: string
  nume: string
  prenume: string
  email_parinte: string
  telefon_parinte: string | null
  data_inscriere: string
  activ: boolean
}> = []

export const inscrieri: Array<{
  id: string
  cursant_id: string
  curs_id: string
  data_inscriere: string
}> = []

// Tipuri abonament
export type TipAbonament = 'lunar' | 'pachet'

export const abonamente: Array<{
  id: string
  cursant_id: string
  tip: TipAbonament
  sedinte_incluse: number   // total de predat (inclus bonus pachet)
  pret: number              // lei — Code Maker Club Focsani
  data_start: string
  data_sfarsit: string | null  // null = activ continuu (lunar)
  activ: boolean
}> = []

export const plati: Array<{
  id: string
  cursant_id: string
  abonament_id: string
  suma: number
  data_plata: string
  metoda: 'cash' | 'transfer' | 'card'
  nota: string | null
}> = []

// Ședințe (prezență)
export const sedinte: Array<{
  id: string
  cursant_id: string
  abonament_id: string
  data: string
  prezent: boolean
  nota: string | null
}> = []

export const progres: Array<{
  id: string
  cursant_id: string
  lectie_id: string
  bifat: boolean
  data_bifat: string | null
}> = []
