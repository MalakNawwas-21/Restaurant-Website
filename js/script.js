const menuItems = [
    // المقبلات (starters)
    { id: 1, name: "بروشيتا الترافل الفاخرة", category: "starters", price: 38, rating: 4.9, calories: "310 سعرة", prep: "12 د", badge: "مميز", featured: false, desc: "خبز ساوردو محمص مع طماطم كرزية متبلة، جبنة موزاريلا طازجة وزيت الكمأة الأسود.", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=700&q=80" },
    { id: 2, name: "روبيان ديناميت مقرمش", category: "starters", price: 48, rating: 4.9, calories: "440 سعرة", prep: "15 د", badge: "الأكثر طلباً", featured: true, desc: "روبيان طازج مقرمش مغطى بصوص الديناميت الحار الحلو مع رشة بصل أخضر وسمسم محمص.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80" },
    { id: 3, name: "حمص رويال باللحمة والصنوبر", category: "starters", price: 34, rating: 4.8, calories: "390 سعرة", prep: "10 د", badge: "كلاسيكي", featured: false, desc: "حمص كريمي مع لحم فيليه متبل وصنوبر محمص بالزبدة البلدية وزيت الزيتون البكر.", image: "https://images.unsplash.com/photo-1637949385162-e416fb15b2ce?auto=format&fit=crop&w=700&q=80" },
    { id: 4, name: "أصابع الموزاريلا الذهبية", category: "starters", price: 32, rating: 4.7, calories: "460 سعرة", prep: "10 د", badge: "", featured: false, desc: "جبنة موزاريلا إيطالية مغلفة بالبقسماط المتبل تقدم مع صوص المارينارا الدافئ.", image: "https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=700&q=80" },

    // السلطات (salads)
    { id: 5, name: "سلطة بوراتا ملكية", category: "salads", price: 46, rating: 4.9, calories: "340 سعرة", prep: "8 د", badge: "اختيار الشيف", featured: false, desc: "جبنة بوراتا إيطالية كريمية مع جرجير بري، تين طازج، جوز مكرمل وصوص البلسميك المعتق.", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=700&q=80" },
    { id: 6, name: "سلطة سيزر بالدجاج المشوي", category: "salads", price: 42, rating: 4.8, calories: "380 سعرة", prep: "10 د", badge: "", featured: false, desc: "خس روماني مقرمش مع صدور دجاج مشوية على الفحم، جبنة بارميزان وخبز محمص.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=700&q=80" },
    { id: 7, name: "سلطة كينوا بالأفوكادو والرمان", category: "salads", price: 40, rating: 4.8, calories: "290 سعرة", prep: "8 د", badge: "صحي", featured: false, desc: "كينوا ثلاثية الألوان مع أفوكادو طازج، حبات رمان وصوص الليمون بالعسل.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80" },

    // المشويات والستيك (grills)
    { id: 8, name: "ستيك ريب آي أنجوس", category: "grills", price: 118, rating: 5.0, calories: "760 سعرة", prep: "22 د", badge: "الأكثر طلباً", featured: true, desc: "شريحة لحم أنجوس فاخرة 300 غرام مشوية على الفحم مع صوص الفلفل الأسود وبطاطا مهروسة.", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=700&q=80" },
    { id: 9, name: "مشويات رويال المشكلة", category: "grills", price: 135, rating: 4.9, calories: "890 سعرة", prep: "25 د", badge: "للمشاركة", featured: false, desc: "تشكيلة فاخرة من كباب اللحم، الشيش طاووق، وريش الغنم تقدم مع خضار مشوية وخبز ساخن.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80" },
    { id: 10, name: "ريش غنم متبلة بالأعشاب", category: "grills", price: 110, rating: 4.9, calories: "680 سعرة", prep: "20 د", badge: "فاخر", featured: false, desc: "أضلاع غنم طرية متبلة بإكليل الجبل والثوم وزيت الزيتون ومشوية بإتقان.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" },
    { id: 11, name: "شيش طاووق بالزعفران والليمون", category: "grills", price: 68, rating: 4.8, calories: "510 سعرة", prep: "18 د", badge: "", featured: false, desc: "مكعبات صدور دجاج طرية متبلة باللبن والزعفران تقدم مع أرز بالزعفران وثومية.", image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=700&q=80" },

    // الأطباق الرئيسية (mains)
    { id: 12, name: "فيليه سلمون نرويجي مشوي", category: "mains", price: 96, rating: 4.9, calories: "540 سعرة", prep: "20 د", badge: "الأكثر طلباً", featured: true, desc: "سلمون طازج مشوي على الجلد مع صوص الزبدة والليمون والهليون المشوي.", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80" },
    { id: 13, name: "ستيك دجاج بصوص الفطر الكريمي", category: "mains", price: 65, rating: 4.8, calories: "620 سعرة", prep: "18 د", badge: "", featured: false, desc: "صدور دجاج مشوية مغطاة بصوص الفطر البري الكريمي تقدم مع بطاطا ودجز.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80" },
    { id: 14, name: "مقلوبة فاخرة بالمكسرات", category: "mains", price: 72, rating: 4.9, calories: "710 سعرة", prep: "20 د", badge: "تراثي فاخر", featured: false, desc: "أرز بسمتي معطر بالبهارات الخاصة مع باذنجان، لحم طري، لوز وصنوبر محمص.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80" },
    { id: 15, name: "ريزوتو الترافل والفطر البري", category: "mains", price: 74, rating: 4.8, calories: "580 سعرة", prep: "22 د", badge: "جديد", featured: false, desc: "أرز أربوريو إيطالي كريمي مطهو بمرق الخضار مع زيت الكمأة وجبنة البارميزان.", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=80" },

    // الباستا والبيتزا (pasta)
    { id: 16, name: "فيتوتشيني ألفريدو بالدجاج", category: "pasta", price: 58, rating: 4.9, calories: "690 سعرة", prep: "15 د", badge: "الأكثر طلباً", featured: false, desc: "باستا إيطالية بصوص الكريمة الغني وجبنة البارميزان مع شرائح الدجاج المشوي.", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=80" },
    { id: 17, name: "بيني أرابياتا الحارة", category: "pasta", price: 48, rating: 4.7, calories: "480 سعرة", prep: "14 د", badge: "حار", featured: false, desc: "مكرونة بيني مع صوص الطماطم الإيطالية الطازجة والفلفل الأحمر والثوم والريحان.", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80" },
    { id: 18, name: "بيتزا ترافل وفطر على الحطب", category: "pasta", price: 62, rating: 4.9, calories: "740 سعرة", prep: "16 د", badge: "اختيار الشيف", featured: false, desc: "عجينة رقيقة مخبوزة على الحطب مع موزاريلا طازجة، فطر مشوي وكريمة الكمأة.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80" },
    { id: 19, name: "بيتزا مارغريتا نابوليتانا", category: "pasta", price: 46, rating: 4.8, calories: "610 سعرة", prep: "14 د", badge: "", featured: false, desc: "صوص طماطم سان مارزانو مع جبنة موزاريلا بافالو وأوراق الريحان الطازج.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80" },

    // البرجر الفاخر (burgers)
    { id: 20, name: "برجر واغيو ترافل", category: "burgers", price: 68, rating: 4.9, calories: "820 سعرة", prep: "16 د", badge: "فاخر", featured: false, desc: "شريحة لحم واغيو مشوية مع جبنة شيدر معتقة، بصل مكرمل وصوص الترافل في خبز بريوش.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
    { id: 21, name: "كرسبي تشيكن لاونج برجر", category: "burgers", price: 52, rating: 4.8, calories: "740 سعرة", prep: "15 د", badge: "", featured: false, desc: "صدر دجاج مقرمش متبل مع سلطة كولسلو، مخلل وصوص الرانش المدخن.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80" },

    // الحلويات (desserts)
    { id: 22, name: "كيك الشوكولاتة الذائبة (لافا)", category: "desserts", price: 38, rating: 5.0, calories: "510 سعرة", prep: "12 د", badge: "الأكثر طلباً", featured: true, desc: "كيكة شوكولاتة بلجيكية دافئة محشوة بالغاناش الغني تقدم مع بوظة فانيليا.", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=700&q=80" },
    { id: 23, name: "تشيز كيك سان سيباستيان", category: "desserts", price: 40, rating: 4.9, calories: "480 سعرة", prep: "5 د", badge: "تريند", featured: false, desc: "تشيز كيك محروقة على الطريقة الإسبانية تقدم مع صوص الشوكولاتة البلجيكية الدافئ.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80" },
    { id: 24, name: "تيراميسو إيطالي كلاسيك", category: "desserts", price: 35, rating: 4.8, calories: "390 سعرة", prep: "5 د", badge: "", featured: false, desc: "طبقات بسكويت السافوياردي المنقوع بالإسبريسو مع كريمة الماسكاربوني والكاكاو.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80" },

    // المشروبات (drinks)
    { id: 25, name: "موهيتو باشن فروت ذهبي", category: "drinks", price: 26, rating: 4.9, calories: "160 سعرة", prep: "5 د", badge: "منعش", featured: false, desc: "مزيج منعش من الباشن فروت الطازج، أوراق النعناع، الليمون والمياه الغازية.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80" },
    { id: 26, name: "موهيتو فراولة ونعناع", category: "drinks", price: 24, rating: 4.8, calories: "150 سعرة", prep: "5 د", badge: "", featured: false, desc: "فراولة طبيعية مهروسة مع نعناع طازج وليمون بارد منعش.", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80" },
    { id: 27, name: "سبانش لاتيه مثلج", category: "drinks", price: 25, rating: 4.9, calories: "220 سعرة", prep: "6 د", badge: "مميز", featured: false, desc: "إسبريسو فاخر مع حليب طازج ولمسة من الحليب المكثف المحلى.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80" },
    { id: 28, name: "عصير مانجو وأناناس طازج", category: "drinks", price: 22, rating: 4.7, calories: "140 سعرة", prep: "5 د", badge: "طبيعي", featured: false, desc: "عصير استوائي طبيعي 100% بدون سكر مضاف.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80" }
];

let cart = JSON.parse(localStorage.getItem("royalLoungeCart") || "[]");
let activeCategory = "all";
let searchTerm = "";

const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const featuredGrid = document.getElementById("featuredGrid");
const menuGrid = document.getElementById("menuGrid");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuSearch = document.getElementById("menuSearch");
const clearSearch = document.getElementById("clearSearch");

const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDeliveryEl = document.getElementById("cartDelivery");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const whatsappOrderBtn = document.getElementById("whatsappOrderBtn");

const dishModal = document.getElementById("dishModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const reservationForm = document.getElementById("reservationForm");
const toastEl = document.getElementById("toast");

// Sticky Navbar & Mobile Menu
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Toast Notification
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// Update Category Counts
function updateCategoryCounts() {
    document.getElementById("count-all").textContent = menuItems.length;
    const cats = ["starters", "salads", "grills", "mains", "pasta", "burgers", "desserts", "drinks"];
    cats.forEach(cat => {
        const el = document.getElementById(`count-${cat}`);
        if (el) el.textContent = menuItems.filter(i => i.category === cat).length;
    });
}

// Card Template
function createCardHTML(item) {
    return `
        <div class="menu-card">
            <div class="card-img-wrap" onclick="openDishModal(${item.id})">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                ${item.badge ? `<span class="dish-badge">${item.badge}</span>` : ""}
                <span class="dish-rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
            </div>
            <div class="menu-card-body">
                <div class="menu-card-header">
                    <h3 onclick="openDishModal(${item.id})">${item.name}</h3>
                    <span class="price">${item.price} ₪</span>
                </div>
                <p>${item.desc}</p>
                <div class="card-meta">
                    <span><i class="fa-solid fa-fire-flame-curved"></i> ${item.calories}</span>
                    <span><i class="fa-regular fa-clock"></i> ${item.prep}</span>
                </div>
                <div class="card-actions">
                    <button class="btn btn-gold btn-block" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-plus"></i> أضف للسلة
                    </button>
                    <button class="btn-details" onclick="openDishModal(${item.id})" aria-label="التفاصيل">
                        <i class="fa-regular fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render Featured
function renderFeatured() {
    const featured = menuItems.filter(i => i.featured);
    featuredGrid.innerHTML = featured.map(createCardHTML).join("");
}

// Render Menu
function renderMenu() {
    const filtered = menuItems.filter(item => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchSearch = item.name.toLowerCase().includes(searchTerm) || item.desc.toLowerCase().includes(searchTerm);
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        menuGrid.innerHTML = "";
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
        menuGrid.innerHTML = filtered.map(createCardHTML).join("");
    }
}

// Filters
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        renderMenu();
    });
});

// Search
menuSearch.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    clearSearch.style.display = searchTerm ? "block" : "none";
    renderMenu();
});

clearSearch.addEventListener("click", () => {
    menuSearch.value = "";
    searchTerm = "";
    clearSearch.style.display = "none";
    renderMenu();
});

// Dish Modal
function openDishModal(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    modalBody.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="modal-dish-img">
        <div class="modal-dish-info">
            <h3>${item.name} <span class="gold-text" style="float:left;">${item.price} ₪</span></h3>
            <div class="modal-dish-meta">
                <span><i class="fa-solid fa-star"></i> ${item.rating}</span>
                <span><i class="fa-solid fa-fire-flame-curved"></i> ${item.calories}</span>
                <span><i class="fa-regular fa-clock"></i> وقت التحضير: ${item.prep}</span>
            </div>
            <p style="color:#d4d4d8; margin-bottom:22px;">${item.desc}</p>
            <button class="btn btn-gold btn-block btn-lg" onclick="addToCart(${item.id}); closeDishModal();">
                <i class="fa-solid fa-plus"></i> أضف للسلة — ${item.price} ₪
            </button>
        </div>
    `;
    dishModal.classList.add("active");
}

function closeDishModal() {
    dishModal.classList.remove("active");
}

closeModal.addEventListener("click", closeDishModal);
dishModal.addEventListener("click", (e) => {
    if (e.target === dishModal) closeDishModal();
});

// Cart Functions
function saveCart() {
    localStorage.setItem("royalLoungeCart", JSON.stringify(cart));
}

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`تمت إضافة "${item.name}" إلى السلة`);
}

function addOfferToCart() {
    const offerId = 999;
    const existing = cart.find(c => c.id === offerId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: offerId, name: "عرض صينية رويال الملكية للعائلة", price: 249, qty: 1 });
    }
    saveCart();
    updateCartUI();
    toggleCart(true);
    showToast("تمت إضافة العرض الملكي إلى السلة!");
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery = subtotal > 0 ? 10 : 0;
    const total = subtotal + delivery;

    cartCountEl.textContent = totalCount;
    cartSubtotalEl.textContent = `${subtotal} ₪`;
    cartDeliveryEl.textContent = `${delivery} ₪`;
    cartTotalEl.textContent = `${total} ₪`;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p class="empty-msg">سلتك فارغة حالياً.<br>أضف أشهى الأطباق من المنيو!</p>`;
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${item.price * item.qty} ₪</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join("");
}

function toggleCart(open) {
    cartSidebar.classList.toggle("active", open);
    cartOverlay.classList.toggle("active", open);
}

openCartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

clearCartBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    updateCartUI();
    showToast("تم إفراغ السلة");
});

whatsappOrderBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("أضف أصنافاً للسلة أولاً!");
        return;
    }
    const phone = "970590000000"; // استبدليه برقم المطعم
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const delivery = 10;
    const total = subtotal + delivery;
    const lines = cart.map(i => `• ${i.name} × ${i.qty} = ${i.price * i.qty} ₪`);
    const message = `مرحباً رويال لاونج، أود طلب الآتي:%0A${lines.join("%0A")}%0A%0Aالمجموع: ${subtotal} ₪%0Aالتوصيل: ${delivery} ₪%0Aالإجمالي النهائي: ${total} ₪`;
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});

// Reservation Form
reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName").value;
    showToast(`تم استلام طلب حجزك بنجاح يا ${name}!`);
    reservationForm.reset();
});

// Initialize
updateCategoryCounts();
renderFeatured();
renderMenu();
updateCartUI();




const resDateInput = document.getElementById("resDate");
if (resDateInput) {
    resDateInput.min = new Date().toISOString().split("T")[0];
}

reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName").value;
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    showToast(`تم استلام حجزك يا ${name} بتاريخ ${date} الساعة ${time}`);
    reservationForm.reset();
});