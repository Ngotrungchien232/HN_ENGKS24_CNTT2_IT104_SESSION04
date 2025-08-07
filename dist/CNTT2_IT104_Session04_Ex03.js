"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// tao mot doi tuong student theo interface da dinh nghia
const student = {
    name: "ngo trung chien",
    age: 20,
    email: "ngotrungchien232@gmail.com",
};
// ham in ra thong tin gioi thieu
function printStudent(s) {
    console.log(`ten toi la ${s.name}, toi ${s.age} tuoi va email cua toi la ${s.email}`);
}
// goi ham thuc thi sinh vien len tren
printStudent(student);
//# sourceMappingURL=CNTT2_IT104_Session04_Ex03.js.map