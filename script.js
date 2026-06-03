let total = 0;

/* ================= PAGE SYSTEM ================= */
function showSection(id){
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* ================= CART ================= */
function addToCart(item, price){
  const li = document.createElement("li");
  li.textContent = `${item} - ₹${price}`;
  document.getElementById("cartItems").appendChild(li);

  total += price;
  document.getElementById("total").innerText = total;
}

function placeOrder(){
  if(total === 0){
    alert("Cart is empty!");
    return;
  }

  alert("Order placed successfully! ₹" + total);

  document.getElementById("cartItems").innerHTML = "";
  document.getElementById("total").innerText = 0;
  total = 0;
}

/* ================= FOOD DATA (WITH CATEGORY FIXED) ================= */
const foodItems = [
{ name:"Veg Burger", price:199, category:"veg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
{ name:"Chicken Burger", price:249, category:"nonveg", img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086" },
{ name:"Cheese Pizza", price:299, category:"veg", img:"https://images.unsplash.com/photo-1513104890138-7c749659a591" },
{ name:"Veg Pizza", price:279, category:"veg", img:"https://images.unsplash.com/photo-1548365328-9f547f1c1a12" },
{ name:"Chicken Biryani", price:249, category:"nonveg", img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe" },
{ name:"Veg Biryani", price:199, category:"veg", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950" },
{ name:"Coffee", price:99, category:"drinks", img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
{ name:"Cold Coffee", price:129, category:"drinks", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699" },
{ name:"Ice Cream", price:120, category:"desserts", img:"https://images.unsplash.com/photo-1501443762994-82bd5dace89a" },
{ name:"Chocolate Ice Cream", price:150, category:"desserts", img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
{ name:"French Fries", price:110, category:"veg", img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5" },
{ name:"Sandwich", price:130, category:"veg", img:"https://images.unsplash.com/photo-1550507992-eb63ffee0847" },
{ name:"Noodles", price:140, category:"veg", img:"https://images.unsplash.com/photo-1604908177522-0400f4f4b1a0" },
{ name:"Momos", price:120, category:"veg", img:"https://images.unsplash.com/photo-1628294895950-9805252327bc" },
{ name:"Cake", price:250, category:"desserts", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
{ name:"Donut", price:80, category:"desserts", img:"https://images.unsplash.com/photo-1551024601-bec78aea704b" }
];

/* ================= RENDER HOME ================= */
function renderHome(){
  const container = document.querySelector("#home .foods");
  container.innerHTML = "";

  foodItems.forEach(f=>{
    container.innerHTML += `
      <div class="card" data-category="${f.category}">
        <img src="${f.img}">
        <h3>${f.name}</h3>
        <p>₹${f.price}</p>
        <button onclick="addToCart('${f.name}',${f.price})">Add</button>
      </div>
    `;
  });
}

/* ================= FILTER (FIXED 100%) ================= */
function filterFood(type){
  const cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    const cat = card.getAttribute("data-category");

    if(type === "all"){
      card.style.display = "block";
    }
    else if(cat === type){
      card.style.display = "block";
    }
    else{
      card.style.display = "none";
    }
  });
}

/* ================= RESTAURANTS ================= */
const foodPool = foodItems;

const restaurants = [
"Spicy Kitchen",
"Pizza Palace",
"Burger Hub",
"Sweet Corner",
"Healthy Bites"
].map((name, rIndex)=>{

  const items = Array.from({length:20}, (_,i)=>{
    const base = foodPool[(i + rIndex) % foodPool.length];

    return {
      name: `${base.name}`,
      price: base.price,
      img: base.img
    };
  });

  return {
    name,
    img: foodPool[rIndex].img,
    items
  };
});

/* ================= RESTAURANT RENDER ================= */
function renderRestaurants(){
  const section = document.getElementById("restaurants");

  let html = `<h2>🍽️ Restaurants</h2>`;

  restaurants.forEach(r=>{
    html += `
      <div class="restaurant-box">
        <img src="${r.img}">
        <h2>${r.name}</h2>
      </div>

      <div class="foods">
    `;

    r.items.forEach(f=>{
      html += `
        <div class="card">
          <img src="${f.img}">
          <h3>${f.name}</h3>
          <p>₹${f.price}</p>
          <button onclick="addToCart('${f.name}',${f.price})">Add</button>
        </div>
      `;
    });

    html += `</div>`;
  });

  section.innerHTML = html;
}

/* ================= INIT ================= */
window.onload = function(){
  renderHome();
  renderRestaurants();
};