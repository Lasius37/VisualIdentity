import { loadColors } from "./colors_file.js";


// Fonction de conversion des couleurs
const colorFromHexToRgb = (hexColor) => {
    const redHex = hexColor.slice(1, 3);
    const greenHex = hexColor.slice(3, 5);
    const blueHex = hexColor.slice(5, 7);

    let redRgb = parseInt(redHex, 16);
    let greenRgb = parseInt(greenHex, 16);
    let blueRgb = parseInt(blueHex, 16);

    let rgbColor = redRgb + ", " + greenRgb + ", " + blueRgb;

    return rgbColor;
};


// Fonction de normalisation des mots (permet d'ignorer les majuscules et les accents)
const normalizeSearchText = (text) => {
    return text
        .toLocaleLowerCase("fr")  // minuscules, en français
        .normalize("NFD")  // décompose les caractères accentués : è -> e`
        .replace(/[\u0300-\u036f]/g, "");  // enlève les accents
};


// Fonction de création d'une carte couleur.
const createColorCard = (data) => {
    const { name, hex, words: text} = data;  // Récupère les données de la carte

    const template = document.getElementById("color-card-template");  // Récupère le template
    const card = template.content.firstElementChild.cloneNode(true);  // Duplique le template

    // Modifie les valeurs des <p>
    card.querySelector('[data-field="name"]').textContent = name;
    card.querySelector('[data-field="hex"]').textContent = hex;
    card.querySelector('[data-field="rgb"]').textContent = colorFromHexToRgb(hex);
    card.querySelector('[data-field="inspiration"]').textContent = text;

    // Applique la couleur
    card.querySelectorAll(".example").forEach((tile) => {
        tile.style.backgroundColor = hex;
    });

    const words = text.split(",").map(word => word.trim());  // Enrichit la liste des mots pour la recherche
    card.dataset.searchWords = words
    // Normalise les mots pour la recherche, et les sépare par " "
        .flatMap(word => normalizeSearchText(word).split(/\s+/))
        .join(" ");

    // Ajoute la carte
    document.getElementById("colors").appendChild(card);
};


// Fonction de filtre des cartes qui contiennent au moins un mot recherché
const filterColorCards = (query) => {  // query est le texte saisi dans le champ de recherche
    const searchTerms = normalizeSearchText(query)  // Normalisation du texte saisi
        .split(/[\s,]+/)  // découpage aux " "et aux "," (et aux deux combinés)
        .filter(Boolean);  // enlève les éléments vides

    document.querySelectorAll("#colors .color").forEach((card) => {  // Sélectionne toutes les cartes .color
        const cardWords = card.dataset.searchWords.split(" ");  // Récupère les mots associés à chaque carte
        const hasMatch = searchTerms.length === 0 ||  // cas où la recherche est vide
            searchTerms.some(term =>
                cardWords.some(word => word.includes(term))
            );

        card.hidden = !hasMatch;  // cache une carte qui ne matche pas
    });
};


// Fonction qui met à jour les cartes de couleurs
const updateColorCards = (event) => {
    filterColorCards(event.target.value);
};

// Programme principal -------------------------------------------------------------------------------------------------
const colors = await loadColors();
const searchInput = document.getElementById("color-search");

// Crée les cartes .color
for (let color of colors) {
    createColorCard(color);
};

// Met à jour les cartes de couleurs à chaque saisie
searchInput.addEventListener("input", updateColorCards);