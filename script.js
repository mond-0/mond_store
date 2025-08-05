const buttons = document.querySelectorAll("button");
const cart = [];
const cartList = document.getElementById("cart-list");
const cartModal = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-btn");

buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    const card = e.target.closest(".product-card");
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;
    const item = `${name} - ${price}`;
    cart.push(item);
    alert("تمت إضافة المنتج إلى السلة ✅");
  });
});

cartBtn.addEventListener("click", () => {
  cartList.innerHTML = "";
  if (cart.length === 0) {
    cartList.innerHTML = "<li>لا توجد منتجات في السلة.</li>";
  } else {
    cart.forEach(product => {
      const li = document.createElement("li");
      li.textContent = product;
      cartList.appendChild(li);
    });
  }
  cartModal.style.display = "block";
});

function closeCart() {
  cartModal.style.display = "none";
}
