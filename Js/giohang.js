
function addToCart(id, name, price, img, quantity) {
    let finalQuantity = quantity;
    // 1. Lấy số lượng từ ô input tương ứng
    if (!finalQuantity) {
        let quantityInput = document.getElementById(`sl_${id}`);
        finalQuantity = quantityInput ? parseInt(quantityInput.value) : 1;
    }
    // Kiểm tra hợp lệ
    if (isNaN(finalQuantity) || finalQuantity <= 0) {
        alert("Vui lòng nhập số lượng hợp lệ!");
        return;
    }
    // Giúp tránh lỗi NaN khi tính toán
    let cleanPrice = typeof price === 'string'
        ? parseInt(price.replace(/[^0-9]/g, ""))
        : parseInt(price);
    // 2. Lấy giỏ hàng từ localStorage 
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // 3. Kiểm tra sản phẩm đã tồn tại trong giỏ hàng chưa
    let itemIndex = cart.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        // Nếu đã có, cộng dồn số lượng
        cart[itemIndex].quantity += finalQuantity;
    } else {
        // Nếu chưa có, tạo đối tượng sản phẩm mới
        cart.push({
            id: id,
            name: name,
            price: price,
            img: img,
            quantity: finalQuantity
        });
    }
    // Lưu lại vào localStorage sau khi sửa đổi
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount(); // Cập nhật số trên menu ngay lập tức
    alert(`Đã thêm ${finalQuantity} ${name} vào giỏ hàng!`);
}
// 2. Hàm hiển thị 
function displayCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartBody = document.getElementById('cart-body');
    let cartFooter = document.getElementById('cart-footer');

    if (!cartBody) return;
    cartBody.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        cartBody.innerHTML = "<tr><td colspan='6' style='text-align:center'>Giỏ hàng trống!</td></tr>";
        if (cartFooter) cartFooter.innerHTML = "";
        return;
    }

    cart.forEach((item, index) => {
        // Ép kiểu số để tránh lỗi phép tính ra 0 hoặc NaN
        let price = Number(item.price) || 0;
        let quantity = Number(item.quantity) || 0;
        let totalItem = price * quantity;
        subtotal += totalItem;

        cartBody.innerHTML += `
            <tr>
                <td><img src="Img/${item.img}" width="50"></td>
                <td>${item.name}</td>
                <td>
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span style="margin:0 10px">${quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </td>
                <td>${price.toLocaleString()} ₫</td>
                <td>${totalItem.toLocaleString()} ₫</td>
                <td><button onclick="removeItem(${index})" style="color:red">Xóa</button></td>
            </tr>`;
    });

    if (cartFooter) {
        let ship = 30000;
        let total = subtotal + ship;
        cartFooter.innerHTML = `
            <tr><td colspan="4">Tạm tính</td><td colspan="2" style="text-align:right">${subtotal.toLocaleString()} ₫</td></tr>
            <tr><td colspan="4">Phí giao hàng</td><td colspan="2" style="text-align:right">${ship.toLocaleString()} ₫</td></tr>
            <tr><td colspan="4"><strong>Tổng cộng</strong></td><td colspan="2" style="text-align:right; color:red; font-weight:bold">${total.toLocaleString()} ₫</td></tr>`;
    }
}


// Hàm thay đổi số lượng (+/-)
function changeQuantity(index, delta) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart[index].quantity += delta;

    if (cart[index].quantity < 1) cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}
// Hàm xóa từng sản phẩm
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    let countElement = document.getElementById("cart-count");
    if (countElement) {
        countElement.innerText = totalItems;
    }
}
// Hàm xóa toàn bộ
function clearCart() {
    if (confirm("Bạn có muốn xóa toàn bộ giỏ hàng?")) {
        localStorage.removeItem('cart');
        displayCart();
        updateCartCount();
    }
}

// hàm hiển thị 
window.addEventListener('load', () => {
    displayCart();
    updateCartCount();
});

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    let countElement = document.getElementById("cart-count");
    if (countElement) {
        countElement.innerText = totalItems;
    }
}
