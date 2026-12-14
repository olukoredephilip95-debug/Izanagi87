// Izanagi Mobile wholesale catalogue. Replace sample data before launch.
const STORE_CONFIG = { whatsappNumber: "", currency: "NGN" }; // WhatsApp: international digits only, e.g. 2348012345678
const products = [
{id:"ip15pro",brand:"Apple",name:"iPhone 15 Pro",spec:"256GB · Natural Titanium · Brand new",category:"iPhone",price:1320000,moq:5,tag:"Popular",image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"ip15",brand:"Apple",name:"iPhone 15",spec:"128GB · Black · Brand new",category:"iPhone",price:1080000,moq:5,tag:"Best seller",image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"ip13",brand:"Apple",name:"iPhone 13",spec:"128GB · Midnight · Brand new",category:"iPhone",price:690000,moq:5,tag:"Value pick",image:"https://images.unsplash.com/photo-1632633173522-21a6d8f90f4f?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"s24",brand:"Samsung",name:"Galaxy S24",spec:"256GB · Onyx Black · Brand new",category:"Android",price:980000,moq:5,tag:"Flagship",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"a55",brand:"Samsung",name:"Galaxy A55 5G",spec:"256GB · Awesome Navy · Brand new",category:"Android",price:555000,moq:5,tag:"Everyday pick",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"redmi",brand:"Xiaomi",name:"Redmi Note 13 Pro",spec:"256GB · Midnight Black · Brand new",category:"Android",price:390000,moq:5,tag:"Value pick",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=720&q=82",tier:"Extra savings from 20+ units"},
{id:"powerbank",brand:"Anker",name:"PowerCore 20K",spec:"20,000mAh · USB-C · Power bank",category:"Accessories",price:52000,moq:10,tag:"Accessory",image:"https://images.unsplash.com/photo-1609592424855-2ed5c6a4b5c5?auto=format&fit=crop&w=720&q=82",tier:"Accessory minimum: 10 units"},
{id:"charger",brand:"Baseus",name:"USB-C Fast Charger",spec:"20W · Universal · Wall adapter",category:"Accessories",price:18500,moq:10,tag:"Accessory",image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=720&q=82",tier:"Accessory minimum: 10 units"}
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
