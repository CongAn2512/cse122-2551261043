const formViec = document.getElementById("form-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function render() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach(function (viec) {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const ten = document.createElement("span");
    ten.className = "ten-viecc";
    ten.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", function () {
      viec.done = !viec.done;
      render();
    });

    nutXoa.addEventListener("click", function (e) {
      e.stopPropagation();
      danhSachViec = danhSachViec.filter(function (item) {
        return item.id !== viec.id;
      });
      render();
    });

    li.appendChild(oKiem);
    li.appendChild(ten);
    li.appendChild(nutXoa);
    danhSachEl.appendChild(li);
  });

  const chuaXong = danhSachViec.filter(function (item) {
    return !item.done;
  }).length;
  chanTrangEl.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

formViec.addEventListener("submit", function (e) {
  e.preventDefault();
  const tenMoi = oNhapViec.value.trim();
  if (!tenMoi) return;

  danhSachViec.push({
    id: nextId++,
    ten: tenMoi,
    done: false
  });
  oNhapViec.value = "";
  oNhapViec.focus();
  render();
});

render();
