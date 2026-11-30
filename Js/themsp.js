const defaultCats = ["Trà sữa", "Cà phê", "Trà trái cây"];
window.onload = function () {
    renderAdminTable();
    loadCategories();
};
// Xử lý lưu sản phẩm vào LocalStorage
const form = document.getElementById('formThemSP');
if (form) {
    form.onsubmit = function (e) {
        e.preventDefault();

        // 1. Lấy dữ liệu từ các ô input
        let id = document.getElementById('idSP').value;
        let name = document.getElementById('tenSP').value;
        let price = document.getElementById('giaSP').value;
        let category = document.getElementById('catSP').value;
        let imgInput = document.getElementById('anhSP').value;
        let imgName = "";
        if (imgInput.files && imgInput.files.length > 0) {
            imgName = imgInput.files[0].name;
        } else {
            imgName = "Logo1.jpg";
        }
        let listImgInput = document.getElementById('listAnhSP');
        let listImgArray = [];

        if (listImgInput.files) {
            // Lặp qua danh sách các file đã chọn và đẩy tên vào mảng
            for (let i = 0; i < listImgInput.files.length; i++) {
                listImgArray.push(listImgInput.files[i].name);
            }
        }
        let stock = document.getElementById('soluongSP').value;
        let view = document.getElementById('viewSP').value;
        let sold = document.getElementById('soldSP').value;
       
        // 2. Tạo đối tượng sản phẩm mới
        let newProduct = {
            id: id,
            name: name,
            category: category,
            price: Number(price),
            img: imgName,
            subImages: listImgArray,
            stock: Number(stock),
            view: Number(view) || 0,
            sold: Number(sold) || 0,
            hot: 0
        };
        // 3. Lưu vào LocalStorage
        let listSP = JSON.parse(localStorage.getItem('dsSanPham')) || [];

        // Kiểm tra trùng ID
        if (listSP.find(p => p.id === newProduct.id)) {
            alert("ID sản phẩm này đã tồn tại! Vui lòng dùng ID khác.");
            return;
        }

        listSP.push(newProduct);
        localStorage.setItem('dsSanPham', JSON.stringify(listSP));

        alert("Đã lưu sản phẩm thành công!");
        form.reset();
        renderAdminTable();
        loadCategories();
    };
}
// Hiển thị bảng sản phẩm Admin
function renderAdminTable() {
    let listSP = JSON.parse(localStorage.getItem('dsSanPham')) || [];
    let html = "";

    listSP.forEach((sp, index) => {
        html += `
            <tr>
                <td>${sp.id}</td>
                <td><img src="Img/${sp.img}" width="50" onerror="this.src='Img/Logo1.jpg'"></td>
                <td>${sp.name}</td>
                <td>${sp.category}</td>
                <td>${sp.price ? sp.price.toLocaleString() : '0'} ₫</td>
                <td>${sp.stock || 0}</td> <td>${sp.view || 0}</td>  <td>${sp.sold || 0}</td>  <td>
                    <button onclick="deleteProduct(${index})" style="background:#ff4d4d; color:white; border:none; padding:5px 10px; cursor:pointer; border-radius:3px;">Xóa</button>
                </td>
            </tr>
        `;
    });
    document.getElementById('listSPAdmin').innerHTML = html || "<tr><td colspan='9'>Trống</td></tr>";
}
//xoa san pham
function deleteProduct(index) {
    if (confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) {
        let listSP = JSON.parse(localStorage.getItem('dsSanPham')) || [];
        listSP.splice(index, 1);
        localStorage.setItem('dsSanPham', JSON.stringify(listSP));
        renderAdminTable();
    }
}
// Hàm load danh mục vào thẻ select
// 3. Hàm xử lý Danh mục (Load, Thêm, Xóa)
function loadCategories() {
    // Lấy danh mục tùy chỉnh từ LocalStorage
    let customCats = JSON.parse(localStorage.getItem('dsDanhMuc')) || [];
    let allCats = [...defaultCats, ...customCats];

    // Đổ vào ô Select trong form
    let select = document.getElementById('catSP');
    if (select) {
        select.innerHTML = allCats.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    }

    // Đổ vào danh sách quản lý danh mục bên dưới
    let listUl = document.getElementById('listCategoryAdmin');
    if (listUl) {
        listUl.innerHTML = allCats.map(cat => {
            const isDefault = defaultCats.includes(cat);
            return `
                <li style="padding: 8px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                    <span>• ${cat} ${isDefault ? '<small style="color:gray">(Mặc định)</small>' : ''}</span>
                    ${!isDefault ? `<button onclick="deleteCategory('${cat}')" style="color:white; background:red; border:none; padding:3px 8px; border-radius:3px; cursor:pointer;">Xóa</button>` : ''}
                </li>
            `;
        }).join('');
    }
}
//them danh muc moi
function addNewCategory() {
    let input = document.getElementById('newCatName');
    let catName = input.value.trim();

    if (!catName) return alert("Vui lòng nhập tên danh mục!");

    let customCats = JSON.parse(localStorage.getItem('dsDanhMuc')) || [];
    if (defaultCats.includes(catName) || customCats.includes(catName)) {
        return alert("Danh mục này đã tồn tại!");
    }

    customCats.push(catName);
    localStorage.setItem('dsDanhMuc', JSON.stringify(customCats));
    input.value = "";
    loadCategories();
    alert("Thêm danh mục thành công!");
}

function deleteCategory(catName) {
    if (confirm(`Bạn có chắc muốn xóa danh mục "${catName}"?`)) {
        let customCats = JSON.parse(localStorage.getItem('dsDanhMuc')) || [];
        customCats = customCats.filter(c => c !== catName);
        localStorage.setItem('dsDanhMuc', JSON.stringify(customCats));
        loadCategories();
    }
}



