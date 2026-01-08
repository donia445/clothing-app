/* global script for all pages: language toggle, small actions */

const TEXTS = {
  home:{
    ar:{
      brand:"متجر الملابس",
      latest:"أحدث الملابس",
      shopBy:"تسوق حسب الفئات",
      footer:"جميع الحقوق محفوظة © 2025",
      cat_women:"حريمي",
      cat_men:"رجالي",
      cat_kids:"أطفال",
      cat_access:"اكسسوارات",
    },
    en:{
      brand:"Clothing Store",
      latest:"Latest Clothes",
      shopBy:"Shop by categories",
      footer:"All rights reserved © 2025",
      cat_women:"Women",
      cat_men:"Men",
      cat_kids:"Kids",
      cat_access:"Accessories",
    }
  },
  products:{
    ar:{title:"المنتجات"},
    en:{title:"Products"}
  },
  productDetails:{
    ar:{title:"تفاصيل المنتج", addToCart:"اضافة للسلة", descLabel:"وصف المنتج"},
    en:{title:"Product Details", addToCart:"Add to cart", descLabel:"Description"}
  },
  cart:{
    ar:{title:"سلة التسوق", checkout:"الدفع الآن", empty:"السلة فارغة"},
    en:{title:"Cart", checkout:"Checkout", empty:"Cart is empty"}
  },
  offers:{
    ar:{title:"العروض"},
    en:{title:"Offers"}
  },
  profile:{
    ar:{title:"حسابي", login:"دخول", signup:"تسجيل"},
    en:{title:"Profile", login:"Login", signup:"Sign up"}
  },
  contact:{
    ar:{title:"اتصل بنا"},
    en:{title:"Contact Us"}
  },
  search:{
    ar:{placeholder:"ابحث عن منتج"},
    en:{placeholder:"Search for product"}
  },
  favorites:{
    ar:{title:"المفضلة", empty:"لا توجد منتجات في المفضلة بعد."},
    en:{title:"Favorites", empty:"No favorite products yet."}
  },
  orders:{
    ar:{title:"الطلبات", empty:"لا توجد طلبات حالياً."},
    en:{title:"Orders", empty:"No orders yet."}
  },
  branches:{
    ar:{title:"الفروع"},
    en:{title:"Branches"}
  }
};

let currentLang = localStorage.getItem('siteLang') || 'ar';

function setLangButtonText(btn){
  if(!btn) return;
  btn.innerText = currentLang === 'ar' ? 'EN' : 'AR';
}

function updateCommonTexts(){
  // header brand and nav (common labels)
  const brand = document.querySelector('.brand');
  const footerP = document.querySelector('footer p');
  if(brand) brand.innerText = (currentLang === 'ar' ? TEXTS.home.ar.brand : TEXTS.home.en.brand);
  if(footerP) footerP.innerText = (currentLang === 'ar' ? TEXTS.home.ar.footer : TEXTS.home.en.footer);

  // update nav links text if they have data-key
  document.querySelectorAll('[data-key]').forEach(el=>{
    const key = el.getAttribute('data-key'); // like nav.home etc
    // simple mapping for header nav common items
    if(key === 'nav.home') el.innerText = currentLang === 'ar' ? 'الرئيسية' : 'Home';
    if(key === 'nav.products') el.innerText = currentLang === 'ar' ? 'المنتجات' : 'Products';
    if(key === 'nav.offers') el.innerText = currentLang === 'ar' ? 'العروض' : 'Offers';
    if(key === 'nav.cart') el.innerText = currentLang === 'ar' ? 'السلة' : 'Cart';
    if(key === 'nav.profile') el.innerText = currentLang === 'ar' ? 'حسابي' : 'Profile';
    if(key === 'nav.contact') el.innerText = currentLang === 'ar' ? 'اتصل بنا' : 'Contact';
  });
}

function updatePageTexts(){
  const page = document.body.getAttribute('data-page') || 'home';
  // handle different pages
  if(page === 'home'){
    const latest = document.querySelector('.latest-title');
    const shopBy = document.querySelector('.shopby-title');
    if(latest) latest.innerText = currentLang === 'ar' ? TEXTS.home.ar.latest : TEXTS.home.en.latest;
    if(shopBy) shopBy.innerText = currentLang === 'ar' ? TEXTS.home.ar.shopBy : TEXTS.home.en.shopBy;
    // categories names (if present)
    const cats = document.querySelectorAll('.cat-name');
    if(cats && cats.length>=4){
      const t = currentLang === 'ar' ? TEXTS.home.ar : TEXTS.home.en;
      cats[0].innerText = t.cat_women;
      cats[1].innerText = t.cat_men;
      cats[2].innerText = t.cat_kids;
      cats[3].innerText = t.cat_access;
    }
  }
  if(page === 'products'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.products.ar.title : TEXTS.products.en.title;
  }
  if(page === 'product-details'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.productDetails.ar.title : TEXTS.productDetails.en.title;
    const addBtn = document.querySelector('#addToCartBtn');
    if(addBtn) addBtn.innerText = currentLang === 'ar' ? TEXTS.productDetails.ar.addToCart : TEXTS.productDetails.en.addToCart;
    const descLabel = document.querySelector('.desc-label');
    if(descLabel) descLabel.innerText = currentLang === 'ar' ? TEXTS.productDetails.ar.descLabel : TEXTS.productDetails.en.descLabel;
  }
  if(page === 'cart'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.cart.ar.title : TEXTS.cart.en.title;
    const checkout = document.querySelector('#checkoutBtn');
    if(checkout) checkout.innerText = currentLang === 'ar' ? TEXTS.cart.ar.checkout : TEXTS.cart.en.checkout;
  }
  if(page === 'offers'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.offers.ar.title : TEXTS.offers.en.title;
  }
  if(page === 'profile'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.profile.ar.title : TEXTS.profile.en.title;
    const loginBtn = document.querySelector('#loginBtn');
    const signupBtn = document.querySelector('#signupBtn');
    if(loginBtn) loginBtn.innerText = currentLang === 'ar' ? TEXTS.profile.ar.login : TEXTS.profile.en.login;
    if(signupBtn) signupBtn.innerText = currentLang === 'ar' ? TEXTS.profile.ar.signup : TEXTS.profile.en.signup;
  }
  if(page === 'contact'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.contact.ar.title : TEXTS.contact.en.title;
  }
  if(page === 'search'){
    const input = document.getElementById('searchInput');
    if(input) input.placeholder = currentLang === 'ar' ? TEXTS.search.ar.placeholder : TEXTS.search.en.placeholder;
  }
  if(page === 'favorites'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.favorites.ar.title : TEXTS.favorites.en.title;
    const empty = document.querySelector('.empty-text');
    if(empty) empty.innerText = currentLang === 'ar' ? TEXTS.favorites.ar.empty : TEXTS.favorites.en.empty;
  }
  if(page === 'orders'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.orders.ar.title : TEXTS.orders.en.title;
    const empty = document.querySelector('.empty-text');
    if(empty) empty.innerText = currentLang === 'ar' ? TEXTS.orders.ar.empty : TEXTS.orders.en.empty;
  }
  if(page === 'branches'){
    const title = document.querySelector('.page-title');
    if(title) title.innerText = currentLang === 'ar' ? TEXTS.branches.ar.title : TEXTS.branches.en.title;
  }

  updateCommonTexts();
}

