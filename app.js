/* ============================================================
   موقع الحرمين — منطق الصفحات (لا يحتاج تعديل عند تغيير المحتوى
   — المحتوى كله في data.js)
   ============================================================ */

const D = SITE_DATA;
const app = document.getElementById("app");

/* أيقونات SVG ثابتة (بتظهر مظبوطة على كل الأجهزة) */
const IC = {
  cart: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  box: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
  fish: '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12s3.5-6 9-6c4 0 7.5 3 9 6-1.5 3-5 6-9 6-5.5 0-9-6-9-6z"/><circle cx="15.5" cy="10.5" r="1" fill="currentColor"/><path d="M3 12l3-2.5M3 12l3 2.5"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor"><circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 8l6 4-6 4z"/></svg>',
};

/* ---------- السلة (تحفظ على جهاز العميل) ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("hh_cart2") || "{}"); } catch (e) { cart = {}; }
try { localStorage.removeItem("hh_cart"); } catch (e) {}
Object.keys(cart).forEach((id) => { if (!D.products.some((p) => p.id === id) || !(cart[id] > 0)) delete cart[id]; });

function saveCart() {
  localStorage.setItem("hh_cart2", JSON.stringify(cart));
  renderCartCount();
}

function cartCountTotal() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function cartPriceTotal() {
  return Object.entries(cart).reduce((sum, [id, q]) => {
    const p = D.products.find((x) => x.id === id);
    return p ? sum + p.price * q : sum;
  }, 0);
}

function renderCartCount() {
  document.getElementById("cartCount").textContent = cartCountTotal();
  const cb = document.getElementById("cartBarCount");
  if (cb) cb.textContent = cartCountTotal();
}

function priceText(p) {
  return p > 0 ? p + " ج.م" : "";
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------- الصفحة الرئيسية ---------- */
function viewHome() {
  const slides = D.banners.map((b, i) => `
    <div class="hh-slide g${i % 3}${b.image ? " img" : ""}${i === 0 ? " active" : ""}" ${b.image ? (i === 0 ? `style="background-image:url('assets/banners/${esc(b.image)}')"` : `data-bg="assets/banners/${esc(b.image)}"`) : ""}>
      <h1>${esc(b.title)}</h1>
      <p>${esc(b.subtitle)}</p>
    </div>`).join("");

  const dots = D.banners.map((_, i) =>
    `<button aria-label="بانر ${i + 1}" class="${i === 0 ? "on" : ""}" onclick="goSlide(${i})"></button>`).join("");

  const videos = D.videos.map((v) => `
    <figure class="hh-video">
      ${v.src
        ? `<div class="vv"${v.ar ? ` style="aspect-ratio:${esc(v.ar)}"` : ""}><video controls muted loop playsinline preload="none" data-src="assets/videos/${esc(v.src)}"${v.poster ? ` data-poster="assets/videos/${esc(v.poster)}"` : ""}></video><button class="vplay" onclick="playVideo(this)" aria-label="شغّل الفيديو">${IC.play}</button></div>`
        : `<div class="ph"><span class="play">${IC.play}</span><span>الفيديو هيتضاف هنا</span></div>`}
      <figcaption>${esc(v.title)}</figcaption>
    </figure>`).join("");

  const X = homeParts();
  app.innerHTML = `
    <section class="hh-hero">
      <div id="hhSlides">${slides}</div>
      <div class="hh-dots" id="hhDots">${dots}</div>
    </section>

    <div class="wrap">
      ${X.ba}
      ${D.box && D.box.enabled ? `<div class="hh-box"><img class="hh-boximg" src="assets/${esc(D.box.image)}" alt="${esc(D.box.title)}" width="800" height="800" loading="lazy" decoding="async" /><span class="soon">${esc(D.box.note)}</span>${D.box.line ? `<b>${esc(D.box.line)}</b>` : ""}</div>` : ""}
      <nav class="hh-actions">
        <a class="hh-action" href="#/shop">
          <span class="ic">${IC.cart}</span><b>اطلب أونلاين<br />منتجاتك</b>
        </a>
        <a class="hh-action" href="#/locations">
          <span class="ic">${IC.pin}</span><b>أماكن توفر<br />منتجاتنا</b>
        </a>
        <a class="hh-action" href="#/wholesale">
          <span class="ic">${IC.box}</span><b>لطلبيات<br />الجملة</b>
        </a>
      </nav>

      <section class="hh-sec">
        <div class="hh-videos">${videos}</div>
      </section>

      ${X.ft}

      <section class="hh-sec">
        <h2>اطلب أونلاين منتجاتك</h2>
        <div class="hh-grid">${productCards()}</div>
        <p class="hh-hint">اختار منتجاتك وبعدين افتح السلة وابعت طلبك: الطلب بيوصلنا واتساب مباشرة.</p>
      </section>

      ${X.rv}
      ${X.rc}
      ${X.fq}

      <section class="hh-sec">
        <h2>تابعنا وتواصل معانا</h2>
        <div class="hh-social">
          <a class="hh-soc fb" href="${esc(D.brand.facebook)}" target="_blank" rel="noopener">
            <span class="ic">f</span>
            <span>تابعنا على الفيسبوك<small>Follow us on Facebook</small></span>
          </a>
          <a class="hh-soc ig" href="${esc(D.brand.instagram)}" target="_blank" rel="noopener">
            <span class="ic">📷</span>
            <span>تابعنا على الانستجرام<small>Follow us on Instagram</small></span>
          </a>
          <a class="hh-soc wa" href="https://wa.me/${esc(D.brand.phoneIntl)}" target="_blank" rel="noopener">
            <span class="ic">${IC.chat}</span>
            <span>تواصل معانا واتساب أو اتصال<small>${esc(D.brand.phoneDisplay)}</small></span>
          </a>
        </div>
      </section>

      ${certsSection()}
      ${D.factory && D.factory.address ? `
      <section class="hh-sec">
        <h2>${esc(D.factory.title)}</h2>
        <div class="hh-factory">
          <span class="pin">${IC.pin}</span>
          <p class="addr">${esc(D.factory.address)}</p>
          ${D.factory.hours ? `<p class="hours">${esc(D.factory.hours)}</p>` : ""}
          ${D.factory.mapUrl ? `<a class="hh-cta" href="${esc(D.factory.mapUrl)}" target="_blank" rel="noopener">افتح الموقع على خرائط جوجل</a>` : ""}
        </div>
      </section>` : ""}
    </div>`;

  startSlider();
  lazyPosters();
  initExtras();
}

