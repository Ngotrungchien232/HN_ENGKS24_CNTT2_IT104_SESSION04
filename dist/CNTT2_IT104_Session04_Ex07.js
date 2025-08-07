"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm kiểm tra số nguyên tố
function isPrime(num) {
    if (num < 2) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
// Hàm chính xử lý input
function processInput(input) {
    if (typeof input === "string") {
        // Kiểm tra nếu là chuỗi toàn số
        if (/^\d+$/.test(input)) {
            const num = Number(input);
            alert(num * num);
        }
        else {
            // Đếm số ký tự chữ cái
            const letters = input.replace(/[^a-zA-Z]/g, "");
            alert(`${letters.length} ký tự chữ cái`);
        }
    }
    else if (typeof input === "number") {
        // Kiểm tra số nguyên tố
        if (isPrime(input)) {
            alert("Là số nguyên tố");
        }
        else {
            alert("Không phải số nguyên tố");
        }
    }
    else if (typeof input === "boolean") {
        // Xử lý boolean
        if (input) {
            alert("Giá trị là true - tiến hành xử lý");
        }
        else {
            alert("Giá trị là false - dừng xử lý");
        }
    }
}
// Gọi thử hàm với nhiều trường hợp
processInput("123");
processInput("abc123!");
processInput(7);
processInput(10);
processInput(true);
processInput(false);
//# sourceMappingURL=CNTT2_IT104_Session04_Ex07.js.map