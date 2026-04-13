let cards=document.getElementsByClassName("cards")[0]
let bf=document.getElementById("breakfast")
let lun=document.getElementById("lunch")
let din=document.getElementById("dinner")
let snack=document.getElementById("snacks")
let appi=document.getElementById("appi")
let side=document.getElementById("side")
let dess=document.getElementById("dessert")
let bev=document.getElementById("bev")
let all=document.getElementById("all")
// let recipes=fetch("https://dummyjson.com/recipes").then((d)=>{
//     return(d.json())
// }).then((fd)=>{
//     let recipes=fd.recipes
//     recipes.map((ele)=>{
//         cards.innerHTML +=`
//          <div class="card1">
             
//                 <h4>${ele.id}</h4>
//                 <img src=${ele.image} alt="img loading..">
//                 <h3> <span id=ing>Ingredients:</span>${ele.ingredients}s</h3>
//                 <h3><span id=ins>Instructions:</span> ${ele.instructions}</h3>
//                 <h4 id="type"> Meal Type:${ele.mealType}</h4>
//                 <h4 id="time"> Cook Time:${ele.cookTimeMinutes}+${ele.prepTimeMinutes}</h4>
//             </div>`
//     })
// })


let allRecipes = []; 


function displayRecipes(data) {
    cards.innerHTML = ""; 

    data.forEach((ele) => {
        cards.innerHTML += `
        <div class="card1">
            <h4>ID: ${ele.id}</h4>
            <img src="${ele.image}" alt="img loading..">
            <h3><span>Ingredients:</span> ${ele.ingredients}</h3>
            <h3><span>Instructions:</span> ${ele.instructions}</h3>
            <h4>Meal Type: ${ele.mealType}</h4>
            <h4>Cook Time: ${ele.cookTimeMinutes + ele.prepTimeMinutes} mins</h4>
        </div>`;
    });
}


fetch("https://dummyjson.com/recipes")
    .then((res) => res.json())
    .then((data) => {
        allRecipes = data.recipes;
        displayRecipes(allRecipes);
    });


function filterRecipes(type) {
    let filtered = allRecipes.filter((ele) =>
        ele.mealType.includes(type)
    );
    displayRecipes(filtered);
}

document.querySelectorAll(".nav a").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault(); // stop page reload

        let type = btn.innerText;

        if (type === "All Menu") {
            displayRecipes(allRecipes);
        } else {
            filterRecipes(type);
        }
    });
});

