const container = document.getElementById("purchased-books");
const items = JSON.parse(localStorage.getItem("cartItems")) || [];

if (container && items.length > 0) {
    items.forEach(book => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${book.title}</h3><p>By ${book.author}</p>
                          <a href="${book.link}" target="_blank" class="btn btn-primary" style="margin-top:1rem;">Read Now</a>`;
        container.appendChild(card);
    });
}

// THE BUG FIX: Clear localStorage ONLY after 5 seconds of the page being loaded [cite: 291-294]
setTimeout(() => {
    localStorage.removeItem("cartItems");
    console.log("Cart cleared securely.");
}, 5000);