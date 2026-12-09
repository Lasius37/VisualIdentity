import { populateColorSelects, getCsvData } from "./colors_file.js";


// Fonction de parsing d'une seule ligne de font
const parseLine = (line) => {
    const fields = [];
    let field = "";
    let insideQuotes = false;

    // pour chaque caractère de la ligne
    for (let i = 0; i < line.length; i++) {
        const character = line[i]

        if (character === '"') {  // Si le caractère est un "
            if (insideQuotes && line[i + 1] === '"') {  // si on est entre " et le caractère suivant est un "
                field += '"';
                i++;
            } else {  // sinon
                insideQuotes = !insideQuotes;
            }
        } else if (character === "," && !insideQuotes) {  // si le caractère est une , et qu'on n'est pas entre "
            fields.push(field);
            field = "";
        } else {  // sinon
            field += character;
        }
    }

    fields.push(field);
    return fields;
}


// Fonction de transformation des données d'un texte brut sous forme d'Array d'Objects.
const parseFontsCsv = (data) => {
    const rows = data.trim().split(/\r?\n/);
    rows.shift();  // enlève la première ligne
    let parsedData = [];

    for (let line of rows) {
        let [name, family, variants, comment] = parseLine(line);
        let fontData = {
            "name": name,
            "family": family,
            "variants": variants,
            "comment": comment
        }
        parsedData.push(fontData);
    }

    return parsedData;
}


// Fonction qui remplit le sélecteur de polices d'écriture
const populateFontSelect = async (selectId) => {
    const select = document.getElementById(selectId);
    const csvData = await getCsvData(fontsFilePath);
    const parsedFonts = parseFontsCsv(csvData);
    const fontParameters = parsedFonts
        .map(font => font.variants.trim())
        .filter(Boolean);

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = `https://fonts.googleapis.com/css2?${fontParameters.join("&")}&display=swap`;

    document.head.append(fontLink);

    for (const font of parsedFonts) {
        const optGroup = document.getElementById(font.family);
        const option = document.createElement("option");
        option.value = font.name;
        option.textContent = font.name;
        optGroup.appendChild(option);
    }
    return parsedFonts;
}


// Fonction de mise à jour de l'affichage dynamique du texte d'exemple
const updateTextExample = () => {
    const selectedFont = parsedFonts.find(font => font.name === fontSelector.value);

    if (fontSelector.value === "") {
        textExample.style.fontFamily = "serif";
        fontComment.textContent = "Police système";
    } else if (selectedFont) {
        textExample.style.fontFamily =
            `"${selectedFont.name}", ${selectedFont.family}`;
        fontComment.textContent = selectedFont.comment;
        textExample.style.fontFamily = `"${selectedFont.name}", ${selectedFont.family}`;
        fontComment.textContent = selectedFont.comment;
    }
    textExample.style.fontSize = `${fontSize.value}px`;
    fontSizeValue.textContent = `${fontSize.value} px`;
    if (fontWeight.checked) {
        textExample.style.fontWeight = "bold";
    } else {
        textExample.style.fontWeight = "normal";
    }
    if (fontStyle.checked) {
        textExample.style.fontStyle = "italic";
    } else {
        textExample.style.fontStyle = "normal";
    }
    textExample.style.color = textColor.value;
    textExample.style.backgroundColor = backgroundColor.value;
}


// Programme principal -------------------------------------------------------------------------------------------------
// Construit la liste des couleurs pour le text et l'arrière plan
await populateColorSelects(["text-color", "background-color"]);
const fontsFilePath = new URL("../data/fonts.csv", import.meta.url)  // Chemin vers le fichier .csv
const parsedFonts = await populateFontSelect("font-name");

const fontSelector = document.getElementById("font-name");
const fontSize = document.getElementById("font-size");
const fontSizeValue = document.getElementById("font-size-value");
const fontWeight = document.getElementById("font-weight");
const fontStyle = document.getElementById("font-style");
const textColor = document.getElementById("text-color")
const backgroundColor = document.getElementById("background-color");

const textExample = document.getElementById("text-example");
const fontComment = document.getElementById("font-comment");

fontSelector.addEventListener("change", updateTextExample);
fontSize.addEventListener("input", updateTextExample);
fontWeight.addEventListener("change", updateTextExample);
fontStyle.addEventListener("change", updateTextExample);
textColor.addEventListener("change", updateTextExample);
backgroundColor.addEventListener("change", updateTextExample);

updateTextExample();