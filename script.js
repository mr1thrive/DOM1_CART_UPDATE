// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Select all product cards
  var products = document.querySelectorAll(".card");
  var totalElement = document.querySelector(".total");

  // Function to update the total price
  function updateTotal() {
    var total = 0;
    products.forEach(function (product) {
      var unitPriceText = product.querySelector(".unit-price").textContent;
      var unitPrice = parseFloat(unitPriceText.replace("$", ""));
      var quantityText = product.querySelector(".quantity").textContent;
      var quantity = parseInt(quantityText);
      total += unitPrice * quantity;
    });
    totalElement.textContent = total + " $";
  }

  // Loop through all products
  products.forEach(function (product) {
    var plusBtn = product.querySelector(".fa-plus-circle");
    var minusBtn = product.querySelector(".fa-minus-circle");
    var deleteBtn = product.querySelector(".fa-trash-alt");
    var heartBtn = product.querySelector(".fa-heart");
    var quantityEl = product.querySelector(".quantity");

    // ➕ Increase quantity
    plusBtn.addEventListener("click", function () {
      var quantity = parseInt(quantityEl.textContent);
      quantity++;
      quantityEl.textContent = quantity;
      updateTotal();
    });

    // ➖ Decrease quantity
    minusBtn.addEventListener("click", function () {
      var quantity = parseInt(quantityEl.textContent);
      if (quantity > 0) {
        quantity--;
        quantityEl.textContent = quantity;
        updateTotal();
      }
    });

    // 🗑️ Delete selection
    deleteBtn.addEventListener("click", function () {
      quantityEl.textContent = 0; // Reset the quantity
      updateTotal();
    });

    // ❤️ Like product (toggle red)
    heartBtn.addEventListener("click", function () {
      heartBtn.classList.toggle("liked");
      if (heartBtn.classList.contains("liked")) {
        heartBtn.style.color = "red";
      } else {
        heartBtn.style.color = "black";
      }
    });
  });
});
