console.log('====================================');
console.log("Connected");
console.log('====================================');

// Product data - each product has id, name, price, and image path
const products = [
    { id: 1, name: "Tie-Dye Lounge Set", price: 150, image: "assets/product-1.jpg" },
    { id: 2, name: "Sunburst Tracksuit", price: 150, image: "assets/product-2.jpg" },
    { id: 3, name: "Retro Red Streetwear", price: 150, image: "assets/product-3.jpg" },
    { id: 4, name: "Urban Sportwear Combo", price: 150, image: "assets/product-4.jpg" },
    { id: 5, name: "Oversized Knit & Coat", price: 150, image: "assets/product-5.jpg" },
    { id: 6, name: "Chic Monochrome Blazer", price: 150, image: "assets/product-6.jpg" },
  ];
  
  let selected = []; // Stores selected product IDs
  let quantities = {};  // Stores quantity for each selected product

  // DOM elements
  const productGrid = document.getElementById("productGrid");
  const selectedList = document.getElementById("selectedList");
  const discountEl = document.getElementById("discount");
  const subtotalEl = document.getElementById("subtotal");
  const progress = document.getElementById("progress");
  const ctaBtn = document.getElementById("ctaButton");
  
  // Renders product cards dynamically
  function renderProducts() {
    productGrid.innerHTML = "";
    products.forEach((product) => {
      const isSelected = selected.includes(product.id); // Checking if already selected

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button class="${isSelected ? "added" : ""}" onclick="toggleProduct(${product.id})">
          ${isSelected ? "Added to Bundle" : "Add to Bundle"} 
          <span>${isSelected ? "✔" : "+"}</span>
        </button>
      `;
      productGrid.appendChild(card);
    });
  }
  
  // Handles selecting or removing products from the bundle
  function toggleProduct(id) {
    const index = selected.indexOf(id);
    if (index !== -1) {
      // Removing product if already selected
      selected.splice(index, 1);
      delete quantities[id];
    } else {
      // Adding product and initializing quantity
      selected.push(id);
      quantities[id] = 1;
    }
    renderProducts();
    renderSidebar();
  }
  
  // Updates the sidebar with selected products and totals
  function renderSidebar() {
    selectedList.innerHTML = "";
    let total = 0;
  
    selected.forEach((id) => {
      const product = products.find((p) => p.id === id);
      const quantity = quantities[id] || 1;
      const itemTotal = product.price * quantity;
      total += itemTotal;
  
      // Creates selected product item with quantity controls
      const item = document.createElement("div");
      item.className = "selected-item";
      item.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <div class="item-info">
          <strong><p>${product.name}</p></strong>
          <p>$${product.price.toFixed(2)}</p>
          <div class="quantity-stepper">
            <button onclick="decreaseQuantity(${id})">–</button>
            <span>${quantity}</span>
            <button onclick="increaseQuantity(${id})">+</button>
          </div>
        </div>
      `;
      selectedList.appendChild(item);
    });
  
    // Calculates 30% discount and final subtotal
    const discount = total * 0.3;
    const final = total - discount;
  
    // Updates DOM elements
    discountEl.textContent = `– $${discount.toFixed(2)} (30%)`;
    subtotalEl.textContent = `$${final.toFixed(2)}`;
  
    // Updates progress bar based on number of products selected
    progress.style.width = `${Math.min((selected.length / 3) * 100, 100)}%`;
  
    // Enables or disable CTA button
    if (selected.length >= 3) {
      ctaBtn.disabled = false;
      ctaBtn.textContent = "Add Bundle to Cart";
    } else {
      ctaBtn.disabled = true;
      ctaBtn.textContent = `Add ${3 - selected.length} Items to Proceed`;
    }
  }
  
  // Handles click on CTA button when 3 or more products are selected
  ctaBtn.addEventListener("click", () => {
      if (selected.length >= 3) {
    // Logs selected products
    const selectedProducts = products.filter((p) => selected.includes(p.id));
    console.log("Selected Bundle:", selectedProducts);

    // Updates CTA button state after action
    ctaBtn.innerHTML = '<span class="left-text">Added to Cart</span><span class="right-tick">\u2714</span>'; // ✔ symbol
    ctaBtn.classList.add("added-to-cart");
    ctaBtn.disabled = true;
    }
  });
  
  renderProducts();
  renderSidebar();
  
  // Increases quantity of a selected product
  function increaseQuantity(id) {
  quantities[id]++;
  renderSidebar();
}

// Decreases quantity if more than 1
function decreaseQuantity(id) {
  if (quantities[id] > 1) {
    quantities[id]--;
  }
  renderSidebar();
}
