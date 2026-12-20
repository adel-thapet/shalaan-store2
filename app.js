/* =========================================================
   1. قاعدة بيانات المنتجات
   ========================================================= */
const productsData = [
  { id: 1, category: "cameras", catNameAr: "كاميرات مراقبة", catNameEn: "Surveillance Cameras", titleAr: "كاميرا مراقبة خارجية 5 ميجابكسل رؤية ليلية", titleEn: "5MP Outdoor Night Vision Security Camera", priceAr: "1,450 ج.م", priceEn: "1,450 EGP", image: "images/camera1.jpg", specsAr: [{ key: "الدقة", val: "5 ميجابكسل (Super HD)" }, { key: "الرؤية الليلية", val: "تصل إلى 40 متر" }], specsEn: [{ key: "Resolution", val: "5MP Super HD" }, { key: "Night Vision", val: "Up to 40m" }] },
  { id: 2, category: "alarms", catNameAr: "أجهزة إنذار", catNameEn: "Alarm Systems", titleAr: "نظام إنذار ذكي ضد السرقة والحريق", titleEn: "Smart Anti-Theft & Fire Alarm System", priceAr: "3,200 ج.م", priceEn: "3,200 EGP", image: "images/alarm1.jpg", specsAr: [{ key: "التنبيه", val: "اتصال فوري + تطبيق الهاتف" }], specsEn: [{ key: "Alerts", val: "Instant Call + Mobile App" }] },
  { id: 3, category: "satellite", catNameAr: "دش مركزي", catNameEn: "Central Satellite", titleAr: "سويتش دش مركزي 16 مخرج عالي الجودة", titleEn: "16-Output Central Satellite Multiswitch", priceAr: "2,800 ج.م", priceEn: "2,800 EGP", image: "images/satellite1.jpg", specsAr: [{ key: "عدد المخارج", val: "16 مخرج مستقل" }], specsEn: [{ key: "Outputs", val: "16 Independent Outputs" }] },
  { id: 4, category: "networks", catNameAr: "شبكات مركزية", catNameEn: "Central Networks", titleAr: "سويتش شبكات PoE 8 بورت جيجابت", titleEn: "8-Port Gigabit PoE Network Switch", priceAr: "2,100 ج.م", priceEn: "2,100 EGP", image: "images/network1.jpg", specsAr: [{ key: "السرعة", val: "1000 ميجابت (Gigabit)" }], specsEn: [{ key: "Speed", val: "1000 Mbps Gigabit" }] },
  { id: 5, category: "intercom", catNameAr: "إنتركم", catNameEn: "Intercom", titleAr: "إنتركم مرئي بشاشة 7 بوصة وفتح الباب", titleEn: "7-Inch Video Intercom with Door Unlock", priceAr: "3,500 ج.م", priceEn: "3,500 EGP", image: "images/intercom1.jpg", specsAr: [{ key: "الشاشة", val: "7 بوصة ملونة HD" }], specsEn: [{ key: "Display", val: "7-Inch Color HD" }] },
  { id: 6, category: "pbx", catNameAr: "سنترالات", catNameEn: "PBX Systems", titleAr: "سنترال داخلي للشركات والعيادات 8 خطوط", titleEn: "8-Extension Office PBX System", priceAr: "4,100 ج.م", priceEn: "4,100 EGP", image: "images/pbx1.jpg", specsAr: [{ key: "السعة", val: "3 خطوط خارجية و 8 داخلية" }], specsEn: [{ key: "Capacity", val: "3 CO Lines / 8 Extensions" }] },
  { id: 7, category: "attendance", catNameAr: "أجهزة حضور وانصراف", catNameEn: "Attendance Devices", titleAr: "جهاز حضور وانصراف بالبصمة والكارت", titleEn: "Biometric Fingerprint Attendance Machine", priceAr: "2,650 ج.م", priceEn: "2,650 EGP", image: "images/attendance1.jpg", specsAr: [{ key: "طرق التحقق", val: "بصمة + كارت + رقم سري" }], specsEn: [{ key: "Verification", val: "Fingerprint + Card + PIN" }] }
];

/* =========================================================
   2. بيانات سابقة الأعمال وآراء العملاء
   ========================================================= */
