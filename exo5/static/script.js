// 1. ACTUALISER
function actualiser() {
    getPersons();
}

// 2. RECUPERER LES PERSONNES
function getPersons() {

    var xhr = new XMLHttpRequest();

    xhr.open("GET", "/api/persons", true);

    xhr.onreadystatechange = function () {

        if (xhr.readyState === 4) {

            if (xhr.status === 200) {
                var persons = JSON.parse(xhr.responseText);
                doAfficherPersons(persons);
            } else {
                afficherErreur("Erreur de chargement des données.");
            }
        }
    };

    xhr.send();
}

// 3. AFFICHER LES PERSONNES
function doAfficherPersons(persons) {

    var corps = document.getElementById("corpsTableau");
    var total = 0;

    corps.innerHTML = "";

    persons.forEach(function (personne) {

        var ligne = document.createElement("tr");

        doInsert(ligne, personne.id);
        doInsert(ligne, personne.nom);
        doInsert(ligne, personne.prenom);
        doInsert(ligne, personne.points);

        corps.appendChild(ligne);

        total += Number(personne.points) || 0;
    });

    document.getElementById("nbLignes").textContent =
        persons.length + " ligne(s)";

    document.getElementById("totalPoints").textContent =
        "Total point(s)= " + total;

    document.getElementById("erreur").hidden = true;
}

// 4. INSERER UNE CELLULE
function doInsert(ligne, valeur) {

    var cellule = document.createElement("td");
    cellule.textContent = valeur;
    ligne.appendChild(cellule);
}

// 5. AJOUTER UNE PERSONNE AVEC AJAX POST
function doNewData() {

    var nom = document.getElementById("valNom").value.trim();
    var prenom = document.getElementById("valPrenom").value.trim();
    var points = document.getElementById("valPoints").value;

    if (nom === "" || prenom === "" || points === "") {
        afficherErreur("Veuillez remplir les trois champs.");
        return;
    }

    var xhr = new XMLHttpRequest();

    xhr.open("POST", "/api/persons", true);

    xhr.setRequestHeader(
        "Content-Type",
        "application/x-www-form-urlencoded"
    );

    xhr.onreadystatechange = function () {

        if (xhr.readyState === 4) {

            if (xhr.status === 201) {

                // Vider les champs
                document.getElementById("valNom").value = "";
                document.getElementById("valPrenom").value = "";
                document.getElementById("valPoints").value = "";

                // Actualiser le tableau sans recharger la page
                getPersons();

            } else {
                afficherErreur("Erreur lors de l'ajout de la personne.");
                console.log(xhr.responseText);
            }
        }
    };

    var donnees =
        "valNom=" + encodeURIComponent(nom) +
        "&valPrenom=" + encodeURIComponent(prenom) +
        "&valPoints=" + encodeURIComponent(points);

    xhr.send(donnees);
}

// 6. AFFICHER LES ERREURS
function afficherErreur(message) {

    var zone = document.getElementById("erreur");
    zone.textContent = message;
    zone.hidden = false;
}

// 7. INITIALISATION
function init() {
    getPersons();
}

window.onload = init;