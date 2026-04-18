function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cartItems");

    container.innerHTML = "";

    cart.forEach(item => {
        let div = document.createElement("div");
        div.innerHTML = item.name + " - ₹" + item.price;
        container.appendChild(div);
    });
}