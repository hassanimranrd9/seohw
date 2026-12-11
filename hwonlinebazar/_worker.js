const SUPABASE_URL = "https://amyehdwjriaaermxebpi.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFteWVoZHdqcmlhYWVybXhlYnBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk1NTM4ODAsImV4cCI6MjEwNTEyOTg4MH0.KkE4wwXD9rqcfz5uIEY6jA_cQhBKYRY_0seZCAs9rOI";
const SITE = "https://hwonlinebazar.com";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slugify = v => String(v || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "item";
const money = v => Number(v || 0).toLocaleString("en-PK");
async function db(table, query="select=*") {
  const u = `${SUPABASE_URL}/rest/v1/${table}?${query}`;
  const r = await fetch(u,{headers:{apikey:SUPABASE_ANON_KEY,Authorization:`Bearer ${SUPABASE_ANON_KEY}`}});
  if(!r.ok) throw new Error(`Supabase ${table}: ${r.status}`);
  return r.json();
}
function shell({title,description,url,body,jsonLd,robots="index,follow"}) {
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,"\\u003c")}</script>` : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${robots}">
<link rel="canonical" href="${esc(url)}"><meta property="og:type" content="website"><meta property="og:site_name" content="HW Online Bazar"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(url)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff"><style>
*{box-sizing:border-box}body{margin:0;font:16px/1.65 system-ui,-apple-system,Segoe UI,sans-serif;color:#202033;background:#f8f8fb}a{color:#b84f55;text-decoration:none}.wrap{max-width:1120px;margin:auto;padding:24px}.head{background:#fff;border-bottom:1px solid #eee}.head .wrap{display:flex;align-items:center;justify-content:space-between;gap:20px}.brand{font-size:1.35rem;font-weight:850;color:#202033}.nav{display:flex;gap:18px;flex-wrap:wrap}.crumb{font-size:.9rem;color:#777;margin:20px 0}.card{background:white;border:1px solid #eee;border-radius:18px;padding:clamp(20px,4vw,38px);box-shadow:0 8px 30px #1a1a2e0a}.product{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;align-items:start}.photo{width:100%;max-height:540px;object-fit:contain;border-radius:14px;background:#f5f5f8}.price{font-size:1.8rem;font-weight:850;margin:12px 0}.btn{display:inline-block;background:#ff6b6b;color:white;padding:13px 22px;border-radius:10px;font-weight:750;margin:8px 8px 0 0}.btn.alt{background:#202033}.muted{color:#707080}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px}.item{background:white;border:1px solid #eee;border-radius:14px;padding:16px}.item img{width:100%;height:190px;object-fit:contain}.item h2{font-size:1.05rem}.foot{padding:30px 0;color:#777;font-size:.9rem}@media(max-width:700px){.product{grid-template-columns:1fr}.head .wrap{align-items:flex-start;flex-direction:column}.nav{gap:12px}.wrap{padding:16px}}
</style>${ld}</head><body><header class="head"><div class="wrap"><a class="brand" href="/">HW Online Bazar</a><nav class="nav"><a href="/">Home</a><a href="/#/">Shop</a><a href="/about">About</a><a href="/contact">Contact</a></nav></div></header><main class="wrap">${body}</main><footer class="wrap foot">© ${new Date().getFullYear()} HW Online Bazar · Online shopping in Pakistan · <a href="/shipping">Shipping</a> · <a href="/returns">Returns</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></footer></body></html>`;
}
const pages = {
 about:["About HW Online Bazar","Learn about HW Online Bazar, our online store and our commitment to a convenient shopping experience in Pakistan.","HW Online Bazar is an online shopping destination in Pakistan. We aim to make browsing and ordering convenient, with clear product information and customer support. Explore our latest products, review delivery information and contact our team whenever you need help."],
 contact:["Contact HW Online Bazar","Get in touch with HW Online Bazar for product questions, order support and general enquiries.","Need help with a product or order? Visit our store and use the contact details shown on the website. Please include your order number when asking about an existing order so our team can assist you more efficiently."],
 shipping:["Shipping & Delivery Policy","Read HW Online Bazar shipping and delivery information for online orders in Pakistan.","Delivery availability, estimated timelines and applicable charges may vary by destination and order. Any shipping fee or free-delivery threshold shown at checkout or on the store will apply to your order. For a delivery update, use the order tracking section or contact customer support."],
 returns:["Returns & Refunds Policy","Understand the return and refund process for purchases from HW Online Bazar.","If an item arrives damaged, incorrect or has another issue, contact customer support with your order details as soon as possible. Return eligibility and resolution depend on the product condition and the circumstances of the request. Please retain the original packaging until your concern is resolved."],
 privacy:["Privacy Policy","Learn how HW Online Bazar handles information submitted when you browse or place an order.","We use information you submit, such as contact and delivery details, to process orders, provide customer support and improve store operations. Do not share payment passwords or one-time verification codes with anyone. Contact the store for privacy-related questions."],
 terms:["Terms & Conditions","Review the terms for using HW Online Bazar and placing online orders.","Product details, availability and prices may change. Orders are subject to confirmation and stock availability. By using this website, you agree to provide accurate order information and use the store lawfully. Any policy displayed during checkout also applies to the relevant order."],
 faq:["Frequently Asked Questions","Find answers about shopping, orders, delivery and support at HW Online Bazar.","How do I place an order? Browse the store, select a product and follow the checkout steps. How can I track an order? Use the Track Order section and enter the requested details. How do I ask about a product? Contact the store using the details displayed on the website. Delivery charges and timelines are shown by the store and may depend on your location."]
};
async function productPage(pathname) {
  const tail=decodeURIComponent(pathname.split("/").filter(Boolean)[1]||"");
  let all=await db("products","select=*&limit=1000");
  const parts=tail.split("--"), wantedId=parts.length>1?parts.pop():null, wantedSlug=parts.join("--");
  const p=all.find(x=>wantedId && String(x.id)===wantedId) || all.find(x=>slugify(x.slug||x.name)===wantedSlug);
  if(!p || p.active===false || p.is_active===false) return new Response("Product not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  let category=null;
  try { if(p.category_id){const c=await db("categories",`select=*&id=eq.${encodeURIComponent(p.category_id)}&limit=1`);category=c[0]||null;} } catch(e){}
  const name=p.name||"Product", desc=String(p.description||`Shop ${name} online at HW Online Bazar in Pakistan.`).replace(/\s+/g," ").slice(0,300);
  const slug=slugify(p.slug||name), url=`${SITE}/product/${slug}--${p.id}`;
  const imgs=Array.isArray(p.images)?p.images:(p.image_url?[p.image_url]:[]);
  const img=imgs[0]||"";
  const price=Number(p.sale_price??p.price??0), stock=Number(p.stock??p.quantity??0);
  const availability=stock>0?"https://schema.org/InStock":"https://schema.org/OutOfStock";
  const body=`<div class="crumb"><a href="/">Home</a> / <a href="/category/${esc(category?.slug||"all")}">${esc(category?.name||"Shop")}</a> / ${esc(name)}</div><article class="card product"><div>${img?`<img class="photo" src="${esc(img)}" alt="${esc(name)}" fetchpriority="high">`:`<div class="photo" style="height:300px;display:grid;place-items:center">Product image</div>`}</div><div><p class="muted">${esc(category?.name||"HW Online Bazar")}</p><h1>${esc(name)}</h1><p class="price">₨ ${money(price)}</p><p>${esc(desc)}</p><p class="muted">${stock>0?"Available to order":"Please check availability before ordering."}</p><a class="btn" href="/?product=${encodeURIComponent(p.id)}#/product/${encodeURIComponent(p.id)}">View product & order</a><a class="btn alt" href="/">Continue shopping</a><p class="muted">Online shopping in Pakistan · HW Online Bazar</p></div></article><section class="card" style="margin-top:22px"><h2>Product information</h2><p>${esc(desc)}</p><p>Check the product page for current price, available options and stock information before placing your order.</p></section>`;
  const ld={"@context":"https://schema.org","@type":"Product","name":name,"description":desc,"image":imgs,"sku":String(p.sku||p.id),"brand":{"@type":"Brand","name":p.brand||"HW Online Bazar"},"offers":{"@type":"Offer","url":url,"priceCurrency":"PKR","price":price,"availability":availability,"itemCondition":"https://schema.org/NewCondition"}};
  return new Response(shell({title:`${name} | HW Online Bazar`,description:desc,url,body,jsonLd:ld}),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=120, s-maxage=300"}});
}
async function categoryPage(slug) {
 const cats=await db("categories","select=*&limit=500"), cat=cats.find(c=>String(c.slug)===slug||slugify(c.name)===slug);
 if(!cat)return new Response("Category not found",{status:404});
 const products=await db("products",`select=*&category_id=eq.${encodeURIComponent(cat.id)}&limit=200`);
 const cards=products.filter(p=>p.active!==false&&p.is_active!==false).map(p=>{
  const name=p.name||"Product", imgs=Array.isArray(p.images)?p.images:(p.image_url?[p.image_url]:[]),url=`/product/${slugify(p.slug||name)}--${p.id}`;
  return `<a class="item" href="${esc(url)}">${imgs[0]?`<img src="${esc(imgs[0])}" alt="${esc(name)}" loading="lazy">`:""}<h2>${esc(name)}</h2><strong>₨ ${money(p.sale_price??p.price)}</strong></a>`;
 }).join("");
 const url=`${SITE}/category/${slug}`,desc=`Explore ${cat.name} at HW Online Bazar. Browse products, check prices and shop online in Pakistan.`;
 const body=`<div class="crumb"><a href="/">Home</a> / ${esc(cat.name)}</div><section class="card"><h1>${esc(cat.name)}</h1><p>${esc(desc)}</p></section><section style="margin-top:22px" class="grid">${cards||"<p>No products are currently listed in this category.</p>"}</section>`;
 const ld={"@context":"https://schema.org","@type":"CollectionPage","name":cat.name,"description":desc,"url":url};
 return new Response(shell({title:`${cat.name} | HW Online Bazar`,description:desc,url,body,jsonLd:ld}),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=120, s-maxage=300"}});
}
async function sitemap() {
 const [products,cats]=await Promise.all([db("products","select=*&limit=1000"),db("categories","select=id,name,slug&limit=500")]);
 const urls=[["/", "1.0"],...Object.keys(pages).map(k=>[`/${k}`,"0.5"]),...cats.map(c=>[`/category/${slugify(c.slug||c.name)}`,"0.8"]),...products.filter(p=>p.name).map(p=>[`/product/${slugify(p.slug||p.name)}--${p.id}`,"0.8"])];
 const xml=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(([u,priority])=>`<url><loc>${SITE}${u}</loc><changefreq>weekly</changefreq><priority>${priority}</priority></url>`).join("")}</urlset>`;
 return new Response(xml,{headers:{"content-type":"application/xml; charset=utf-8","cache-control":"public, max-age=300"}});
}
export default { async fetch(request,env,ctx) {
 const url=new URL(request.url), path=url.pathname.replace(/\/+$/,"")||"/";
 try {
  if(path==="/sitemap.xml") return await sitemap();
  if(path.startsWith("/product/")) return await productPage(path);
  if(path.startsWith("/category/")) return await categoryPage(decodeURIComponent(path.split("/")[2]||""));
  const key=path.slice(1);
  if(pages[key]){
   const [title,description,copy]=pages[key],canonical=`${SITE}/${key}`;
   const body=`<article class="card"><div class="crumb"><a href="/">Home</a> / ${esc(title)}</div><h1>${esc(title)}</h1><p>${esc(copy)}</p><p>For assistance, visit <a href="/contact">Contact</a> or return to the <a href="/">HW Online Bazar homepage</a>.</p></article>`;
   const ld={"@context":"https://schema.org","@type":"WebPage","name":title,"description":description,"url":canonical,"isPartOf":{"@type":"WebSite","name":"HW Online Bazar","url":SITE}};
   return new Response(shell({title:`${title} | HW Online Bazar`,description,url:canonical,body,jsonLd:ld}),{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
  }
 } catch(e) {
  if(path.startsWith("/product/")||path.startsWith("/category/")||path==="/sitemap.xml") return new Response("SEO page temporarily unavailable. Please try again.",{status:503,headers:{"content-type":"text/plain; charset=utf-8","retry-after":"60"}});
 }
 return env.ASSETS.fetch(request);
}};