const portfolioData = [
  { image: "images/work1.jpg", titleAr: "تركيب منظومة كاميرات مراقبة لمصنع", titleEn: "Factory Surveillance System", descAr: "تغطية شاملة بـ 16 كاميرا 5 ميجابكسل", descEn: "16 5MP cameras linked to mobile" },
  { image: "images/work2.jpg", titleAr: "تأسيس شبكة مركزية ودش مركزي لبرج سكني", titleEn: "Central Satellite & Network Setup", descAr: "توزيع إشارة لـ 24 وحدة سكنية", descEn: "Signal distribution for 24 apartments" },
  { image: "images/work3.jpg", titleAr: "تركيب إنتركم مرئي وأجهزة بصمة لشركة", titleEn: "Video Intercom & Attendance Setup", descAr: "نظام تحكم في الأبواب ومتابعة الموظفين", descEn: "Access control and attendance tracking" }
];

const reviewsData = [
  { nameAr: "", nameEn: "", textAr: "دقة في المواعيد وتشطيب ممتاز للأسلاك والصورة واضحة جداً ليلاً ونهاراً.", textEn: "Very punctual, clean wiring, and crystal clear vision." },
  { nameAr: "", nameEn: "", textAr: "فريق هندسي محترف جداً وخدمة ما بعد البيع ممتازة.", textEn: "Very professional engineering team and great support." },
  { nameAr: "", nameEn: "", textAr: "أفضل مكان في مطوبس وكفر الشيخ لتنفيذ الدش المركزي والشبكات.", textEn: "Best place for central satellite and networks." }
];

/* =========================================================
   3. إعدادات اللغة والوضع الليلي
   ========================================================= */
let currentLang = localStorage.getItem("lang") || "ar";
let activeCategory = "all";
const whatsappNumber = "201004198122";
const fallbackImg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://w3.org" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#0f1f3d"/><rect x="15" y="15" width="570" height="370" fill="none" stroke="#f5b921" stroke-width="3" rx="12"/><text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#f5b921" font-family="Tahoma, sans-serif" font-size="26" font-weight="bold">شعلان للأنظمة الأمنية</text><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="16">Shaalan Security Systems</text></svg>');
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  localStorage.setItem("theme", document.body.classList.contains("light-mode") ? "light" : "dark");
}

function toggleLanguage() {
  currentLang = currentLang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", currentLang);
  location.reload();
}

document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
document.documentElement.lang = currentLang;

/* =========================================================
   4. التنقل بين الرئيسية وتفاصيل المنتج ونموذج الحجز
   ========================================================= */
function showHomeView() {
  document.getElementById("homeView").style.display = "block";
  document.getElementById("detailsView").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProductDetails(productId) {
  const product = productsData.find(p => p.id === productId);
  if (!product) return;
  document.getElementById("homeView").style.display = "none";
  document.getElementById("detailsView").style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });

  const isAr = currentLang === "ar";
  const title = isAr ? product.titleAr : product.titleEn;
  const price = isAr ? product.priceAr : product.priceEn;
  const specs = isAr ? product.specsAr : product.specsEn;
  let specsRows = specs.map(s => "<tr><td><strong>" + s.key + "</strong></td><td>" + s.val + "</td></tr>").join("");

  document.getElementById("productDetailsContainer").innerHTML =
    '<div class="details-box">' +
      '<div><img src="' + product.image + '" alt="' + title + '" onerror="this.src=\'' + fallbackImg + '\'"></div>' +
      '<div>' +
        '<span class="product-cat-badge">' + (isAr ? product.catNameAr : product.catNameEn) + '</span>' +
        '<h2 style="margin: 10px 0;">' + title + '</h2>' +
        '<div class="product-price" style="font-size: 1.5rem;">' + price + '</div>' +
        '<h4 style="margin-top: 20px; color: var(--accent-gold);">' + (isAr ? "المواصفات الفنية:" : "Technical Specifications:") + '</h4>' +
        '<table class="specs-table">' + specsRows + '</table>' +
        '<form class="booking-form" onsubmit="submitOrderToWhatsApp(event, \'' + product.titleAr + '\', \'' + product.priceAr + '\')">' +
          '<h4>' + (isAr ? "إتمام الطلب أو حجز موعد تركيب:" : "Complete Order or Book Installation:") + '</h4>' +
          '<div class="form-group"><label>' + (isAr ? "نوع الطلب" : "Order Type") + '</label><select id="orderType" class="form-control"><option value="شراء + تركيب">' + (isAr ? "شراء + توريد وتركيب" : "Buy + Installation") + '</option><option value="شراء فقط">' + (isAr ? "شراء المنتج فقط" : "Buy Product Only") + '</option></select></div>' +
          '<div class="form-group"><label>' + (isAr ? "الاسم بالكامل *" : "Full Name *") + '</label><input type="text" id="custName" class="form-control" required></div>' +
          '<div class="form-group"><label>' + (isAr ? "رقم الهاتف *" : "Phone Number *") + '</label><input type="tel" id="custPhone" class="form-control" required></div>' +
          '<div class="form-group"><label>' + (isAr ? "العنوان *" : "Address *") + '</label><input type="text" id="custAddress" class="form-control" required></div>' +
          '<button type="submit" class="btn-primary" style="width: 100%; padding: 12px; margin-top: 10px;">' + (isAr ? "📲 إرسال الطلب عبر واتساب" : "📲 Send Order via WhatsApp") + '</button>' +
        '</form>' +
      '</div>' +
    '</div>';
}