/* الفيديوهات: بوستر خفيف يتحمّل قرب الظهور، والفيديو نفسه عند الضغط بس */
function lazyPosters() {
  const vids = document.querySelectorAll(".hh-video video[data-poster]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          const v = e.target;
          if (!v.poster) v.poster = v.dataset.poster;
          io.unobserve(v);
        }
      });
    }, { rootMargin: "400px" });
    vids.forEach((v) => io.observe(v));
  } else {
    vids.forEach((v) => { v.poster = v.dataset.poster; });
  }
}

function playVideo(btn) {
  const v = btn.parentElement.querySelector("video");
  if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
  if (!v.getAttribute("src")) v.src = v.dataset.src;
  v.load();
  const pr = v.play();
  if (pr && pr.catch) pr.catch(() => {});
  btn.remove();
}

/* ---------- سلايدر البانرات ---------- */
let slideIdx = 0, slideTimer = null;

function ensureSlideBg(s) {
  if (s && s.dataset && s.dataset.bg && !s.style.backgroundImage) {
    s.style.backgroundImage = "url('" + s.dataset.bg + "')";
  }
}

function goSlide(i) {
  const slides = document.querySelectorAll(".hh-slide");
  const dots = document.querySelectorAll(".hh-dots button");
  if (!slides.length) return;
  slideIdx = (i + slides.length) % slides.length;
  ensureSlideBg(slides[slideIdx]);
  ensureSlideBg(slides[(slideIdx + 1) % slides.length]);
  slides.forEach((s, j) => s.classList.toggle("active", j === slideIdx));
  dots.forEach((d, j) => d.classList.toggle("on", j === slideIdx));
}

function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goSlide(slideIdx + 1), 4000);
}

