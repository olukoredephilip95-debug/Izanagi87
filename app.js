// Izanagi Mobile wholesale catalogue. Replace sample data before launch.
const STORE_CONFIG = { whatsappNumber: "", currency: "NGN" }; // WhatsApp: international digits only, e.g. 2348012345678
const products = [
{id:"tecno-spark30c",brand:"Tecno",name:"Tecno Spark 30C",spec:"128GB · 4GB RAM · Brand new",category:"Tecno",price:185000,moq:5,tag:"Popular",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"tecno-camon30",brand:"Tecno",name:"Tecno Camon 30",spec:"256GB · 8GB RAM · Brand new",category:"Tecno",price:315000,moq:5,tag:"Camera pick",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"tecno-pova6",brand:"Tecno",name:"Tecno Pova 6",spec:"256GB · 8GB RAM · Brand new",category:"Tecno",price:345000,moq:5,tag:"Performance",image:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"infinix-hot50",brand:"Infinix",name:"Infinix Hot 50",spec:"128GB · 8GB RAM · Brand new",category:"Infinix",price:205000,moq:5,tag:"Best seller",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"infinix-note40",brand:"Infinix",name:"Infinix Note 40",spec:"256GB · 8GB RAM · Brand new",category:"Infinix",price:330000,moq:5,tag:"Fast charging",image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"itel-a80",brand:"itel",name:"itel A80",spec:"128GB · 4GB RAM · Brand new",category:"itel",price:125000,moq:5,tag:"Value pick",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"itel-s25",brand:"itel",name:"itel S25",spec:"128GB · 8GB RAM · Brand new",category:"itel",price:175000,moq:5,tag:"Slim design",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"samsung-a16",brand:"Samsung",name:"Samsung Galaxy A16",spec:"128GB · 6GB RAM · Brand new",category:"Android",price:285000,moq:5,tag:"Everyday pick",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"redmi14c",brand:"Xiaomi",name:"Redmi 14C",spec:"128GB · 6GB RAM · Brand new",category:"Android",price:175000,moq:5,tag:"Value pick",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"iphone13",brand:"Apple",name:"iPhone 13",spec:"128GB · Midnight · Brand new",category:"iPhone",price:690000,moq:3,tag:"Premium pick",image:"https://images.unsplash.com/photo-1632633173522-21a6d8f90f4f?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"powerbank",brand:"Anker",name:"20,000mAh Power Bank",spec:"USB-C · High capacity · Portable",category:"Accessories",price:52000,moq:10,tag:"Essential",image:"https://images.unsplash.com/photo-1609592424855-2ed5c6a4b5c5?auto=format&fit=crop&w=720&q=82",tier:"Accessory minimum: 10 units"},
{id:"earbuds",brand:"Oraimo",name:"Wireless Bluetooth Earbuds",spec:"Charging case · Clear audio",category:"Accessories",price:28500,moq:10,tag:"Audio",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=720&q=82",tier:"Accessory minimum: 10 units"},
{id:"smartwatch",brand:"Oraimo",name:"Smart Watch",spec:"Fitness tracking · Bluetooth calls",category:"Accessories",price:42000,moq:5,tag:"Wearable",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"charger",brand:"Baseus",name:"USB-C Fast Charger",spec:"20W · Universal wall adapter",category:"Accessories",price:18500,moq:10,tag:"Fast charge",image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=720&q=82",tier:"Accessory minimum: 10 units"},
{id:"speaker",brand:"JBL",name:"Portable Bluetooth Speaker",spec:"Wireless audio · Rechargeable",category:"Accessories",price:65000,moq:5,tag:"Audio",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"}
];
const money = new Intl.NumberFormat("en-NG",{style:"currency",currency:STORE_CONFIG.currency,maximumFractionDigits:0});
const cart = new Map(); let activeCategory = "All";
const $ = id => document.getElementById(id);
const grid=$("productGrid"), drawer=$("drawer"), backdrop=$("backdrop"), dialog=$("quoteDialog"), items=$("drawerItems");
const format = n => money.format(Math.round(n));
const findProduct = id => products.find(p=>p.id===id);
const unitPrice = (p,q) => p.price*(q>=50?.94:q>=20?.97:1);
function summary(){let units=0,total=0;cart.forEach((q,id)=>{const p=findProduct(id);if(p){units+=q;total+=unitPrice(p,q)*q;}});return {units,total,lines:cart.size};}
function renderProducts(){
  const q=$("search").value.trim().toLowerCase(), sort=$("sort").value;
  let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&[p.name,p.brand,p.spec,p.category].join(" ").toLowerCase().includes(q));
  if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
  grid.innerHTML=list.length?list.map(p=>'<article class="product-card"><div class="product-image"><span class="product-tag">'+p.tag+'</span><span class="stock-tag">Catalogue item</span><img src="'+p.image+'" alt="'+p.name+'" loading="lazy"></div><div class="product-info"><div class="product-brand">'+p.brand+' / '+p.category+'</div><h3>'+p.name+'</h3><div class="product-spec">'+p.spec+'</div><div class="price-row"><div class="price"><small>WHOLESALE UNIT PRICE</small><strong>'+format(p.price)+'</strong></div><div class="moq">Minimum<br>'+p.moq+' units</div></div><div class="tier"><span>✳</span>'+p.tier+'</div><button class="add" type="button" data-add="'+p.id+'">Add to quote list <span>＋</span></button></div></article>').join(""):'<div class="no-results"><strong>No matching products</strong>Try another search or choose a different category.</div>';
  $("allCount").textContent=String(products.length).padStart(2,"0");
}
function renderCart(){
  const s=summary();$("cartCount").textContent=s.lines;$("drawerCount").textContent="("+s.units+" units)";$("drawerTotal").textContent=format(s.total);$("dialogTotal").textContent=format(s.total);
  $("empty").hidden=cart.size>0;items.hidden=cart.size===0;$("drawerFoot").hidden=cart.size===0;
  items.innerHTML=Array.from(cart.entries()).map(([id,q])=>{const p=findProduct(id);return '<article class="drawer-item"><img src="'+p.image+'" alt=""><div><h3>'+p.name+'</h3><small>'+format(unitPrice(p,q))+' / unit · Min. '+p.moq+'</small><div class="qty"><button data-qty="'+id+'" data-delta="-1" aria-label="Reduce quantity">−</button><span>'+q+'</span><button data-qty="'+id+'" data-delta="1" aria-label="Increase quantity">+</button></div></div><div class="drawer-price">'+format(unitPrice(p,q)*q)+'<button class="remove" data-remove="'+id+'">Remove</button></div></article>';}).join("");
}
function openCart(){drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");backdrop.classList.add("visible");document.body.style.overflow="hidden";$("closeCart").focus();}
function closeCart(){drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");backdrop.classList.remove("visible");document.body.style.overflow="";}
function add(id){const p=findProduct(id);if(!p)return;const current=cart.get(id)||0;cart.set(id,Math.max(p.moq,current?current+1:p.moq));renderCart();openCart();}
function changeQty(id,delta){const p=findProduct(id),q=cart.get(id);if(!p||!q)return;if(q+delta<p.moq)cart.delete(id);else cart.set(id,q+delta);renderCart();}
function openQuote(){if(!cart.size){openCart();return;}closeCart();$("feedback").textContent="";dialog.showModal();}
function quoteText(v){
  const lines=Array.from(cart.entries()).map(([id,q])=>{const p=findProduct(id);return p.name+" ("+p.spec+") x "+q+" = "+format(unitPrice(p,q)*q);});
  const s=summary();return ["IZANAGI MOBILE WHOLESALE ENQUIRY","","Name: "+v.name,"Business: "+(v.business||"Not provided"),"Contact: "+v.phone,"Delivery location: "+v.location,"","REQUESTED PRODUCTS",...lines,"","Estimated total: "+format(s.total),"Total units: "+s.units,"","Notes: "+(v.notes||"None"),"","Please confirm availability, condition, warranty, final pricing, delivery cost and payment terms before I proceed."].join("\n");
}
async function copyText(text){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return;}const el=document.createElement("textarea");el.value=text;el.style.position="fixed";el.style.opacity="0";document.body.appendChild(el);el.select();const ok=document.execCommand("copy");el.remove();if(!ok)throw new Error("Copy not available");}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(b.dataset.add);});
document.querySelector(".tabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));renderProducts();});
$("search").addEventListener("input",renderProducts);$("sort").addEventListener("change",renderProducts);
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("continue").addEventListener("click",closeCart);backdrop.addEventListener("click",closeCart);
items.addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q)changeQty(q.dataset.qty,Number(q.dataset.delta));if(r){cart.delete(r.dataset.remove);renderCart();}});
$("continueQuote").addEventListener("click",openQuote);$("bannerQuote").addEventListener("click",openQuote);$("closeDialog").addEventListener("click",()=>dialog.close());
$("quoteForm").addEventListener("submit",async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget).entries()),feedback=$("feedback"),button=e.currentTarget.querySelector('[type="submit"]');button.disabled=true;button.textContent="Preparing your message…";try{const message=quoteText(v);await copyText(message);feedback.textContent="Quote request copied. Paste it into your preferred messaging app.";if(STORE_CONFIG.whatsappNumber){window.open("https://wa.me/"+STORE_CONFIG.whatsappNumber+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}}catch(err){feedback.textContent="Could not copy automatically. Check browser permissions and try again.";}finally{button.disabled=false;button.innerHTML='Copy quote request <span>↗</span>'; }});
$("menuToggle").addEventListener("click",()=>{const expanded=$("menuToggle").getAttribute("aria-expanded")==="true";$("menuToggle").setAttribute("aria-expanded",String(!expanded));$("nav").classList.toggle("open",!expanded);});
$("nav").addEventListener("click",e=>{if(e.target.closest("a")){$("nav").classList.remove("open");$("menuToggle").setAttribute("aria-expanded","false");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});$("year").textContent=new Date().getFullYear();renderProducts();renderCart();
