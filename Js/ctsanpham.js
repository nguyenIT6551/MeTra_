// Hàm lấy tham số từ URL 
function getQueryParam(param) {
    let urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}
window.onload = function () {
    const spId = getQueryParam('id');

    let arrsp_them = JSON.parse(localStorage.getItem('dsSanPham')) || JSON.parse(localStorage.getItem('dsSảnPhẩm')) || [];
    let allProducts = (typeof arrsp !== 'undefined') ? [...arrsp, ...arrsp_them] : arrsp_them;

    if (spId) {
        const sanPham = allProducts.find(p => p.id == spId); // Dùng == để so sánh linh hoạt kiểu số/chuỗi

        if (sanPham) {
            renderProductDetail(sanPham, allProducts);
        } else {
            document.querySelector('section').innerHTML = "<h2 style='text-align:center; padding:50px;'>Sản phẩm không tồn tại!</h2>";
        }
    }
};
// 3. Hàm hiển thị chi tiết 
function renderProductDetail(sanPham, allProducts) {
    // Đổ dữ liệu text
    document.getElementById('tenSP').innerText = sanPham.name;
    document.getElementById('giaSP').innerText = sanPham.price.toLocaleString('vi-VN') + " ₫";
    document.getElementById('imgChinh').src = "Img/" + sanPham.img;

    if (document.getElementById('moTa')) {
        document.getElementById('moTa').innerText = sanPham.description || "Mô tả: Hương vị thơm ngon khó cưỡng từ nguyên liệu tự nhiên.";
    }

    // 4. Xử lý ảnh nhỏ (Thumnails)
    let listAnh = [sanPham.img];
    if (sanPham.subImages && Array.isArray(sanPham.subImages)) {
        sanPham.subImages.forEach(img => {
            if (img !== sanPham.img && img.trim() !== "") listAnh.push(img);
        });
    }

    let htmlAnhNho = "";
    listAnh.forEach((imgName, index) => {
        htmlAnhNho += `
            <img src="Img/${imgName}" 
                 class="thumb-img"
                 style="width:80px; height:80px; cursor:pointer; margin-right:5px; border:${index === 0 ? '2px solid red' : '1px solid #ddd'}; object-fit: cover;"
                 onclick="doiAnh(this)">
        `;
    });

    let target = document.getElementById('listAnhNho');
    if (target) target.innerHTML = htmlAnhNho;

    // 5. Nút thêm giỏ hàng
    let btnContainer = document.getElementById('btn-container');
    if (btnContainer) {
        btnContainer.innerHTML = `
            <button class="dathang" 
                onclick="handleAddToCartDetail('${sanPham.id}', '${sanPham.name}', ${sanPham.price}, '${sanPham.img}')"
                style="padding: 12px 30px; background: #8B4513; color: white; border: none; cursor: pointer; font-weight: bold; border-radius: 5px; transition: 0.3s;">
                THÊM VÀO GIỎ HÀNG
            </button>
        `;
    }

    // 6. Hiển thị SP liên quan
    showRelatedProducts(sanPham.category, sanPham.id, allProducts);
}
// hàm đổi ảnh 
function doiAnh(anhNho) {
    document.getElementById("imgChinh").src = anhNho.src;
    let allThumbs = document.querySelectorAll('#listAnhNho img');
    allThumbs.forEach(img => img.style.border = "1px solid #ddd");
    anhNho.style.border = "2px solid red";
}
// Hàm lấy số lượng và thêm vào giỏ hàng
function handleAddToCartDetail(id, name, price, img) {
    let slInput = document.getElementById('sl_detail');
    let quantity = parseInt(slInput.value) || 1;

    if (quantity < 1) {
        alert("Vui lòng chọn số lượng ít nhất là 1!");
        return;
    }

    if (typeof addToCart === 'function') {
        addToCart(id, name, price, img, quantity);
        // Hiển thị thông báo nhẹ nhàng thay vì alert ngắt quãng (Tùy chọn)
        alert(`Đã thêm ${quantity} ${name} vào giỏ hàng thành công!`);

        // Cập nhật số lượng trên header ngay lập tức
        if (typeof updateCartCount === 'function') updateCartCount();
    } else {
        alert("Lỗi: Không tìm thấy chức năng giỏ hàng!");
    }
}
// Hàm bổ trợ để lấy số lượng từ trang chi tiết
function addToCartDetail(id, name, price, img) {
    let sl = document.getElementById('sl_detail').value;
    // Tạo id giả cho input để tương thích với hàm addToCart trong giohang.js
    // Hoặc sửa trực tiếp:
    let quantity = parseInt(sl) || 1;

    // Gọi hàm addToCart có sẵn trong giohang.js
    // Lưu ý: Bạn cần chắc chắn giohang.js đã được nhúng vào html
    addToCart(id, name, price, img, quantity);
}
// Hàm hiển thị sản phẩm liên quan
function showRelatedProducts(category, currentId, allProducts) {
    let splqDiv = document.getElementById('splq');
    if (!splqDiv) return;

    let related = allProducts
        .filter(item => item.category === category && item.id != currentId)
        .slice(0, 4);

    if (related.length === 0) {
        splqDiv.innerHTML = "<p style='text-align:center; width:100%'>Không có sản phẩm liên quan.</p>";
        return;
    }

    let str = "";
    related.forEach(ele => {
        str += `
            <div class="col25" style="width: 23%; float: left; padding: 10px; margin: 1%; box-sizing: border-box; border: 1px solid #eee; border-radius: 8px;">
                <a href="ctsanpham.html?id=${ele.id}" style="text-decoration:none; color:inherit;">
                    <img src="Img/${ele.img}" alt="${ele.name}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 5px;">
                    <div style="text-align:center; margin-top:10px; font-weight:bold; height: 40px; overflow: hidden;">${ele.name}</div>
                    <div style="text-align:center; color: #8B4513; font-weight: bold;">${ele.price.toLocaleString()} ₫</div>
                </a>
            </div>`;
    });
    splqDiv.innerHTML = str + `<div style="clear:both;"></div>`;
}
