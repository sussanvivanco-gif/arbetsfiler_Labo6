"use strict";
/*
 * Laboration 6 - Receptsökaren
 * Namn: Sussan Castro Vivanco
 */
const searchForm = document.querySelector("#searchform");
const searchInput = document.querySelector ("#search");





searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const searchWord = searchInput.value;
    console.log(searchWord);
    
    if (searchWord.trim() === "") {
        console.log("Ange en sökfras!");
        return;
        
    }
    
});