/* ---------- صفحة المنتجات ---------- */
function featuredIds() {
  const f = D.featured && D.featured.items ? D.featured.items : [];
  return f.map((i) => (i.link || "").split("/").pop());
}
function prodCats(p) {
  const c = [];
  if (p.name.includes("سمك") || p.name.includes("سالمون") || p.name.includes("بربون")) c.push("fish");
  if (p.name.includes("جمبري")) c.push("shrimp");
  if (p.name.includes("كاليماري")) c.push("cal");
  if (featuredIds().includes(p.id)) c.push("feat");
  return c.join(" ");
}
function filterProducts(cat, btn) {
  document.querySelectorAll(".hh-filter button").forEach((b) => b.classList.toggle("on", b === btn));
  document.querySelectorAll("#shopGrid .hh-card").forEach((el) => { el.hidden = !(cat === "all" || (el.dataset.cats || "").split(" ").includes(cat)); });
}
function shareProduct(id) {
  const p = D.products.find((x) => x.id === id);
  if (!p) return;
  const url = location.href.split("#")[0] + "#/shop/" + id;
  window.open("https://wa.me/?text=" + encodeURIComponent(p.name + " من الحرمين\n" + url), "_blank", "noopener");
}
function productCards() {
  return D.products.filter((p) => p.available).map((p) => `
    <article class="hh-card" id="prod-${esc(p.id)}" data-cats="${prodCats(p)}">
      <a class="thumb" href="#/product/${esc(p.id)}">
        ${p.image ? `<img src="assets/products/${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" />` : `${IC.fish}<span class="soon">الصورة قريبًا</span>`}
      </a>
      <div class="body">
        <b><a class="hh-plink" href="#/product/${esc(p.id)}">${esc(p.name)}</a></b>
        ${p.desc ? `<span class="desc">${esc(p.desc)}</span>` : ""}
        ${p.weight || p.price > 0 ? `<div class="meta">
          ${p.weight ? `<span class="w">${esc(p.weight)}</span>` : `<span></span>`}
          ${p.price > 0 ? `<span class="p">${priceText(p.price)}</span>` : ""}
        </div>` : ""}
        ${p.tip ? `<div class="hh-tip">${esc(p.tip)}${p.recipe ? ` · <a href="#/recipe/${esc(p.recipe)}">الوصفة</a>` : ""}</div>` : ""}
        <button class="hh-add" id="add-${esc(p.id)}" onclick="addToCart('${esc(p.id)}')">أضف للسلة</button>
        <button class="hh-share" onclick="shareProduct('${esc(p.id)}')">شارك المنتج</button>
      </div>
    </article>`).join("");
}


