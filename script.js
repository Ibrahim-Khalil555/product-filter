const products = [
  { name: "Laptop", category: "electronics" },
  { name: "Mobile Phone", category: "electronics" },
  { name: "T-Shirt", category: "fashion" },
  { name: "Jeans", category: "fashion" },
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");

function displayProducts(items) {
  productList.innerHTML = "";

  if (items.length === 0) {
    productList.innerHTML = "<p>No products found</p>";
    return;
  }

  items.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";
    div.textContent = product.name;

    productList.appendChild(div);
  });
}

function filterProducts() {
  const selectedCategory = categoryFilter.value;
  const searchText = searchInput.value.toLowerCase();

  let filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const matchSearch = product.name.toLowerCase().includes(searchText);

    return matchCategory && matchSearch;
  });

  displayProducts(filteredProducts);
}

categoryFilter.addEventListener("change", filterProducts);
searchInput.addEventListener("input", filterProducts);

displayProducts(products);
