let Products = document.getElementById("Products")
let totalEl = document.getElementById("total")

let cart = JSON.parse(localStorage.getItem("cart")) || []
let allProducts = []

async function getProducts() {
  let res = await fetch("https://fakestoreapi.com/products")
  allProducts = await res.json()
  render()
}

function render() {
  Products.innerHTML = ""
  let total = 0

  for (let i = 0; i < allProducts.length; i++) {
    let item = allProducts[i]
    if (!cart.includes(item.id)) continue

    let som = Math.round(item.price * 12.000)
    total += som

    Products.innerHTML += `
      <div class="card">
        <img src="${item.image}" alt="" width="300" height="200">
        <h2>${item.title}</h2>
        <p class="price">${som} so'm</p>
        <button class="add-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `
  }

  totalEl.textContent = "Total: " + total + " so'm"
}

function removeItem(id) {
  let pos = cart.indexOf(id)
  if (pos !== -1) cart.splice(pos, 1)
  localStorage.setItem("cart", JSON.stringify(cart))
  render()
}

getProducts()