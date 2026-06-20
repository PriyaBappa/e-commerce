let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  showSlide(index + 1);
}, 3000);

function showSlide(i) {
  slides[index].classList.remove("active");
  index = (i + slides.length) % slides.length;
  slides[index].classList.add("active");
}

function changeSlide(step) {
  showSlide(index + step);
}

function openMenu(){
  document.getElementById("sideMenu").style.left = "0";
  document.getElementById("overlay").style.opacity = "1";
  document.getElementById("overlay").style.visibility = "visible";
}

function closeMenu(){
  document.getElementById("sideMenu").style.left = "-280px";
  document.getElementById("overlay").style.opacity = "0";
  document.getElementById("overlay").style.visibility = "hidden";
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

function scrollProducts(direction) {
  const container = document.getElementById('productScroll');
  container.scrollLeft += direction * 300;
}

function filterCategory(event, category) {

  document.querySelectorAll('.cat-btn').forEach(btn =>
    btn.classList.remove('active')
  );

  event.target.classList.add('active');

  document.querySelectorAll('.product-card').forEach(card => {

    if(card.classList.contains(category)){
      card.style.display = "block";
    }else{
      card.style.display = "none";
    }

  });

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