/* ---------- صفحة المنتج ---------- */
function viewProduct(id) {
  const p = D.products.find((x) => x.id === id && x.available);
  if (!p) { location.hash = "#/shop"; return; }
  const facts = (p.facts || []).map((f) => `<div class="pd-row"><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join("");
  app.innerHTML = `
    <div class="wrap">
      <a class="pd-back" href="#/shop">&rarr; كل المنتجات</a>
      <article class="pd">
        <div class="pd-img">${p.image ? `<img src="assets/products/${esc(p.image)}" alt="${esc(p.name)}" />` : `${IC.fish}<span class="soon">الصورة قريبًا</span>`}</div>
        <h1 class="pd-name">${esc(p.name)}</h1>
        ${p.weight || p.price > 0 ? `<div class="pd-meta">
          ${p.price > 0 ? `<div class="pd-price"><small>السعر</small>${priceText(p.price)}</div>` : ""}
          ${p.weight ? `<div class="pd-weight"><small>الوزن</small>${esc(p.weight)}</div>` : ""}
        </div>` : ""}
        ${p.about ? `<p class="pd-about">${esc(p.about)}</p>` : ""}
        ${facts ? `<div class="pd-facts"><h3>بيانات من العبوة</h3>${facts}</div>` : ""}
        ${p.tip ? `<div class="hh-tip">${esc(p.tip)}${p.recipe ? ` · <a href="#/recipe/${esc(p.recipe)}">الوصفة</a>` : ""}</div>` : ""}
        <button class="hh-add" id="add-${esc(p.id)}" onclick="addToCart('${esc(p.id)}')">أضف للسلة</button>
        <button class="hh-share" onclick="shareProduct('${esc(p.id)}')">شارك المنتج</button>
      </article>
    </div>`;
}

function viewShop() {
  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>اطلب أونلاين منتجاتك</h2>
        <div class="hh-filter"><button class="on" onclick="filterProducts('all',this)">الكل</button><button onclick="filterProducts('fish',this)">سمك</button><button onclick="filterProducts('shrimp',this)">جمبري</button><button onclick="filterProducts('cal',this)">كاليماري</button><button onclick="filterProducts('feat',this)">مميز</button></div>
        <div class="hh-grid" id="shopGrid">${productCards()}</div>
        <p class="hh-hint">اختار منتجاتك وبعدين افتح السلة وسجّل طلبك — الطلب بيوصلنا واتساب مباشرة.</p>
      </section>
    </div>`;
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  const btn = document.getElementById("add-" + id);
  if (btn) {
    btn.classList.add("added");
    btn.textContent = "اتضاف للسلة ✓";
    setTimeout(() => { btn.classList.remove("added"); btn.textContent = "أضف للسلة"; }, 1200);
  }
}

/* ---------- صفحة السلة ---------- */
function viewCart() {
  const items = Object.entries(cart)
    .map(([id, q]) => ({ p: D.products.find((x) => x.id === id), q }))
    .filter((x) => x.p && x.q > 0);

  if (!items.length) {
    app.innerHTML = `
      <div class="wrap">
        <div class="hh-empty">
          <div class="big">${IC.cart}</div>
          <p>السلة فاضية لسه.</p>
          <p style="margin-top:14px"><a class="hh-cta" href="#/shop">اتصفح المنتجات</a></p>
        </div>
      </div>`;
    return;
  }

  const rows = items.map(({ p, q }) => `
    <div class="hh-citem">
      <div class="nm">
        <b>${esc(p.name)}</b>
        <span>${[p.weight, priceText(p.price)].filter(Boolean).join(" · ")}</span>
      </div>
      <div class="hh-qty">
        <button onclick="changeQty('${esc(p.id)}', 1)" aria-label="زيادة">+</button>
        <span class="q">${q}</span>
        <button onclick="changeQty('${esc(p.id)}', -1)" aria-label="تقليل">−</button>
      </div>
      <div class="pr">${p.price > 0 ? (p.price * q) + " ج.م" : "—"}</div>
    </div>`).join("");

  const total = cartPriceTotal();

  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>سلة المشتريات</h2>
        ${rows}
        ${total > 0 ? `<div class="hh-total"><span>الإجمالي</span><span>${total} ج.م</span></div>` : ""}

        <h2>بياناتك لتوصيل الطلب</h2>
        <p class="hh-hint" style="margin:0 0 16px;color:#33475c;font-size:13px;line-height:1.6">التوصيل خلال 48 ساعة، ومصاريف الشحن بتتحدد حسب المسافة وتبدأ من 30 جنيه.</p>
        <form class="hh-form" onsubmit="return false;">
          <div>
            <label for="fName">الاسم</label>
            <input id="fName" type="text" placeholder="اكتب اسمك" autocomplete="name" />
          </div>
          <div>
            <label for="fPhone">رقم الموبايل</label>
            <input id="fPhone" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel" />
          </div>
          <div>
            <label for="fAddr">العنوان بالتفصيل</label>
            <textarea id="fAddr" placeholder="المنطقة، الشارع، رقم العمارة والشقة"></textarea>
          </div>
        </form>

        <button class="hh-order" onclick="submitOrder()">${IC.chat} ابعت الطلب عبر واتساب</button>
        <p class="hh-hint">أول ما تضغط، هيتحوّل طلبك كاملًا (المنتجات + بياناتك) في رسالة واتساب لرقمنا ${esc(D.brand.phoneDisplay)} — دوس إرسال بس.</p>
      </section>
    </div>`;
}

function changeQty(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  viewCart();
}

function submitOrder() {
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const addr = document.getElementById("fAddr").value.trim();

  if (!name || !phone || !addr) {
    alert("لو سمحت اكتب الاسم ورقم الموبايل والعنوان قبل تسجيل الطلب 🙏");
    return;
  }

  const items = Object.entries(cart)
    .map(([id, q]) => ({ p: D.products.find((x) => x.id === id), q }))
    .filter((x) => x.p && x.q > 0);
  if (!items.length) return;

  const lines = [
    "🧾 طلب جديد من موقع الحرمين",
    "———————————",
    ...items.map(({ p, q }, i) =>
      `${i + 1}) ${p.name}${p.weight ? " (" + p.weight + ")" : ""} × ${q}${p.price > 0 ? " = " + p.price * q + " ج.م" : ""}`),
    "———————————",
    cartPriceTotal() > 0 ? `الإجمالي: ${cartPriceTotal()} ج.م` : "الأسعار تُؤكَّد عند التواصل",
    "",
    `👤 الاسم: ${name}`,
    `📱 الموبايل: ${phone}`,
    `📍 العنوان: ${addr}`,
  ];

  const url = "https://wa.me/" + D.brand.phoneIntl + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank", "noopener");
}

/* ---------- أماكن التوفر ---------- */
function viewLocations() {
  const groups = D.locationGroups.map((g) => `
    <a class="hh-group" href="#/locations/${esc(g.id)}">
      <span class="pin">${IC.pin}</span> ${esc(g.name)} <span class="arrow">‹</span>
    </a>`).join("");

  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>أماكن توفر منتجاتنا</h2>
        <p class="hh-hint" style="text-align:right;margin-bottom:12px">منتجات الحرمين متوفرة في الهايبرات والمحلات داخل الإسكندرية — اختار المجموعة الأقرب ليك:</p>
        <div class="hh-groups">${groups}</div>
      </section>
    </div>`;
}