function toggleLang(){
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('siteLang', currentLang);
  const btn = document.getElementById('langToggle');
  setLangButtonText(btn);
  updatePageTexts();
}

document.addEventListener('DOMContentLoaded', ()=>{
  // set lang button text
  const btn = document.getElementById('langToggle');
  setLangButtonText(btn);
  if(btn) btn.addEventListener('click', toggleLang);

  // initial render
  updatePageTexts();

  // product detail simple actions
  window.showDetail = function(name, price, img){
    const detail = document.getElementById('product-detail');
    if(!detail) return;
    document.getElementById('detail-name').innerText = name;
    document.getElementById('detail-price').innerText = price;
    document.getElementById('detail-img').src = img;
    detail.style.display = 'block';
  };
  window.closeDetail = function(){
    const detail = document.getElementById('product-detail');
    if(detail) detail.style.display = 'none';
  };

  window.addToCart = function(){
    alert(currentLang === 'ar' ? 'تمت إضافة المنتج إلى السلة' : 'Product added to cart');
    // real app would update cart state here
  };

  window.goToCheckout = function(){
    alert(currentLang === 'ar' ? 'جاري الانتقال لصفحة الدفع' : 'Going to checkout');
    // window.location.href = 'checkout.html';
  };

  // simple search
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if(searchInput && searchResults){
    searchInput.addEventListener('input', function(){
      const q = searchInput.value.trim();
      searchResults.innerHTML = q ? `<p>${currentLang==='ar' ? 'عرض النتائج لـ: ' : 'Results for: '}${q}</p>` : '';
    });
  }
});
// ======== إضافة المنتجات مع الخصم والفئات ========
const PRODUCTS = [
  {name_ar:"تيشيرت وردي", name_en:"Pink T-Shirt", price:100, discount:20, stock:10, category:"women", img:"images/product1.jpg"},
  {name_ar:"قميص أزرق", name_en:"Blue Shirt", price:150, discount:0, stock:5, category:"men", img:"images/product2.jpg"},
  {name_ar:"فستان حريمي", name_en:"Women's Dress", price:499, discount:50, stock:3, category:"women", img:"images/product2.jpg"},
  {name_ar:"بنطلون أطفال", name_en:"Kids Pants", price:199, discount:0, stock:7, category:"kids", img:"images/product3.jpg"},
  {name_ar:"اكسسوار", name_en:"Accessory", price:99, discount:10, stock:15, category:"accessories", img:"images/product4.jpg"}
];

function renderProducts(filterCategory=null){
  const grid = document.querySelector('.products-grid');
  if(!grid) return;
  grid.innerHTML = '';
  const filtered = filterCategory ? PRODUCTS.filter(p=>p.category===filterCategory) : PRODUCTS;
  filtered.forEach(p=>{
    const finalPrice = p.discount ? p.price - p.discount : p.price;
    const discountHTML = p.discount ? `<p class="price-old">${p.price} جنيه</p>` : '';
    const stockHTML = `<p class="stock">${p.stock} متوفر</p>`;
    const name = currentLang==='ar'?p.name_ar:p.name_en;
    const priceText = `${finalPrice} جنيه`;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="">
      <h3>${name}</h3>
      ${discountHTML}
      <p>${priceText}</p>
      ${stockHTML}
      <button class="btn" onclick="showDetail('${name}','${priceText}','${p.img}')">${currentLang==='ar'?'تفاصيل':'Details'}</button>
    `;
    grid.appendChild(card);
  });
}

// ======== ربط الفئات مع الضغط على الصور ========
document.querySelectorAll('.cat-card').forEach(cat=>{
  cat.addEventListener('click', ()=>{
    const name = cat.querySelector('.cat-name').innerText.toLowerCase();
    let category=null;
    if(['حريمي','women','النساء'].includes(name)) category='women';
    if(['رجالي','men','الرجال'].includes(name)) category='men';
    if(['أطفال','kids','الأطفال'].includes(name)) category='kids';
    if(['اكسسوارات','accessories'].includes(name)) category='accessories';
    renderProducts(category);
  });
});
