function closeModal () {
    const modal = document.querySelector("div.modal");
    const modalBox = document.querySelector("div.modal-box");
    modal.style.display = "none";
    modalBox.innerHTML = "";
}

function viewProduct (product, addToCartFunction) {
    const modal = document.querySelector("div.modal");
    const modalBox = document.querySelector("div.modal-box");

    modal.style.display = "flex";
    modalBox.innerHTML += `
    <div class="product-info">
        <div class="image">
            <img src="${product.coverImage}" alt="product image">
        </div>
        <div class="name">${product.title}</div>
        <div class="manufacturer">${product.manufacturer} <i class="bi bi-dot"></i> ${product.genre}</div>
        <div class="price">£${product.price}</div>
        <div class="description">${product.description}</div>
        <div class="platforms"><b>Platforms:</b> ${product.platforms.join(', ')}</div>
        <div class="stock ${product.stock > 0 ? 'available' : 'low'}">In Stock</div>
        <div class="date">Released in ${product.releaseYear}</div>
        <br>
        <div class="actions">
            <button class="full" id="add-to-cart-btn">Add To Cart</button>
            <button class="full outline-black" onclick="closeModal()">Cancel</button>
        </div>
    </div>
    `;

    const addToCartBtn = document.querySelector("button#add-to-cart-btn");
    addToCartBtn.addEventListener("click", () => {
        addToCartFunction();
        closeModal();
    })

}