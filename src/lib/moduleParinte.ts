/**
 * Prezentare scurtă a fiecărui modul, scrisă pentru părinți (fără termeni tehnici inutili).
 * Cheia este id-ul modulului din mockData. Modulele fără text nu afișează nimic.
 */
export const descriereModulParinte: Record<string, string> = {
  // Python
  m6: 'Copilul face cunoștință cu Python și scrie primele programe: le dă nume și valori, face calcule, pune întrebări utilizatorului și îl lasă pe calculator să decidă. La final adună proiectele din lecții într-un meniu.',
  m7: 'Copilul învață să repete o acțiune, să oprească o repetare la timp, să țină informații în liste, într-un clasament și într-o agendă, și să-și împartă programele în bucăți reutilizabile. Face numărătoarea unei rachete, modele, o pușculiță, un păzitor de tezaur și un calculator. Proiectul final este un joc în care calculatorul alege un număr, iar copilul îl ghicește.',
  m8: 'Copilul desenează cu cod: formele, culorile, spiralele, omul de zăpadă, satul și mandalele apar pe ecran din instrucțiuni. Apoi controlează desenul cu tastatura și cu mouse-ul, face o cursă a țestoaselor și jocul Prinde steaua, apoi o galerie de artă proprie.',
  m40: 'Copilul construiește jocuri adevărate: personaje care se mișcă, monede de strâns, scor, vieți și inamici, cu un record care se salvează. Își face propriul joc și îl prezintă la final într-o mică expoziție.',

  // C++
  m1: 'Copilul învață bazele programării în C++: cum păstrează programul informații, cum face calcule și cum ia decizii. Modulul se termină cu un mini-proiect în care folosește tot ce a învățat.',
  m2: 'Copilul învață să repete o acțiune de multe ori, și o repetiție în interiorul alteia, apoi să lucreze cu liste de numere: le parcurge, caută în ele și le sortează. Modulul se încheie cu o arcadă de jocuri cu meniu, făcută chiar de el.',
  m14: 'Copilul învață să împartă programul în bucăți mici cu nume (funcții), să lucreze cu text și să rezolve probleme cu numere, de la cifre și divizori până la numere prime și zaruri. Învață și să caute și să repare greșelile din cod. La final face un generator de parole.',
  m15: 'Copilul face câte un proiect la fiecare lecție: un jurnal, o listă, o agendă, o bibliotecă, un animal virtual și un joc de X și 0. Învață să păstreze pe disc agenda, raftul de cărți și un jurnal care se deschide cu parolă.',
  m34: 'Copilul construiește pas cu pas un joc în consolă: bătălia spațială. Are două hărți, navele lui și ale sale. Trageți pe rând. Jocul se poate salva, iar la final copilul îl prezintă.',

  // Arduino
  m3: 'Copilul construiește primele circuite adevărate cu Arduino: aprinde LED-uri, face un semnalizator de bicicletă, o lumină de veghe, o trecere de pietoni, o lampă colorată, o sonerie, un pian cu patru clape și un duel de reflexe. La final adună lampa, lampa colorată și soneria în Panoul de lumini.',
  m4: 'Copilul învață cum simte Arduino lumea: lumină, căldură, distanță, mișcare, umiditatea pământului și înclinarea. Construiește o veioză automată, un termometru, un senzor de parcare, o alarmă, un ghiveci care cere apă, o nivelă digitală și o mică stație meteo. La final face Casa protejată.',
  m35: 'Copilul învață să afișeze mesaje pe un ecran, să miște un motoraș servo și să comande lucruri cu butoane și cod. Construiește lansarea unei rachete, o barieră automată, un radar, un ventilator, un seif cu cod și o panglică de lumini. La final face Telecomanda magică.',
  m36: 'Copilul pornește de la o idee, o desenează ca schemă și o transformă în proiecte complete: casa inteligentă, arena reflexelor, cronometrul de joc, oracolul cu zar, stația meteo de exterior și robotul care ocolește obstacolele. Își face proiectul final, apoi Consola de comandă, pe care o prezintă.',

  // Tinkercad 3D
  m29: 'Copilul învață să se miște în spațiul 3D din Tinkercad și să construiască din forme simple: o căsuță, un om de zăpadă, un fluture, o barcă, o rachetă și un castel. Învață să schimbe mărimea pieselor, să facă găuri, să scrie text 3D și să-și numească și să-și salveze proiectele. La final își face o insulă în miniatură.',
  m30: 'Copilul proiectează obiecte care chiar pot fi folosite. La fiecare lecție face două obiecte: de exemplu o șină de perete și un raft cu console, un suport pentru căști de birou și unul de agățat de birou, o cutie dreptunghiulară și una rotundă, un tăietor pentru biscuiți în formă de stea și unul cu forma desenată de copil, o săpunieră și un grătar, un abajur și un lampion, o carcasă pentru Arduino și una pentru micro:bit. Cei mai rapizi încearcă și o provocare cu un obiect mai complicat. Învață să lucreze cu mărimi exacte, să facă piese care se potrivesc una cu alta și să măsoare înainte să deseneze. Încheie cu un obiect util ales de el.',
  m31: 'Copilul proiectează piese care se mișcă și se îmbină: roți dințate, o mașinuță cu roți și axe, o morișcă de vânt, un labirint cu bilă, un puzzle 3D și o fortăreață cu pod mobil. Învață de ce o piesă mobilă are nevoie de un mic joc și cum se fac seturi de piese care arată la fel. La final își alege un mecanism al lui.',
  m32: 'Copilul continuă insula din primul modul și construiește, împreună cu grupa, un oraș întreg: case, blocuri, școală, străzi, râu cu pod care se ridică, parc cu carusel, mașini și felinare. Toți folosesc aceeași placă și aceeași scară, iar plăcile se așază apoi una lângă alta.',
  m33: 'Pentru copiii de peste 10 ani. După oraș, copilul duce piesele în atelier: mărimi exacte, joc pentru print, îmbinări, cutia de scrisori a școlii, roți dințate care se potrivesc, șiruri făcute prin cod și un cărucior în simulator. La final alege o piesă din oraș și o prezintă ca produs, în trei mărimi. Părțile cu cod și simulator sunt opționale.',

  // Blender
  m5: 'Copilul învață să se miște în spațiul 3D din Blender și să creeze forme simple: o rachetă, un om de zăpadă și o căsuță din cuburi, cu culori, lumini și o primă imagine finală. Modulul se termină cu o mini-dioramă.',
  m37: 'Copilul învață să modeleze obiecte mai complicate, trăgând și modelând forme: un turn de castel, un robot, o cană, dealuri, un fluture, o pădure și o vulpe. La final pune pe raft robotul, cana, fluturele, bradul și vulpea și randează raftul.',
  m38: 'Copilul învață modificatori și materiale pe obiecte întregi: gogoașă, ghiveci, ceas, cufăr, cheie, barcă, ochelari, acvariu și lanternă. La final le adună într-un dormitor, luminat de lanternă.',
  m39: 'Copilul termină câte un proiect 3D în fiecare lecție: coroană, scut, sabie, cavaler, pălărie, insulă, foc, dragon și castel. La final pune în expoziție coroana, scutul, cavalerul, dragonul și castelul.',

  // HTML, CSS, JavaScript
  m9: 'Copilul învață cum se face o pagină web: titluri, texte, liste, linkuri, imagini și culori. Face un mini-site despre el și repară o pagină stricată. La final adună proiectele în Site-ul meu de proiecte.',
  m42: 'Copilul face pagini mai bogate, cu tabele, formulare cu verificare, sunet, video și hărți. La final construiește Mica enciclopedie, despre un oraș, un sport sau un joc.',
  m10: 'Copilul învață să dea stil paginilor: culori, fonturi, așezare pe pagină, efecte la trecerea mouse-ului și animații. Învață și cum să arate bine paginile pe telefon. La final face Pagina a doua, o galerie cu carduri.',
  m11: 'Copilul învață primele noțiuni de JavaScript: să facă calcule, să ia decizii, să repete acțiuni și să lucreze cu liste și obiecte. Apoi face pagina să reacționeze la clicuri și la ce scrie utilizatorul. La final face Testul cu scor.',
  m43: 'Copilul construiește un site cu trei pagini, în același folder, de-a lungul a zece lecții: meniu, intrare, carduri, galerie cu poză mărită, formular care verifică textul și mod întunecat. La final îl testează și îl prezintă.',
  m44: 'Copilul construiește șapte jocuri care merg în browser: un joc cu monștri, un clicker, Simon spune, Cuvântul zilei, o minge pe canvas, un dinozaur care sare și o păsărică zburătoare. La final le adună în Colecția mea de jocuri, cu recorduri.',
  m45: 'Copilul află ce este inteligența artificială, cum învață din exemple, de ce mai greșește și cum o folosește în siguranță. Lucrează cu jocuri, discuții și foi de lucru. La final face propriul „Ghid despre AI”.',
  m46: 'Copilul lucrează cu AI pe calculator: antrenează modele cu obiecte, sunete și mișcări, le testează, vede unde greșesc și învață să folosească responsabil un asistent AI. La final prezintă propria aplicație cu AI.',

  // Robotică LEGO WeDo 2.0
  m12: 'Copilul descoperă robotica cu LEGO WeDo 2.0: construiește pas cu pas zece modele, de la un rover de știință până la un rover lunar, și le dă viață cu motoare și senzori, folosind programare cu blocuri colorate. Învață viteza, timpul, repetările și semnalele, iar la final își prezintă robotul. Are nevoie de kitul LEGO WeDo 2.0 și de un calculator cu Bluetooth.',
  m13: 'Copilul începe cu brațul lui Milo și senzorul de mișcare, apoi construiește un clește care prinde, alarma vulcanului, o alarmă de paznic și un robot care sortează. Lucrează și în echipă la o provocare cu pistă, apoi își prezintă proiectul final.',

  // micro:bit (blocuri)
  m21: 'Copilul învață să programeze placa micro:bit cu blocuri colorate: imagini pe LED-uri, butoane, mișcare și senzori de lumină și temperatură. Construiește un seif secret și o insignă inteligentă.',
  m22: 'Copilul face proiecte mai mari pe o singură placă micro:bit: un panou de comandă, o busolă, un pedometru, un ceas deșteptător, o alarmă și un joc cu un șarpe pe 25 de LED-uri. Învață liste, funcții și depanare, iar la final prezintă proiectele într-o expoziție.',

  // micro:bit (Python)
  m23: 'Copilul trece de la blocuri la Python pe placa micro:bit: scrie cod pentru imagini, butoane, senzori, întâmplare și liste. Învață cum se traduce ce știa în cod scris.',
  m41: 'Copilul construiește proiecte mai mari în Python pe micro:bit: un pian de buzunar, o busolă digitală, un labirint pe care îl înclini și mesaje cu cod. Își salvează recordurile și își prezintă proiectul la final.',

  // Scratch
  m16: 'Copilul face câte un proiect mic la fiecare lecție: un card animat, o lume, o plimbare, un buton magic, un interviu, un concert, o vânătoare de comori, un dans și personajul lui. La final le adună într-o galerie și le prezintă.',
  m17: 'Copilul face proiecte care iau decizii: un meci de fotbal, un acvariu, un robot prieten, un magazin de dulciuri, zaruri, o poartă secretă, un atelier de desen, blocuri proprii și o vânătoare de bile. La final le adună într-o galerie.',
  m18: 'Copilul face jocuri mai mari: o pădure fermecată, o cursă în sistemul solar, o invazie de clone, o trusă de prim ajutor, Formula 1, capsula timpului, un joc de cald și rece și salvarea planetei. La final face jocul Zidul magic și o galerie cu jocurile lui.',
  m19: 'Copilul face opt jocuri de sine stătătoare: un cavaler și o cheie, o comoară de pirați, curățenie pe orbită, un zidar care prinde cărămizi, o fermă de legume, o cafenea a pisicilor, un duel de tancuri și o fabrică de monștri. În lecția 9 își face propriul joc. La final îl prezintă.',
  m28: 'Copilul învață cum funcționează un joc: săritură, o lume mai mare decât ecranul, gardieni, nivele cu punct de salvare, un dragon și un magazin. Apoi construiește un joc de platformă complet și îl prezintă.',
  m20: 'Copilul construiește, lecție cu lecție, o lume de cuburi: pământ, spargere și construire, rucsac, două lumi, creaturi de noapte, o masă de lucru, o misiune și un meniu. La final adaugă sunete și un record și își prezintă lumea.',

  // Roblox Studio
  m24: 'Copilul construiește în Roblox Studio prima lui lume, încă fără cod: o casă cu trei camere, un castel, o parcare, o pădure, un labirint, un zgârie-nori și un teren de joacă. Pune startul, finalul și punctele unde reapare. La final leagă etapele și își prezintă lumea.',
  m25: 'Copilul scrie primele programe pe lumea deja construită: un mesaj, panoul roșu și panoul albastru, platforma magică, semaforul cu poartă, lampa de pe casă, platforma portocalie, butonul magic și scara făcută din cod. Alege o ușă sau monede. La final prezintă Obby-ul care reacționează.',
  m26: 'Copilul transformă aceeași lume într-un joc: fiecare are scorul lui, cifrele apar pe ecran, butonul cere voie înainte de premiu, iar jocul verifică plata. Pune puncte de salvare, la cădere revine acolo, și alege timpul sau viețile. La final prezintă Obby-ul cu scor.',
  m27: 'Copilul încheie același joc: adună regulile de scor într-un singur loc, păstrează monedele pentru data viitoare, pune un paznic pe drum și o tarabă la care prețul e verificat de joc. Adaugă lumini și sunete, lasă un coleg să joace, repară greșelile și pregătește jocul de publicat. La final îl prezintă.',
}
