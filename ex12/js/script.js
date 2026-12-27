const loiChaoEl = document.getElementById("loi-chao");
const ketQuaEl = document.getElementById("ket-qua");
const formLich = document.getElementById("form-lich");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều!";
  } else {
    loiChaoEl.textContent = "Chào buổi tối!";
  }
}

function vietHoaChuDau(chuoi) {
  if (!chuoi) return "";
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  const thuRaw = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
  const thu = vietHoaChuDau(thuRaw);

  ketQuaEl.innerHTML =
    '<div class="nam">' + date.getFullYear() + '</div>' +
    '<div class="thang">Tháng ' + (date.getMonth() + 1) + '</div>' +
    '<div class="ngay">' + date.getDate() + '</div>' +
    '<div class="thu">' + thu + '</div>';
}

capNhatLoiChao();

formLich.addEventListener("submit", function (e) {
  e.preventDefault();
  const d = parseInt(document.getElementById("ngay").value, 10);
  const m = parseInt(document.getElementById("thang").value, 10);
  const y = parseInt(document.getElementById("nam").value, 10);
  if (!isNaN(d) && !isNaN(m) && !isNaN(y)) {
    inLich(d, m, y);
  }
});
