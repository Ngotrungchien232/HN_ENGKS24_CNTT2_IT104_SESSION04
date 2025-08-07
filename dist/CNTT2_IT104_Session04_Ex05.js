"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ham in thong tin sinh vien 
function printStaffInfo(staff) {
    alert(`nhan vien: ${staff.name} (${staff.age} tuoi, ma nhan vien: ${staff.employeeId}, bo phan: ${staff.department})`);
}
// tao mot doi tương nhan vien
const staff = {
    name: "Nguyen Van A",
    age: "20",
    employeeId: "NV001",
    department: "Kinh te"
};
// goi ham in thogn tin 
printStaffInfo(staff);
//# sourceMappingURL=CNTT2_IT104_Session04_Ex05.js.map