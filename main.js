/* BÀI 1: Tính thuế thu nhập cá nhân ========= */
function tinhThue() {
    let name = document.getElementById("name").value;
    let income = Number(document.getElementById("income").value);
    let depend = Number(document.getElementById("depend").value);

    let taxable = income - 4000000 - depend * 1600000;
    if (taxable < 0) taxable = 0;

    let million = taxable / 1000000;
    let taxRate = 0;

    if (million <= 60) taxRate = 0.05;
    else if (million <= 120) taxRate = 0.1;
    else if (million <= 210) taxRate = 0.15;
    else if (million <= 384) taxRate = 0.2;
    else if (million <= 624) taxRate = 0.25;
    else if (million <= 960) taxRate = 0.3;
    else taxRate = 0.35;

    let tax = taxable * taxRate;

    document.getElementById("resultTax").innerText =
        "Họ tên: " + name +
        " | Thuế phải trả: " + tax.toLocaleString() + " VNĐ";
}

/* BÀI 2: Tính tiền cap */
function toggleConnection() {
    let type = document.getElementById("type").value;
    document.getElementById("connectBox").style.display =
        type === "business" ? "block" : "none";
}

function tinhCap() {
    let id = document.getElementById("customerId").value;
    let type = document.getElementById("type").value;
    let channel = Number(document.getElementById("channel").value);
    let total = 0;

    if (type === "home") {
        total = 4.5 + 20.5 + channel * 7.5;
    } else {
        let connection = Number(document.getElementById("connection").value);
        let serviceFee = 75;

        if (connection > 10) {
            serviceFee += (connection - 10) * 5;
        }

        total = 15 + serviceFee + channel * 50;
    }

    document.getElementById("resultCable").innerText =
        "Mã KH: " + id + " | Tiền cáp: $" + total;
}
