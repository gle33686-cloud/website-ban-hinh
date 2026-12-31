
const products = [
    {
        name:"Cha Eun Woo 01",
        image:"images/chaeunwo.jpg",
        price:"150.000đ",
        description:"Korean Actor & Singer - Beautiful Collection"
    },
    {
        name:"Cha Eun Woo 02",
        image:"images/OIP (1).webp",
        price:"160.000đ",
        description:"Beautiful Collection"
    },
    {
        name:"Cha Eun Woo 03",
        image:"images/OIP (2).webp",
        price:"170.000đ",
        description:"Pink Collection"
    },
    {
        name:"Cha Eun Woo 04",
        image:"images/download.webp",
        price:"150.000đ",
        description:"Fashion Collection"
    },
    {
        name:"Cha Eun Woo 05",
        image:"images/woo.webp",
        price:"180.000đ",
        description:"Basketball Collection"
    },
    {
        name:"Cha Eun Woo 06",
        image:"images/chawo.webp",
        price:"160.000đ",
        description:"Elegant Collection"
    },
    {
        name:"Cha Eun Woo 07",
        image:"images/OIP (3).webp",
        price:"150.000đ",
        description:"Portrait Collection"
    },
    {
        name:"Cha Eun Woo 08",
        image:"images/chaun.webp",
        price:"190.000đ",
        description:"Special Collection"
    },
    {
        name:"Cha Eun Woo 09",
        image:"images/chacha.jpg",
        price:"200.000đ",
        description:"Premium Collection"
    },
    {
        name:"Cha Eun Woo 10",
        image:"images/chaeunwo.jpg",
        price:"150.000đ",
        description:"Lovely Collection"
    },
    {
        name:"Cha Eun Woo 11",
        image:"images/OIP (1).webp",
        price:"180.000đ",
        description:"Classic Collection"
    },
    {
        name:"Cha Eun Woo 12",
        image:"images/OIP (2).webp",
        price:"220.000đ",
        description:"Limited Collection"
    }
];

let selectedProduct = null;


// HIỂN THỊ CHI TIẾT SẢN PHẨM
function showProduct(index) {
    const url = new URL(window.location.href);
    url.searchParams.set("product", index);
    window.location.href = url.toString();
}


// QUAY LẠI TRANG CHỦ
function goHome() {
    const url = new URL(window.location.href);
    url.searchParams.delete("product");
    window.location.href = url.toString();
}


// MUA SẢN PHẨM
function buyProduct() {
    if (!selectedProduct) return;

    document.getElementById("confirmProduct").innerText =
        selectedProduct.name + " - " + selectedProduct.price;

    const confirmModal = new bootstrap.Modal(
        document.getElementById("confirmModal")
    );

    confirmModal.show();
}


// XÁC NHẬN ĐẶT HÀNG
function confirmOrder() {
    const confirmModal = bootstrap.Modal.getInstance(
        document.getElementById("confirmModal")
    );

    if (confirmModal) confirmModal.hide();

    alert("OK! Bạn đã đặt hàng thành công. Cảm ơn bạn!");
}


// LỌC SẢN PHẨM
function filterProducts(category, button) {
    const items = document.querySelectorAll(".product-item");

    items.forEach(function(item) {
        if (category === "all" ||
            item.dataset.category === category) {

            item.style.display = "";

        } else {

            item.style.display = "none";

        }
    });

    document.querySelectorAll(".btn-filter").forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


// KHỞI TẠO TRANG CHI TIẾT
(function initDetailPage() {

    const params = new URLSearchParams(window.location.search);
    const index = Number(params.get("product"));

    if (params.has("product") &&
        !Number.isNaN(index) &&
        products[index]) {

        selectedProduct = products[index];

        document.getElementById("homePage").style.display = "none";
        document.getElementById("detailPage").style.display = "block";

        document.getElementById("detailImage").src =
            selectedProduct.image;

        document.getElementById("detailImage").alt =
            selectedProduct.name;

        document.getElementById("detailName").innerText =
            selectedProduct.name;

        document.getElementById("detailDescription").innerText =
            selectedProduct.description;

        document.getElementById("detailPrice").innerText =
            selectedProduct.price;

        document.title =
            selectedProduct.name + " - Cha Eun Woo Collection";
    }

})();
