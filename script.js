let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    alert(`${name} adicionado ao carrinho!`);
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');

    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - R$ ${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

document.getElementById('cart-button').addEventListener('click', function(event){
    event.preventDefault();
    document.getElementById('cart-modal').style.display = 'block';
});

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function checkout() {
    alert('Compra finalizada! Total: R$ ' + document.getElementById('cart-total').textContent);
    cart = [];
    updateCart();
    closeCart();
}
