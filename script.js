let products = [];
let categories = [];
let cart = [];
let url = "https://fakestoreapi.com/products"

fetch(url)
    .then(res => {

        if(!res.ok) {

            throw new Error;

        }

        return res.json();

    })

    .then(data=>{
        console.log(data);
        products = data;

        products.forEach(element => {

            if(!categories.includes(element.category)) {

                categories.push(element.category)

            }

        })

        categories.forEach(element =>{

            let select = document.getElementById("kategoriak");

            select.innerHTML += `<option value="${element}">${element}</option>`;

        })

        //megjelenit(products);

        const select = document.getElementById("kategoriak");

        const choosen = select.value;
        let filtered = [];
    
        products.forEach(element => {

            if(element.category == choosen || choosen == "all") {
            
                filtered.push(element)

            }

        })

        console.log(filtered)
        megjelenit(filtered)
        
    })

function megjelenit(array){
    document.getElementById("container").innerHTML=""
    array.forEach(element => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML=`
        <img src = "${element.image}" alt="${element.title}">
        <p>${element.price}$</p>
        <p>${element.title}</p>
        <button onclick="addToTheCart(${element.id})">Kosárba🛒</button>
        `
        document.getElementById("container").appendChild(div);   
    });
}

function addToTheCart(id) {

    cart.push(products[id - 1])

}

function removeFromTheCart(id) {

    cart.splice(cart.indexOf(products[id - 1]), 1);
    showCart();

}

function showCart(){

    document.getElementById("search").value = ""
    document.getElementById("search").disabled = true;
    document.getElementById("kategoriak").value = ""
    document.getElementById("container").innerHTML=""

    cart.forEach(element => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML=`
        <img src = "${element.image}" alt="${element.title}">
        <p>${element.price}$</p>
        <p>${element.title}</p>
        <button onclick="removeFromTheCart(${element.id})">Eltávolítás a kosárból❌</button>
        `
        document.getElementById("container").appendChild(div);   
    });

    if(cart.length == 0) {

        setTimeout(function(){

            alert("A kosár üres")

        }, 1)

    }

    

}

const select = document.getElementById("kategoriak");
const ertek = document.getElementById("search");

select.addEventListener("input", ()=>{

    ertek.disabled = false;
    ertek.value = "";
    const choosen = select.value;
    let filtered = [];
    
    products.forEach(element => {

        if(element.category == choosen || choosen == "all") {
            
            filtered.push(element)

        }

    })

    console.log(filtered)
    megjelenit(filtered)

})

ertek.addEventListener("input", ()=>{
    const beirt = ertek.value.toLowerCase();
    let selectedCategory = select.value;
    let szurt = [];

    if(selectedCategory == "all") {

        szurt = products.filter(elem => elem.title.toLowerCase().includes(beirt))

    }else {

        szurt = products.filter(elem => elem.title.toLowerCase().includes(beirt) && elem.category == selectedCategory)

    }

    console.log(szurt)
    megjelenit(szurt)
})