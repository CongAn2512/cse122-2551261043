const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const luoiPhim = document.getElementById("luoi-phim");

let bieuThuc = "";
let vuaTinhXong = false;

function chuanHoa(expr) {
  return expr
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");
}

function tachToken(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if ((ch >= "0" && ch <= "9") || ch === ".") {
      let numStr = "";
      let dotCount = 0;
      while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
        if (expr[i] === ".") {
          dotCount++;
          if (dotCount > 1) throw new Error("So khong hop le");
        }
        numStr += expr[i];
        i++;
      }
      if (numStr === ".") throw new Error("So khong hop le");
      tokens.push({ type: "num", value: parseFloat(numStr) });
      continue;
    }

    if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "(" || ch === ")" || ch === "%") {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }

    throw new Error("Ky tu khong hop le");
  }

  return tokens;
}

function tinhAnToan(expr) {
  const clean = chuanHoa(expr);
  if (!clean) throw new Error("Rong");

  const tokens = tachToken(clean);
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    return tokens[pos++];
  }

  function parseExpression() {
    let val = parseTerm();
    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      val = op === "+" ? val + right : val - right;
    }
    return val;
  }

  function parseTerm() {
    let val = parseFactor();
    while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseFactor();
      if (op === "/" && right === 0) throw new Error("Chia cho 0");
      val = op === "*" ? val * right : val / right;
    }
    return val;
  }

  function parseFactor() {
    const tok = peek();
    if (!tok) throw new Error("Thieu toan hang");

    if (tok.type === "op" && tok.value === "+") {
      consume();
      return parseFactor();
    }

    if (tok.type === "op" && tok.value === "-") {
      consume();
      return -parseFactor();
    }

    let val;
    if (tok.type === "num") {
      val = consume().value;
    } else if (tok.type === "op" && tok.value === "(") {
      consume();
      val = parseExpression();
      const close = consume();
      if (!close || close.type !== "op" || close.value !== ")") {
        throw new Error("Thieu dau ngoac dong");
      }
    } else {
      throw new Error("Cu phap khong hop le");
    }

    while (peek() && peek().type === "op" && peek().value === "%") {
      consume();
      val = val / 100;
    }

    return val;
  }

  const result = parseExpression();
  if (pos !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Loi bieu thuc");
  }

  return parseFloat(result.toPrecision(12));
}

function capNhatManHinh(val) {
  if (val !== undefined) {
    ketQuaEl.textContent = val;
  } else {
    ketQuaEl.textContent = bieuThuc || "0";
  }
}

function themKyTu(ch) {
  if (vuaTinhXong && ((ch >= "0" && ch <= "9") || ch === "." || ch === "(")) {
    bieuThuc = "";
    phepTinhEl.textContent = "";
  }
  vuaTinhXong = false;
  bieuThuc += ch;
  capNhatManHinh();
}

function xoaTatCa() {
  bieuThuc = "";
  vuaTinhXong = false;
  phepTinhEl.textContent = "";
  ketQuaEl.textContent = "0";
}

function xoaMotKyTu() {
  if (vuaTinhXong) {
    xoaTatCa();
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatManHinh();
}

function thucHienTinh() {
  if (!bieuThuc) return;
  phepTinhEl.textContent = bieuThuc + " =";
  try {
    const kq = tinhAnToan(bieuThuc);
    bieuThuc = String(kq);
    vuaTinhXong = true;
    capNhatManHinh(bieuThuc);
  } catch (err) {
    bieuThuc = "";
    vuaTinhXong = true;
    capNhatManHinh("Lỗi");
  }
}

luoiPhim.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  if (action === "clear") {
    xoaTatCa();
  } else if (action === "equals") {
    thucHienTinh();
  } else if (value !== undefined) {
    themKyTu(value);
  }
});

document.addEventListener("keydown", function (e) {
  const key = e.key;
  if ((key >= "0" && key <= "9") || key === "." || key === "(" || key === ")" || key === "%" || key === "+") {
    themKyTu(key);
  } else if (key === "-") {
    themKyTu("−");
  } else if (key === "*") {
    themKyTu("×");
  } else if (key === "/") {
    e.preventDefault();
    themKyTu("÷");
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    thucHienTinh();
  } else if (key === "Backspace") {
    xoaMotKyTu();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xoaTatCa();
  }
});
