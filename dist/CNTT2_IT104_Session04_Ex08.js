"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm tính tổng giá trị đơn hàng
function calculateOrderTotal(order) {
    let total = 0; // Khởi tạo biến tổng bằng 0
    for (const item of order.items) {
        const itemTotal = item.product.price * item.quantity; // Tính giá trị từng mục hàng
        total = total + itemTotal; // Cộng dồn vào tổng
    }
    return total; // Trả về tổng cuối cùng
}
// Hàm in thông tin đơn hàng
function printOrder(order) {
    // Bắt đầu tạo chuỗi thông tin đơn hàng
    let orderInfo = "Đơn hàng: #" + order.orderId + "\n";
    orderInfo = orderInfo + "Khách hàng: " + order.customerName + "\n";
    orderInfo = orderInfo + "Sản phẩm:\n";
    // Duyệt qua từng sản phẩm trong đơn hàng và in ra thông tin
    for (const item of order.items) {
        const itemTotal = item.product.price * item.quantity; // Tính thành tiền từng sản phẩm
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
    const totalPrice = calculateOrderTotal(order);
    orderInfo = orderInfo + "Tổng cộng: " + totalPrice.toLocaleString() + " VND\n";
    // Nếu có ghi chú thì thêm vào
    if (order.note) {
        orderInfo = orderInfo + "Ghi chú: " + order.note;
    }
    alert(orderInfo);
}
// Tạo sản phẩm
const product1 = {
    id: "P001",
    name: "Áo sơ mi",
    price: 250000
};
const product2 = {
    id: "P002",
    name: "Quần tây",
    price: 400000
};
// Tạo đơn hàng
const order = {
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
//# sourceMappingURL=CNTT2_IT104_Session04_Ex08.js.map