function viewProd(id) {
    const product = allVideoGames.find(videoGame => (videoGame.id === id));
    const addToCartFunc = () => Cart.add(product);
    viewProduct(product, addToCartFunc);
}

function Product (product) {
    return `<div class="product" onclick="viewProd(${product.id})">
        <div class="image">
            <img src="${product.coverImage}" alt="product image">
        </div>
        <div class="name">${product.title}</div>
        <div class="price">£${product.price}</div>
        <div class="stock ${product.stock > 0 ? 'available' : 'low'}">In Stock</div>
    </div>`;
}