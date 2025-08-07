// dinh nghia kieu du lieu person
interface Person {
    age: string;
    name: string;
}

// dinh nghia kieu du lieu Employee
interface Employee {
    employeeId: string;
    department: string;
}

// dung Intersection Type de ket hop 
type StaffMember = Person & Employee;

// ham in thong tin sinh vien 
function printStaffInfo(staff: StaffMember): void {
    alert(`nhan vien: ${staff.name} (${staff.age} tuoi, ma nhan vien: ${staff.employeeId}, bo phan: ${staff.department})`);
}

// tao mot doi tương nhan vien
const staff: StaffMember = {
    name: "Nguyen Van A",
    age: "20",
    employeeId: "NV001",
    department: "Kinh te"
};

// goi ham in thogn tin 
printStaffInfo(staff)