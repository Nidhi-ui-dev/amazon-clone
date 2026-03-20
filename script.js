let count = 0;

// Product Data
const data = [
  { name: "Phone", price: 20000, img: "https://m.media-amazon.com/images/I/71AXSIdO4oL._AC_UY218_.jpg" },
  { name: "Laptop", price: 50000, img: "https://m.media-amazon.com/images/I/71wT57gW0hL._AC_SR322,134_CB1169409_QL70_.jpg" },
  { name: "Headphones", price: 2000, img: "https://m.media-amazon.com/images/I/517lSvEVVsL._AC_UY218_.jpg" }
];

// Home Category Data
const homeData = [
  { title: "Appliances", img: "https://m.media-amazon.com/images/I/51gwVgz9gYL._AC_UY218_.jpg", text: "Air conditioners" },
  { title: "Home essentials", img: "https://m.media-amazon.com/images/I/71RMXfWL20L._AC_UL320_.jpg", text: "Cleaning tools" },
  { title: "Electronics", img: "https://m.media-amazon.com/images/I/61Famx7xQwL._AC_UY218_.jpg", text: "Watch" },
  { title: "Fashion", img: "https://m.media-amazon.com/images/I/71MH4OH6quL._AC_UL320_.jpg", text: "Clothing" }
];

// DOM Elements
const box = document.getElementById("box");
const homeBox = document.getElementById("homeBox");
const cart = document.getElementById("cart");
const searchInput = document.getElementById("search");

// Show product cards
function showProducts(items = data) {
  box.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;
    box.appendChild(div);
  });
}

// Show home category boxes
function showHomeBoxes(items = homeData) {
  homeBox.innerHTML = "";
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "box";
    div.innerHTML = `
      <h3>${item.title}</h3>
      <img src="${item.img}" alt="${item.title}">
      <p>${item.text}</p>
    `;
    homeBox.appendChild(div);
  });
}

// Add to cart
function addToCart() {
  count++;
  cart.innerText = count;
}

// Live search for both products & home categories
searchInput.addEventListener("input", () => {
  const value = searchInput.value.trim().toLowerCase();

  // Filter products
  const filteredProducts = data.filter(item =>
    item.name.toLowerCase().includes(value)
  );
  showProducts(filteredProducts);

  // Filter home categories
  const filteredHome = homeData.filter(item =>
    item.title.toLowerCase().includes(value) ||
    item.text.toLowerCase().includes(value)
  );
  showHomeBoxes(filteredHome);
});

// Initial render
showHomeBoxes();
showProducts();