document.addEventListener("DOMContentLoaded", function(){

const products = [
 {id:1, name:"Mobile Cover", price:199},
 {id:2, name:"Shoes", price:899},
 {id:3, name:"T-Shirt", price:399},
 {id:4, name:"Earphones", price:299}
];

let grid = document.getElementById("productGrid");

products.forEach(p => {

 grid.innerHTML += `
  <div class="card">
    <h3>${p.name}</h3>
    <p>₹${p.price}</p>

    <button class="btn"
      onclick="addToCart(${p.id})">
      Add To Cart
    </button>

  </div>
 `;

});

});
