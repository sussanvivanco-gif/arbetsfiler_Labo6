"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Sussan Castro Vivanco
 */
const searchForm = document.querySelector("#searchform");
const searchInput = document.querySelector ("#search");
const errorMessage = document.querySelector("#error")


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
    
}
