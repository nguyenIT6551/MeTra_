let indexSlide = 0;

function getAllProducts() {
    let arrsp_them = JSON.parse(localStorage.getItem('dsSanPham')) || [];
    let dsGoc = (typeof arrsp !== 'undefined') ? arrsp : [];
    return [...dsGoc, ...arrsp_them];
}
//Hàm dùng chung để tạo HTML cho 1 khung sản phẩm
function renderProductCard(sp) {
    let formattedPrice = sp.price ? sp.price.toLocaleString('vi-VN') : '0';
    return `
        <div class="col3">
            <div class="box-sp">
                <div class="img-sp">
                    <a href="ctsanpham.html?id=${sp.id}" onclick="updateView('${sp.id}')">
                        <img src="Img/${sp.img}" alt="${sp.name}" onerror="this.src='Img/Logo1.jpg'">
                    </a>
                </div>
                <div class="name-sp">
                    <a href="ctsanpham.html?id=${sp.id}" onclick="updateView('${sp.id}')" style="text-decoration:none"><h3>${sp.name}</h3></a>
                </div>
                <div class="price-sp">
                    <span>${formattedPrice} ₫</span>
                </div>
                <div class="btn-buy">
                    <button onclick="addToCart('${sp.id}', '${sp.name}', ${sp.price}, '${sp.img}', 1)">ADD</button>
                </div>
            </div>
        </div>`;
}
function renderProductUI(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = "";
    data.forEach(sp => {
        html += renderProductCard(sp); // Tái sử dụng hàm render card
    });

    container.innerHTML = html || "<p style='text-align:center; width:100%'>Đang cập nhật sản phẩm...</p>";
}
function showview() {
    let listSP = getAllProducts();
    listSP.sort((a, b) => (b.view || 0) - (a.view || 0));
    let viewProducts = listSP.slice(0, 4);
    renderProductUI(viewProducts, 'spview');
}

function showhot() {
    let listSP = getAllProducts();
    listSP.sort((a, b) => (b.sold || 0) - (a.sold || 0));
    let hotProducts = listSP.slice(0, 4);
    renderProductUI(hotProducts, 'sphot');
}
//Tăng lượt xem khi nhấn vào sản phẩm
function updateView(id) {
    let listSP = JSON.parse(localStorage.getItem('dsSanPham')) || [];
    let index = listSP.findIndex(item => item.id == id);
    if (index !== -1) {
        listSP[index].view = (listSP[index].view || 0) + 1;
        localStorage.setItem('dsSanPham', JSON.stringify(listSP));
    }
}
function slideShow() {
    const listImg = document.querySelector('.listimg');
    const imgs = document.querySelectorAll('.listimg img');
    if (!listImg || imgs.length === 0) return;

    indexSlide++;
    if (indexSlide >= imgs.length) indexSlide = 0;
    listImg.style.transform = `translateX(-${indexSlide * 100}%)`;
}
setInterval(slideShow, 2000);
// Khởi chạy khi trang load xong
window.addEventListener('load', () => {
    if (document.getElementById('product-list')) {
        showCategory('Tất cả');
    }
    showview();
    showhot();
});
function checkLogin() {
    // Lấy đối tượng user từ localStorage
    let loggedUser = localStorage.getItem("user");
    let hienthi = document.getElementById("hienthi");

    if (!hienthi) return;

    if (loggedUser) {
        // Nếu có tên trong storage thì hiện lời chào
        hienthi.innerHTML = `Chào, ${loggedUser} | <span onclick="logout()" style="cursor:pointer; color:yellow;">Thoát</span>`;
        hienthi.href = "#";
    } else {
        // Nếu không có thì hiện Đăng nhập
        hienthi.innerText = 'ĐĂNG NHẬP';
        hienthi.href = 'dangnhap.html';
    }
}

function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("pass"); // Nếu có lưu pass
    location.reload(); // Tải lại trang để cập nhật menu
}
//Hiển thị sản phẩm theo danh mục 
function showCategory(categoryName) {
    let displayDiv = document.getElementById('product-list');
    if (!displayDiv) return;

    let allProducts = getAllProducts();
    let filteredData = (categoryName && categoryName !== 'Tất cả')
        ? allProducts.filter(item => item.category === categoryName)
        : allProducts;

    let str = "";
    if (filteredData.length === 0) {
        str = "<p style='padding: 20px;'>Không có sản phẩm nào trong danh mục này.</p>";
    } else {
        filteredData.forEach(ele => { str += renderProductCard(ele); });
    }
    displayDiv.innerHTML = str;
}
//ham them danh muc vao menu
function loadMenuCategories() {
    const defaultCats = ["Trà sữa", "Cà phê", "Trà trái cây"];
    let customCats = JSON.parse(localStorage.getItem('dsDanhMuc')) || [];
    let allCats = [...defaultCats, ...customCats];

    let menuUl = document.querySelector('.category-menu');
    if (menuUl) {
        let str = `<li onclick="showCategory('Tất cả')">Tất cả sản phẩm</li>`;
        allCats.forEach(cat => {
            str += `<li onclick="showCategory('${cat}')">${cat}</li>`;
        });
        menuUl.innerHTML = str;
    }
}
// 8Khởi chạy
window.addEventListener('load', () => {
    // Chạy các chức năng chung
    checkLogin();
    loadMenuCategories();

    // Chạy chức năng trang chủ (nếu có thẻ tương ứng)
    if (document.getElementById('sphot')) showhot();
    if (document.getElementById('spview')) showview();
    if (document.querySelector('.listimg')) setInterval(slideShow, 3000);

    // Chạy chức năng trang sản phẩm (nếu có thẻ tương ứng)
    if (document.getElementById('product-list')) {
        showCategory('Tất cả');
    }
});