function viewLocationGroup(id) {
  const g = D.locationGroups.find((x) => x.id === id);
  if (!g) return viewLocations();

  // تجميع المحلات تحت كل منطقة
  const byArea = [];
  g.stores.forEach((s) => {
    const last = byArea[byArea.length - 1];
    if (last && last.area === s.area) last.items.push(s);
    else byArea.push({ area: s.area, items: [s] });
  });
  const stores = byArea.map((grp) => `
    <h3 class="hh-area">${IC.pin} ${esc(grp.area)}</h3>
    ${grp.items.map((s) => `
    <div class="hh-store">
      <b>${esc(s.shop)}</b>
      <span class="addr">${esc(s.address)}</span>
    </div>`).join("")}`).join("");

  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>${esc(g.name)}</h2>
        ${stores}
        <p style="margin-top:10px"><a class="hh-cta" href="#/locations">‹ كل المجموعات</a></p>
      </section>
    </div>`;
}

/* ---------- الجملة ---------- */
function viewWholesale() {
  const w = D.wholesale;
  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>${esc(w.title)}</h2>
        <figure class="hh-whero">
          <img src="assets/${esc(w.image)}" alt="طلبات الجملة - الحرمين" loading="lazy" decoding="async" />
          <figcaption class="hh-whero-txt">
            <b>لطلبيات الجملة</b>
            <span>للاتصال وحجز طلبياتك</span>
            <a class="hh-wphone" href="tel:+${esc(D.brand.phoneIntl)}" dir="ltr">${esc(w.phoneDisplay)}</a>
          </figcaption>
        </figure>
        <p class="hh-hint" style="margin:12px 0">${esc(w.text)}</p>
        <p style="text-align:center"><a class="hh-cta" href="https://wa.me/${esc(D.brand.phoneIntl)}?text=${encodeURIComponent("استفسار عن طلبيات الجملة")}" target="_blank" rel="noopener">${IC.chat} كلمنا واتساب</a></p>
      </section>
    </div>`;
}

