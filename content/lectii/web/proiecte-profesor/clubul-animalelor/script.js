// ===== Meniul pe telefon =====
const butonMeniu = document.querySelector("#butonMeniu");
const meniu = document.querySelector("#meniu");

if (butonMeniu !== null && meniu !== null) {
  butonMeniu.addEventListener("click", function () {
    const esteDeschis = meniu.classList.toggle("deschis");
    butonMeniu.setAttribute("aria-expanded", esteDeschis);
  });
}

// ===== Galeria: imaginea mărită =====
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightboxImg");
const butonInchide = document.querySelector("#inchide");
const miniaturi = document.querySelectorAll(".mini");

let butonDeschis = null;

function deschideImagine(buton) {
  const poza = buton.querySelector("img");
  lightboxImg.src = poza.src;
  lightboxImg.alt = poza.alt;
  lightbox.hidden = false;
  butonDeschis = buton;
  butonInchide.focus();
}

function inchideImagine() {
  lightbox.hidden = true;
  lightboxImg.removeAttribute("src");

  if (butonDeschis !== null) {
    butonDeschis.focus();
    butonDeschis = null;
  }
}

if (lightbox !== null) {
  for (const mini of miniaturi) {
    mini.addEventListener("click", function () {
      deschideImagine(mini);
    });
  }

  butonInchide.addEventListener("click", inchideImagine);

  lightbox.addEventListener("click", function (eveniment) {
    if (eveniment.target === lightbox) {
      inchideImagine();
    }
  });

  document.addEventListener("keydown", function (eveniment) {
    if (eveniment.key === "Escape" && !lightbox.hidden) {
      inchideImagine();
    }
  });
}

// ===== Formularul de contact =====
const formular = document.querySelector("#formular");

function arataEroare(camp, elementEroare, mesaj) {
  elementEroare.textContent = mesaj;
  camp.classList.toggle("invalid", mesaj !== "");
}

if (formular !== null) {
  const porecla = document.querySelector("#porecla");
  const animal = document.querySelector("#animal");
  const mesaj = document.querySelector("#mesaj");
  const numarator = document.querySelector("#numarator");
  const rezultat = document.querySelector("#rezultat");

  const eroarePorecla = document.querySelector("#eroarePorecla");
  const eroareAnimal = document.querySelector("#eroareAnimal");
  const eroareMesaj = document.querySelector("#eroareMesaj");

  mesaj.addEventListener("input", function () {
    numarator.textContent = `${mesaj.value.length} / 300`;
  });

  function arePosibileDatePersonale(text) {
    return text.includes("@") || /\d{6,}/.test(text);
  }

  formular.addEventListener("submit", function (eveniment) {
    eveniment.preventDefault();
    rezultat.textContent = "";

    const textPorecla = porecla.value.trim();
    const textMesaj = mesaj.value.trim();
    let erori = 0;

    if (textPorecla.length < 3) {
      arataEroare(porecla, eroarePorecla, "Porecla trebuie să aibă cel puțin 3 caractere.");
      erori = erori + 1;
    } else if (arePosibileDatePersonale(textPorecla)) {
      arataEroare(porecla, eroarePorecla, "Nu scrie email sau număr de telefon.");
      erori = erori + 1;
    } else {
      arataEroare(porecla, eroarePorecla, "");
    }

    if (animal.value === "") {
      arataEroare(animal, eroareAnimal, "Alege un animal din listă.");
      erori = erori + 1;
    } else {
      arataEroare(animal, eroareAnimal, "");
    }

    if (textMesaj.length < 10) {
      arataEroare(mesaj, eroareMesaj, "Mesajul trebuie să aibă cel puțin 10 caractere.");
      erori = erori + 1;
    } else if (arePosibileDatePersonale(textMesaj)) {
      arataEroare(mesaj, eroareMesaj, "Nu scrie email sau număr de telefon în mesaj.");
      erori = erori + 1;
    } else {
      arataEroare(mesaj, eroareMesaj, "");
    }

    if (erori === 0) {
      rezultat.textContent = `Mulțumim, ${textPorecla}! Mesajul tău a fost verificat. (Este un exercițiu: nu se trimite nimic nicăieri.)`;
      formular.reset();
      numarator.textContent = "0 / 300";
    }
  });
}

// ===== Modul întunecat (se ține minte în browser) =====
const butonTema = document.querySelector("#butonTema");

function seteazaTema(intunecat) {
  document.body.classList.toggle("intunecat", intunecat);

  if (butonTema !== null) {
    butonTema.setAttribute("aria-pressed", intunecat);
    butonTema.textContent = intunecat ? "Mod luminos" : "Mod întunecat";
  }
}

let temaSalvata = null;
try {
  temaSalvata = localStorage.getItem("tema");
} catch (eroare) {
  temaSalvata = null;
}

seteazaTema(temaSalvata === "intunecat");

if (butonTema !== null) {
  butonTema.addEventListener("click", function () {
    const acumIntunecat = !document.body.classList.contains("intunecat");
    seteazaTema(acumIntunecat);

    try {
      localStorage.setItem("tema", acumIntunecat ? "intunecat" : "luminos");
    } catch (eroare) {
      // Dacă browserul nu permite salvarea, tema merge doar pe pagina curentă
    }
  });
}

// ===== Butonul „sus” =====
const butonSus = document.querySelector("#butonSus");

if (butonSus !== null) {
  window.addEventListener("scroll", function () {
    butonSus.hidden = window.scrollY < 300;
  });

  butonSus.addEventListener("click", function () {
    const redus = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: redus ? "auto" : "smooth" });
  });
}

// ===== Anul din subsol =====
const an = document.querySelector("#an");

if (an !== null) {
  an.textContent = new Date().getFullYear();
}
