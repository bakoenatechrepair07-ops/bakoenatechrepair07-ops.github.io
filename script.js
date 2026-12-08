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

function productIllustration(category, id){
 const laptop = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><rect x="48" y="12" width="144" height="91" rx="8" fill="#dce9f8" stroke="#6f91b9" stroke-width="5"/><rect x="56" y="20" width="128" height="75" rx="3" fill="url(#screenBlue)"/><path d="M25 108h190l-14 10H39z" fill="#aebed2"/><path d="M25 108h190" stroke="#eaf3ff" stroke-width="3"/><defs><linearGradient id="screenBlue" x2="1" y2="1"><stop stop-color="#63b6ff"/><stop offset="1" stop-color="#143a70"/></linearGradient></defs></svg>`;
 const monitor = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><rect x="35" y="8" width="170" height="94" rx="7" fill="#cbd9e9" stroke="#7894b5" stroke-width="5"/><rect x="43" y="16" width="154" height="78" rx="3" fill="#123c70"/><path d="M44 78q42-54 75-18t78-28v62H44z" fill="#4c9bea"/><path d="M110 103v13m-28 3h56" stroke="#d7e5f5" stroke-width="7" stroke-linecap="round"/></svg>`;
 const tv = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><rect x="23" y="7" width="194" height="104" rx="7" fill="#cbd8e8" stroke="#7792b2" stroke-width="5"/><rect x="31" y="15" width="178" height="88" rx="3" fill="#102f58"/><circle cx="155" cy="49" r="28" fill="#f7a64b"/><path d="M32 85l52-40 36 33 28-21 60 43H32z" fill="#438ed6"/><path d="M100 112h40" stroke="#dce8f6" stroke-width="5" stroke-linecap="round"/></svg>`;
 const remote = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><g transform="rotate(18 120 65)"><rect x="93" y="4" width="54" height="122" rx="17" fill="#dce6f3" stroke="#829bb8" stroke-width="4"/><circle cx="120" cy="24" r="7" fill="#2e7df3"/><circle cx="108" cy="44" r="5" fill="#8aa0bb"/><circle cx="132" cy="44" r="5" fill="#8aa0bb"/><circle cx="120" cy="61" r="7" fill="#8aa0bb"/><g fill="#6f87a5"><circle cx="108" cy="79" r="4"/><circle cx="132" cy="79" r="4"/><circle cx="108" cy="94" r="4"/><circle cx="132" cy="94" r="4"/></g></g></svg>`;
 const chip = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><g transform="translate(65 8)"><rect x="22" y="14" width="100" height="92" rx="9" fill="#c5d3e3" stroke="#7b96b6" stroke-width="5"/><rect x="39" y="31" width="66" height="58" rx="5" fill="#24466e"/><text x="72" y="67" text-anchor="middle" font-size="16" font-weight="bold" fill="#d8eaff">CORE</text><path d="M10 27h12m-12 20h12m-12 20h12m-12 20h12m100-60h12m-12 20h12m-12 20h12m-12 20h12M42 2v12m25-12v12m25-12v12m-50 92v12m25-12v12m25-12v12" stroke="#9eb4cf" stroke-width="5" stroke-linecap="round"/></g></svg>`;
 const desktop = `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><rect x="38" y="15" width="164" height="88" rx="8" fill="#cddbec" stroke="#829ab7" stroke-width="5"/><rect x="47" y="24" width="146" height="70" rx="3" fill="#143c6d"/><path d="M48 82l48-34 36 25 29-22 32 30v13H48z" fill="#4b9be5"/><path d="M110 104v12m-25 2h50" stroke="#dce8f6" stroke-width="6" stroke-linecap="round"/></svg>`;
 if(id.includes("remote")) return remote;
 if(category==="processors") return chip;
 if(category==="monitors") return monitor;
 if(category==="tvs") return tv;
 if(category==="laptops") return id.includes("flatbox") || id==="desktop" ? desktop : laptop;
 if(category==="phones" || category==="smart" || category==="accessories" || category==="parts") return `<svg class="product-illustration" viewBox="0 0 240 130" aria-hidden="true"><rect x="88" y="5" width="64" height="120" rx="13" fill="#dce8f6" stroke="#829bb8" stroke-width="4"/><rect x="95" y="15" width="50" height="96" rx="6" fill="#153b69"/><circle cx="120" cy="117" r="3" fill="#6f8eaf"/><path d="M99 87q20-30 43-4v27H99z" fill="#4b9be5"/></svg>`;
 return monitor;
}

function renderProducts(){
 const q=search.value.trim().toLowerCase();
 const visible=products.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&(`${p.name} ${p.tag} ${p.desc}`).toLowerCase().includes(q));
 grid.innerHTML="";
 if(!visible.length){grid.innerHTML='<p class="empty-cart">No matching products. Try another search or category.</p>';return;}
 visible.forEach(p=>{
  const card=document.createElement("article");card.className="product-card";
  const art=document.createElement("div");art.className="product-art";
  art.innerHTML = productIllustration(p.category, p.id);
  art.setAttribute("role","img");
  art.setAttribute("aria-label", `${p.name} product illustration`);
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
