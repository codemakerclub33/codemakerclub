/**
 * Prezentare scurtă a fiecărui modul, scrisă pentru părinți (fără termeni tehnici inutili).
 * Cheia este id-ul modulului din mockData. Modulele fără text nu afișează nimic.
 */
export const descriereModulParinte: Record<string, string> = {
  // Python
  m6: '10 lecții cu un mic proiect în fiecare: cartea mea de vizită, fișa de jucător, fișa de tipuri, interviul, calculatorul de buzunar, laboratorul de cuvinte, chestionarul, poarta parcului de distracții și oracolul. La final: meniul meu de proiecte.',
  m7: '10 lecții despre repetare, liste și funcții: numărătoarea rachetei, atelierul de modele, pușculița, păzitorul tezaurului, lista de cumpărături, clasamentul, agenda mea, cutia cu unelte și calculatorul cu funcții. La final: Ghicește numărul.',
  m8: '10 lecții în care desenezi cu țestoasa: scara țestoasei, omul de zăpadă, galaxia mea, satul meu, mandala mea, tabla de desen, Paint-ul meu, cursa țestoaselor și Prinde steaua. La final: galeria mea de artă.',
  m40: '10 lecții în care faci jocuri: ecranul de start, orășelul meu, mingile care ricoșează, nava mea, strânge monedele, ploaia de stele, arena monedelor, Click rapid și jocul meu. La final: expoziția.',

  // C++ — același text ca descriere de pe modul
  m1: '10 lecții cu un mic proiect în fiecare: afișezi text, folosești variabile, citești date de la tastatură și faci programul să ia decizii cu if și switch. La final: un quiz sau un calculator al tău.',
  m2: '10 lecții despre repetare și liste: bucle for, while și do-while, bucle una în alta, apoi vectori, cu care parcurgi, cauți și sortezi date. La final: o arcadă cu meniu.',
  m14: '10 lecții în care împarți programul în funcții, lucrezi cu texte (string) și rezolvi probleme cu cifre, numere prime și numere aleatoare. Înveți să cauți și să repari greșelile. La final: un generator de parole.',
  m15: '10 lecții, fiecare un proiect: jurnal, listă, agendă, bibliotecă și meniul ei, un animal, X și 0. La final agenda, raftul și jurnalul secret rămân pe disc.',
  m34: '10 lecții, un singur joc în consolă: două hărți în spațiu. Tragi la navele lui, el trage la ale tale, apoi salvezi bătălia. La final o prezinți.',

  // Arduino
  m3: '10 lecții cu un mic proiect în fiecare: aprinzi LED-uri, faci semnalizatorul de bicicletă, lumina de veghe, trecerea de pietoni, lampa cu reglaj, lampa colorată, soneria, pianul cu 4 clape și duelul de reflexe. La final: Panoul de lumini.',
  m4: '10 lecții în care placa simte lumea: jurnalul plăcii, veioza automată, termometrul, avertizorul de căldură, parcarea inteligentă, santinela, ghiveciul inteligent, nivela digitală și mini-stația meteo. La final: Casa protejată.',
  m35: '10 lecții despre afișaj și mișcare: cartea de vizită, panoul de informații, lansarea rachetei, robotul care salută, bariera automată, radarul cu servo, ventilatorul inteligent, seiful cu cod și panglica magică. La final: Telecomanda magică.',
  m36: '10 lecții pentru proiecte complete: planul de inventator, casa inteligentă cu lumini și cu securitate, arena reflexelor, cronometrul de joc, oracolul cu zar, stația meteo de exterior, robotul care ocolește, proiectul final și Consola de comandă.',

  // Tinkercad 3D
  m29: '10 lecții cu un mic proiect în fiecare: căsuța din forme simple, omul de zăpadă, fluturele simetric, bucata de brânză, ștampila cu text, barca cu pânze, racheta spațială, castelul cu creneluri și cana cu toartă. La final: insula în miniatură.',
  m30: '10 lecții, în fiecare un obiect practic: șină și raft de perete, suport pentru căști, cutie cu capac, formă pentru biscuiți, săpunieră cu scurgere, suport pentru periuțe, abajur cu decupaje, ghiveci cu farfurie și carcasă cu măsurători precise. La final: un obiect util la alegere.',
  m31: '10 lecții cu piese care se mișcă și se îmbină: roți dințate simple, mașinuță cu roți și axe, morișcă și ventilator, labirint cu bilă, puzzle 3D, set de piese de șah, zaruri personalizate, fortăreață cu pod mobil și carusel cu roată panoramică. La final: un mecanism la alegere.',
  m32: '10 lecții în care insula devine un oraș: planul orașului, casa modulară, clădiri înalte, clădiri publice, străzi și intersecții, râul și podul, parcul, transportul în oraș și detaliile urbane. La final: asamblarea și prezentarea orașului comun.',
  m33: '10 lecții pentru 10+: precizie în modelare, import SVG, toleranțe pentru printare 3D, piese care se îmbină, cutie cu balama, angrenaj funcțional, forme prin cod, obiect parametric și căruciorul teleghidat. La final: produsul complet.',

  // Blender
  m5: '10 lecții în care înveți să te miști în Blender: primul fișier 3D, turul obiectului, scara spre cer, racheta spațială, omulețul de zăpadă, căsuța din cuburi, casa colorată, regizorul de lumini și poza finală. La final: mini-diorama.',
  m37: '10 lecții de modelare: cubul care se transformă, peisajul din grilă, turnul de castel, robotul cutie, cana de ceai, dealuri și nori, fluturele, pădurea și vulpea. La final: raftul cu robotul, cana, fluturele, bradul și vulpea.',
  m38: '10 lecții cu modificatori și materiale: gogoașa, ghiveciul cu cactus, ceasul de perete, cufărul cu comori, cheia veche, bărcuța, ochelarii, acvariul și lanterna. La final: dormitorul.',
  m39: '10 lecții, fiecare cu un proiect gata: coroana, scutul, sabia, cavalerul, pălăria de vrăjitor, insula plutitoare, focul de tabără, dragonul și castelul. La final, în expoziție: coroana, scutul, cavalerul, dragonul și castelul.',

  // HTML, CSS, JavaScript
  m9: '10 lecții cu un mic proiect în fiecare: prima mea pagină, cartea mea de vizită, povestea mea, rețeta mea, colecția de linkuri, colțul cu poze, pagina colorată, mini-site despre mine și pagina stricată. La final: Site-ul meu de proiecte.',
  m42: '10 lecții în care paginile devin mai bogate: orarul de weekend, programul turneului, clubul secret, votul preferat, paznicul de la intrare, sunetele orașului, excursia imaginară, casa cu camere și cărțile de colecție. La final: Mica enciclopedie.',
  m10: '10 lecții de CSS: primul fișier de stil, paleta de culori, litere cu personalitate, cutiile paginii, meniul pe un rând, capitole în grilă, pagina prinde viață, apariții pe rând și ecranul de telefon. La final: Pagina a doua.',
  m11: '10 lecții de JavaScript: fișa în consolă, fișa personajului, zarul și calculatorul, Ghicește numărul, tabla înmulțirii, mai multe încercări, trusa de unelte, clasamentul jocurilor și pagina care reacționează. La final: Testul cu scor.',
  m43: '10 lecții, un singur site: planul, scheletul, antetul cu meniu, secțiunea de intrare, cardurile, galeria, formularul, modul întunecat și raportul de teste. La final: Site-ul publicat.',
  m44: '10 lecții în care faci jocuri web: vânătoare de monștri, clicker, Simon spune, Cuvântul zilei pe tablă și la litere, mingea pe canvas, dinozaurul care sare și dinozaurul cu obstacole, și păsărica zburătoare. La final: Colecția mea de jocuri.',
  m45: '10 lecții despre inteligența artificială: ce este, cum învață un calculator din exemple, datele ca hrană pentru AI, clasificarea pisică sau câine, predicțiile și de ce mai greșește, greșelile și prejudecățile, AI în viața de zi cu zi, cum vorbim cu un asistent și siguranța datelor personale. La final: Ghidul meu despre AI.',
  m46: '10 lecții în care lucrezi cu AI pe calculator: laboratorul meu AI, primul meu model, mai multe exemple, testăm și măsurăm, trei categorii și „nu știu”, alt fel de date cu sunet sau mișcare, păcălim modelul, asistentul AI în practică și regulile mele de AI responsabil. La final: Aplicația mea cu AI.',
  m47: '10 lecții în care construiești un joc de alergat în Unity: primul proiect, personajul și camera, trei benzi, săritura și alunecarea, obstacolele și coliziunile, monedele și scorul, drumul fără sfârșit, viteza și dificultatea, meniul, Game Over și recordul. La final: Alergătorul meu.',

  // Robotică LEGO WeDo 2.0
  m12: 'Copilul descoperă robotica cu LEGO WeDo 2.0: construiește pas cu pas zece modele, de la un rover de știință până la un rover lunar, și le dă viață cu motoare și senzori, folosind programare cu blocuri colorate. Învață viteza, timpul, repetările și semnalele, iar la final își prezintă robotul. Are nevoie de kitul LEGO WeDo 2.0 și de un calculator cu Bluetooth.',
  m13: 'Copilul începe cu brațul lui Milo și senzorul de mișcare, apoi construiește un clește care prinde, alarma vulcanului, o alarmă de paznic și un robot care sortează. Lucrează și în echipă la o provocare cu pistă, apoi își prezintă proiectul final.',

  // micro:bit (blocuri)
  m21: '10 lecții cu un mic proiect în fiecare: inima mea, floarea care se deschide, comutatorul de emoții, contorul magic, scutul de energie, farul de pe mare, bila magică, sera inteligentă și seiful secret. La final: insigna inteligentă.',
  m22: '10 lecții cu proiecte mai mari, pe o singură placă: panoul de comandă, busola de buzunar, pedometrul, ceasul deșteptător, paznicul rucsacului, jurnalul de măsurători, thereminul cu lumină, doctorul de cod și șarpele de un pixel. La final: expoziția Maker.',

  // micro:bit (Python)
  m23: '10 lecții cu un mic proiect în fiecare: de la blocuri la Python, galeria de imagini, semnalizatorul, cufărul cu monede, detectivul de cameră, roata norocului, biblioteca de desene, traducătorul de blocuri și prietenul de pe placă. La final: expoziția Coder.',
  m41: '10 lecții cu proiecte mai mari: panoul de misiuni, cartea de glume, artistul cu bucle, pianul de buzunar, busola digitală, labirintul înclinat, mesajele secrete, recordul păstrat și Cutia Exploratorului. La final: expoziția Python Pro.',

  // Scratch
  m16: '10 lecții cu un mic proiect în fiecare: cardul meu animat, lumea mea, plimbarea mea, butonul magic, interviul, concertul, comoara, dansul meu și personajul meu. La final: Galeria Scratch Starter.',
  m17: '10 lecții în care proiectele încep să gândească: meciul de fotbal, acvariul, robotul prieten, magazinul de dulciuri, zaruri și calcule, poarta secretă, atelierul de desen, blocurile mele și vânătoarea de bile. La final: Galeria Logic Explorer.',
  m18: '10 lecții cu jocuri mai mari: pădurea fermecată, sistemul solar în cursă, invazia clonelor, trusa de prim ajutor, Formula 1, capsula timpului, cald și rece, salvează planeta și Zidul magic. La final: Galeria Game Builder.',
  m19: '10 lecții, fiecare un joc: Cavalerul și Cheia, Comoara Piratului, curățenie pe orbită, Zidarul și furtuna, ferma de legume, cafeneaua pisicilor, duelul tancurilor, fabrica de monștri și jocul tău, de la idee la publicare. La final: Galeria Scratch Creator.',
  m28: '10 lecții despre cum funcționează un joc: gravitație și săritură, lumea mai mare decât ecranul, gardienii castelului, nivele și checkpoint, dragonul de la capăt și magazinul cu upgrade-uri. Apoi proiectul mare: schița, inamicii și jocul complet. La final: prezentarea Maestru de jocuri.',
  m20: '10 lecții, un singur joc de cuburi: pământ sub picioare, spargem piatra, construim un adăpost, rucsacul exploratorului, două lumi, noaptea vin creaturile, masa de lucru, misiunea exploratorului și meniul cu ajutor și restart. La final: prezentarea Cube Crafter.',

  // Roblox Studio — același text ca descriere de pe modul
  m24: '10 lecții cu un mic proiect în fiecare, încă fără cod: primul meu Place, casa cu trei camere, castelul, parcarea, pădurea, labirintul, zgârie-norul, terenul de joacă și alegerea ta. La final: lumea ta.',
  m25: '10 lecții cu primele programe pe lumea deja construită: primul meu mesaj, panoul roșu și panoul albastru, platforma magică, semaforul și poarta, lampa de pe casă, platforma portocalie, butonul magic, scara din cod și ușa sau moneda. La final: Obby-ul meu.',
  m26: '10 lecții în care aceeași lume devine un joc: tabelul cu scor, cifrele de pe ecran, butonul care cere voie, serverul verifică, punctul de salvare, cazi și revii, timpul sau viețile, jocul curat și Obby-ul cu scor. La final: Obby-ul meu.',
  m27: '10 lecții în care închei același joc: trusa de scor, monedele de mâine, paznicul de pe drum, taraba cu preț, lumini și sunete, colegul joacă, lista de greșeli, gata de publicat și Obby-ul gata. La final: Obby-ul publicat.',
}
