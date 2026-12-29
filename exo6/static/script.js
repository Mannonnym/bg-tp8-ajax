
// ============================================
// TP8 PRAVAN - EXERCICE 6
// Gestion des personnes avec AJAX et Flask
// ============================================

var persons = [];

// 1. ACTUALISER
function actualiser() {
    getPersons();
}

// 2. RECUPERER LES PERSONNES (GET)
function getPersons() {

    var xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/persons", true);

    xhr.onreadystatechange = function () {

        if (xhr.readyState === 4) {

            if (xhr.status === 200) {
                persons = JSON.parse(xhr.responseText);
                doAfficherPersons(persons);
            } else {
                afficherErreur("Erreur lors du chargement des données.");
            }
        }
    };

    xhr.send();
}

// 3. AFFICHER LES PERSONNES
function doAfficherPersons(liste) {

    var corps = document.getElementById("corpsTableau");
    var total = 0;

    corps.innerHTML = "";

    liste.forEach(function (personne) {
        doInsertRowTable(personne);
        total += Number(personne.points) || 0;
    });

    document.getElementById("nbLignes").textContent = liste.length;
    document.getElementById("totalPoints").textContent = total;

    document.getElementById("error").hidden = true;
}

// 4. CONSTRUIRE UNE LIGNE
function doInsertRowTable(personne) {

    var corps = document.getElementById("corpsTableau");
    var ligne = document.createElement("tr");

    doInsert(ligne, personne.id);
    doInsert(ligne, personne.nom);
    doInsert(ligne, personne.prenom);
    doInsert(ligne, personne.points);

    // Colonne SELECT
    var colSelect = document.createElement("td");
    var checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.className = "selectPerson";

    colSelect.appendChild(checkbox);
    ligne.appendChild(colSelect);

    // Colonne EDIT
    var colEdit = document.createElement("td");
    var btnEdit = document.createElement("button");

    btnEdit.type = "button";
    btnEdit.textContent = "Edit";

    btnEdit.onclick = function () {
        editRow(personne);
    };

    colEdit.appendChild(btnEdit);
    ligne.appendChild(colEdit);

    corps.appendChild(ligne);
}

// 5. INSERER UNE CELLULE
function doInsert(ligne, valeur) {

    var cellule = document.createElement("td");

    cellule.textContent =
        (valeur === null || valeur === undefined) ? "" : valeur;

    ligne.appendChild(cellule);
}

// 6. AJOUTER UNE PERSONNE (POST)
function doNewData() {

    var nom = document.getElementById("valNom").value.trim();
    var prenom = document.getElementById("valPrenom").value.trim();
    var points = document.getElementById("valPoints").value;

    if (nom === "" || prenom === "" || points === "") {
        afficherErreur("Veuillez remplir tous les champs.");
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

                document.getElementById("valNom").value = "";
                document.getElementById("valPrenom").value = "";
                document.getElementById("valPoints").value = "";

                getPersons();

            } else {
                afficherErreur("Erreur lors de l'ajout.");
            }
        }
    };

    var donnees =
        "valNom=" + encodeURIComponent(nom) +
        "&valPrenom=" + encodeURIComponent(prenom) +
        "&valPoints=" + encodeURIComponent(points);

    xhr.send(donnees);
}

// 7. AFFICHER DANS LA CONSOLE
function consoleTableau() {
    console.table(persons);
}

// 8. SUPPRIMER LES PERSONNES SELECTIONNEES
function deleteRow() {

    var cases = document.querySelectorAll(
        "#corpsTableau .selectPerson:checked"
    );

    if (cases.length === 0) {
        alert("Veuillez sélectionner au moins une personne.");
        return;
    }

    if (!confirm("Voulez-vous vraiment supprimer les personnes sélectionnées ?")) {
        return;
    }

    var ids = [];

    cases.forEach(function (caseCochee) {
        var ligne = caseCochee.closest("tr");
        ids.push(ligne.cells[0].textContent);
    });

    var suppression = Promise.resolve();

    ids.forEach(function (id) {
        suppression = suppression.then(function () {
            return deletePerson(id);
        });
    });

    suppression.then(function () {
        alert("Suppression effectuée avec succès !");
        getPersons();
    }).catch(function () {
        afficherErreur("Erreur lors de la suppression.");
        getPersons();
    });
}

// 9. SUPPRESSION AJAX (DELETE)
function deletePerson(id) {

    return new Promise(function (resolve, reject) {

        var xhr = new XMLHttpRequest();

        xhr.open("DELETE", "/api/persons/" + id, true);

        xhr.onreadystatechange = function () {

            if (xhr.readyState === 4) {

                if (xhr.status === 204 || xhr.status === 200) {
                    resolve();
                } else {
                    reject();
                }
            }
        };

        xhr.onerror = reject;
        xhr.send();
    });
}

// 10. MODIFIER UNE PERSONNE
function editRow(personne) {

    document.getElementById("form_container").style.display = "none";
    document.getElementById("edit_container").style.display = "block";

    document.getElementById("editId").value = personne.id;
    document.getElementById("editNom").value = personne.nom;
    document.getElementById("editPrenom").value = personne.prenom;
    document.getElementById("editPoints").value = personne.points;
}

// 11. ANNULER LA MODIFICATION
function annulerEdit() {

    document.getElementById("edit_container").style.display = "none";
    document.getElementById("form_container").style.display = "block";

    document.getElementById("editId").value = "";
    document.getElementById("editNom").value = "";
    document.getElementById("editPrenom").value = "";
    document.getElementById("editPoints").value = "";

    document.getElementById("error").hidden = true;
}

// 12. ENREGISTRER LA MODIFICATION (PUT)
function doEditData() {

    var id = document.getElementById("editId").value;
    var nom = document.getElementById("editNom").value.trim();
    var prenom = document.getElementById("editPrenom").value.trim();
    var points = document.getElementById("editPoints").value;

    if (nom === "" || prenom === "" || points === "") {
        afficherErreur("Veuillez remplir tous les champs.");
        return;
    }

    var xhr = new XMLHttpRequest();

    xhr.open("PUT", "/api/persons/" + id, true);

    xhr.setRequestHeader(
        "Content-Type",
        "application/x-www-form-urlencoded"
    );

    xhr.onreadystatechange = function () {

        if (xhr.readyState === 4) {

            if (xhr.status === 200) {
                annulerEdit();
                getPersons();
                alert("Modification effectuée avec succès !");
            } else {
                afficherErreur("Erreur lors de la modification.");
            }
        }
    };

    var donnees =
        "valNom=" + encodeURIComponent(nom) +
        "&valPrenom=" + encodeURIComponent(prenom) +
        "&valPoints=" + encodeURIComponent(points);

    xhr.send(donnees);
}

// 13. AFFICHER LES ERREURS
function afficherErreur(message) {

    var zone = document.getElementById("error");

    zone.textContent = message;
    zone.hidden = false;
}

// 14. INITIALISER
function init() {
    getPersons();
}

window.onload = init;