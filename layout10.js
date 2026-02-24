let signupBtn=document.querySelector(".gtn");
let popup=document.getElementById("signupPopup");
let closeBtn=document.querySelector(".close-btn");

signupBtn.addEventListener("click",function(){
    popup.style.display="flex";
});

closeBtn.addEventListener("click",function(){
    popup.style.display="none"
});

window.addEventListener("click",function(e){
    if(e.target===popup){
          popup.style.display="none"
    }
});

document.addEventListener("DOMContentLoaded", function(){

const cartSidebar = document.getElementById("cartSidebar");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cartBtn){
    cartBtn.addEventListener("click", function(e){
        e.preventDefault();
        cartSidebar.classList.add("active");
    });
}

if(closeCart){
    closeCart.addEventListener("click", function(){
        cartSidebar.classList.remove("active");
    });
}


addToCartButtons.forEach(button => {
    button.addEventListener("click", function(){
        const name = this.dataset.name;
        const price = parseInt(this.dataset.price);

        cart.push({name, price});
        localStorage.setItem("cart", JSON.stringify(cart));

        updateCart();
        cartSidebar.classList.add("active");
    });
});

function updateCart(){
    if(!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItemsContainer.innerHTML += `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeItem(${index})">X</button>
            </div>
        `;
    });

    cartTotal.textContent = total;
}


window.removeItem = function(index){
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}


updateCart();

});