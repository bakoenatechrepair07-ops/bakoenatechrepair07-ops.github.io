const PHONE = "27682796195";
const products = [
  {id:"hp-laptop",name:"HP laptops",category:"laptops",tag:"COMPUTERS",symbol:"▰",desc:"Ask about available HP laptop models, specifications and condition.",price:"From R1,000"},
  {id:"hp-3rd-gen",name:"HP 3rd Gen",category:"laptops",tag:"LAPTOPS",symbol:"▰",desc:"HP 3rd generation computer.",price:"R1,000"},
  {id:"dynabook-i3-10th",name:"Dynabook Core i3 10th Gen",category:"laptops",tag:"LAPTOPS",symbol:"▰",desc:"Dynabook laptop with Intel Core i3 10th generation processor.",price:"R2,300"},
  {id:"lenovo-i3-6th",name:"Lenovo Core i3 6th Gen",category:"laptops",tag:"LAPTOPS",symbol:"▰",desc:"Lenovo laptop with Intel Core i3 6th generation processor.",price:"R1,100"},
  {id:"flatbox-i3-4th",name:"Core i3 4th Gen Flat Box",category:"laptops",tag:"COMPUTERS",symbol:"▣",desc:"Flat-box desktop computer with Intel Core i3 4th generation processor.",price:"R850"},
  {id:"desktop",name:"Desktop computers",category:"laptops",tag:"COMPUTERS",symbol:"▣",desc:"Enquire about desktop computers and suitable setups.",price:"Price on enquiry"},
  {id:"iphone",name:"iPhones",category:"phones",tag:"SMARTPHONES",symbol:"▯",desc:"Ask about available iPhone models, storage and condition.",price:"Price on enquiry"},
  {id:"samsung",name:"Samsung A-series",category:"phones",tag:"SMARTPHONES",symbol:"▯",desc:"Enquire about Samsung A-series models and availability.",price:"Price on enquiry"},
  {id:"smartwatch",name:"Smartwatches",category:"smart",tag:"SMART TECH",symbol:"◷",desc:"Ask about smartwatch styles, features and compatibility.",price:"Price on enquiry"},
  {id:"monitor-19-samsung",name:"Samsung 19-inch Monitor",category:"monitors",tag:"MONITORS",symbol:"▣",desc:"Samsung 19-inch computer monitor.",price:"R170–R270"},
  {id:"processor-i5-12th",name:"Intel Core i5 12th Gen Processor",category:"processors",tag:"PROCESSORS",symbol:"▦",desc:"Intel Core i5 12th generation processor.",price:"R2,500"},
  {id:"tv-32-plasma",name:"32-inch Plasma TV",category:"tvs",tag:"TELEVISIONS",symbol:"▣",desc:"32-inch plasma television (non-Smart).",price:"R1,500"},
  {id:"tv-32-smart",name:"32-inch Smart TV",category:"tvs",tag:"SMART TVS",symbol:"▣",desc:"32-inch Smart television.",price:"R1,800"},
  {id:"tv-40-plasma",name:"40-inch Plasma TV",category:"tvs",tag:"TELEVISIONS",symbol:"▣",desc:"40-inch plasma television (non-Smart).",price:"R2,100"},
  {id:"tv-40-smart",name:"40-inch Smart TV",category:"tvs",tag:"SMART TVS",symbol:"▣",desc:"40-inch Smart television.",price:"R2,600"},
  {id:"tv-remote",name:"Plasma TV Remote",category:"accessories",tag:"TV ACCESSORIES",symbol:"▤",desc:"Remote control for plasma televisions. Confirm compatibility before purchase.",price:"R50"},
  {id:"cables",name:"Charging cables",category:"accessories",tag:"ACCESSORIES",symbol:"〰",desc:"Tell us which connector you need: USB-C, Lightning or another type.",price:"Price on enquiry"},
  {id:"pouches",name:"Phone pouches",category:"accessories",tag:"PROTECTION",symbol:"▱",desc:"Share your phone model so we can check the right fit.",price:"Price on enquiry"},
  {id:"protectors",name:"Screen protectors",category:"accessories",tag:"PROTECTION",symbol:"◇",desc:"Ask about screen protection for your phone model.",price:"Price on enquiry"},
  {id:"sim-trays",name:"SIM trays",category:"parts",tag:"REPAIR PARTS",symbol:"▤",desc:"Send your exact phone model for a parts enquiry.",price:"Price on enquiry"},
  {id:"screens",name:"Phone screens",category:"parts",tag:"REPAIR PARTS",symbol:"▯",desc:"Screen availability depends on the exact make and model.",price:"Price on enquiry"},
  {id:"batteries",name:"Phone batteries",category:"parts",tag:"REPAIR PARTS",symbol:"▰",desc:"Ask about compatible battery options for your device.",price:"Price on enquiry"},
  {id:"accessories",name:"Other phone accessories",category:"accessories",tag:"ACCESSORIES",symbol:"✧",desc:"Contact us with the accessory you are looking for.",price:"Price on enquiry"}
];
let activeCategory="all";
let cart=[];
const grid=document.getElementById("product-grid");
const search=document.getElementById("product-search");
function renderProducts(){
 const q=search.value.trim().toLowerCase();
 const visible=products.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&(`${p.name} ${p.tag} ${p.desc}`).toLowerCase().includes(q));
 grid.innerHTML="";
 if(!visible.length){grid.innerHTML='<p class="empty-cart">No matching products. Try another search or category.</p>';return;}
 visible.forEach(p=>{
  const card=document.createElement("article");card.className="product-card";
  const art=document.createElement("div");art.className="product-art";
  const symbol=document.createElement("span");symbol.className="product-symbol";symbol.textContent=p.symbol;art.append(symbol);
  const info=document.createElement("div");info.className="product-info";
  const tag=document.createElement("span");tag.className="product-tag";tag.textContent=p.tag;
  const title=document.createElement("h3");title.textContent=p.name;
  const desc=document.createElement("p");desc.textContent=p.desc;
  const actions=document.createElement("div");actions.className="product-actions";
  const hint=document.createElement("span");hint.className="price-hint";hint.textContent=p.price || "Price on enquiry";
  const add=document.createElement("button");add.className="add-cart";add.textContent="Add to enquiry +";add.addEventListener("click",()=>addToCart(p.id));
  actions.append(hint,add);info.append(tag,title,desc,actions);card.append(art,info);grid.append(card);
 });
}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();openCart();}
function renderCart(){
 const holder=document.getElementById("cart-items");holder.innerHTML="";
 document.getElementById("cart-count").textContent=cart.reduce((n,x)=>n+x.qty,0);
 document.getElementById("checkout").disabled=cart.length===0;
 if(!cart.length){holder.innerHTML='<p class="empty-cart">Your cart is empty. Browse the catalogue to add products.</p>';return;}
 cart.forEach(item=>{
  const p=products.find(x=>x.id===item.id);const row=document.createElement("div");row.className="cart-row";
  const details=document.createElement("div");const name=document.createElement("b");name.textContent=p.name;const note=document.createElement("small");note.textContent="Price and availability to be confirmed";details.append(name,note);
  const controls=document.createElement("div");controls.className="qty-controls";
  const minus=document.createElement("button");minus.textContent="−";minus.setAttribute("aria-label","Decrease quantity");minus.onclick=()=>changeQty(item.id,-1);
  const qty=document.createElement("span");qty.textContent=item.qty;
  const plus=document.createElement("button");plus.textContent="+";plus.setAttribute("aria-label","Increase quantity");plus.onclick=()=>changeQty(item.id,1);
  controls.append(minus,qty,plus);row.append(details,controls);holder.append(row);
 });
}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function openCart(){document.getElementById("cart-drawer").classList.add("open");document.getElementById("cart-backdrop").classList.add("show");document.getElementById("cart-drawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cart-drawer").classList.remove("open");document.getElementById("cart-backdrop").classList.remove("show");document.getElementById("cart-drawer").setAttribute("aria-hidden","true");}
document.querySelector(".menu-toggle").addEventListener("click",e=>{const nav=document.querySelector(".nav");const open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",String(open));e.currentTarget.textContent=open?"×":"☰";});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".nav").classList.remove("open");document.querySelector(".menu-toggle").textContent="☰";document.querySelector(".menu-toggle").setAttribute("aria-expanded","false");}));
document.querySelector(".cart-open").addEventListener("click",openCart);
document.getElementById("cart-close").addEventListener("click",closeCart);
document.getElementById("cart-backdrop").addEventListener("click",closeCart);
document.getElementById("clear-cart").addEventListener("click",()=>{cart=[];renderCart();});
document.getElementById("checkout").addEventListener("click",()=>{
 if(!cart.length)return;
 const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} — quantity: ${x.qty}`;});
 const message=`Hello Bakoena Tech & Repairs. I would like to enquire about these products:\n\n${lines.join("\n")}\n\nPlease confirm availability, exact models and prices. Thank you.`;
 window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("category-filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
search.addEventListener("input",renderProducts);
document.getElementById("repair-form").addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 const msg=`Hello Bakoena Tech & Repairs. I would like a repair enquiry.\nName: ${data.get("name")}\nDevice: ${data.get("device")}\nIssue: ${data.get("issue")}\n\nPlease advise on the next step and an estimated quote.`;
 window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
