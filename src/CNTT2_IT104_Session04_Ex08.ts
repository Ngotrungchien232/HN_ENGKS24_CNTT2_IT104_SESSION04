// Định nghĩa kiểu dữ liệu cho sản phẩm
interface Product {
  readonly id: string; // ID sản phẩm không được phép thay đổi
  name: string;        // Tên sản phẩm
  price: number;       // Giá sản phẩm
}

// Định nghĩa kiểu dữ liệu cho từng mục hàng trong đơn hàng
interface OrderItem {
  product: Product;    // Thông tin sản phẩm
  quantity: number;    // Số lượng mua
}

// Định nghĩa kiểu dữ liệu cho đơn hàng
interface Order {
  orderId: string;         // Mã đơn hàng
  customerName: string;    // Tên khách hàng
  items: OrderItem[];      // Danh sách các mục hàng
  note: string;           // Ghi chú (tùy chọn)
}

// Hàm tính tổng giá trị đơn hàng
function calculateOrderTotal(order: Order): number {
  let total: number = 0; // Khởi tạo biến tổng bằng 0
  for (const item of order.items) {
    const itemTotal: number = item.product.price * item.quantity; // Tính giá trị từng mục hàng
    total = total + itemTotal; // Cộng dồn vào tổng
  }
  return total; // Trả về tổng cuối cùng
}

// Hàm in thông tin đơn hàng
function printOrder(order: Order): void {
  // Bắt đầu tạo chuỗi thông tin đơn hàng
  let orderInfo: string = "Đơn hàng: #" + order.orderId + "\n";
  orderInfo = orderInfo + "Khách hàng: " + order.customerName + "\n";
  orderInfo = orderInfo + "Sản phẩm:\n";

  // Duyệt qua từng sản phẩm trong đơn hàng và in ra thông tin
  for (const item of order.items) {
    const itemTotal: number = item.product.price * item.quantity; // Tính thành tiền từng sản phẩm
    orderInfo =
      orderInfo +
      "- " +
      item.product.name +
      " x " +
      item.quantity +
      " → " +
      itemTotal.toLocaleString() +
      " VND\n";
  }

  // Tính tổng cộng và thêm vào thông tin
  const totalPrice: number = calculateOrderTotal(order);
  orderInfo = orderInfo + "Tổng cộng: " + totalPrice.toLocaleString() + " VND\n";

  // Nếu có ghi chú thì thêm vào
  if (order.note) {
    orderInfo = orderInfo + "Ghi chú: " + order.note;
  }

 
  alert(orderInfo);
}



// Tạo sản phẩm
const product1: Product = {
  id: "P001",
  name: "Áo sơ mi",
  price: 250000
};

const product2: Product = {
  id: "P002",
  name: "Quần tây",
  price: 400000
};

// Tạo đơn hàng
const order: Order = {
  orderId: "ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    {
      product: product1,
      quantity: 2
    },
    {
      product: product2,
      quantity: 1
    }
  ],
  note: "Giao sau 18h"
};


printOrder(order);