function submitOrderToWhatsApp(event, productTitle, productPrice) {
  event.preventDefault();
  const msg = "طلب جديد من موقع شعلان للأنظمة الأمنية\nالمنتج: " + productTitle + "\nالسعر: " + productPrice + "\nالنوع: " + document.getElementById("orderType").value + "\nالاسم: " + document.getElementById("custName").value + "\nالهاتف: " + document.getElementById("custPhone").value + "\nالعنوان: " + document.getElementById("custAddress").value;
  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(msg), "_blank");
}

/* =========================================================
   5. عرض المنتجات والبحث وسابقة الأعمال والآراء
   ========================================================= */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const isAr = currentLang === "ar";
  grid.innerHTML = "";

  const filtered = productsData.filter(p => (activeCategory === "all" || p.category === activeCategory) && (p.titleAr.toLowerCase().includes(query) || p.titleEn.toLowerCase().includes(query)));
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-results">' + (isAr ? "لا توجد منتجات مطابقة لبحثك" : "No matching products") + '</div>';
    return;
  }

  filtered.forEach(p => {
    const title = isAr ? p.titleAr : p.titleEn;
    grid.innerHTML +=
      '<div class="product-card">' +
        '<img src="' + p.image + '" alt="' + title + '" class="product-img" onerror="this.src=\'' + fallbackImg + '\'">' +
        '<div class="product-body">' +
          '<span class="product-cat-badge">' + (isAr ? p.catNameAr : p.catNameEn) + '</span>' +
          '<h3 class="product-title">' + title + '</h3>' +
          '<div class="product-price">' + (isAr ? p.priceAr : p.priceEn) + '</div>' +
          '<div class="card-actions">' +
            '<button type="button" onclick="openProductDetails(' + p.id + ')" class="btn-outline">' + (isAr ? "المواصفات والحجز" : "Specs & Book") + '</button>' +
            '<a href="https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(title) + '" target="_blank" class="btn-primary">' + (isAr ? "طلب سريع" : "Order") + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  });
}

function renderPortfolioAndReviews() {
  const isAr = currentLang === "ar";
  document.getElementById("portfolioGrid").innerHTML = portfolioData.map(item =>
    '<div class="portfolio-card"><img src="' + item.image + '" onerror="this.src=\'' + fallbackImg + '\'"><div class="portfolio-overlay"><h4>' + (isAr ? item.titleAr : item.titleEn) + '</h4><p>' + (isAr ? item.descAr : item.descEn) + '</p></div></div>'
  ).join("");

  document.getElementById("reviewsGrid").innerHTML = reviewsData.map(rev =>
    '<div class="review-card"><div class="review-stars">★★★★★</div><p class="review-text">"' + (isAr ? rev.textAr : rev.textEn) + '"</p><div class="review-author">— ' + (isAr ? rev.nameAr : rev.nameEn) + '</div></div>'
  ).join("");
}

function handleSearch() { renderProducts(); }
function filterCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}
// واتس اب العائم

renderProducts();
renderPortfolioAndReviews();
const welcomeMsg = "مرحباً بكم في شعلان للأنظمة الأمنية، أرغب في الاستفسار عن خدماتكم";
document.getElementById("floatingWhatsapp").href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(welcomeMsg);
/* =========================================================
   6. ترجمة باقي عناصر الصفحة بالكامل عند التبديل للإنجليزية
   ========================================================= */
