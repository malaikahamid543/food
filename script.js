window.addEventListener("scroll", () => {
  document.querySelectorAll(".card-dark").forEach(card => {
    let pos = card.getBoundingClientRect().top;
    if(pos < window.innerHeight - 100){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card-dark").forEach(card => {
    let pos = card.getBoundingClientRect().top;
    if(pos < window.innerHeight - 100){
      card.classList.add("show");
    }
  });
});
let cart = [];

function addToCart(name, price){
    cart.push({name, price});
    renderCart();
    openCart();
}

function renderCart(){
    let cartItems = document.getElementById("cartItems");
    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach(item=>{
        total += item.price;
        cartItems.innerHTML += `<p>${item.name} - $${item.price}</p>`;
    });

    document.getElementById("total").innerText = total.toFixed(2);

    let message = "Hi, I want to order:%0A";
    cart.forEach(i=>{
        message += `${i.name} - $${i.price}%0A`;
    });

    document.getElementById("waLink").href =
      `https://wa.me/923286859849?text=${message}`;
}

function openCart(){
    document.getElementById("cartDrawer").classList.add("open");
}
