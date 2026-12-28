"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Sussan Castro Vivanco
 */

//Hämtar HTML-element som avänds i receptsökaren
const searchForm = document.querySelector("#searchform");
const searchInput = document.querySelector ("#search");
const errorMessage = document.querySelector("#error");

const recipeSection = document.querySelector ("#recipe");
const messageSection = document.querySelector ("#message");

//Kontrollerar att ett sökord angetts och sökformulär.
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const searchWord = searchInput.value;  
    
    
    if (searchWord.trim() === "") {
        errorMessage.textContent = "Ange en sökfras!";
        return;
    }
    
    errorMessage.textContent = "";

    fetchRecepie(searchWord);
    
});

//Hämtar recept från API och felhantering.
async function fetchRecepie(searchWord) {
    try {
        const response = await fetch(`https://dummyjson.com/recipes/search?q=${searchWord}`);

    if (response.ok === false) {
        recipeSection.innerHTML ="";
        messageSection.textContent = "Kunde inte hämta receptet från servern."
        return;
    }

    const data = await response.json();

//Att rsökningen gav nåv något recept
    if (data.recipes.length === 0) {
        recipeSection.innerHTML = "";
        messageSection.textContent = "Inget recept hittades, skriv ett annat sökord.";
        return;
    }
        messageSection.textContent = "";


    const recipe = data.recipes[0];
    displayRecipe(recipe);
  
    
    } catch (error){
        recipeSection.innerHTML = "";
        messageSection.textContent = "Ett fel uppstod när receptet skulle hämtas";
        console.error(error);
    }

}

//Tar emot receptet och visar på webbsida

function displayRecipe(recipe) {
        recipeSection.innerHTML ="";
    

    const article = document.createElement("article");
    const heading = document.createElement("h3");


    heading.textContent = recipe.name;
    const recipeImage = document.createElement("img");

    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.name;

    //Skapar en div för receptinformationen
    const recipeInfo = document.createElement("div");
    recipeInfo.classList.add("recipe-info");

    recipeInfo.innerHTML = `
        <p><strong>Antal portioner:</strong> ${recipe.servings}</p>
        <p><strong>Förberedelsetid:</strong> ${recipe.prepTimeMinutes} min.</p>
        <p><strong>Tillagningstid:</strong> ${recipe.cookTimeMinutes} min.</p>
        <p><strong>Svårighetsgrad:</strong> ${recipe.difficulty}</p>
    `;

    article.appendChild(heading);
    article.appendChild(recipeImage);
    article.appendChild(recipeInfo);

//Punktlista 
    const ingredientsHeading = document.createElement ("h4");
    ingredientsHeading.textContent = "Ingredienser";

    const ingredientsList = document.createElement("ul");

    recipe.ingredients.forEach(function(ingredient) {
        const listItem = document.createElement("li");
        listItem.textContent =ingredient;
        ingredientsList.appendChild(listItem);
    });

    article.appendChild(ingredientsHeading);
    article.appendChild(ingredientsList);
    
//Numrerad lista
    const instructionsHeading = document.createElement("h4");
    instructionsHeading.textContent = "Instruktioner";

    const instructionsList =document.createElement("ol");

    recipe.instructions.forEach(function(instruction) {
        const listItem =document.createElement("li");
        listItem.textContent = instruction;
        instructionsList.appendChild(listItem);
    });

    article.appendChild(instructionsHeading);
    article.appendChild(instructionsList);

    recipeSection.appendChild(article);
}