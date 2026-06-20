let products = document.querySelectorAll(".product-card");

function showSuggestions(){

    let input = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;
    let box = document.getElementById("suggestionBox");

    box.innerHTML = "";

    if(input === ""){
        box.style.display = "none";
        filterProducts();
        return;
    }

    products.forEach(product => {

        let name = product.dataset.name.toLowerCase();
        let cat = product.dataset.category;

        if(name.includes(input) && (category === "all" || category === cat)){

            let div = document.createElement("div");
            div.innerText = name;

            div.onclick = function(){
                document.getElementById("searchInput").value = name;
                box.style.display = "none";
                filterProducts();
            }

            box.appendChild(div);
        }

    });

    box.style.display = "block";
    filterProducts();
}

function filterProducts(){

    let input = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;

    products.forEach(product => {

        let name = product.dataset.name.toLowerCase();
        let cat = product.dataset.category;

        if(
            name.includes(input) &&
            (category === "all" || category === cat)
        ){
            product.style.display = "block";
        }else{
            product.style.display = "none";
        }

    });

}

function addToCart(){
    alert("Item Added to Cart 🛒");
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCount();

function addToCart(name, price){

  let item = cart.find(p => p.name === name);

  if(item){
    item.qty++;
  }else{
    cart.push({name, price, qty:1});
  }

  saveCart();
  alert("Added to Cart");

  if(document.getElementById("cart-items")){
    displayCart();
  }
}

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCount();
}

function updateCount(){
  let count = cart.reduce((sum,item)=> sum + item.qty ,0);
  let el = document.getElementById("count");
  if(el) el.innerText = count;
}

function displayCart(){

  let list = document.getElementById("cart-items");
  if(!list) return;

  let total = 0;
  list.innerHTML = "";

  cart.forEach((item,index)=>{

    total += item.price * item.qty;

    let li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price} x ${item.qty}
      <button onclick="changeQty(${index},1)">+</button>
      <button onclick="changeQty(${index},-1)">-</button>
      <button onclick="removeItem(${index})">Remove</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function changeQty(index,val){

  cart[index].qty += val;

  if(cart[index].qty <= 0){
    cart.splice(index,1);
  }

  saveCart();
  displayCart();
}

function removeItem(index){
  cart.splice(index,1);
  saveCart();
  displayCart();
}

if(document.getElementById("cart-items")){
  displayCart();
}
