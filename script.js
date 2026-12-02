

const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", function () {
    siteNav.classList.toggle("active");

    const isOpen = siteNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}




let cart = JSON.parse(localStorage.getItem("plugPlayCart")) || [];

const cartButton = document.getElementById("cart-button");
const cartSection = document.getElementById("cart-section");
const closeCartButton = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const placeOrderButton = document.getElementById("place-order");



function saveCart() {
  localStorage.setItem("plugPlayCart", JSON.stringify(cart));
}



document.querySelectorAll(".add-to-cart").forEach(function (button) {

  button.addEventListener("click", function () {

    const productCard = button.closest(".product-card");

    const productName = productCard.querySelector("h3").textContent.trim();

    const priceElement = productCard.querySelector(".discount-price")
      || productCard.querySelector(".price");

    const priceText = priceElement.textContent;

    const productPrice = Number(
      priceText.replace(/[^\d.]/g, "")
    );

    const existingProduct = cart.find(function (item) {
      return item.name === productName;
    });

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        name: productName,
        price: productPrice,
        quantity: 1
      });
    }

    saveCart();
    updateCart();

    button.textContent = "Added ✓";

    setTimeout(function () {
      button.textContent = "Add to Cart";
    }, 1000);

  });

});



function updateCart() {

  cartItemsContainer.innerHTML = "";

  let total = 0;
  let numberOfItems = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  }

  cart.forEach(function (item, index) {

    total += item.price * item.quantity;
    numberOfItems += item.quantity;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    const details = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = "GH₵ " + item.price.toFixed(2);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const decreaseButton = document.createElement("button");
    decreaseButton.textContent = "-";

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.textContent = "+";

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-item";

    decreaseButton.addEventListener("click", function () {
      changeQuantity(index, -1);
    });

    increaseButton.addEventListener("click", function () {
      changeQuantity(index, 1);
    });

    removeButton.addEventListener("click", function () {
      removeProduct(index);
    });

    controls.append(
      decreaseButton,
      quantity,
      increaseButton,
      removeButton
    );

    details.append(name, price, controls);
    itemDiv.append(details);

    cartItemsContainer.appendChild(itemDiv);

  });

  cartCount.textContent = numberOfItems;
  cartTotal.textContent = "GH₵ " + total.toFixed(2);

  saveCart();
}



function changeQuantity(index, amount) {

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}



function removeProduct(index) {
  cart.splice(index, 1);
  updateCart();
}



if (cartButton) {
  cartButton.addEventListener("click", function () {
    cartSection.classList.toggle("show");

    if (cartSection.classList.contains("show")) {
      cartSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
}



if (closeCartButton) {
  closeCartButton.addEventListener("click", function () {
    cartSection.classList.remove("show");
  });
}




if (placeOrderButton) {

  placeOrderButton.addEventListener("click", function () {

    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }

    const shopWhatsAppNumber = "233549841183";

    let message = "Hello Plug & Play GH! I would like to place an order:\n\n";

    let total = 0;

    cart.forEach(function (item) {

      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      message += item.name + "\n";
      message += "Quantity: " + item.quantity + "\n";
      message += "Price: GH₵ " + itemTotal.toFixed(2) + "\n\n";

    });

    message += "Total: GH₵ " + total.toFixed(2);
    message += "\n\nPlease let me know how to complete my order.";

    const whatsappLink =
      "https://wa.me/" +
      shopWhatsAppNumber +
      "?text=" +
      encodeURIComponent(message);

    window.open(whatsappLink, "_blank");

  });

}




const searchInput = document.querySelector(".header-icons input");
const productCards = document.querySelectorAll(".product-card");

if (searchInput) {

  searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    productCards.forEach(function (card) {

      const productName =
        card.querySelector("h3").textContent.toLowerCase();

      card.style.display =
        productName.includes(searchText) ? "" : "none";

    });

  });

}


updateCart();