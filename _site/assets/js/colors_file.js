// Chemin vers le fichier .csv
const colorsFilePath = new URL("../data/colors.csv", import.meta.url)


// Fonction de récupération des données du fichier .csv sous forme de texte brut
export const getCsvData = async (csvFile) => {
    const response = await fetch(csvFile);
    if (!response.ok) {
        throw new Error("Impossible de charger le fichier .csv");
    }
    return await response.text();
};


// Fonction de transformation des données d'un texte brut sous forme d'Array d'Objects.
const parseColorsCsv = (data) => {
    const rows = data.trim().split(/\r?\n/);
    rows.shift();  // enlève la première ligne
    let parsedData = [];

    for (let line of rows) {
        let index1 = line.indexOf(",");
        let index2 = line.indexOf(",", index1 + 1);

        let name = line.slice(0, index1);
        let hex = line.slice(index1 + 1, index2);
        let words = line.slice(index2 + 2, -1);
        let object = {
            "name": name,
            "hex": hex,
            "words": words
        }
        parsedData.push(object);
    }

    return parsedData;
};


// Fonction d'export des données du fichier .csv ; c'est la seule fonction qui doit être utilisée dans les autres scripts
export const loadColors = async () => {
    const csvData = await getCsvData(colorsFilePath);
    return parseColorsCsv(csvData)
};


// Fonction qui indique si la couleur envoyée en argument est claire ou sombre
const colorIsLight = (hexColor) => {
    const red = parseInt(hexColor.slice(1, 3), 16);
    const green = parseInt(hexColor.slice(3, 5), 16);
    const blue = parseInt(hexColor.slice(5, 7), 16);

    const brightness = (red * 300 + green * 550 + blue * 150) / 1000;

    return brightness >= 128;
};


// Fonction d'ajout des couleurs à un select dont l'id est connu
export const populateColorSelects = async (selectIds) => {
    const parsedColors = await loadColors();

    for (const selectId of selectIds) {
        const select = document.getElementById(selectId);

        for (const color of parsedColors) {
            const option = document.createElement("option");
            option.value = color.hex;
            option.textContent = `${color.name} - ${color.hex}`;
            select.appendChild(option);

            option.style.backgroundColor = color.hex;
            if (colorIsLight(color.hex)) {
                option.style.color = "var(--dark-color)";
            } else {
                option.style.color = "var(--light-color)";
            }
        }
    }
};