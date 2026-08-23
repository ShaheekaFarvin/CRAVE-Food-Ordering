
const $=s=>document.querySelector(s);
const money=n=>`Rs ${Number(n).toFixed(2)}`;
let user=JSON.parse(localStorage.getItem("craveUser")||"null");
let cart=JSON.parse(localStorage.getItem("craveCart")||"[]");
let fav=JSON.parse(localStorage.getItem("craveFav")||"[]");
let orders=JSON.parse(localStorage.getItem("craveOrders")||"[]");
const ADMIN_EMAIL="admin@crave.com",ADMIN_PASSWORD="admin123";
let theme=localStorage.getItem("craveTheme")||"dark";
document.documentElement.dataset.theme=theme;

const DEFAULT_FOODS=[
{id:1,name:"Classic Smash Burger",cat:"Burger",price:450,rating:4.9,reviews:128,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=90",desc:"Double smashed beef, cheddar, caramelized onions, pickles and house sauce."},
{id:2,name:"Truffle Cheese Burger",cat:"Burger",price:650,rating:4.8,reviews:94,img:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=90",desc:"Rich truffle mayo, melted cheese, crispy onions and a toasted brioche bun."},
{id:3,name:"Pepperoni Pizza",cat:"Pizza",price:550,rating:4.9,reviews:176,img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=90",desc:"Stone-baked pizza with mozzarella, pepperoni, basil and tomato sauce."},
{id:4,name:"Crispy Fried Chicken",cat:"Chicken",price:500,rating:4.7,reviews:82,img:"https://images.unsplash.com/photo-1562967916-eb82221dfb36?auto=format&fit=crop&w=1200&q=90",desc:"Juicy chicken with a crunchy seasoned coating and signature dip."},
{id:5,name:"Loaded Fries",cat:"Fries",price:250,rating:4.8,reviews:61,img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=90",desc:"Golden fries loaded with cheese, sauce, herbs and crispy toppings."},
{id:6,name:"Fresh Berry Shake",cat:"Drink",price:200,rating:4.6,reviews:44,img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=90",desc:"Creamy strawberry and berry shake blended fresh to order."},
{id:7,name:"Creamy Pasta",cat:"Pasta",price:550,rating:4.7,reviews:53,img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=90",desc:"Creamy garlic parmesan pasta finished with herbs and cracked pepper."},
{id:8,name:"Grilled Chicken Bowl",cat:"Healthy",price:500,rating:4.8,reviews:38,img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=90",desc:"Grilled chicken, greens, avocado, grains and fresh dressing."}
];
let foods=JSON.parse(localStorage.getItem("craveFoods")||"null");
if(!Array.isArray(foods)||!foods.length||foods[0].price<100){foods=DEFAULT_FOODS;localStorage.setItem("craveFoods",JSON.stringify(foods))}
let pendingImage="";
const CRAVE_OFFERS=[
 {title:"20% OFF Pizza",text:"Weekend only. Selected pizzas.",cat:"Pizza",image:"https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1400&q=90"},
 {title:"Free Fries",text:"Add a burger and get fries free.",cat:"Burger",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=90"},
 {title:"Burger Combo",text:"Burger + fries + drink from Rs 799.",cat:"Burger",image:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1400&q=90"},
 {title:"Fresh Shake Deal",text:"Save 15% on selected shakes.",cat:"Drink",image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1400&q=90"}
];

function applyTheme(){
 document.documentElement.dataset.theme=theme;
 localStorage.setItem("craveTheme",theme);
 const btn=$("#themeToggle");
 if(btn){btn.innerHTML=theme==="light"?`<svg id="themeIcon" class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`:`<svg id="themeIcon" class="theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.4 8.4 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" fill="currentColor"/></svg>`;btn.setAttribute("aria-label",theme==="light"?"Switch to dark theme":"Switch to light theme");}

}
function toggleTheme(){theme=theme==="light"?"dark":"light";applyTheme();toast(theme==="light"?"Light theme enabled":"Dark theme enabled");}

function save(){localStorage.setItem("craveCart",JSON.stringify(cart));localStorage.setItem("craveFav",JSON.stringify(fav));localStorage.setItem("craveOrders",JSON.stringify(orders))}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2200)}
function go(r){toggleMobileMenu(false);location.hash=r}
function toggleMobileMenu(force){
 const menu=$("#mobileMenu"),btn=$(".mobile-menu-btn");
 if(!menu)return;
 const open=typeof force==="boolean"?force:!menu.classList.contains("open");
 menu.classList.toggle("open",open);
 menu.setAttribute("aria-hidden",String(!open));
 if(btn)btn.setAttribute("aria-expanded",String(open));
}
function mobileGo(r){toggleMobileMenu(false);go(r)}
function route(){return location.hash.replace("#","")||"home"}
function updateHeader(){
 applyTheme();
 const login=$("#headerLogin"),logoutBtn=$("#headerLogout"),avatar=$("#avatarBtn"),admin=$("#adminNav"),mobileLogin=$("#mobileLogin"),mobileLogout=$("#mobileLogout"),mobileProfile=$("#mobileProfile"),mobileAdmin=$("#mobileAdminNav");
 if(login){login.classList.toggle("hidden",!!user)}
 if(logoutBtn){logoutBtn.classList.toggle("hidden",!user)}
 if(avatar){avatar.innerHTML=user?.avatar?`<img src="${user.avatar}" alt="">`:(user?.name?.[0]?.toUpperCase()||"?");avatar.classList.toggle("hidden",!user)}
 if(admin)admin.classList.toggle("hidden",user?.role!=="admin")
 if(mobileLogin)mobileLogin.classList.toggle("hidden",!!user)
 if(mobileLogout)mobileLogout.classList.toggle("hidden",!user)
 if(mobileProfile)mobileProfile.classList.toggle("hidden",!user)
 if(mobileAdmin)mobileAdmin.classList.toggle("hidden",user?.role!=="admin")
 $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)
 const mobileCart=$("#mobileCartCount");if(mobileCart)mobileCart.textContent=cart.reduce((s,x)=>s+x.qty,0)
}
function logout(){user=null;localStorage.removeItem("craveUser");toast("Logged out");go("login")}
function requireCustomer(){if(!user){go("login");return false}if(user.role==="admin"){go("admin");return false}return true}

function authBg(){return `<div class="auth-bg" id="authBg">
 <span class="auth-ray auth-ray-1"></span><span class="auth-ray auth-ray-2"></span><span class="auth-ray auth-ray-3"></span>
 <span class="auth-sweep"></span>
 <span class="auth-glow auth-glow-1"></span><span class="auth-glow auth-glow-2"></span><span class="auth-glow auth-glow-3"></span>
 <div class="auth-particles">${Array.from({length:16}).map((_,i)=>`<span class="auth-particle" style="left:${(i*6.3+3)%100}%;--dur:${14+(i%7)*2}s;--delay:${-(i*1.3)}s;--drift:${(i%2?1:-1)*(20+i*3)}px"></span>`).join("")}</div>
 <div class="auth-food-icons">
  <svg class="auth-food-icon fi-1" viewBox="0 0 24 24"><path d="M3 11 12 3l9 8H3Z" fill="currentColor"/><path d="M4 12h16v2a8 8 0 0 1-16 0v-2Z" fill="currentColor" opacity=".7"/><path d="M9 21h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
  <svg class="auth-food-icon fi-2" viewBox="0 0 24 24"><path d="M5 10a7 7 0 0 1 14 0v1H5v-1Z" fill="currentColor"/><rect x="4" y="11" width="16" height="2.6" rx="1.3" fill="currentColor"/><path d="M6 14.5c.5 2 2.4 3.5 6 3.5s5.5-1.5 6-3.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>
  <svg class="auth-food-icon fi-3" viewBox="0 0 24 24"><path d="M7 3h2l.6 4M15 3h2l-.6 4M8 7h8l-1 12a2 2 0 0 1-2 1.8h-2A2 2 0 0 1 9 19L8 7Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
  <svg class="auth-food-icon fi-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.2" opacity=".6"/></svg>
  <svg class="auth-food-icon fi-5" viewBox="0 0 24 24"><path d="M4 4c4 0 8 3 8 8v8H4V4Z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 12c4 0 8 3 8 8" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>
 </div>
</div>`}
function auth(type){
 const admin=type==="admin-login";
 return `<div class="auth-wall" id="authWall">${authBg()}<div class="auth-split">
 <div class="auth-visual"><img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=90"><div class="auth-copy"><div class="eyebrow">CRAVE</div><h2>${admin?"Control the kitchen.":"Good food starts here."}</h2><p class="muted">${admin?"Manage menu, food photos, prices and orders.":"Discover meals made for your mood."}</p></div></div>
 <div class="auth-form"><div class="eyebrow">${admin?"Admin access":"Welcome to CRAVE"}</div><h1>${admin?"Admin Login":type==="login"?"Login":"Create account"}</h1>
 <p class="muted">${admin?"Demo credentials are shown below.":"You must create an account or log in before using the ordering app."}</p>
 ${admin?'<div class="security-note">Demo admin account<br><b>Email:</b> admin@crave.com<br><b>Password:</b> admin123</div>':""}
 <div class="form" style="margin-top:18px">${type==="signup"?'<label>Name<input id="name" class="input" placeholder="Your name" onkeydown="if(event.key===\'Enter\')doAuth(\''+type+'\')"></label>':""}
 <label>Email<input id="email" class="input" type="email" placeholder="you@example.com" autocomplete="email" value="${type==="login"?(localStorage.getItem("craveRememberEmail")||""):""}" onkeydown="if(event.key==='Enter')doAuth('${type}')"></label>
 <label>Password<span class="pw-field"><input id="password" class="input" type="password" placeholder="••••••••" autocomplete="current-password" onkeydown="if(event.key==='Enter')doAuth('${type}')"><button type="button" class="pw-toggle" onclick="togglePw()" aria-label="Show password"><svg id="pwIcon" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></span></label>
 ${type==="login"?'<div class="auth-row-between"><label class="remember-me"><input id="rememberMe" type="checkbox"'+(localStorage.getItem("craveRememberEmail")?" checked":"")+'> <span>Remember me</span></label><button type="button" class="link small-link" onclick="forgotPassword()">Forgot password?</button></div>':""}
 <button class="big-btn" id="authSubmitBtn" onclick="doAuth('${type}')">${admin?"Enter dashboard":type==="login"?"Login":"Create account"}</button></div>
 <p style="text-align:center;margin-top:20px">${admin?'<button class="link" onclick="go(\'login\')">← Customer login</button>':type==="login"?'<span class="muted">New here?</span> <button class="link" onclick="go(\'signup\')">Create account</button>':'<span class="muted">Already registered?</span> <button class="link" onclick="go(\'login\')">Login</button>'}</p>
 ${!admin?'<p style="text-align:center"><button class="link" onclick="go(\'admin-login\')">Admin access</button></p>':""}
 </div></div></div>`
}
function togglePw(){const inp=$("#password"),icon=$("#pwIcon");if(!inp)return;const show=inp.type==="password";inp.type=show?"text":"password";icon.innerHTML=show?'<path d="M3 3l18 18M10.6 10.6a3.2 3.2 0 0 0 4.5 4.5M9.4 5.4A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a15.6 15.6 0 0 1-3.2 4.1M6.2 6.9A15.7 15.7 0 0 0 2 12s3.6 7 10 7c1.1 0 2.1-.15 3-.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>':'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/>'}
function forgotPassword(){const email=($("#email")?.value||"").trim();if(!email)return toast("Enter your email first, then tap Forgot password");const account=JSON.parse(localStorage.getItem("craveAccount")||"null");if(!account||account.email!==email.toLowerCase())return toast("No account found for that email");toast("Password reset link sent to "+email)}
function initAuthParallax(){
 const wall=$("#authWall");if(!wall)return;
 wall.addEventListener("mousemove",e=>{
  const r=wall.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  wall.style.setProperty("--px",(x*18).toFixed(2)+"px");
  wall.style.setProperty("--py",(y*14).toFixed(2)+"px");
 });
 wall.addEventListener("mouseleave",()=>{wall.style.setProperty("--px","0px");wall.style.setProperty("--py","0px")});
}
function doAuth(type){
 const email=($("#email")?.value||"").trim().toLowerCase(),password=$("#password")?.value||"";
 if(!email||!password)return toast("Email and password are required");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast("Enter a valid email address");
 if(type!=="login"&&password.length<6)return toast("Password must be at least 6 characters");
 const btn=$("#authSubmitBtn");const originalLabel=btn?btn.textContent:"";
 if(btn){btn.disabled=true;btn.classList.add("btn-loading");btn.textContent="Please wait…"}
 setTimeout(()=>{
 if(type==="admin-login"){
  if(email!==ADMIN_EMAIL||password!==ADMIN_PASSWORD){toast("Invalid admin credentials");if(btn){btn.disabled=false;btn.classList.remove("btn-loading");btn.textContent=originalLabel}return}
  const savedAdmin=JSON.parse(localStorage.getItem("craveAdminProfile")||"{}");
  user={name:savedAdmin.name||"CRAVE Admin",email,role:"admin",phone:savedAdmin.phone||"",address:savedAdmin.address||"",avatar:savedAdmin.avatar||""};localStorage.setItem("craveUser",JSON.stringify(user));toast("Admin unlocked");go("admin");return
 }
 if(type==="login"){
  const account=JSON.parse(localStorage.getItem("craveAccount")||"null");
  if(!account){toast("No account found. Please register first.");if(btn){btn.disabled=false;btn.classList.remove("btn-loading");btn.textContent=originalLabel}return}
  if(account.email!==email||account.password!==password){toast("Incorrect email or password");if(btn){btn.disabled=false;btn.classList.remove("btn-loading");btn.textContent=originalLabel}return}
  if($("#rememberMe")?.checked)localStorage.setItem("craveRememberEmail",email);else localStorage.removeItem("craveRememberEmail");
  user={...account,role:"customer"};localStorage.setItem("craveUser",JSON.stringify(user));toast("Welcome back");go("home");return
 }
 const name=($("#name")?.value||"").trim();
 if(!name){toast("Enter your name");if(btn){btn.disabled=false;btn.classList.remove("btn-loading");btn.textContent=originalLabel}return}
 const account={name,email,password,phone:"+94 77 123 4567",city:"Colombo, Sri Lanka",address:"No. 25, Main Street",avatar:""};
 localStorage.setItem("craveAccount",JSON.stringify(account));user={...account,role:"customer"};localStorage.setItem("craveUser",JSON.stringify(user));toast("Account created");go("home")
 },500)
}

function foodCard(f){
 const isFav=fav.includes(f.id);
 return `<article class="card"><div onclick="go('product-${f.id}')" class="card-click"><img class="food-img" src="${f.img}" alt="${f.name}" onerror="this.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80'"><div class="card-body">
 <span class="tag">${f.cat}</span><h3>${f.name}</h3><div class="rating">★ ${f.rating} <span class="muted">(${f.reviews})</span></div>
 <div class="row" style="margin-top:10px"><span class="price">${money(f.price)}</span><button class="link" onclick="toggleFav(${f.id})">${isFav?"♥":"♡"}</button></div>
 <div class="card-actions"><button class="secondary-btn" onclick="go('product-${f.id}')">View</button><button class="cta" onclick="addToCart(${f.id})">Add</button></div>
 </div></article>`
}
function searchFromHome(value){
 window.menuSearch=(value||"").trim();
 window.menuCat="All";
 go("menu");
 setTimeout(()=>{
   const first=document.querySelector("#menuResults .card");
   if(first) first.scrollIntoView({behavior:"smooth",block:"center"});
 },80);
}
function cancelOrder(id){
 const o=orders.find(x=>x.id===id);
 if(!o)return;
 if(o.status==="Delivered"||o.status==="Cancelled")return toast("This order cannot be cancelled");
 if(!confirm("Cancel order #"+o.id+"?"))return;
 o.status="Cancelled";
 o.cancelledAt=new Date().toLocaleString();
 save();toast("Order cancelled");render();
}
function home(){
 const cats=["All",...new Set(foods.map(f=>f.cat))];
 const selected=window.homeCat||"All";
 const list=foods.filter(f=>selected==="All"||f.cat===selected);
 const animateText=(text,color)=>text.split("").map((char,i)=>`<span style="animation-delay:${i*50}ms;color:${color}" class="fade-in-char">${char}</span>`).join("");
 return `<div class="page home-page">
 <section class="home-hero hero-carousel">
   ${foods.slice(0,5).map((f,i)=>`<div class="hero-slide ${i===0?"active":""}" style="background-image:linear-gradient(90deg,rgba(7,7,8,.90),rgba(7,7,8,.38)),url('${f.img}')"></div>`).join("")}
   <div class="hero-carousel-dots">${foods.slice(0,5).map((_,i)=>`<button class="${i===0?"active":""}" aria-label="Hero food ${i+1}" onclick="showHero(${i})"></button>`).join("")}</div>
   <div class="home-hero-copy">
    <div class="eyebrow">CRAVE • FOOD DELIVERY</div>
    <h1>${animateText("Good","#f7f7f7")}<span style="margin-left:4px">${animateText("Food","var(--accent)")}</span><br><span>${animateText("Good","var(--accent)")}<span style="margin-left:4px">${animateText("Mood!","#f7f7f7")}</span></span></h1>
    <p class="muted">Fresh, bold and delicious food delivered to your door.</p>
    <div class="home-search"><span>⌕</span><input id="homeSearch" value="${window.menuSearch||""}" placeholder="Search your favorite food" onkeydown="if(event.key==='Enter')searchFromHome(this.value)"><button onclick="searchFromHome(document.getElementById('homeSearch').value)">⌕</button></div>
   </div>
 </section>
 <div style="margin-top:32px"><div class="pill-row">${cats.map(c=>`<button class="pill ${selected===c?"active":""}" onclick="window.homeCat='${c}';render()">${c}</button>`).join("")}</div></div>
 <section class="offer-carousel" style="margin-top:28px" aria-label="Featured offers">
 ${CRAVE_OFFERS.map((o,i)=>`<div class="promo-card offer-slide ${i===0?"active":""}" style="background-image:linear-gradient(90deg,rgba(10,10,12,.96),rgba(10,10,12,.38)),url('${o.image}')">
   <div><div class="eyebrow">Limited time offer • ${i+1}/${CRAVE_OFFERS.length}</div><h2>${o.title}</h2><p class="muted">${o.text}</p><button class="cta" onclick="window.menuCat='${o.cat}';go('menu')">Order now</button></div>
 </div>`).join("")}
 <div class="offer-dots">${CRAVE_OFFERS.map((_,i)=>`<button aria-label="Offer ${i+1}" class="${i===0?"active":""}" onclick="showOffer(${i})"></button>`).join("")}</div>
</section>
 <div class="grid" style="margin-top:20px">${list.map(foodCard).join("")}</div>
 </div>`
}
function menu(){
 const cats=["All",...new Set(foods.map(f=>f.cat))];
 const selected=window.menuCat||"All",q=window.menuSearch||"";
 const list=foods.filter(f=>(selected==="All"||f.cat===selected)&&f.name.toLowerCase().includes(q.toLowerCase()));
 return `<div class="page"><div class="eyebrow">Full menu</div><h1>Find your next favorite.</h1>
 <div class="searchbar"><span class="search-icon">⌕</span><input id="menuSearch" class="input" value="${q}" placeholder="Search burgers, pizza, chicken..." oninput="window.menuSearch=this.value;renderMenuOnly()"><button class="secondary-btn" onclick="window.menuSearch='';renderMenuOnly()">Clear</button></div>
 <div class="pill-row">${cats.map(c=>`<button class="pill ${selected===c?"active":""}" onclick="window.menuCat='${c}';renderMenuOnly()">${c}</button>`).join("")}</div>
 <div id="menuResults" class="grid" style="margin-top:20px">${list.map(foodCard).join("")||'<div class="empty-state glass" style="grid-column:1/-1"><h2>No matching food</h2><p class="muted">Try another food name or category.</p></div>'}</div></div>`
}
function renderMenuOnly(){if(route()==="menu"){$("#app").innerHTML=menu();updateHeader();window.scrollTo(0,0)}}
function offers(){return `<div class="page"><div class="eyebrow">Offers</div><h1>Deals worth craving.</h1><div class="offer-list">${CRAVE_OFFERS.map(o=>`<article class="offer" style="background-image:linear-gradient(90deg,rgba(0,0,0,.85),rgba(0,0,0,.25)),url('${o.image}')"><div><span class="tag">${o.cat}</span><h2>${o.title}</h2><p>${o.text}</p><button class="cta" onclick="window.menuCat='${o.cat}';go('menu')">Order now</button></div></article>`).join("")}</div></div>`}

function showHero(index){
 const slides=[...document.querySelectorAll(".hero-slide")],dots=[...document.querySelectorAll(".hero-carousel-dots button")];
 if(!slides.length)return;
 index=(index+slides.length)%slides.length;
 slides.forEach((s,i)=>s.classList.toggle("active",i===index));
 dots.forEach((d,i)=>d.classList.toggle("active",i===index));
}
let heroTimer=setInterval(()=>{if(route()==="home"){const slides=document.querySelectorAll(".hero-slide");if(slides.length){const active=[...slides].findIndex(s=>s.classList.contains("active"));showHero(active+1)}}},3000);

function showOffer(index){
 const slides=[...document.querySelectorAll(".offer-slide")],dots=[...document.querySelectorAll(".offer-dots button")];
 if(!slides.length)return;
 index=(index+slides.length)%slides.length;
 slides.forEach((s,i)=>s.classList.toggle("active",i===index));
 dots.forEach((d,i)=>d.classList.toggle("active",i===index));
}
let offerTimer=setInterval(()=>{if(route()==="home"){const slides=document.querySelectorAll(".offer-slide");if(slides.length){const active=[...slides].findIndex(s=>s.classList.contains("active"));showOffer(active+1)}}},3500);

function product(){
 const id=Number(route().split("-")[1]),f=foods.find(x=>x.id===id);
 if(!f)return menu();
 const reviews=JSON.parse(localStorage.getItem("craveReviews_"+f.id)||"[]");
 const regularPrice=f.price,largePrice=(f.price*1.2),xlargePrice=(f.price*1.4);
 return `<div class="page product-page"><button class="link" onclick="go('menu')">← Back to menu</button><div class="detail" style="margin-top:20px">
 <div class="product-photo-wrap"><img class="detail-img" src="${f.img}" alt="${f.name}"></div>
 <div><span class="tag">${f.cat}</span><h1>${f.name}</h1><div class="rating">★ ${f.rating} · ${f.reviews} reviews</div><h2 class="product-price">${money(f.price)}</h2><p class="muted">${f.desc}</p>
 <div class="customize glass"><h3>Customize</h3><div class="row"><span>Size</span><div class="option-row"><button class="option active" onclick="selectOption(this)" data-price="${regularPrice}">Regular <span class="muted" style="font-size:12px">${money(regularPrice)}</span></button><button class="option" onclick="selectOption(this)" data-price="${largePrice}">Large <span class="muted" style="font-size:12px">+20%</span></button><button class="option" onclick="selectOption(this)" data-price="${xlargePrice}">X Large <span class="muted" style="font-size:12px">+40%</span></button></div></div>
 <label class="switch-row">Add Cheese <input id="cheese" type="checkbox" checked onchange="updateProductPrice()" data-price="50"><span class="switch"></span><span class="muted" style="font-size:12px">+Rs 50</span></label>
 <label class="switch-row">Extra Patty <input id="patty" type="checkbox" onchange="updateProductPrice()" data-price="100"><span class="switch"></span><span class="muted" style="font-size:12px">+Rs 100</span></label>
 <label class="switch-row">Add Bacon <input id="bacon" type="checkbox" onchange="updateProductPrice()" data-price="75"><span class="switch"></span><span class="muted" style="font-size:12px">+Rs 75</span></label></div>
 <div class="detail-actions"><div class="qty"><button onclick="changeProductQty(-1)">−</button><b id="productQty">1</b><button onclick="changeProductQty(1)">+</button></div><button class="big-btn" onclick="addCustomized(${f.id})">Add to Cart <span id="productTotal">${money(f.price)}</span></button></div>
 <div class="glass" style="margin-top:25px"><h3>Reviews</h3>${reviews.length?reviews.map(r=>`<div class="review"><div class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div><b>${r.name}</b><p class="muted">${r.text}</p></div>`).join(""):'<p class="muted">No customer reviews yet.</p>'}
 ${user?.role==="customer"?`<div style="margin-top:18px"><textarea id="reviewText" class="input" placeholder="Write a review..."></textarea><div class="row" style="margin-top:8px"><select id="reviewRating" class="input" style="max-width:150px"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select><button class="cta" onclick="submitReview(${f.id})">Post review</button></div></div>`:""}</div></div></div></div>`
}
let productQty=1,selectedSize="Regular",selectedSizePrice=0;
function changeProductQty(n){productQty=Math.max(1,productQty+n);$("#productQty").textContent=productQty;updateProductPrice()}
function getSizeMultiplier(size){return size==="Regular"?1:size==="Large"?1.2:1.4}
function updateProductPrice(){const f=foods.find(x=>x.id===Number(route().split("-")[1]));if(!f)return;const sizeMultiplier=getSizeMultiplier(selectedSize);const basePrice=f.price*sizeMultiplier;const extras=(document.getElementById("cheese")?.checked?50:0)+(document.getElementById("patty")?.checked?100:0)+(document.getElementById("bacon")?.checked?75:0);const pricePerItem=basePrice+extras;$("#productTotal").textContent=money(pricePerItem*productQty)}
function selectOption(btn){document.querySelectorAll(".option").forEach(x=>x.classList.remove("active"));btn.classList.add("active");selectedSize=btn.textContent.split(" ")[0].trim();selectedSizePrice=Number(btn.getAttribute("data-price"))||0;updateProductPrice()}
function addCustomized(id){
 if(!requireCustomer())return;
 const f=foods.find(x=>x.id===id);const extras=(document.getElementById("cheese")?.checked?50:0)+(document.getElementById("patty")?.checked?100:0)+(document.getElementById("bacon")?.checked?75:0);
 const sizeMultiplier=getSizeMultiplier(selectedSize);const basePriceWithSize=f.price*sizeMultiplier;const item=cart.find(x=>x.id===id);item?item.qty+=productQty:cart.push({id,qty:productQty,customExtra:extras,size:selectedSize,basePriceWithSize});
 productQty=1;save();updateHeader();toast("Added to cart");go("cart")
}
function submitReview(id){const t=$("#reviewText").value.trim(),r=Number($("#reviewRating").value);if(!t)return toast("Write something first");const key="craveReviews_"+id,a=JSON.parse(localStorage.getItem(key)||"[]");a.unshift({name:user.name,rating:r,text:t});localStorage.setItem(key,JSON.stringify(a));toast("Review posted");render()}
function addToCart(id){if(!requireCustomer())return;const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();updateHeader();toast("Added to cart")}
function toggleFav(id){if(!requireCustomer())return;fav.includes(id)?fav=fav.filter(x=>x!==id):fav.push(id);save();toast(fav.includes(id)?"Saved to favorites":"Removed");render()}
function getItemPrice(cartItem){const f=foods.find(x=>x.id===cartItem.id);if(!f)return 0;const sizeMultiplier=cartItem.size?getSizeMultiplier(cartItem.size):1;return(f.price*sizeMultiplier+cartItem.customExtra)*cartItem.qty}
function cartPage(){if(!requireCustomer())return "";if(!cart.length)return `<div class="page empty-state"><h1>Your cart is empty.</h1><p class="muted">Pick something delicious.</p><button class="cta" onclick="go('menu')">Browse menu</button></div>`;const items=cart.map(x=>({...x,food:foods.find(f=>f.id===x.id)}));const total=items.reduce((s,x)=>s+getItemPrice(x),0);return `<div class="page"><div class="eyebrow">Your order</div><h1>Cart</h1><div class="glass">${items.map(x=>`<div class="cart-row"><img src="${x.food.img}"><div><b>${x.food.name}</b><div class="muted">${money(getItemPrice(x)/x.qty)}</div></div><div class="qty"><button onclick="changeQty(${x.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${x.id},1)">+</button></div></div>`).join("")}<div class="row" style="margin-top:20px"><span class="muted">Total</span><span class="total">${money(total)}</span></div><button class="big-btn" style="width:100%;margin-top:15px" onclick="go('checkout')">Checkout</button></div></div>`}
function changeQty(id,n){const x=cart.find(i=>i.id===id);if(!x)return;x.qty+=n;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);save();render()}
function checkout(){if(!requireCustomer())return "";const total=cart.reduce((s,x)=>s+getItemPrice(x),0);return `<div class="page"><div class="eyebrow">Checkout</div><h1>Almost there.</h1><div class="glass"><div class="form"><label>Delivery address<input id="address" class="input" value="${user.address||""}"></label><label>Phone<input id="phone" class="input" value="${user.phone||""}"></label><label>Payment<select id="payment" class="input"><option>Cash on delivery</option><option>Card (demo)</option></select></label><div class="row"><span class="muted">Order total</span><b>${money(total)}</b></div><button class="big-btn" onclick="placeOrder()">Place order</button></div></div></div>`}
function placeOrder(){if(!cart.length)return;const address=$("#address").value.trim(),phone=$("#phone").value.trim();if(!address||!phone)return toast("Enter delivery details");const items=cart.map(x=>({id:x.id,qty:x.qty,name:foods.find(f=>f.id===x.id).name}));const total=cart.reduce((s,x)=>s+getItemPrice(x),0);const o={id:"CRV"+Date.now().toString().slice(-7),items,total,address,phone,status:"Preparing",date:new Date().toLocaleString()};orders.unshift(o);cart=[];save();toast("Order placed");go("orders")}
function ordersPage(){if(!user){go("login");return ""};if(user.role==="admin"){return adminOrders()}return `<div class="page"><div class="eyebrow">History</div><h1>Your orders</h1>${orders.length?orders.map(o=>`<div class="glass" style="margin:12px 0"><div class="row"><div><b>#${o.id}</b><div class="muted">${o.date}</div></div><span class="tag">${o.status}</span></div><p>${o.items.map(i=>`${i.name} × ${i.qty}`).join(", ")}</p><div class="row order-actions"><b>${money(o.total)}</b><div class="order-btns"><button class="cta" onclick="go('track-${o.id}')">Track order</button>${!["Delivered","Cancelled"].includes(o.status)?`<button class="secondary-btn cancel-btn" onclick="cancelOrder('${o.id}')">Cancel order</button>`:""}</div></div></div>`).join(""):'<div class="empty-state glass"><h2>No orders yet</h2><button class="cta" onclick="go(\'menu\')">Start ordering</button></div>'}</div>`}
function adminOrders(){const body=orders.length?orders.map((o,i)=>`<div class="glass" style="margin:12px 0"><div class="row"><div><b>#${o.id}</b><div class="muted">${o.date}</div></div><select class="input" style="max-width:190px" onchange="setOrderStatus(${i},this.value)">${["Preparing","Cooking","Out for delivery","Delivered"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></div><p>${o.items.map(x=>`${x.name} × ${x.qty}`).join(", ")}</p><b>${money(o.total)}</b></div>`).join(""):'<div class="empty-state glass"><h2>No customer orders yet</h2></div>';
 return adminShell("orders","Customer Orders","Track and update the status of every order.",body)}
function setOrderStatus(i,status){orders[i].status=status;save();toast("Order status updated")}
function track(){if(!requireCustomer())return "";const id=route().split("-").slice(1).join("-"),o=orders.find(x=>x.id===id);if(!o)return ordersPage();const steps=["Preparing","Cooking","Out for delivery","Delivered"],idx=Math.max(0,steps.indexOf(o.status));return `<div class="page"><button class="link" onclick="go('orders')">← Orders</button><div class="glass" style="margin-top:20px"><div class="eyebrow">Order tracking</div><h1>#${o.id}</h1><p class="muted">${o.address}</p>${steps.map((s,i)=>`<div style="padding:17px;border-bottom:1px solid var(--border);font-weight:${i<=idx?800:400};opacity:${i<=idx?1:.35}">● ${s}</div>`).join("")}<p style="margin-top:18px">Current status: <b>${o.status}</b></p></div></div>`}
function profile(){if(!user){go("login");return ""}if(user.role==="admin")return adminProfile();return `<div class="page"><div class="eyebrow">Account</div><h1>Profile</h1><div class="profile-card glass"><div class="profile-top"><div class="profile-photo-wrap"><img id="profilePhoto" class="profile-photo" src="${user.avatar||'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85'}" onerror="this.src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85'"><label class="photo-upload">＋ Change photo<input type="file" accept="image/*" onchange="uploadProfilePhoto(event)"></label></div><div><h2>${user.name}</h2><p class="muted">${user.email}</p></div></div><hr style="border-color:var(--border);border-width:0 0 1px;margin:22px 0"><div class="profile-details-grid"><p><b>Phone</b><br>${user.phone||"Not added"}</p><p><b>Address</b><br>${user.address||"Not added"}</p></div><button class="cta" onclick="go('edit-profile')">Edit profile</button></div></div>`}
function uploadProfilePhoto(e){const file=e.target.files?.[0];if(!file)return;const r=new FileReader();r.onload=()=>{user.avatar=r.result;localStorage.setItem("craveUser",JSON.stringify(user));const a=JSON.parse(localStorage.getItem("craveAccount")||"{}");a.avatar=user.avatar;localStorage.setItem("craveAccount",JSON.stringify(a));toast("Profile photo updated");render()};r.readAsDataURL(file)}
function editProfile(){if(!user){go("login");return ""}if(user.role==="admin")return adminEditProfile();return `<div class="page"><div class="eyebrow">Profile</div><h1>Edit profile</h1><div class="glass"><div class="form"><label>Name<input id="pName" class="input" value="${user.name||""}"></label><label>Phone<input id="pPhone" class="input" value="${user.phone||""}"></label><label>Address<textarea id="pAddress" class="input">${user.address||""}</textarea></label><div class="profile-edit-actions"><button class="secondary-btn" onclick="go('profile')">Cancel</button><button class="big-btn" onclick="saveProfile()">Save changes</button></div></div></div></div>`}
function saveProfile(){user.name=$("#pName").value.trim();user.phone=$("#pPhone").value.trim();user.address=$("#pAddress").value.trim();localStorage.setItem("craveUser",JSON.stringify(user));const a=JSON.parse(localStorage.getItem("craveAccount")||"{}");Object.assign(a,{name:user.name,phone:user.phone,address:user.address});localStorage.setItem("craveAccount",JSON.stringify(a));toast("Profile updated");go("profile")}
function favorites(){if(!requireCustomer())return "";const list=foods.filter(f=>fav.includes(f.id));return `<div class="page"><div class="eyebrow">Saved</div><h1>Favorites</h1><div class="grid">${list.map(foodCard).join("")||'<div class="empty-state glass" style="grid-column:1/-1"><h2>No favorites yet</h2><button class="cta" onclick="go(\'menu\')">Explore menu</button></div>'}</div></div>`}

function adminAccountCount(){return localStorage.getItem("craveAccount")?1:0}
function adminRevenue(){return orders.reduce((s,o)=>s+(o.status==="Cancelled"?0:o.total),0)}
function adminNav(active){
 const items=[["admin","🏠","Dashboard"],["orders","📦","Orders"],["admin-customers","👥","Customers"],["profile","🙍","Profile"]];
 return `<nav class="admin-nav">${items.map(([r,icon,label])=>`<button class="admin-nav-btn ${active===r?"active":""}" onclick="go('${r}')"><span class="ico">${icon}</span>${label}</button>`).join("")}</nav>`
}
function adminShell(active,title,subtitle,inner){
 return `<div class="page"><div class="admin-topbar row"><div><div class="eyebrow">Administration</div><h1>${title}</h1><p class="muted">${subtitle}</p></div><button class="cta" onclick="logout()">Admin logout</button></div>
<div class="admin-stat-grid"><div class="admin-stat glass"><span class="admin-stat-icon">🍔</span><span class="muted">Menu items</span><b>${foods.length}</b></div><div class="admin-stat glass"><span class="admin-stat-icon">📦</span><span class="muted">Orders</span><b>${orders.length}</b></div><div class="admin-stat glass"><span class="admin-stat-icon">👥</span><span class="muted">Customers</span><b>${adminAccountCount()}</b></div></div>
<div class="admin-grid"><aside class="glass admin-sidebar">${adminNav(active)}<div class="security-note" style="margin-top:18px">Data is stored locally for this demo.</div></aside>
<section class="admin-main">${inner}</section></div></div>`
}
function adminPage(){if(user?.role!=="admin"){go("admin-login");return ""}
 return adminShell("admin","CRAVE Dashboard","Manage food, images, prices and customer orders.",
`<section class="glass"><h2 id="adminForm">Add new food</h2><div class="admin-form-grid">
<label>Name<input id="afName" class="input" placeholder="Smoky BBQ Burger"></label>
<label>Category<select id="afCat" class="input"><option>Burger</option><option>Pizza</option><option>Chicken</option><option>Fries</option><option>Drink</option><option>Pasta</option><option>Healthy</option></select></label>
<label>Price<input id="afPrice" class="input" type="number" step=".01" placeholder="8.99"></label>
<label>Rating<input id="afRating" class="input" type="number" min="1" max="5" step=".1" value="4.8"></label>
<label class="full">Description<textarea id="afDesc" class="input" rows="3"></textarea></label>
<label class="full">Image URL<input id="afImg" class="input" placeholder="https://images.unsplash.com/..."></label>
<label class="full">Upload photo<input id="afFile" class="input" type="file" accept="image/*" onchange="previewImage(event)"></label>
<img id="adminPreview" class="admin-thumb full hidden">
<button class="big-btn full" onclick="addFood()">Add food to menu</button></div>
<h2 style="margin-top:35px">Current menu</h2>${foods.map((f,i)=>`<div class="admin-food-row"><img src="${f.img}" alt="${f.name}"><div><b>${f.name}</b><div class="muted">${f.cat} · ${money(f.price)} · ★ ${f.rating}</div></div><button class="link" onclick="deleteFood(${i})">Delete</button></div>`).join("")}</section>`)}
function adminCustomers(){if(user?.role!=="admin"){go("admin-login");return ""}
 const account=JSON.parse(localStorage.getItem("craveAccount")||"null");
 const custOrders=account?orders.filter(o=>o.phone===account.phone||o.address===account.address):[];
 const spend=custOrders.reduce((s,o)=>s+(o.status==="Cancelled"?0:o.total),0);
 const body=account?`<div class="admin-customer-card glass"><div class="admin-customer-avatar">${account.avatar?`<img src="${account.avatar}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:(account.name?.[0]?.toUpperCase()||"?")}</div><div style="flex:1"><b>${account.name}</b><div class="muted">${account.email}</div><div class="admin-customer-details"><p><b>Phone</b><br>${account.phone||"Not added"}</p><p><b>Address</b><br>${account.address||"Not added"}</p><p><b>Orders placed</b><br>${custOrders.length}</p><p><b>Total spend</b><br>${money(spend)}</p></div></div></div>`
  :'<div class="empty-state glass"><h2>No customers yet</h2><p class="muted">Registered customer accounts will appear here.</p></div>';
 return adminShell("admin-customers","Customers","View registered customer accounts and their order activity.",body)}
function adminProfile(){
 return `<div class="page"><div class="admin-topbar row"><div><div class="eyebrow">Account</div><h1>Admin Profile<span class="role-badge">Administrator</span></h1></div><button class="cta" onclick="logout()">Admin logout</button></div>
<div class="admin-grid"><aside class="glass admin-sidebar">${adminNav("profile")}</aside>
<section class="glass admin-main"><div class="profile-top"><div class="profile-photo-wrap"><img id="profilePhoto" class="profile-photo" src="${user.avatar||'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=85'}" onerror="this.src='https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=85'"><label class="photo-upload">＋ Change photo<input type="file" accept="image/*" onchange="uploadAdminPhoto(event)"></label></div><div><h2>${user.name}<span class="role-badge">Administrator</span></h2><p class="muted">${user.email}</p></div></div><hr style="border-color:var(--border);border-width:0 0 1px;margin:22px 0"><div class="profile-details-grid"><p><b>Phone</b><br>${user.phone||"Not added"}</p><p><b>Address</b><br>${user.address||"Not added"}</p></div><button class="cta" onclick="go('edit-profile')">Edit profile</button></section></div></div>`}
function uploadAdminPhoto(e){const file=e.target.files?.[0];if(!file)return;const r=new FileReader();r.onload=()=>{user.avatar=r.result;localStorage.setItem("craveUser",JSON.stringify(user));const a=JSON.parse(localStorage.getItem("craveAdminProfile")||"{}");a.avatar=user.avatar;localStorage.setItem("craveAdminProfile",JSON.stringify(a));toast("Profile photo updated");render()};r.readAsDataURL(file)}
function adminEditProfile(){return `<div class="page"><div class="eyebrow">Profile</div><h1>Edit admin profile</h1><div class="glass"><div class="form"><label>Name<input id="pName" class="input" value="${user.name||""}"></label><label>Phone<input id="pPhone" class="input" value="${user.phone||""}"></label><label>Address<textarea id="pAddress" class="input">${user.address||""}</textarea></label><div class="profile-edit-actions"><button class="secondary-btn" onclick="go('profile')">Cancel</button><button class="big-btn" onclick="saveAdminProfile()">Save changes</button></div></div></div></div>`}
function saveAdminProfile(){user.name=$("#pName").value.trim()||user.name;user.phone=$("#pPhone").value.trim();user.address=$("#pAddress").value.trim();localStorage.setItem("craveUser",JSON.stringify(user));const a=JSON.parse(localStorage.getItem("craveAdminProfile")||"{}");Object.assign(a,{name:user.name,phone:user.phone,address:user.address,avatar:user.avatar||a.avatar||""});localStorage.setItem("craveAdminProfile",JSON.stringify(a));toast("Profile updated");go("profile")}
function previewImage(e){const file=e.target.files?.[0];if(!file)return;const r=new FileReader();r.onload=()=>{pendingImage=r.result;const p=$("#adminPreview");p.src=pendingImage;p.classList.remove("hidden")};r.readAsDataURL(file)}
function addFood(){const name=$("#afName").value.trim(),cat=$("#afCat").value,price=Number($("#afPrice").value),rating=Number($("#afRating").value)||4.8,desc=$("#afDesc").value.trim(),img=$("#afImg").value.trim()||pendingImage;if(!name||!price||!img)return toast("Name, price and image are required");foods.push({id:Date.now(),name,cat,price,rating,reviews:0,img,desc:desc||"Freshly prepared and served with CRAVE flavor."});localStorage.setItem("craveFoods",JSON.stringify(foods));pendingImage="";toast("Food added");render()}
function deleteFood(i){if(foods.length<=1)return toast("Keep at least one food item");if(!confirm(`Delete ${foods[i].name}?`))return;foods.splice(i,1);localStorage.setItem("craveFoods",JSON.stringify(foods));toast("Food deleted");render()}

function about(){
 return `<div class="page"><section class="about-hero"><div><div class="eyebrow">About CRAVE</div><h1>Made for people who love good food.</h1><p class="muted">CRAVE is a modern food ordering experience focused on simple discovery, beautiful food and fast ordering.</p></div></section>
 <div class="grid about-values" style="margin-top:24px"><div class="glass"><div class="eyebrow">01</div><h3>Fresh choices</h3><p class="muted">A curated menu with burgers, pizza, chicken, bowls, fries and drinks.</p></div><div class="glass"><div class="eyebrow">02</div><h3>Easy ordering</h3><p class="muted">Search, customize, add to cart and track every order from one place.</p></div><div class="glass"><div class="eyebrow">03</div><h3>Built for cravings</h3><p class="muted">A bold glass interface designed around the food, not the clutter.</p></div></div></div>`
}
function footer(){return `<footer class="footer">
 <div class="footer-main">
  <div class="brand"><span class="brand-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2v8a2 2 0 0 0 2 2v10M6 2v6M8 2v6M6 8h2M17 2c-1.7 0-3 2-3 5s1.3 5 3 5v10M17 2v20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span> CRAVE</div>
  <p class="footer-tagline">Fresh, bold and delicious food delivered to your door.</p>
 </div>
 <div class="footer-social" aria-label="CRAVE social media">
  <a class="social-link" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
   <svg class="social-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.7" r="1.2" fill="currentColor"/></svg><span>Instagram</span>
  </a>
  <a class="social-link" href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
   <svg class="social-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 1.9-5 5v3H6v4h3v5h4v-5h3.2l.8-4H13V9c0-.7.3-1 1-1Z" fill="currentColor"/></svg><span>Facebook</span>
  </a>
  <a class="social-link" href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
   <svg class="social-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.2a3.3 3.3 0 1 1-2.7-3.2V7.7A7 7 0 1 0 18 14V9.2c1.3 1 2.8 1.5 4 1.5v-3.8c-2.2-.1-3.7-1.2-4.6-2.9H14Z" fill="currentColor"/></svg><span>TikTok</span>
  </a>
 </div>
 <div class="footer-column footer-explore"><h4>Explore</h4><div class="footer-links"><button onclick="go('home')">Home</button><button onclick="go('menu')">Menu</button><button onclick="go('offers')">Offers</button><button onclick="go('favorites')">Favorites</button></div></div>
 <div class="footer-column footer-account"><h4>Account</h4><div class="footer-links"><button onclick="user?go('profile'):go('login')">Profile</button><button onclick="user?go('orders'):go('login')">Orders</button><button onclick="go('about')">About us</button></div></div>
 <div class="footer-column footer-help"><h4>Help</h4><div class="footer-links"><button onclick="toast('Support: support@crave.com')">Support</button><button onclick="toast('Delivery available in selected areas')">Delivery info</button><button onclick="toast('Privacy policy coming soon')">Privacy</button></div></div>
 <div class="footer-column footer-contact"><h4>Contact</h4><div class="footer-links footer-contact-list">
  <span class="footer-contact-item"><svg class="contact-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>123 Galle Road, Negombo, Sri Lanka</span></span>
  <a class="footer-contact-item" href="tel:+94112223344"><svg class="contact-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>+94 11 222 3344</span></a>
  <a class="footer-contact-item" href="mailto:support@crave.com"><svg class="contact-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span>support@crave.com</span></a>
 </div></div>
 <div class="footer-copy">© 2026 CRAVE. All rights reserved. • Made for food lovers.</div>
 </footer>`}
function render(){
 const r=route(),publicRoutes=["login","signup","admin-login"];
 if(!user&&!publicRoutes.includes(r)){go("login");return}
 const routes={home,menu,offers,login:()=>auth("login"),signup:()=>auth("signup"),"admin-login":()=>auth("admin-login"),product,cart:cartPage,checkout,orders:ordersPage,track,profile,"edit-profile":editProfile,favorites,about,admin:adminPage,"admin-customers":adminCustomers};
 let fn=routes[r];
 if(!fn && r.startsWith("product-")) fn=product;
 if(!fn && r.startsWith("track-")) fn=track;
 fn=fn||home;$("#app").innerHTML=fn()+footer();updateHeader();
 if(["login","signup","admin-login"].includes(r))initAuthParallax();
 document.querySelectorAll("[data-route]").forEach(b=>b.classList.toggle("active",b.dataset.route===r));
 window.scrollTo(0,0)
}
window.addEventListener("hashchange",render);render();
(function(){const s=$("#splash");if(!s)return;window.addEventListener("load",()=>{setTimeout(()=>{s.classList.add("splash-hide");setTimeout(()=>s.remove(),900)},1350)})})();