function applyFullPageTranslation() {
  if (currentLang !== "en") return;

  // 1. ترجمة الشريط العلوي (Header)
  document.querySelector(".logo h1").textContent = "Shaalan Security Systems";
  document.querySelector(".logo span").textContent = "Central Satellite & Networks";
  const navBtns = document.querySelectorAll(".nav-controls .btn-control");
  if (navBtns[0]) navBtns[0].textContent = "🏠 Home";
  if (navBtns[1]) navBtns[1].textContent = "🌓 Theme";

  // 2. ترجمة البانر الترحيبي (Hero)
  document.querySelector(".hero h2").textContent = "Shaalan Security Systems, Central Satellite & Networks";
  document.querySelector(".hero p").textContent = "Supply, installation, and maintenance of surveillance cameras, security systems, central satellite, and networks with the highest quality standards.";
  document.querySelector(".hero .btn-primary").textContent = "Browse Products & Categories";

  // 3. ترجمة عنوان المنتجات وشريط البحث وأزرار الأقسام السبعة
  document.getElementById("sectionHeading").textContent = "Products & Services Categories";
  document.getElementById("searchInput").placeholder = "🔍 Search cameras, alarms, switches, intercom...";
  
  const catNamesEn = [
    "All", 
    "Surveillance Cameras", 
    "Alarm Systems", 
    "Central Satellite", 
    "Central Networks", 
    "Intercom", 
    "PBX Systems", 
    "Attendance Devices"
  ];
  document.querySelectorAll(".category-tabs .cat-btn").forEach((btn, index) => {
    if (catNamesEn[index]) btn.textContent = catNamesEn[index];
  });

  // 4. ترجمة سابقة الأعمال وآراء العملاء
  const portHead = document.getElementById("portfolioHeading");
  const portSub = document.getElementById("portfolioSub");
  const revHead = document.getElementById("reviewsHeading");
  if (portHead) portHead.textContent = "Our Recent Projects";
  if (portSub) portSub.textContent = "Real installations of CCTV, networks, and central satellite by our engineers";
  if (revHead) revHead.textContent = "Client Testimonials";

  // 5. ترجمة زر العودة في صفحة التفاصيل
  const backBtn = document.querySelector("#detailsView .btn-outline");
  if (backBtn) backBtn.textContent = "🔙 Back to Products";

  // 6. ترجمة التذييل (Footer) والخريطة
  const footerCols = document.querySelectorAll(".footer-col");
  if (footerCols.length >= 3) {
    footerCols[0].querySelector("h4").textContent = "👨‍💻 Engineering Management";
    const engList = footerCols[0].querySelectorAll("li");
    if (engList[0]) engList[0].textContent = "Eng. Ahmed Ibrahim Shaalan";
    if (engList[1]) engList[1].textContent = "Eng. Hossam Thabet";
    if (engList[2]) engList[2].textContent = "Eng. Ibrahim Ibrahim Shaalan";

    footerCols[1].querySelector("h4").textContent = "📍 Address & Location";
    const addr = footerCols[1].querySelector(".footer-address");
    if (addr) addr.textContent = "Kafr El-Sheikh - Motobas - Next to Dr. Gamal Badawy Pharmacy";
    const mapStrong = footerCols[1].querySelector(".map-info strong");
    const mapSpan = footerCols[1].querySelector(".map-info span");
    if (mapStrong) mapStrong.textContent = "Our Location on Map";
    if (mapSpan) mapSpan.textContent = "Click to open directions via Google Maps ↗️";

    footerCols[2].querySelector("h4").textContent = "📞 Contact Us Directly";
    const contacts = footerCols[2].querySelectorAll(".contact-item");
    if (contacts[0]) contacts[0].textContent = "📱 Call / WhatsApp: 01004198122";
    if (contacts[1]) contacts[1].textContent = "☎️ Direct Call: 01004203241";
  }

  const footerBottom = document.querySelector(".footer-bottom p");
  if (footerBottom) footerBottom.textContent = "© 2026 Shaalan Security Systems, Central Satellite & Networks - All Rights Reserved";

  // 7. ترجمة زر الواتساب العائم
  const floatText = document.getElementById("floatWaText");
  if (floatText) floatText.textContent = "💬 WhatsApp Us";
}

// تشغيل الترجمة الشاملة فوراً
applyFullPageTranslation();