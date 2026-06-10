function estapha(str) {
    str = str.toLowerCase();
    if (str === "") return false;
    const accents = "éèêâîàùôöç";
    for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (accents.includes(c)) continue;
        if (c < 'a' || c > 'z') return false; 
    }
    return true;
}

function verifierformulaire() {
    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;
    let mot = document.getElementById("mot").value;
    let desc = document.getElementById("desc").value;
    let error_nom = document.querySelector(".n");
    let error_email = document.querySelector(".e");
    let error_mot = document.querySelector(".m");
    let error_desc = document.querySelector(".desc");
    let messageSucces = document.getElementById("messageSucces");
    error_nom.style.display = "none";
    error_email.style.display = "none";
    error_mot.style.display = "none";
    error_desc.style.display = "none";
    messageSucces.style.display = "none";
    let message = 0;
    if (!estapha(nom)) {
        error_nom.textContent = "Saisir un nom alphabétique SVP !";
        error_nom.style.display = "block";
        message++;
    }
    let regx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,3}$/;
    if (email === "" || !regx.test(email)) {
        error_email.textContent = "Saisir un email valide SVP !";
        error_email.style.display = "block";
        message++;
    }
    let remot = /[A-Za-z]+/;
    if (mot === "" || !remot.test(mot)) {
        error_mot.textContent = "Saisir un mot valide qui comporte des lettres entre a et z SVP !";
        error_mot.style.display = "block";
        message++;
    }
    if (desc === "") {
        error_desc.textContent = "La description d'un mot est obligatoire !";
        error_desc.style.display = "block";
        message++;
    }
    if (message === 0) {
        messageSucces.textContent = `✔ Merci ${nom} ! Votre mot "${mot}" a bien été envoyé ! Merci pour votre contribution`;
        messageSucces.style.display = "block";
        setTimeout(() => messageSucces.style.display = "none", 6000);
        document.getElementById("proposerMotForm").reset();
    }
}
document.getElementById("proposerMotForm").addEventListener("submit", function(event) {
    event.preventDefault();
    verifierformulaire();
});
