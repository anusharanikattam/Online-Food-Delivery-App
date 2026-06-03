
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

  alert("Order placed successfully ✅");

  document.getElementById("cartItems").innerHTML = "";
  document.getElementById("total").innerText = 0;

  total = 0;

  showSection("orders");

  startDeliveryTracking();
function startDeliveryTracking(){

  const orderBox = document.getElementById("orderBox");

  orderBox.innerHTML = `
    <div class="order-card">

      <h3>🍔 Food Order</h3>

      <p class="status" id="status">
        Preparing Food 🍳
      </p>

      <div class="progress">
        <div class="progress-bar" id="progressBar"></div>
      </div>

    </div>
  `;

  const progressBar = document.getElementById("progressBar");
  const status = document.getElementById("status");

  let progress = 0;

  const stages = [
    "Preparing Food 🍳",
    "Packed 📦",
    "Out For Delivery 🚚",
    "Delivered ✅"
  ];

  let step = 0;

  const interval = setInterval(() => {

    progress += 25;

    progressBar.style.width = progress + "%";

    if(step < stages.length){
      status.innerText = stages[step];
      step++;
    }

    if(progress >= 100){
      clearInterval(interval);
      status.innerText = "Delivered ✅";
    }

  }, 3000);

}
}

/* ================= FOOD DATA (WITH CATEGORY FIXED) ================= */
const foodItems = [


{ name:"Veg Burger", price:199, category:"veg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
{ name:"Cheese Pizza", price:299, category:"veg", img:"https://images.unsplash.com/photo-1513104890138-7c749659a591" },
{ name:"Veg Pizza", price:279, category:"veg", img:"https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"},
{ name:"Veg Biryani", price:199, category:"veg", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950" },
{ name:"French Fries", price:110, category:"veg", img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5" },
{ name:"Sandwich", price:130, category:"veg", img:"https://images.unsplash.com/photo-1550507992-eb63ffee0847" },
{ name:"Noodles", price:140, category:"veg", img:"https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg" },
{ name:"Momos", price:120, category:"veg", img:"https://images.unsplash.com/photo-1628294895950-9805252327bc" },
{ name:"Paneer Butter Masala", price:220, category:"veg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7" },
{ name:"Veg Fried Rice", price:180, category:"veg", img:"https://images.unsplash.com/photo-1512058564366-18510be2db19" },
{ name:"Masala Dosa", price:120, category:"veg", img:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976" },
{ name:"Idli Sambar", price:90, category:"veg", img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0" },
{ name:"Pav Bhaji", price:140, category:"veg", img:"https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg" },
{ name:"Chole Bhature", price:160, category:"veg", img:"https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg" },
{ name:"Veg Manchurian", price:170, category:"veg", img:"https://images.unsplash.com/photo-1585032226651-759b368d7246" },
{ name:"Paneer Tikka", price:240, category:"veg", img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },

{ name:"Chicken Burger", price:249, category:"nonveg", img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086" },
{ name:"Chicken Biryani", price:249, category:"nonveg", img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe" },
{ name:"Chicken Tandoori", price:280, category:"nonveg", img:"https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg" },
{ name:"Chicken Curry", price:240, category:"nonveg", img:"https://images.unsplash.com/photo-1604909052743-94e838986d24" },
{ name:"Mutton Biryani", price:320, category:"nonveg", img:"https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg" },
{ name:"Fish Fry", price:260, category:"nonveg", img:"https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62" },
{ name:"Chicken Noodles", price:190, category:"nonveg", img:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841" },
{ name:"Chicken Shawarma", price:180, category:"nonveg", img:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783" },
{ name:"Chicken Wings", price:220, category:"nonveg", img:"https://images.unsplash.com/photo-1527477396000-e27163b481c2" },
{ name:"Grilled Chicken", price:250, category:"nonveg", img:"https://images.unsplash.com/photo-1532550907401-a500c9a57435" },

{ name:"Coffee", price:99, category:"drinks", img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
{ name:"Cold Coffee", price:129, category:"drinks", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699" },
{ name:"Coca Cola", price:50, category:"drinks", img:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e" },
{ name:"Pepsi", price:50, category:"drinks", img:"https://images.unsplash.com/photo-1581006852262-e4307cf6283a" },
{ name:"Orange Juice", price:80, category:"drinks", img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba" },
{ name:"Mango Juice", price:90, category:"drinks", img:"https://images.unsplash.com/photo-1622597467836-f3285f2131b8" },
{ name:"Lemon Juice", price:60, category:"drinks", img:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd" },
{ name:"Watermelon Juice", price:85, category:"drinks", img:"https://images.unsplash.com/photo-1553531889-56cc480ac5cb" },
{ name:"Chocolate Shake", price:120, category:"drinks", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699" },
{ name:"Strawberry Shake", price:130, category:"drinks", img:"https://images.unsplash.com/photo-1551024709-8f23befc6f87" },

{ name:"Ice Cream", price:120, category:"desserts", img:"https://images.unsplash.com/photo-1501443762994-82bd5dace89a" },
{ name:"Chocolate Ice Cream", price:150, category:"desserts", img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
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