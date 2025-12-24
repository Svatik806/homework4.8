import productTemplate from "./templates/product.hbs";
import { products } from "../data";

const list = document.querySelector(".js-product-list");

let currentProducts = [...products];

renderProducts(currentProducts);

list.addEventListener("click", onDelete);

function renderProducts(items) {
  list.innerHTML = items.map((product) => productTemplate(product)).join("");
}

function onDelete(event) {
  if (!event.target.classList.contains("js-delete")) return;

  const item = event.target.closest("li");
  const id = Number(item.dataset.id);

  currentProducts = currentProducts.filter((product) => product.id !== id);
  renderProducts(currentProducts);
}
