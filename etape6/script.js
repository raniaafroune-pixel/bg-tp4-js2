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

// Insère UNE ligne dans le tableau (fonction avec paramètres : slide 45)
function doInsertRowTable(num, nom ,prenom, points){
    // Recuperer l'element tableau(slide 66)
    const table = document.getElementsByTagName("table")[0];
    
    // Creer un element de type tr (createElement : slide 104)
    const row = document.createElement("tr");

    // Donner la valeur "row" à l'attribut class (setAttribute : slide 107)
    row.setAttribute("class", "row");
    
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

    // Creer une checkbox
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


function doInsert(nom, prenom, points) {
    //  (opérateur combiné += : slide 41)
    total_points = total_points + points;
    lignes++;
    const num = lignes;
    doInsertRowTable(lignes, nom, prenom, points);
    
    update_summary();
}

// Met à jour l'espace "Résumé" (nombre de lignes + total des points)
function update_summary() {
    //(getElementById : slide 61)
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");

    // Modifier leur contenu avec innerText (slide 91)
    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Total point(s)= " + total_points;
}

function doNewData() {
    // Récupérer les champs de saisie par leur identifiant (getElementById : slide 61)
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    // Lire l'attribut value de chaque champ (propriété value d'un élément : slide 93)
    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    
    // parseInt convertit le texte en entier
    const points = parseInt(elt_points.value);

    // Saisie : if..else (slide 42)
    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        // alert : boîte de dialogue du BOM (slide 116)
        alert("Formulaire incomplet !");
    } else {
       
        doInsert(nom, prenom, points);

        
        persons.push({ nom: nom, prenom: prenom, points: points });

        
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
        elt_nom.focus();
    }
}


function deleteRow() {
    
    if (lignes === 0) {
        alert("Le tableau est vide !");   // alert : slide 116
        return;                            
    }

    // Étape 2 : récupérer le <tbody> (slide 61) et les checkbox cochées
    // (querySelectorAll avec un sélecteur CSS : slides 76-77)
    const table = document.getElementById("table_body");
    const cochees = table.querySelectorAll(".col_chkbox input:checked");

    // Étape 3 : aucune sélection ?
    if (cochees.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // Étape 4 : confirmation (confirm : méthode de window, BOM : slides 111-121)
    if (!confirm("Supprimer " + cochees.length + " ligne(s) ?")) {
        return;   
    }

    // Étape 5 : récupérer toutes les lignes du tableau (slides 76-77)
    const rows = table.querySelectorAll("tr");

    // Étape 6 : parcourir les lignes À L'ENVERS (boucle for : slide 44), pour que
    // splice ne décale pas les indices des lignes restant à traiter
    for (let i = rows.length - 1; i >= 0; i--) {
        const chk = rows[i].querySelector(".col_chkbox input");
        if (chk.checked) {
            // Points de la 4e cellule (children : slide 86), convertis en entier
            const points = parseInt(rows[i].children[3].innerText);
            total_points -= points;   // opérateur combiné : slide 41
            lignes--;                 // décrémenter le compteur
            rows[i].remove();         // supprimer la ligne du DOM (remove : slide 100)
            persons.splice(i, 1);     // supprimer la même entrée dans "persons"
        }
    }

    // Renuméroter les lignes restantes pour garder la colonne N° cohérente
    // (forEach + fonction fléchée : slides 44 et 46 ; innerText : slide 91)
    table.querySelectorAll("tr").forEach((row, index) => {
        row.children[0].innerText = index + 1;
    });

    // Décocher la case "tout sélectionner" (fonctionnalité supplémentaire n°2)
    document.getElementById("chk_all").checked = false;

    // Étape 7 : message de succès et mise à jour du résumé
    alert(cochees.length + " ligne(s) supprimée(s) !");
    update_summary();
}


function init() {
    // Boucle for..of (slide 44), appel de doInsert pour chaque objet
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

function consoleTableau() {
    console.log(persons);
}
// Appel de init()
init();