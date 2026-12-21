let Products = document.getElementById("Products")
let likeCount = document.getElementById("likeCount")
let cartCount = document.getElementById("cartCount")

let cart = JSON.parse(localStorage.getItem("cart")) || []
let likes = JSON.parse(localStorage.getItem("likes")) || []
let allProducts = []

likeCount.textContent = likes.length
cartCount.textContent = cart.length

async function getProducts() {
  let res = await fetch("https://fakestoreapi.com/products")
  allProducts = await res.json()
  render()
}

function render() {
  Products.innerHTML = ""
  for (let i = 0; i < allProducts.length; i++) {
    let item = allProducts[i]
    let som = Math.round(item.price * 12.000)
    let liked = likes.includes(item.id)
    let inCart = cart.includes(item.id)

    Products.innerHTML += `
      <div class="card">
        <button class="like-btn ${liked ? "liked" : ""}" onclick="toggle('like', ${item.id})">${liked ? "❤️" : "🤍"}</button>
        <img src="${item.image}" alt="" width="300" height="200">
        <h2>${item.title}</h2>
        <p class="price">${som} so'm</p>
        <button class="add-btn" onclick="toggle('cart', ${item.id})">${inCart ? "Added" : "Add"}</button>
      </div>
    `
  }
}

function toggle(type, id) {
  let arr = type === "like" ? likes : cart
  let pos = arr.indexOf(id)
  pos === -1 ? arr.push(id) : arr.splice(pos, 1)

  localStorage.setItem("likes", JSON.stringify(likes))
  localStorage.setItem("cart", JSON.stringify(cart))

  likeCount.textContent = likes.length
  cartCount.textContent = cart.length
  render()
}

getProducts()