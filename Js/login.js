function onValidate() {
    const frm = document.getElementById('frm');

    // KIỂM TRA: Nếu có ô 'name' thì đây là trang ĐĂNG KÝ
    if (frm['name']) {
        const name = frm['name'].value.trim();
        const phone = frm['phone'].value.trim();
        const email = frm['email'].value.trim();
        const password = frm['password'].value.trim();
        const re_pw = frm['re_pw'].value.trim();

        const emailPtn = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneNumberPtn = /^[0-9]{10,11}$/;

        if (name === "" || !phoneNumberPtn.test(phone) || !emailPtn.test(email) || password.length < 6 || password !== re_pw) {
            alert("Vui lòng kiểm tra lại thông tin đăng ký!");
            return false;
        }

        let myUser = JSON.parse(localStorage.getItem("myUser")) || [];
        if (myUser.some(user => user.name === name)) {
            alert("Tên này đã tồn tại!");
            return false;
        }

        myUser.push({ name, phone, email, pw: password });
        localStorage.setItem("myUser", JSON.stringify(myUser));
        alert("Đăng ký thành công");
        return true;
    }

    // KIỂM TRA: Nếu không có 'name' thì đây là trang ĐĂNG NHẬP
    else {
        const username = frm['usr'].value.trim();
        const password = frm['pwd'].value.trim();
        const remember = frm['remember'].checked; // Lấy trạng thái checkbox

        if (username === "" || password === "") {
            alert("Vui lòng nhập tài khoản và mật khẩu!");
            return false;
        }

        let myUser = JSON.parse(localStorage.getItem("myUser")) || [];
        const userFound = myUser.find(u => u.name === username && u.pw === password);

        if (userFound) {
            localStorage.setItem("user", username);
            // XỬ LÝ GHI NHỚ ĐĂNG NHẬP
            if (remember) {
                localStorage.setItem("user", username);
                localStorage.setItem("pass", password); 
                localStorage.setItem("rem", "true");
            } else {
                localStorage.removeItem("user");
                localStorage.removeItem("pass");
                localStorage.removeItem("rem");
            }

            alert("Đăng nhập thành công!");
            return true;
        } else {
            alert("Sai tài khoản hoặc mật khẩu!");
            return false;
        }
    }
}
// Chạy khi trang web đã tải xong
window.onload = function () {
    const frm = document.getElementById('frm');
    // Kiểm tra xem đây có phải trang đăng nhập không (dựa vào ô 'usr')
    if (frm && frm['usr'] && frm['pwd']) {
        if (localStorage.getItem("rem") === "true") {
            frm['usr'].value = localStorage.getItem("user") || "";
            frm['pwd'].value = localStorage.getItem("pass") || "";
            frm['remember'].checked = true;
        }
    }
};

