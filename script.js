let input = document.querySelector(".input")
let search = document.querySelector(".search");
let image = document.querySelector(".image");
let pokemon = document.querySelector(".pokemon");
let name = document.querySelector(".name");
let id = document.querySelector(".id");
let type = document.querySelector(".type");
let cp = document.querySelector(".cp");
let attack = document.querySelector(".attack");
let defense = document.querySelector(".defense");
let speed = document.querySelector(".speed");
let weight = document.querySelector(".weight");
let height = document.querySelector(".height");
let abilities = document.querySelector(".abilities");
let shiny = document.querySelector(".shiny");
let currentPokemon = null;
let cry = document.querySelector(".cry");
let cryAudio =  "";
async function getPokemon() {
    let pokemonName = input.value.toLowerCase();
    let response = await
        fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if (response.status !== 200) {
        name.innerText = "Pokemon Not Found";
        image.src = "";
        id.innerText = "";
        type.innerText = "";
        cp.innerText = "";
        attack.innerText = "";
        defense.innerText = "";
        speed.innerText = "";
        height.innerText = "";
        weight.innerText = "";
        abilities.innerText = "";
        return;
    }
    let data = await response.json();
    currentPokemon = data;
    cryAudio = `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${data.id}.ogg`;
    image.src = data.sprites.front_default;

    name.innerText = data.name.toUpperCase();

    id.innerText = "ID : " + data.id;

    type.innerText = "Type : " + data.types[0].type.name;

    cp.innerText = "CP : " + data.stats[0].base_stat;

    attack.innerText = "Attack : " + data.stats[1].base_stat;

    defense.innerText = "Defense : " + data.stats[2].base_stat;

    speed.innerText = "Speed   :"  + data.stats[5].base_stat;
    height.innerText = "Height :" + (data.height/10) + "m";
    weight.innerText = "Weight :" + (data.weight/10) + "kg";
    let abilityList = data.abilities
    .map(item => item.ability.name)
    .join(",");
    abilities.innerText = "Abilities : " + abilityList;
     let pokemonType = data.types[0].type.name;

    if (pokemonType === "electric") {
        document.body.style.backgroundColor = "#FFD54F";
    }
    else if (pokemonType === "fire") {
        document.body.style.backgroundColor = "#FF7043";
    }
    else if (pokemonType === "water") {
        document.body.style.backgroundColor = "#42A5F5";
    }
    else if (pokemonType === "grass") {
        document.body.style.backgroundColor = "#66BB6A";
    }
    else if (pokemonType === "ghost") {
        document.body.style.backgroundColor = "#4B0082"
    }
    else if (pokemonType === "poison") {
        document.body.style.backgroundColor = "#C2185B"
    }
    else if (pokemonType === "fairy") {
        document.body.style.backgroundColor = "#FF69B4"
    }
    else if (pokemonType === "psychic") {
        document.body.style.backgroundColor = "#FF3B5C"
    }
    else if (pokemonType === "normal") {
        document.body.style.backgroundColor = "#808080"
    }
    else if (pokemonType === "ground") {
        document.body.style.backgroundColor = "#8B4513"
    }
    else if (pokemonType === "rock") {
        document.body.style.backgroundColor = "#D3D3D3"
    }
    else if (pokemonType === "steel") {
        document.body.style.backgroundColor = "#4682B4"
    }
    else if (pokemonType === "bug") {
        document.body.style.backgroundColor = "#A8E6A3"
    }
    else if (pokemonType === "dragon") {
        document.body.style.backgroundColor = "#00008B"
    }
    else if (pokemonType === "fighting") {
        document.body.style.backgroundColor = "#800000"
    }
    else if (pokemonType === "dark") {
        document.body.style.backgroundColor = "#1A1A1A"
    }
    else {
        document.body.style.backgroundColor = "#EEEEEE";
    }
}
search.addEventListener("click", getPokemon);
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getPokemon();
    }
});
shiny.addEventListener("click",function(){
    if(currentPokemon){
        image.src = currentPokemon.sprites.front_shiny;
    }
});
cry.addEventListener("click",function(){
    if(cryAudio){
        let audio = new Audio(cryAudio);
        audio.play();
    }
})