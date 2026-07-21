//hamburger menu for mobile 
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", function(){
    navLinks.classList.toggle("show");
});

//dark mode button
const themeBtn = document.querySelector(".theme-btn");
themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");
})


//whatsapp link
const orderBtn = document.querySelector(".order-now");
orderBtn.addEventListener("click",function(){
    const number = "2348136939538";
    const message = "Hello, I would like to place an order.";
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});

//hero view menu button 
const viewMenuBtn = document.querySelectorAll(".view-menu");
const menu = document.querySelector("#menu");

viewMenuBtn.forEach(function(btns){
    btns.addEventListener("click", function(){
        menu.scrollIntoView({
            behavior: "smooth"
        });
    });
});


//hero section buttons
const hero = document.querySelector(".hero");
const homeObserver = new
IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("display");
        }else{
            entry.target.classList.remove("display")
        }
    });
});
homeObserver.observe(hero);

//menu section buttons
const menuCategory = document.querySelector(".menu-category");
const menuCategoryObserver = new
IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("display");
        }else{
            entry.target.classList.remove("display")
        }
    });
});
menuCategoryObserver.observe(menuCategory);


//popular dishes scrool reveal efffect
const sectionMeals = document.querySelector(".popular-dishes-section");
const sectionMealsobserver = new
IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("reveal");
        }else{
            entry.target.classList.remove("reveal");
        };
    });
});
sectionMealsobserver.observe(sectionMeals)



//services section scroll reveal efffect
const servicesSection = document.querySelector(".services");
const servicesSectionObserver = new
IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("present");
        }else{
            entry.target.classList.remove("present");
        };
    });
});
servicesSectionObserver.observe(servicesSection);

//services section scroll reveal efffect
const aboutus= document.querySelector(".about-us");
const aboutSectionObserver = new
IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if(entry.isIntersecting){
            entry.target.classList.add("present");
        }else{
            entry.target.classList.remove("present");
        };
    });
});
aboutSectionObserver.observe(aboutus);



//browse by category function
const categoryBtn = document.querySelectorAll(".menu-category-btn");
const popularDish = document.querySelectorAll(".popular-dishes-section-meals");

categoryBtn.forEach(function(button){

    button.addEventListener("click", function(){

        const target = button.dataset.target;

        categoryBtn.forEach(function(btn){
            btn.classList.remove("active");
        });

        popularDish.forEach(function(dish){
            dish.classList.remove("active");
        });

        button.classList.add("active");
        document.getElementById(target).classList.add("active");

    });

});



// Add to Cart Feature

const cartBtns = document.querySelectorAll(".cart-btn");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cart = [];

cartBtns.forEach(function(btn){

btn.addEventListener("click", function(){

const name = btn.dataset.name;
const price = Number(btn.dataset.price);

const existingItem = cart.find(function(item){
    return item.name === name;
});

if(existingItem){

    existingItem.quantity++;

}else{

    cart.push({
        name: name,
        price: price,
        quantity: 1
    });

}

document.getElementById("cart-count").textContent = cart.length;

renderCart();

btn.textContent = "Added to Cart";
btn.style.background = "green";
btn.style.color = "white";

setTimeout(function(){

    btn.textContent = "Add to Cart";
    btn.style.background = "whitesmoke";
    btn.style.color = "black";

},2000);

});

});


// Cart Popup

const cartOverlay = document.getElementById("cart-overlay");
const cartIcon = document.getElementById("cart-icon");
const closeCartbtn = document.getElementById("close-cart");

cartIcon.addEventListener("click", function(){

cartOverlay.style.display = "flex";

});

closeCartbtn.addEventListener("click", function(){

cartOverlay.style.display = "none";

});

cartOverlay.addEventListener("click", function(event){

if(event.target === cartOverlay){

cartOverlay.style.display = "none";

}

});



// Render Cart
function renderCart(){

cartItems.innerHTML = "";

let total = 0;

cart.forEach(function(item,index){

const itemTotal = item.price * item.quantity;

total += itemTotal;

cartItems.innerHTML += `
<div class="cart-row">

    <p>${item.name}</p>

    <p>
        ₦${item.price} × ${item.quantity}
        = ₦${itemTotal}
    </p>

    <button
        class="qty-btn"
        data-action="decrease"
        data-index="${index}">
        -
    </button>

    <button
        class="qty-btn"
        data-action="increase"
        data-index="${index}">
        +
    </button>

    <button
        class="remove-btn"
        data-index="${index}">
        Remove
    </button>

</div>
`;

});

cartTotal.textContent = "Total: ₦" + total;

}


// Quantity / Remove Buttons

cartItems.addEventListener("click", function(event){

const index = Number(event.target.dataset.index);

if(event.target.classList.contains("remove-btn")){

cart.splice(index,1);

document.getElementById("cart-count").textContent = cart.length;

renderCart();

return;

}

if(event.target.classList.contains("qty-btn")){

const item = cart[index];

if(!item) return;

const action = event.target.dataset.action;

if(action === "increase"){

    item.quantity++;

}

if(action === "decrease"){

    item.quantity--;

    if(item.quantity <= 0){

        cart.splice(index,1);

    }

}

document.getElementById("cart-count").textContent = cart.length;

renderCart();
}

});

// WhatsApp Checkout
const checkoutBtn = document.getElementById("checkout-btn");

checkoutBtn.addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    let total = 0;

    let message = "Hello, I'd like to place an order.%0A%0A";
    message += "My Order:%0A";

    cart.forEach(function(item){

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message += `• ${item.name} x${item.quantity} - ₦${itemTotal}%0A`;

    });

    message += `%0ATotal: ₦${total}`;

    const phoneNumber = "2348136939538";

    const url = `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(url, "_blank");

});