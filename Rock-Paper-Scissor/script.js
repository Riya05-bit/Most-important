const products = [
  { id: 1, name: "Floral Summer Dress", category: "Western Wear", price: 1299, image: "https://via.placeholder.com/150x150/f9c5d1/000000?text=Floral+Dress" },
  { id: 2, name: "Red Silk Saree", category: "Sarees", price: 4999, image: "https://via.placeholder.com/150x150/d62828/ffffff?text=Red+Saree" },
  { id: 3, name: "Kids Denim Jacket", category: "Kids Wear", price: 899, image: "https://via.placeholder.com/150x150/457b9d/ffffff?text=Denim+Jacket" },
  { id: 4, name: "Black Suit Set", category: "Suit Sets", price: 3499, image: "https://via.placeholder.com/150x150/1d3557/ffffff?text=Black+Suit" },
  { id: 5, name: "Lehenga Choli Set", category: "Lehengas", price: 7999, image: "https://via.placeholder.com/150x150/e5989b/000000?text=Lehenga+Choli" },
  { id: 6, name: "White Casual Shirt", category: "Western Wear", price: 799, image: "https://via.placeholder.com/150x150/ffffff/000000?text=White+Shirt" },
  { id: 7, name: "Blue Denim Jeans", category: "Western Wear", price: 1199, image: "https://via.placeholder.com/150x150/264653/ffffff?text=Denim+Jeans" },
  { id: 8, name: "Pink Floral Kurti", category: "Ethnic Wear", price: 999, image: "https://via.placeholder.com/150x150/ffb6b9/000000?text=Floral+Kurti" },
  { id: 9, name: "Golden Bridal Lehenga", category: "Lehengas", price: 12999, image: "https://via.placeholder.com/150x150/fed766/000000?text=Golden+Lehenga" },
  { id: 10, name: "Kids Party Dress", category: "Kids Wear", price: 1199, image: "https://via.placeholder.com/150x150/f08080/ffffff?text=Party+Dress" },
  { id: 11, name: "Navy Blue Suit", category: "Suit Sets", price: 3999, image: "https://via.placeholder.com/150x150/003049/ffffff?text=Navy+Suit" },
  { id: 12, name: "Yellow Summer Dress", category: "Western Wear", price: 1299, image: "https://via.placeholder.com/150x150/ffcc00/000000?text=Yellow+Dress" },
  { id: 13, name: "Red Party Gown", category: "Western Wear", price: 4999, image: "https://via.placeholder.com/150x150/ff0000/ffffff?text=Party+Gown" },
  { id: 14, name: "Green Silk Saree", category: "Sarees", price: 4799, image: "https://via.placeholder.com/150x150/2a9d8f/ffffff?text=Green+Saree" },
  { id: 15, name: "Black Blazer", category: "Suit Sets", price: 2499, image: "https://via.placeholder.com/150x150/000000/ffffff?text=Black+Blazer" },
  { id: 16, name: "Kids Hoodie", category: "Kids Wear", price: 699, image: "https://via.placeholder.com/150x150/90e0ef/000000?text=Kids+Hoodie" },
  { id: 17, name: "Off-White Kurti", category: "Ethnic Wear", price: 899, image: "https://via.placeholder.com/150x150/fefae0/000000?text=Off+White+Kurti" },
  { id: 18, name: "Pink Lehenga Set", category: "Lehengas", price: 8499, image: "https://via.placeholder.com/150x150/ff69b4/ffffff?text=Pink+Lehenga" },
  { id: 19, name: "Blue Silk Saree", category: "Sarees", price: 4999, image: "https://via.placeholder.com/150x150/0077b6/ffffff?text=Blue+Saree" },
  { id: 20, name: "Beige Suit Set", category: "Suit Sets", price: 3599, image: "https://via.placeholder.com/150x150/f5deb3/000000?text=Beige+Suit" }
];
const container = document.getElementById("product-container");
const searchInput = document.querySelector(".Search");
const searchBtn = document.querySelector(".SearchBtn");
const dropdown = document.getElementById("dropdown");

// Display all products by default
function displayProducts(list) {
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.category}</p>
      <p>Price Rs. ${p.price}</p>
    `;
    container.appendChild(card);
  });
}
displayProducts(products);

// Show dropdown suggestions while typing
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase().trim();
  dropdown.innerHTML = "";
  if (!term) {
    dropdown.style.display = "none";
    return;
  }
  const filtered = products.filter(
    p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  );
  filtered.forEach(p => {
    const div = document.createElement("div");
    div.textContent = p.name;
    div.addEventListener("click", () => {
      searchInput.value = p.name;
      dropdown.style.display = "none";
    });
    dropdown.appendChild(div);
  });
  dropdown.style.display = filtered.length ? "block" : "none";
});

// On Search button click → save results and go to search.html
searchBtn.addEventListener("click", () => {
  const term = searchInput.value.toLowerCase().trim();
  const filtered = products.filter(
    p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  );

  // Save filtered products
  localStorage.setItem('searchResults', JSON.stringify(filtered));

  // Go to search page
  window.location.href = 'search.html';
});
