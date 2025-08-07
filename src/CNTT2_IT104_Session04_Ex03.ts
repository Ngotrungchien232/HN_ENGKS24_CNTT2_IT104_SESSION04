// dinh nghia  kieu doi tương student bang interface
interface Student {
  // dung interface de dinh nghia mot kieu doi tương voi cac thuoc tinh tinh
  name: string;
  age: number;
  email: string;
}

// tao mot doi tuong student theo interface da dinh nghia
const student: Student = {
  name: "ngo trung chien",
  age: 20,
  email: "ngotrungchien232@gmail.com",
};

// ham in ra thong tin gioi thieu
function printStudent(s: Student): void {
  console.log(
    `ten toi la ${s.name}, toi ${s.age} tuoi va email cua toi la ${s.email}`
  );
}

// goi ham thuc thi sinh vien len tren
printStudent(student);
