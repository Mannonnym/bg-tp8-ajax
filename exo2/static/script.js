
// Variable permettant de mémoriser le tableau HTML
let table = null;

// Fonction appelée lorsqu'on clique sur le bouton
function getData() {

    // Créer un objet XMLHttpRequest
    let httpRequest = new XMLHttpRequest();

    // Préparer la requête HTTP GET
    httpRequest.open("GET", "/getData", true);

    // Définir la fonction exécutée à la réception
    httpRequest.onreadystatechange = function() {
        doAfficherData(httpRequest);
    };

    // Envoyer la requête
    httpRequest.send();
}

// Fonction qui traite la réponse du serveur
function doAfficherData(httpRequest) {

    // Vérifier que la réponse est arrivée
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // Vérifier que la réponse est correcte
        if (httpRequest.status === 200) {

            // Extraire les données JSON reçues
            let reponse = httpRequest.responseText;

            // Convertir le JSON en tableau JavaScript
            let persons = JSON.parse(reponse);

            // Créer le tableau HTML
            table = createTable();

            // Ajouter une ligne pour chaque personne
            for (let person of persons) {
                insertRow(person, table);
            }

            // Récupérer la zone de résultat
            let resultat = document.getElementById("resultat");

            // Effacer le contenu précédent
            resultat.innerHTML = "";

            // Ajouter le tableau à la page
            resultat.appendChild(table);

            // Créer le bouton de retour à l'accueil
            let boutonRetour = document.createElement("button");
            boutonRetour.innerText = "Retour à l'accueil";
            boutonRetour.onclick = retourAccueil;

            // Ajouter le bouton à la page
            resultat.appendChild(boutonRetour);

        } else {

            // Afficher une erreur si la requête échoue
            alert("Données non reçues !");
        }
    }
}

// Fonction qui crée le tableau HTML
function createTable() {

    // Créer le tableau
    let newTable = document.createElement("table");
    newTable.setAttribute("border", 1);

    // Créer la ligne des en-têtes
    let row = document.createElement("tr");

    // Créer les cellules d'en-tête
    let th_id = document.createElement("th");
    let th_nom = document.createElement("th");
    let th_prenom = document.createElement("th");
    let th_points = document.createElement("th");

    // Définir les titres des colonnes
    th_id.innerText = "Id";
    th_nom.innerText = "Nom";
    th_prenom.innerText = "Prénom";
    th_points.innerText = "Points";

    // Ajouter les en-têtes à la ligne
    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);

    // Ajouter la ligne au tableau
    newTable.append(row);

    return newTable;
}

// Fonction qui insère une personne dans le tableau
function insertRow(person, table) {

    // Créer une nouvelle ligne
    let row = document.createElement("tr");

    // Créer les cellules
    let td_id = document.createElement("td");
    let td_nom = document.createElement("td");
    let td_prenom = document.createElement("td");
    let td_points = document.createElement("td");

    // Remplir les cellules avec les données
    td_id.innerText = person["id"];
    td_nom.innerText = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];

    // Ajouter les cellules à la ligne
    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);

    // Ajouter la ligne au tableau
    table.append(row);
}

// Fonction pour revenir à l'accueil
function retourAccueil() {

    // Effacer le tableau et le bouton de retour
    document.getElementById("resultat").innerHTML = "";

    // Réinitialiser la variable du tableau
    table = null;
}