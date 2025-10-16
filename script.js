import pokemons from "./pokemons.js";

let kartochki = document.querySelector('.kartochki'); 
let inpurSearch = document.querySelector('.inpurSearch');
let btn = document.querySelector('.btn');

function generator(pokemons) {
    kartochki.textContent = '';
    pokemons.forEach(element => {
        let card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
         <h3>${element.name}</h3>
         <img src="${element.img}" alt="">
         <span>${element.type}</span>
         <span>${element.weight}</span>
         `;
        kartochki.appendChild(card);
    });
}
generator(pokemons);

btn.addEventListener('click', () => {
    let searchValue = inpurSearch.value.trim().toLowerCase();
    let filteredPokemons = pokemons.filter(pokemon => 
        pokemon.name.toLowerCase().includes(searchValue)

    );
    generator(filteredPokemons);
});