/* ---------- نبذة عن المصنع ---------- */
function certsSection() {
  const c = D.certs; if (!c || !c.items) return "";
  return `<section class="hh-sec hh-certs">
    <h2>${esc(c.title)}</h2>
    <div class="cert-grid">${c.items.map((i) => `<div class="cert${i.main ? " main" : ""}"><span class="ck">✓</span><b>${esc(i.name)}</b><small>${esc(i.sub)}</small>${i.num ? `<em dir="ltr">${esc(i.num)}</em>` : ""}</div>`).join("")}</div>
    ${c.note ? `<p class="cert-note">${esc(c.note)}</p>` : ""}
  </section>`;
}
function viewAbout() {
  const f = D.factory;
  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>${esc(f.aboutTitle || "نبذة عن المصنع")}</h2>
        <div class="hh-about">
          ${(f.about || []).map((t) => `<p>${esc(t)}</p>`).join("")}
        </div>
        ${certsSection()}
        <div class="hh-factory">
          <h3>${esc(f.title)}</h3>
          <p class="addr">${esc(f.address)}</p>
          ${f.hours ? `<p class="hours">${esc(f.hours)}</p>` : ""}
          ${f.mapUrl ? `<a class="hh-cta" href="${esc(f.mapUrl)}" target="_blank" rel="noopener">افتح الموقع على خرائط جوجل</a>` : ""}
        </div>
      </section>
    </div>`;
}

/* ---------- اتصل بنا ---------- */
function viewContact() {
  const b = D.brand;
  app.innerHTML = `
    <div class="wrap">
      <section class="hh-sec">
        <h2>اتصل بنا</h2>
        <div class="hh-contact">
          <a class="hh-crow" href="tel:+${esc(b.phoneIntl)}"><span>اتصال</span><b dir="ltr">${esc(b.phoneDisplay)}</b><i class="go">‹</i></a>
          <a class="hh-crow" href="https://wa.me/${esc(b.phoneIntl)}" target="_blank" rel="noopener"><span>واتساب</span><b dir="ltr">${esc(b.phoneDisplay)}</b><i class="go">‹</i></a>
          <a class="hh-crow" href="${esc(b.facebook)}" target="_blank" rel="noopener"><span>فيسبوك</span><b>صفحة الحرمين</b><i class="go">‹</i></a>
          <a class="hh-crow" href="${esc(b.instagram)}" target="_blank" rel="noopener"><span>انستجرام</span><b dir="ltr">@alharamain.sea.food</b><i class="go">‹</i></a>
        </div>
      </section>
    </div>`;
}

/* ---------- أقسام اختيارية (بتظهر لما enabled = true في data.js) ---------- */
function starsText(n) { return "★".repeat(n) + "☆".repeat(Math.max(0, 5 - n)); }

function homeParts() {
  const P = {};
  let h = "";
  const ba = D.beforeAfter;
  if (ba && ba.enabled && ba.beforeImage && ba.afterImage) {
    h += `<section class="hh-sec"><h2>${esc(ba.title)}</h2>
      <div class="hh-ba" id="hhBA" dir="ltr" style="--pos:50%">
        <img class="ba-img" src="assets/ba/${esc(ba.afterImage)}" alt="${esc(ba.afterLabel)}" loading="lazy" decoding="async" />
        <div class="ba-before"><img class="ba-img" src="assets/ba/${esc(ba.beforeImage)}" alt="${esc(ba.beforeLabel)}" loading="lazy" decoding="async" /></div>
        <span class="ba-tag ba-l">${esc(ba.beforeLabel)}</span><span class="ba-tag ba-r">${esc(ba.afterLabel)}</span>
        <div class="ba-line"><span class="ba-knob">&#8596;</span></div>
        <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="قارن قبل وبعد" />
      </div></section>`;
  }
  P.ba = h; h = "";
  const ft = D.featured;
  if (ft && ft.enabled && ft.items && ft.items.length) {
    h += `<section class="hh-sec"><h2>${esc(ft.title)}</h2>
      <div class="hh-feat">${ft.items.map(p => `
        <a class="hh-fcard" href="${esc(p.link || "#/shop")}"><img src="assets/${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="720" height="720" /><b>${esc(p.name)}</b></a>`).join("")}
      </div></section>`;
  }
  P.ft = h; h = "";
  const rv = D.reviews;
  if (rv && rv.enabled && rv.items && rv.items.length) {
    h += `<section class="hh-sec"><h2>${esc(rv.title)}</h2>
      <div class="hh-rev" id="hhRev">${rv.items.map((r, i) => `
        <figure class="hh-revcard${i === 0 ? " on" : ""}">
          <div class="stars" aria-label="${r.stars} من 5">${starsText(r.stars)}</div>
          <blockquote>${esc(r.text)}</blockquote>
          <figcaption><b>${esc(r.name)}</b><span>${esc(r.product)}</span></figcaption>
        </figure>`).join("")}
        <div class="hh-revdots">${rv.items.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
      </div></section>`;
  }
  P.rv = h; h = "";
  const rc = D.recipes;
  if (rc && rc.enabled && rc.items && rc.items.length) {
    h += `<section class="hh-sec"><h2>${esc(rc.title)}</h2>
      <div class="hh-rgrid">${rc.items.slice(0, 3).map(recipeCard).join("")}</div>
      <p style="text-align:center"><a class="hh-cta" href="#/recipes">كل الوصفات</a></p></section>`;
  }
  P.rc = todayRecipe() + h; h = "";
  const fq = D.faq;
  if (fq && fq.enabled && fq.items && fq.items.length) {
    h += `<section class="hh-sec"><h2>${esc(fq.title)}</h2><div class="hh-faq">${fq.items.map((f) => `
      <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div></section>`;
  }
  P.fq = h;
  return P;
}

function todayRecipe() {
  const rc = D.recipes;
  if (!(rc && rc.enabled && rc.items && rc.items.length)) return "";
  const day = Math.floor((Date.now() + 2 * 3600 * 1000) / 86400000);
  const r = rc.items[day % rc.items.length];
  return `<section class="hh-sec"><h2>وصفة اليوم</h2>
    <a class="hh-today" href="#/recipe/${esc(r.id)}"><b>${esc(r.title)}</b><span>${esc(r.intro || "")}</span><em>شوف الوصفة ‹</em></a></section>`;
}

function recipeCard(r) {
  return `<a class="hh-rcard" href="#/recipe/${esc(r.id)}"><b>${esc(r.title)}</b><span>${esc(r.intro)}</span><em>اقرأ الوصفة ‹</em></a>`;
}

function initExtras() {
  const ba = document.getElementById("hhBA");
  if (ba) {
    const rng = ba.querySelector(".ba-range");
    const set = () => ba.style.setProperty("--pos", rng.value + "%");
    rng.addEventListener("input", set); set();
  }
  const rv = document.getElementById("hhRev");
  if (rv) {
    const cards = rv.querySelectorAll(".hh-revcard"), dots = rv.querySelectorAll(".hh-revdots i");
    let i = 0;
    clearInterval(window.__revT);
    window.__revT = setInterval(() => {
      if (!document.getElementById("hhRev")) { clearInterval(window.__revT); return; }
      i = (i + 1) % cards.length;
      cards.forEach((c, j) => c.classList.toggle("on", j === i));
      dots.forEach((d, j) => d.classList.toggle("on", j === i));
    }, 5000);
  }
}

function viewRecipes() {
  const rc = D.recipes;
  app.innerHTML = `<div class="wrap"><section class="hh-sec"><h2>${esc(rc.title)}</h2>
    <div class="hh-rgrid">${rc.items.map(recipeCard).join("")}</div></section></div>`;
}

function viewRecipe(id) {
  const r = (D.recipes.items || []).find((x) => x.id === id);
  if (!r) { viewRecipes(); return; }
  app.innerHTML = `<div class="wrap"><article class="hh-sec hh-article">
    <h2>${esc(r.title)}</h2>
    <p class="intro">${esc(r.intro)}</p>
    <h3>المكونات</h3><ul>${r.ingredients.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <h3>الطريقة</h3><ol>${r.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
    <div class="tip"><b>نصيحة:</b> ${esc(r.tip)}</div>
    <p style="text-align:center"><a class="hh-cta" href="#/recipes">باقي الوصفات</a></p>
  </article></div>`;
}

/* ---------- القائمة الجانبية ---------- */
(function () {
  const items = [
    ["#/shop", "اطلب منتجاتك أونلاين"],
    ["#/locations", "أماكن توفر المنتجات"],
    ["#/wholesale", "لطلبات الجملة"],
    ["#/about", "نبذة عن المصنع"],
    ["#/contact", "اتصل بنا"],
  ];
  if (D.recipes && D.recipes.enabled) items.splice(4, 0, ["#/recipes", "وصفات مع الحرمين"]);
  const ov = document.createElement("div");
  ov.className = "hh-overlay";
  ov.hidden = true;
  const dr = document.createElement("nav");
  dr.className = "hh-drawer";
  dr.setAttribute("aria-label", "القائمة");
  dr.innerHTML = `<div class="hh-drawer-top"><b>القائمة</b><button id="menuClose" aria-label="إغلاق">✕</button></div>` +
    items.map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  document.body.appendChild(ov);
  document.body.appendChild(dr);
  const btn = document.getElementById("menuBtn");
  window.hhMenu = function (open) {
    dr.classList.toggle("open", open);
    ov.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  };
  btn.addEventListener("click", () => hhMenu(!dr.classList.contains("open")));
  ov.addEventListener("click", () => hhMenu(false));
  dr.addEventListener("click", (e) => { if (e.target.closest("a") || e.target.closest("#menuClose")) hhMenu(false); });
})();

/* ---------- الراوتر ---------- */
function route() {
  clearInterval(slideTimer);
  const h = location.hash || "#/";
  window.scrollTo(0, 0);

  if (h === "#/" || h === "#") viewHome();
  else if (h === "#/shop") viewShop();
  else if (h.startsWith("#/product/")) viewProduct(h.split("/")[2]);
  else if (h.startsWith("#/shop/")) viewProduct(h.split("/")[2]);
  else if (h === "#/cart") viewCart();
  else if (h === "#/locations") viewLocations();
  else if (h.startsWith("#/locations/")) viewLocationGroup(h.split("/")[2]);
  else if (h === "#/wholesale") viewWholesale();
  else if (h === "#/about") viewAbout();
  else if (h === "#/recipes" && D.recipes && D.recipes.enabled) viewRecipes();
  else if (h.startsWith("#/recipe/") && D.recipes && D.recipes.enabled) viewRecipe(h.split("/")[2]);
  else if (h === "#/contact") viewContact();
  else viewHome();

  const hb = document.getElementById("homeBtn");
  if (hb) hb.hidden = (h === "#/" || h === "#" || !/^#\/(shop|product|cart|locations|wholesale|about|contact|recipes|recipe)/.test(h));
  renderCartCount();
}

window.addEventListener("hashchange", route);
route();

/* تعبئة اسم البراند من البيانات */
document.getElementById("brandName").textContent = D.brand.nameAr;
document.getElementById("brandNameEn").textContent = D.brand.nameEn;
document.getElementById("footBrand").textContent = D.brand.nameAr + " — " + D.brand.nameEn;


/* زر واتساب العائم */
(function () {
  const b = document.createElement("a");
  b.className = "hh-wafab";
  b.href = "https://wa.me/" + D.brand.phoneIntl;
  b.target = "_blank"; b.rel = "noopener";
  b.setAttribute("aria-label", "اطلب دلوقتي على واتساب");
  b.innerHTML = IC.chat + "<span>اطلب دلوقتي</span>";
  document.body.appendChild(b);
})();

/* إخفاء الزر العائم وقت ما الأسئلة الشائعة على الشاشة (عشان مبيغطيش الكروت) */
(function () {
  const b = document.querySelector(".hh-wafab");
  if (!b) return;
  let raf = 0;
  function update() {
    raf = 0;
    const fq = document.querySelector(".hh-faq");
    let hide = false;
    if (fq) {
      const r = fq.getBoundingClientRect();
      hide = r.bottom > 0 && r.top < (window.innerHeight || 0) - 20;
    }
    b.classList.toggle("away", hide);
  }
  function ping() { if (!raf) raf = requestAnimationFrame(update); }
  window.addEventListener("scroll", ping, { passive: true });
  window.addEventListener("resize", ping);
  window.addEventListener("hashchange", function () { setTimeout(update, 100); });
  update();
})();

/* شريط السلة السفلي (موبايل) */
(function () {
  const b = document.createElement("a");
  b.className = "hh-cartbar";
  b.href = "#/cart";
  b.innerHTML = IC.cart + '<span>السلة</span><b id="cartBarCount">0</b>';
  document.body.appendChild(b);
})();

/* حركات خفيفة عند النزول */
function addWaves() {
  document.querySelectorAll("#app .hh-wave").forEach((w) => w.remove());
  if (!(location.hash === "" || location.hash === "#" || location.hash === "#/")) return;
  const secs = [...document.querySelectorAll("#app .wrap > .hh-sec")];
  secs.forEach((s, i) => { if (i > 0) { const w = document.createElement("div"); w.className = "hh-wave"; w.setAttribute("aria-hidden", "true"); s.parentNode.insertBefore(w, s); } });
}
function initReveal() {
  addWaves();
  const els = document.querySelectorAll("#app .hh-sec, #app .hh-box, #app .hh-actions");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  els.forEach((el) => { el.classList.add("rv"); io.observe(el); });
  setTimeout(() => els.forEach((el) => el.classList.add("in")), 2500);
}
window.addEventListener("hashchange", () => setTimeout(initReveal, 0));
initReveal();
