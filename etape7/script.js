

"use strict";
// (variable avec let : slide 37)
let lignes = 0;
// (tableau d'objets : slides 38 à 40)
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

let total_points = 0;

// Insère une ligne dans le tableau (fonction avec paramètres : slide 45)
function doInsertRowTable(num, nom, prenom, points, index) {
    // Recuperer l'element tableau(slide 66)
    const table = document.getElementById("table_body");

    // Creer un element de type tr (createElement : slide 104)
    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    // Donner la valeur "row" à l'attribut class (setAttribute : slide 107)
    row.setAttribute("data-index", index);
    // creer 5 elements de type td (createElement : slide 104)
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // Remplir le contenu des cellules (innerText : slide 91)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    const checkbox = document.createElement("input"); // (createElement : slide 104)
    checkbox.setAttribute("type", "checkbox"); // (setAttribute : slide 107)

    col5.append(checkbox); // (append : slide 98)

    // Affecter les classes CSS (setAttribute : slide 107)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // Ajouter les cellules a la ligne (append : slide 98)
    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);

    // Ajouter la ligne au tableau
    table.append(row);
}


// Affiche les personnes dans le tableau
function afficherTableau() {

    const table = document.getElementById("table_body");

    // Vider les anciennes lignes
    table.innerHTML = "";

    const recherche = document.getElementById("search_input");
    let texte = "";

    if (recherche !== null) {
        texte = recherche.value.toLowerCase().trim();
    }

    let numero = 0;

    // Parcourir le tableau persons
    persons.forEach((person, index) => {

        const nom = person.nom.toLowerCase();
        const prenom = person.prenom.toLowerCase();

        // Vérifier si le nom ou le prénom contient le texte recherché
        if (nom.includes(texte) || prenom.includes(texte)) {

            numero++;

            doInsertRowTable(
                numero,
                person.nom,
                person.prenom,
                person.points,
                index
            );
        }
    });
}


// Met à jour le résumé
function update_summary() {

    lignes = persons.length;

    total_points = 0;

    // Recalculer le total des points
    persons.forEach((person) => {
        total_points += person.points;
    });

    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");

    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Total point(s)= " + total_points;
}


// Ajouter une personne
function doInsert(nom, prenom, points) {

    persons.push({
        nom: nom,
        prenom: prenom,
        points: points
    });

    afficherTableau();
    update_summary();
}


// Récupérer les données du formulaire
function doNewData() {

    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    const points = parseInt(elt_points.value);

    if (nom === "" || prenom === "" || Number.isNaN(points)) {

        // alert : boîte de dialogue du BOM (slide 116)
        alert("Formulaire incomplet !");

    } else {

        doInsert(nom, prenom, points);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";

        elt_nom.focus();
    }
}


// Supprimer les personnes sélectionnées
function deleteRow() {

    if (persons.length === 0) {
        alert("Le tableau est vide !");
        return;
    }

    const table = document.getElementById("table_body");

    const cochees = table.querySelectorAll(".col_chkbox input:checked");

    if (cochees.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // confirmation (confirm : méthode de window, BOM : slides 111-121)
    if (!confirm("Supprimer " + cochees.length + " ligne(s) ?")) {
        return;
    }

    // Récupérer les indices des personnes sélectionnées
    let indices = [];

    cochees.forEach((checkbox) => {

        const row = checkbox.parentElement.parentElement;
        const index = parseInt(row.getAttribute("data-index"));

        indices.push(index);
    });

    // Trier les indices dans l'ordre décroissant
    indices.sort((a, b) => b - a);

    // Supprimer les personnes du tableau
    indices.forEach((index) => {
        persons.splice(index, 1);
    });

    afficherTableau();
    update_summary();

    alert(indices.length + " ligne(s) supprimée(s) !");
}


// Rechercher une personne par nom ou prénom
function searchPersons() {

    afficherTableau();
}


// Modifier une personne sélectionnée
function updateSelectedPerson() {

    const table = document.getElementById("table_body");

    const cochees = table.querySelectorAll(".col_chkbox input:checked");

    if (cochees.length === 0) {
        alert("Sélectionnez une personne à modifier !");
        return;
    }

    if (cochees.length > 1) {
        alert("Sélectionnez une seule personne !");
        return;
    }

    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    const points = parseInt(elt_points.value);

    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
        return;
    }

    const row = cochees[0].parentElement.parentElement;
    const index = parseInt(row.getAttribute("data-index"));

    // Modifier les informations dans le tableau persons
    persons[index].nom = nom;
    persons[index].prenom = prenom;
    persons[index].points = points;

    afficherTableau();
    update_summary();

    // Vider le formulaire
    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";

    alert("Personne modifiée avec succès !");
}


// Trier les personnes par points croissants
function sortPersons() {

    persons.sort((a, b) => a.points - b.points);

    afficherTableau();
    update_summary();
}


// Afficher le tableau dans la console
function consoleTableau() {

    console.log(persons);
}


// Initialisation
function init() {

    afficherTableau();
    update_summary();
}


// Appel de init()
init();
