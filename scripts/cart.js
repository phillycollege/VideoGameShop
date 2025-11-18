let cart = [];

const Cart = {
    add: (product) => {
        cart.push(product);
        Cart.updateCart();
    },
    remove: (id) => {
        cart = cart.filter(cartProduct => (cartProduct.id !== id));
        Cart.updateCart();
    },
    updateCart: () => {
        if (cart.length > 0) {
            const cartBox = document.querySelector("div.cart-product-list");
            cartBox.innerHTML = "";
            cart.forEach(product => {
                cartBox.innerHTML += `
                <div class="cart-product" onclick="removeProductFromCart(${product.id})">
                    <img src="${product.coverImage}" alt="cart product image">
                    <div class="info">
                        <div class="name">${product.title}</div>
                        <div class="price">£${product.price}</div>
                    </div>
                    <button class="delete"><i class="bi bi-trash"></i></button>
                </div>
                `;
            })
        } else {
            document.querySelector("div.cart-product-list").innerHTML = "No items in your cart."
        }

        const cartTotalPriceLabel = document.querySelector("div.cart-total > .price");
        const cartTotal = cart.reduce((agg, product) => (agg + product.price), 0);
        cartTotalPriceLabel.innerHTML = `£${cartTotal.toFixed(2)}`;
    }
}


function removeProductFromCart(id) {
    Cart.remove(id);   
}

Cart.updateCart();