import { populateColorSelects } from "./colors_file.js";


// Fonction qui met à jour l'aspect des icônes
const updateIconsEnvironment = () => {

    iconSizeValue.textContent = `${iconSize.value}px`;

    if (backgroundColor.checked) {
        iconsList.style.backgroundColor = "var(--dark-color)";
        backgroundColorValue.textContent = "sombre";
    } else {
        iconsList.style.backgroundColor = "var(--light-color)";
        backgroundColorValue.textContent = "clair";
    }
    for (const icon of iconsList.children) {
        icon.style.fontSize = `${iconSize.value}px`;
        if (iconColor.value !== "") {
            icon.style.color = iconColor.value;
        } else {
            if (backgroundColor.checked) {
                icon.style.color = "var(--light-color)";
            } else {
                icon.style.color = "var(--dark-color)";
            }
        }
    }
}


// Fonction qui met à jour l'aspect de l'image
const updateImageEnvironment = () => {
    if (borderWidth.checked) {
        testImage.style.border = "2px solid var(--dark-color)";
    } else {
        testImage.style.border = "none";
    }
    if (boxShadow.checked) {
        testImage.style.boxShadow = "0 0 5px var(--dark-color)";
    } else {
        testImage.style.boxShadow = "none"
    }
    testImage.style.borderRadius = `${borderRadius.value}px`;
    borderRadiusValue.textContent = `${borderRadius.value}px`;
}


// Programme principal -------------------------------------------------------------------------------------------------
// Construit la liste des couleurs pour les icônes, l'arrière-plan, la bordure et l'ombrage
await populateColorSelects(["icon-color"]);

const iconSize = document.getElementById("icon-size");
const iconSizeValue = document.getElementById("icon-size-value");
const iconColor = document.getElementById("icon-color");
const backgroundColor = document.getElementById("background-color");
const backgroundColorValue = document.getElementById("background-color-value");

const iconsList = document.getElementById("icons-list");

const borderWidth = document.getElementById("border-width");
const boxShadow = document.getElementById("box-shadow");
const borderRadius = document.getElementById("border-radius");
const borderRadiusValue = document.getElementById("border-radius-value");

const testImage = document.getElementById("test-image");

iconSize.addEventListener("input", updateIconsEnvironment);
iconColor.addEventListener("change", updateIconsEnvironment);
backgroundColor.addEventListener("change", updateIconsEnvironment);

borderWidth.addEventListener("change", updateImageEnvironment);
boxShadow.addEventListener("change", updateImageEnvironment);
borderRadius.addEventListener("input", updateImageEnvironment);

updateIconsEnvironment();
updateImageEnvironment();