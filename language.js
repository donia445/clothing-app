let currentLang = "ar";

function changeLanguage() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    applyLang();
}

function applyLang() {
    const langObj = currentLang === "ar" ? window.lang_ar : window.lang_en;

    document.getElementById("nav-home").innerText = langObj.home;
    document.getElementById("nav-products").innerText = langObj.products;
    document.getElementById("nav-offers").innerText = langObj.offers;
    document.getElementById("nav-contact").innerText = langObj.contact;

    document.getElementById("title").innerText = langObj.title;
    document.getElementById("latest").innerText = langObj.latest;
    document.getElementById("rights").innerText = langObj.rights;

    document.getElementById("item1-name").innerText = langObj.item1_name;
    document.getElementById("item1-price").innerText = langObj.item1_price;

    document.getElementById("item2-name").innerText = langObj.item2_name;
    document.getElementById("item2-price").innerText = langObj.item2_price;

    document.getElementById("close-btn").innerText = langObj.close;

    // RTL – LTR switching
    document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
}
