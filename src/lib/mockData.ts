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
    curs_ids: ['c6', 'c7', 'c8', 'c9'],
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
  // C++ — curriculum 5 module × 10 lecții (12+ ani; M5 = proiect RPG)
  { id: 'm1', curs_id: 'c1', nume: 'Modul 1 — Bazele C++', ordine: 1, badge: 'Junior Coder', descriere: '10 lecții cu un mic proiect în fiecare: afișezi text, folosești variabile, citești date de la tastatură și faci programul să ia decizii cu if și switch. La final: un quiz sau un calculator al tău.' },
  { id: 'm2', curs_id: 'c1', nume: 'Modul 2 — Bucle și vectori', ordine: 2, badge: 'Loop Master', descriere: '10 lecții despre repetare și liste: bucle for, while și do-while, apoi vectori, cu care parcurgi, cauți și sortezi date. La final: o arcadă cu meniu.' },
  { id: 'm14', curs_id: 'c1', nume: 'Modul 3 — Funcții, string, algoritmi', ordine: 3, badge: 'Problem Solver', descriere: '10 lecții în care împarți programul în funcții, lucrezi cu texte (string) și rezolvi probleme cu cifre, numere prime și numere aleatoare. La final: un mini-proiect.' },
  { id: 'm15', curs_id: 'c1', nume: 'Modul 4 — Proiecte și autonomie', ordine: 4, badge: 'CodeMaker Graduate', descriere: '10 lecții în care construiești programe mai mari: fișiere, vector STL, structuri și meniuri. Faci trei proiecte pe consolă: un joc, un magazin și un quiz, apoi le prezinți.' },
  { id: 'm34', curs_id: 'c1', nume: 'Modul 5 — Proiect RPG în consolă', ordine: 5, badge: 'RPG Creator', descriere: '10 lecții, un singur proiect mare: un joc RPG în consolă, cu hartă, erou, inventar, monștri, magazin, misiuni și salvare. La final îl prezinți.' },
  // Arduino — 4 module × 10 lecții (10+ ani; Tinkercad Circuits)
  { id: 'm3', curs_id: 'c2', nume: 'Modul 1 — Primele circuite', ordine: 1, badge: 'Circuit Starter', descriere: '10 lecții cu un mic proiect în fiecare: aprinzi LED-uri, citești butoane, reglezi lumina și faci sunet cu un buzzer. Înveți programul de bază al plăcii: pinMode, digitalWrite, if, for și switch. La final: un panou cu mai multe moduri.' },
  { id: 'm4', curs_id: 'c2', nume: 'Modul 2 — Senzori', ordine: 2, badge: 'Sensor Scout', descriere: '10 lecții în care placa simte lumea din jur: lumină, temperatură, distanță, mișcare și umiditate. Faci o veioză automată, un termometru, o parcare cu senzor și o mini-stație meteo. La final: o casă care ne protejează.' },
  { id: 'm35', curs_id: 'c2', nume: 'Modul 3 — Afișaj și mișcare', ordine: 3, badge: 'Display Maker', descriere: '10 lecții despre afișaj și mișcare: ecranul LCD, servomotorul, motorul și telecomanda. Faci o numărătoare inversă, o barieră automată, un radar, un ventilator și un seif cu cod. La final: o telecomandă magică.' },
  { id: 'm36', curs_id: 'c2', nume: 'Modul 4 — Proiecte complete', ordine: 4, badge: 'Arduino Creator', descriere: '10 lecții pentru proiecte complete: pornești de la un plan de inventator, apoi construiești o casă inteligentă, o arenă a reflexelor, un cronometru de șah, un oracol cu zar, o stație meteo de exterior și un robot care ocolește obstacolele. Apoi îți faci proiectul final. La final: o consolă de comandă cu mai multe moduri.' },
  // Blender
  { id: 'm5', curs_id: 'c3', nume: 'Modul 1 — Primii pași în Blender', ordine: 1, badge: 'Blender Starter', descriere: '10 lecții în care înveți să te miști în Blender și să construiești din forme simple: un omuleț de zăpadă, o rachetă, o căsuță. Apoi le dai culoare, lumină și faci prima imagine randată. La final: o mini-diorama, adică o scenă 3D în miniatură, în care aduni figurinele făcute în lecțiile trecute.' },
  { id: 'm37', curs_id: 'c3', nume: 'Modul 2 — Modelare în Edit Mode', ordine: 2, badge: 'Mesh Modeler', descriere: '10 lecții de modelare în Edit Mode: vârfuri, muchii și fețe, extrude, bevel, loop cut și simetrie. Faci un turn de castel, un robot, o cană, un fluture și o vulpe în stil low-poly. La final: un raft cu toate figurinele tale, randat ca într-o vitrină.' },
  { id: 'm38', curs_id: 'c3', nume: 'Modul 3 — Modificatori și materiale', ordine: 3, badge: 'Modifier Maker', descriere: '10 lecții în care folosești modificatori și materiale: Subdivision, Solidify, Array, Bevel și Boolean. Faci fructe, un gard, un cufăr și brânza cu găuri, apoi texturi și lumini. La final: camera ta 3D.' },
  { id: 'm39', curs_id: 'c3', nume: 'Modul 4 — Proiecte 3D complete', ordine: 4, badge: 'Blender Creator', descriere: '10 lecții pentru proiecte 3D complete: pornești de la idee și schiță, modelezi un personaj și o insulă plutitoare, adaugi lumini și atmosferă și exporți scena. La final: o expoziție cu lucrările tale.' },
  // Python
  { id: 'm6', curs_id: 'c4', nume: 'Modul 1 — Primii pași în Python', ordine: 1, badge: 'Python Starter', descriere: '10 lecții cu un mic proiect în fiecare: afișezi text, folosești variabile, citești date de la tastatură și faci programul să ia decizii cu if, and, or și not. Adaugi și puțin noroc cu random. La final: un meniu care adună proiectele din lecțiile trecute.' },
  { id: 'm7', curs_id: 'c4', nume: 'Modul 2 — Repetăm, colecționăm, organizăm', ordine: 2, badge: 'Python Builder', descriere: '10 lecții despre repetare, liste și funcții: bucle for și while, liste, dicționare și funcții proprii. Faci o numărătoare a rachetei, o pușculiță, o agendă și un calculator cu funcții. La final: jocul „Ghicește numărul”.' },
  { id: 'm8', curs_id: 'c4', nume: 'Modul 3 — Desenăm cu Turtle', ordine: 3, badge: 'Turtle Artist', descriere: '10 lecții în care desenezi cu broasca țestoasă din Turtle: forme, culori, spirale, stele și mandale. O comanzi apoi de la tastatură și cu mouse-ul, faci un om de zăpadă, un sat și o cursă a țestoaselor. La final: o galerie cu desenele tale.' },
  { id: 'm40', curs_id: 'c4', nume: 'Modul 4 — Jocuri cu Pygame', ordine: 4, badge: 'Game Creator', descriere: '10 lecții în care faci jocuri cu Pygame: fereastră, forme, mișcare, tastatură, coliziuni, scor și vieți, apoi clase și salvarea recordului. Faci un joc cu monede, unul cu ploaie de stele și o arenă. La final: jocul tău, prezentat la expoziție.' },
  // HTML CSS JavaScript — 6 module, câte 10 lecții fiecare (10+ ani, lucru în VS Code)
  { id: 'm9', curs_id: 'c5', nume: 'Modul 1 — HTML I: Prima mea pagină', ordine: 1, badge: 'HTML Starter', descriere: '10 lecții cu un mic proiect în fiecare: scrii scheletul unei pagini, apoi titluri, liste, linkuri, imagini și culori. Legi mai multe pagini într-un mini-site și înveți să repari greșelile cu DevTools. La final: un site care adună proiectele din lecțiile trecute.' },
  { id: 'm42', curs_id: 'c5', nume: 'Modul 2 — HTML II: Pagini mai bogate', ordine: 2, badge: 'HTML Builder', descriere: '10 lecții în care paginile devin mai bogate: tabele, formulare cu validare, audio, video și hărți, apoi taguri cu înțeles și div, span, id și class. La final: mica ta enciclopedie despre un oraș, un sport sau un joc.' },
  { id: 'm10', curs_id: 'c5', nume: 'Modul 3 — CSS: Stil și culoare', ordine: 3, badge: 'CSS Stylist', descriere: '10 lecții de CSS în care dai stil paginilor: culori, fonturi, cutia elementelor, flexbox, grid, hover, animații și adaptare la telefon. La final: „Pagina a doua”, o galerie cu carduri.' },
  { id: 'm11', curs_id: 'c5', nume: 'Modul 4 — JavaScript pentru începători', ordine: 4, badge: 'JavaScript Starter', descriere: '10 lecții de JavaScript, de la console.log la pagini care reacționează: variabile, decizii, bucle, funcții, liste și obiecte, apoi DOM și evenimente. La final: o pagină interactivă.' },
  { id: 'm43', curs_id: 'c5', nume: 'Modul 5 — Site complet: HTML + CSS + JavaScript', ordine: 5, badge: 'Web Designer', descriere: '10 lecții în care construiești un site de 3–4 pagini: plan, meniu, secțiune de intrare, carduri, galerie, formular de contact, mod întunecat și versiune pe telefon. La final: site-ul tău, publicat gratuit și prezentat.' },
  { id: 'm44', curs_id: 'c5', nume: 'Modul 6 — Jocuri web', ordine: 6, badge: 'Web Game Maker', descriere: '10 lecții în care faci jocuri web cu HTML, CSS și JavaScript: vânătoare de monștri, clicker, Simon spune, cuvântul zilei, dino în deșert și păsărica zburătoare. La final: colecția ta de jocuri.' },
  { id: 'm45', curs_id: 'c13', nume: 'Modul 1 — AI pentru copii', ordine: 1, badge: 'AI Explorer', descriere: 'Ce este inteligența artificială, cum învață din exemple, unde greșește și cum o folosim în siguranță.' },
  { id: 'm46', curs_id: 'c13', nume: 'Modul 2 — Antrenăm modele AI', ordine: 2, badge: 'AI Maker', descriere: '10 lecții în care lucrezi cu AI pe calculator: antrenezi modele cu obiecte, sunete și mișcări, le testezi și le îmbunătățești, înveți unde greșesc și cum folosești responsabil un asistent AI. La final: aplicația ta cu AI.' },
  // Robotică WeDo 2.0
  { id: 'm12', curs_id: 'c6', nume: 'Modul 1 — Construcție și senzori (WeDo 2.0)', ordine: 1, badge: 'Robot Starter', descriere: '10 lecții în care construiești roboți LEGO WeDo 2.0 pas cu pas și îi programezi cu blocuri colorate: motor, viteză, timp, repetări, semnale și senzori. Pornești de la roverul Milo și ajungi la un rover lunar cu misiune. La final îți prezinți robotul și primești insigna Robot Starter.' },
  { id: 'm13', curs_id: 'c6', nume: 'Modul 2 — Proiecte avansate (WeDo 2.0)', ordine: 2, badge: 'Robot Inventor' },
  // Scratch — 6 module × 10 lecții (8–10 ani; M5 și M6 = 10+)
  {
    id: 'm16',
    curs_id: 'c7',
    nume: 'Modul 1 — Primii pași',
    ordine: 1,
    badge: 'Scratch Starter',
    nivel: 'Starter',
    descriere: '10 lecții cu un mic proiect în fiecare: faci un card animat, o lume cu decoruri, un personaj care se plimbă, un buton magic, un interviu, un concert și o vânătoare de comori. Înveți mișcarea, aspectul, sunetul, coordonatele și repetarea. La final: galeria ta de proiecte.',
  },
  {
    id: 'm17',
    curs_id: 'c7',
    nume: 'Modul 2 — Logică',
    ordine: 2,
    badge: 'Logic Explorer',
    nivel: 'Explorer',
    descriere: '10 lecții în care proiectele tale încep să gândească: un meci de fotbal, un acvariu, un robot prieten, un magazin de dulciuri, zaruri, o poartă secretă și o vânătoare de bile. Înveți decizii cu dacă, variabile, operatori, desenul cu stiloul și propriile tale blocuri. La final: galeria ta de logică.',
  },
  {
    id: 'm18',
    curs_id: 'c7',
    nume: 'Modul 3 — Jocuri',
    ordine: 3,
    badge: 'Game Builder',
    nivel: 'Builder',
    descriere: '10 lecții cu jocuri mai mari: o pădure fermecată, o cursă în sistemul solar, o invazie de clone, o trusă de prim ajutor, Formula 1, capsula timpului, un joc de cald și rece și salvarea planetei. Înveți clone, liste, cronometru, sunet și scor. La final: jocul „Zidul magic” și o galerie cu jocurile tale.',
  },
  {
    id: 'm19',
    curs_id: 'c7',
    nume: 'Modul 4 — Proiecte și autonomie',
    ordine: 4,
    badge: 'Scratch Creator',
    nivel: 'Creator',
    descriere: '9 jocuri independente, fiecare cu start, final și restart, și o galerie la final. Jocurile au mai multe personaje care vorbesc între ele prin mesaje: un cavaler și o cheie, o comoară de pirați, curățenie pe orbită, un Tetris cu zidar, o fermă de legume, o cafenea a pisicilor, un duel de tancuri pentru doi jucători și o fabrică de monștri. Combini variabile, clone, liste și blocuri proprii cu intrări. În lecția 9 îți faci propriul joc, de la idee la publicare. La final: prezentare și insigna Scratch Creator.',
  },
  {
    id: 'm28',
    curs_id: 'c7',
    nume: 'Modul 5 — Mecanici de joc · 10+ ani',
    ordine: 5,
    badge: 'Maestru de jocuri',
    nivel: 'Master',
    descriere: '10 lecții despre cum funcționează un joc adevărat: gravitație și săritură, hărți care se derulează, inamici care patrulează, liste și inventar, blocuri proprii și magazin cu monede. Cu ele construiești un platformer complet, în lecțiile 7–10. La final: prezentare și insigna Maestru de jocuri.',
  },
  {
    id: 'm20',
    curs_id: 'c7',
    nume: 'Modul 6 — Lume de cuburi · 10+ ani',
    ordine: 6,
    badge: 'Cube Crafter',
    nivel: 'Crafter',
    descriere: '10 lecții, un singur joc: o lume de cuburi. Pas cu pas construiești harta și mișcarea pe grilă, spargerea și punerea blocurilor, rucsacul, două lumi cu portal, creaturile care vin noaptea, crafting la masa de lucru, misiuni cu câștig și timp, un meniu cu ghid. La final adaugi sunete și un record, îți prezinți lumea și primești insigna Cube Crafter.',
  },
  // micro:bit — c8: 2 module blocuri (8+) · c10: 2 module Python (10+)
  { id: 'm21', curs_id: 'c8', nume: 'Modul 1 — MakeCode (blocuri)', ordine: 1, badge: 'micro:bit Starter', descriere: '10 lecții cu un mic proiect în fiecare: trimiți programe pe placă, desenezi pe LED-uri, folosești butoanele, variabilele, deciziile, buclele și senzorii. La final: o insignă inteligentă care adună proiectele din lecțiile trecute.' },
  { id: 'm22', curs_id: 'c8', nume: 'Modul 2 — Proiecte Maker (blocuri)', ordine: 2, badge: 'micro:bit Maker', descriere: '10 lecții cu proiecte mai mari, pe o singură placă: busolă, pedometru, ceas deșteptător, alarmă, jurnal de măsurători, theremin și un șarpe pe 25 de LED-uri. Înveți liste, funcții și depanare. La final: o expoziție Maker cu proiectele tale.' },
  { id: 'm23', curs_id: 'c10', nume: 'Modul 1 — Python pe micro:bit', ordine: 1, badge: 'micro:bit Coder', descriere: '10 lecții cu un mic proiect în fiecare: treci de la blocuri la Python și scrii primele programe pe placă. Folosești imagini pe LED-uri, butoane, decizii, bucle, funcții și senzori. Faci un semnalizator, un cufăr cu monede, o roată a norocului și un prieten de pe placă. La final: o expoziție cu proiectul tău.' },
  { id: 'm41', curs_id: 'c10', nume: 'Modul 2 — Proiecte Python', ordine: 2, badge: 'micro:bit Python Pro', descriere: '10 lecții cu proiecte mai mari, pe o singură placă: liste, bucle, sunet, busolă, hărți, text și fișiere. Faci un panou de misiuni, o carte de glume, un pian de buzunar, o busolă, un labirint înclinat și un jurnal care își amintește datele. La final: o expoziție cu proiectul tău.' },
  // Roblox Studio — 4 module × 10 lecții (12+ ani; Obby pe verticală)
  { id: 'm24', curs_id: 'c12', nume: 'Modul 1 — Place Builder', ordine: 1, badge: 'Place Builder' },
  { id: 'm25', curs_id: 'c12', nume: 'Modul 2 — Script Starter', ordine: 2, badge: 'Script Starter' },
  { id: 'm26', curs_id: 'c12', nume: 'Modul 3 — Game Logic', ordine: 3, badge: 'Game Logic' },
  { id: 'm27', curs_id: 'c12', nume: 'Modul 4 — Game Creator', ordine: 4, badge: 'Roblox Creator' },
  // Tinkercad 3D — 5 module × 10 lecții (8–10; M5 Design Pro = 10+)
  {
    id: 'm29',
    curs_id: 'c9',
    nume: 'Modul 1 — Bazele Tinkercad',
    ordine: 1,
    badge: 'Shape Starter',
    descriere: '10 proiecte pentru primii pași: cunoști Tinkercad, construiești din forme simple (casă, om de zăpadă, barcă, rachetă, castel), faci găuri și text 3D. La final: o insulă în miniatură.',
  },
  {
    id: 'm30',
    curs_id: 'c9',
    nume: 'Modul 2 — Obiecte utile',
    ordine: 2,
    badge: 'Object Maker',
    descriere: '10 lecții, în fiecare câte două obiecte practice pentru birou, baie și acasă, cu mărimi exacte și piese care se potrivesc, plus o provocare cu un obiect mai complicat. La final: un obiect util la alegere, cu piesa lui pereche.',
  },
  {
    id: 'm31',
    curs_id: 'c9',
    nume: 'Modul 3 — Creativ și mecanic',
    ordine: 3,
    badge: 'Motion Maker',
    descriere: '10 proiecte cu piese care se mișcă și se îmbină: roți dințate, mașinuță, morișcă, labirint, puzzle, pod mobil. La final: un mecanism ales de tine.',
  },
  {
    id: 'm32',
    curs_id: 'c9',
    nume: 'Modul 4 — Orașul nostru',
    ordine: 4,
    badge: 'City Builder',
    descriere: '10 lecții pe plăci: fiecare construiește zona lui din orașul comun, la aceeași scară (case, clădiri, străzi, râu, parc, mașini). La final: asamblare și prezentare.',
  },
  {
    id: 'm33',
    curs_id: 'c9',
    nume: 'Modul 5 — Design Pro · 10+ ani',
    ordine: 5,
    badge: 'Design Pro',
    descriere: '10 lecții tehnice, recomandate de la 10 ani: precizie, toleranțe pentru print, îmbinări, angrenaj, Codeblocks și Sim Lab (opționale). La final: un produs complet.',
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
    'Funcții fără parametri',
    'Funcții cu parametri',
    'Funcții cu return',
    'String — bazele',
    'String — căutare și litere',
    'Algoritmi pe cifre',
    'Divizibilitate + numere prime',
    'Numere aleatoare (rand) + probleme combinate',
    'Debugging + stil de cod',
    'Recapitulare Modul 3 — mini-proiect',
  ]),
  // C++ Modul 4 — Proiecte
  ...genLectii('m15', [
    'Fișiere text — citire și scriere',
    'Vector din STL (std::vector)',
    'Structuri (struct)',
    'Vector de structuri',
    'Meniuri + stare program',
    'Proiect A — Joc pe consolă',
    'Proiect B — Magazin / inventar',
    'Proiect C — Quiz educațional',
    'Optimizare + prezentare',
    'Showcase final',
  ]),
  // C++ Modul 5 — Proiect RPG în consolă (un singur proiect, 10 lecții)
  ...genLectii('m34', [
    'Ideea jocului + harta',
    'Jucătorul (struct): nume, viață, scor',
    'Mișcarea între camere',
    'Obiecte și inventar (vector)',
    'Monștri și luptă (rand)',
    'Magazin și monede',
    'Misiuni și condiții de câștig',
    'Salvare și încărcare (fișiere)',
    'Curățare cod + depanare',
    'Prezentare + finalul jocului',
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
    'Subdivision: fructe rotunde',
    'Solidify: coșul și fereastra',
    'Array: gardul și scara',
    'Bevel: cufărul cu comori',
    'Boolean: brânza cu găuri',
    'Curbe: țeava și șarpele',
    'Materiale: galeria de materiale',
    'Texturi simple: pământ și iarbă',
    'Studio foto: lumini și fundal',
    'Proiect: camera mea 3D',
  ]),
  // Blender Modul 4 — Proiecte complete
  ...genLectii('m39', [
    'De la idee la schiță',
    'Personajul I: corpul',
    'Personajul II: față și membre',
    'Personajul III: culori și poziție',
    'Insula plutitoare I: terenul',
    'Insula plutitoare II: detalii',
    'Lumini și atmosferă',
    'Scenă ordonată și export',
    'Proiect final: construcția',
    'Expoziția + verificare finală',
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
    'Alegem subiectul și facem planul',
    'Scheletul site-ului',
    'Antet și meniu (inclusiv pe telefon)',
    'Secțiunea de intrare (hero)',
    'Carduri',
    'Galerie cu imagine mărită',
    'Pagina de contact cu verificare',
    'Detalii care fac diferența: mod întunecat și buton „sus”',
    'Versiunea pe telefon și teste',
    'Publicare și prezentare',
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
    'Recap M1 + misiunea Modulului 2',
    'Proiect: Braț / ridicător',
    'Proiect: Bariera / poarta automată',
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
    'Script vs LocalScript + print',
    'Client vs Server',
    'Variabile',
    'if / then / else',
    'Funcții simple',
    'Eveniment Touched',
    'ClickDetector',
    'for / while (simplu)',
    'Mini-proiect: ușă sau monedă',
    'Completare + prezentare + insignă Script Starter',
  ]),
  // Roblox Modul 3 — Game Logic
  ...genLectii('m26', [
    'leaderstats (scor pe jucător)',
    'GUI: scor pe ecran',
    'RemoteEvent (client → server)',
    'Serverul decide (securitate Minim)',
    'Checkpoint cu script',
    'Cădere / respawn',
    'Timer sau vieți',
    'Bucla de joc curată',
    'Mini-proiect: Obby + scor',
    'Completare + prezentare + insignă Game Logic',
  ]),
  // Roblox Modul 4 — Game Creator
  ...genLectii('m27', [
    'ModuleScript',
    'DataStore Minim',
    'NPC / inamic simplu',
    'Inventar sau shop (Minim) + securitate ca M3',
    'Polish: lumini, sunete, UI',
    'Playtest cu colegii',
    'Depanare + listă de bug-uri',
    'Pregătire publish',
    'Proiect final jucabil (Obby-ul tău)',
    'Publish + prezentare + insignă Roblox Creator',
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
