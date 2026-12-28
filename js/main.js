"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Sussan Castro Vivanco
 */
const searchForm = document.querySelector("#searchform");
const searchInput = document.querySelector ("#search");
const errorMessage = document.querySelector("#error");

const recipeSection = document.querySelector ("#recipe")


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

async function fetchRecepie(searchWord) {
    const response = await fetch(`https://dummyjson.com/recipes/search?q=${searchWord}`);
    const data = await response.json();

    console.log(data.recipes[0]);

    const recipe = data.recipes[0];
    const article = document.createElement("article");
    const heading = document.createElement("h3");


    heading.textContent = recipe.name;

    article.appendChild(heading);
    recipeSection.appendChild(article);
    
}
