"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// tao mang diem cua 10 sinh vien
const number_scores = [
    8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3,
];
// tao bien tinh tong diem
let sum = 0;
for (let i = 0; i < number_scores.length; i++) {
    if (number_scores[i] !== undefined) {
        sum += number_scores[i];
    }
}
// tao bien tinh diem trung binh
let scores_tb = sum / number_scores.length;
// in ra thong bao
alert("Diem trung binh cua 10 sinh vien la: " + scores_tb);
//# sourceMappingURL=CNTT2_IT104_Session04_Ex02.js.map