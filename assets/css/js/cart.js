// --- 1. Cart Management & Counter ---
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

function updateCartCount() {
    const countElements = document.querySelectorAll("#cart-count");
    countElements.forEach(el => el.textContent = cartItems.length);
}
updateCartCount();

// --- 2. Rendering Paid Books with Prevention Logic ---
const paidBookContainer = document.getElementById("paid-book-container");
const paidSearchBar = document.getElementById("paid-search-bar");
const paidSearchBtn = document.getElementById("paid-search-btn");

if (paidBookContainer) {
    fetch('data/paid-books.json')
        .then(response => response.json())
        .then(data => {
            function performPaidSearch() {
                const searchTerm = paidSearchBar.value.toLowerCase();
                const filtered = data.filter(book => 
                    book.title.toLowerCase().includes(searchTerm) || 
                    book.author.toLowerCase().includes(searchTerm)
                );
                displayPaidBooks(filtered);
            }

            if (paidSearchBtn && paidSearchBar) {
                paidSearchBtn.addEventListener('click', performPaidSearch);
                paidSearchBar.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') performPaidSearch();
                });
            }

            displayPaidBooks(data);
        });
}

function displayPaidBooks(books) {
    paidBookContainer.innerHTML = "";

    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "card";
        
        // Price and Title formatting
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p style="color: var(--text-muted);">By ${book.author}</p>
            <h4 style="margin: 1rem 0; color: var(--accent-color);">$${book.price.toFixed(2)}</h4>
        `;

        const addToCartButton = document.createElement("button");
        addToCartButton.className = "btn btn-primary";

        // Logic Check: Is the book already in the cart? [cite: 277]
        const isInCart = cartItems.some((item) => item.title === book.title);

        if (isInCart) {
            // If exists, disable button [cite: 279]
            addToCartButton.disabled = true;
            addToCartButton.textContent = "Added to Cart"; [cite: 280]
            addToCartButton.style.opacity = "0.5";
            addToCartButton.style.cursor = "not-allowed";
        } else {
            addToCartButton.textContent = "Add to Cart";
            addToCartButton.addEventListener("click", function() {
                cartItems.push(book);
                localStorage.setItem("cartItems", JSON.stringify(cartItems));
                
                // Update Button State Immediately [cite: 283]
                addToCartButton.disabled = true;
                addToCartButton.textContent = "Added to Cart";
                addToCartButton.style.opacity = "0.5";
                
                updateCartCount();
                alert("Successful. Click on CART from the menu and you will be redirected"); [cite: 162]
            });
        }

        card.appendChild(addToCartButton);
        paidBookContainer.appendChild(card);
    });
}
// --- 3. Cart Page Logic ---
const cartContainer = document.getElementById("cart-items-container");
const subtotalDisplay = document.getElementById("cart-subtotal");
const checkoutBtn = document.getElementById("checkout-btn");

if (cartContainer) {
    function renderCart() {
        cartContainer.innerHTML = "";
        let subtotal = 0;
        if (cartItems.length === 0) {
            cartContainer.innerHTML = "<p style='color: var(--text-muted); text-align:center;'>Your cart is empty.</p>";
            subtotalDisplay.textContent = "Subtotal: $0.00";
            checkoutBtn.style.display = "none";
            return;
        }
        cartItems.forEach((item, index) => {
            subtotal += item.price;
            const itemDiv = document.createElement("div");
            itemDiv.style.display = "flex"; itemDiv.style.justifyContent = "space-between";
            itemDiv.style.padding = "1rem 0"; itemDiv.style.borderBottom = "1px solid var(--bg-dark)";
            itemDiv.innerHTML = `
                <div><h3>${item.title}</h3><p style="color: var(--text-muted);">By ${item.author}</p></div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span>$${item.price.toFixed(2)}</span>
                    <button onclick="removeItem(${index})" class="btn btn-outline" style="padding: 0.5rem;">Remove</button>
                </div>`;
            cartContainer.appendChild(itemDiv);
        });
        subtotalDisplay.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
    }
    window.removeItem = function(index) {
        cartItems.splice(index, 1);
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        updateCartCount(); renderCart();
    };
    renderCart();
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            checkoutBtn.textContent = "Processing...";
            setTimeout(() => { window.location.href = "thank-you.html"; }, 2000); 
        });
    }
}