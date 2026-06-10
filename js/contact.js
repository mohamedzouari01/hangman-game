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

function verifierformulaire(event) {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prénom").value;
    let email = document.getElementById("email").value;
    let telephone = document.getElementById("tel").value;
    let desc = document.getElementById("desc").value;
    let error_nom = document.querySelector(".n");
    let error_prenom = document.querySelector(".p");
    let error_email = document.querySelector(".e");
    let error_tel = document.querySelector(".tel");
    let error_desc = document.querySelector(".desc");
    let messageSucces = document.getElementById("messageSucces");
    error_nom.style.display = "none";
    error_email.style.display = "none";
    error_prenom.style.display = "none";
    error_tel.style.display ="none";
    error_desc.style.display = "none";
    messageSucces.style.display = "none";
    let message = 0;
    if (!estapha(nom)) {
        error_nom.textContent = "Saisir un nom alphabétique SVP !";
        error_nom.style.display = "block";
        message++;
    }
    if (!estapha(prenom)) {
        error_prenom.textContent = "Saisir un prénom alphabétique SVP !";
        error_prenom.style.display = "block";
        message++;
    }
    let regx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,3}$/;
    if (email === "" || !regx.test(email)) {
        error_email.textContent = "Saisir un email valide SVP !";
        error_email.style.display = "block";
        message++;
    }
    let retel = /[0-9]+/;
    if (telephone.length<8 || !retel.test(telephone)) {
        error_tel.textContent = "Entrez un numéro de téléphone composé d'au moins 8 chiffres et ne contenant que des chiffres SVP!";
        error_tel.style.display = "block";
        message++;
    }
    if (desc === "") {
        error_desc.textContent = "La description d'un mot est obligatoire !";
        error_desc.style.display = "block";
        message++;
    }
    if (message === 0) {
        messageSucces.textContent = `✔ Merci ${nom} ${prenom} ! Votre réclamation a été bien envoyé !`;
        messageSucces.style.display = "block";
        setTimeout(() => messageSucces.style.display = "none", 6000);
        document.getElementById("proposerMotForm").reset();
    }else{
        event.preventDefault();
    }
}
document.getElementById("proposerMotForm").addEventListener("submit", function(event) {
    verifierformulaire(event);
});
