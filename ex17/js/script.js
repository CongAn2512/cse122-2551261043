const formDk = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");

function datTrangThai(input, tb, hopLe, thongBao) {
  input.classList.remove("ok", "loi");
  tb.classList.remove("ok", "loi");
  if (hopLe) {
    input.classList.add("ok");
    tb.classList.add("ok");
    tb.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("loi");
    tb.classList.add("loi");
    tb.textContent = "✗ " + thongBao;
  }
  return hopLe;
}

function kiemTraHoTen() {
  const val = hoTen.value.trim();
  if (val.length < 2) {
    return datTrangThai(hoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return datTrangThai(hoTen, tbHoTen, true);
}

function kiemTraEmail() {
  const val = email.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val) {
    return datTrangThai(email, tbEmail, false, "Vui lòng nhập email");
  }
  if (!val.includes("@")) {
    return datTrangThai(email, tbEmail, false, "Email không hợp lệ (thiếu @)");
  }
  const parts = val.split("@");
  if (!parts[1] || !parts[1].includes(".")) {
    return datTrangThai(email, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
  }
  if (!re.test(val)) {
    return datTrangThai(email, tbEmail, false, "Email không hợp lệ");
  }
  return datTrangThai(email, tbEmail, true);
}

function kiemTraMatKhau() {
  const val = matKhau.value;
  if (val.length < 6) {
    return datTrangThai(matKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return datTrangThai(matKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
  const val = xacNhan.value;
  if (!val) {
    return datTrangThai(xacNhan, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
  }
  if (val !== matKhau.value) {
    return datTrangThai(xacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
  }
  return datTrangThai(xacNhan, tbXacNhan, true);
}

hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
matKhau.addEventListener("input", function () {
  kiemTraMatKhau();
  if (xacNhan.value) {
    kiemTraXacNhan();
  }
});
xacNhan.addEventListener("input", kiemTraXacNhan);

formDk.addEventListener("submit", function (e) {
  const ok1 = kiemTraHoTen();
  const ok2 = kiemTraEmail();
  const ok3 = kiemTraMatKhau();
  const ok4 = kiemTraXacNhan();
  if (!ok1 || !ok2 || !ok3 || !ok4) {
    e.preventDefault();
  }
});
