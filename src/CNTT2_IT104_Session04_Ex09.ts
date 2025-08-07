// Định nghĩa kiểu dữ liệu
type Product = {
  productId: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
  note?: string; // ghi chu tuy chon size
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  deliveryAddress: string;
  isPaid: boolean;
};

type Invoice = {
  invoiceId: string;
  orders: Order[];
  createdAt: Date;
};

// Hàm tính tổng tiền của 1 hóa đơn
function calculateInvoiceTotal(invoice: Invoice): number {
  let total = 0;
  for (const order of invoice.orders) {
    for (const item of order.items) {
      total += item.product.price * item.quantity;
    }
  }
  return total;
}

// Hàm lọc ra các đơn hàng chưa thanh toán
function getUnpaidOrders(invoice: Invoice): Order[] {
  return invoice.orders.filter(order => !order.isPaid);
}

// Hàm in thông tin hóa đơn
function printInvoice(invoice: Invoice): void {
  let output = `HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${invoice.createdAt.toISOString().split("T")[0]}\n`;

  for (const order of invoice.orders) {
    output += `\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}\n`;

    for (const item of order.items) {
      const productInfo = `- ${item.product.name} x ${item.quantity} = ${(item.product.price * item.quantity).toLocaleString()} VND`;
      const note = item.note ? ` (note: ${item.note})` : "";
      output += `${productInfo}${note}\n`;
    }

    const orderTotal = order.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    output += `Tổng đơn: ${orderTotal.toLocaleString()} VND\n`;
    output += `Trạng thái: ${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}\n`;
  }

  const totalInvoice = calculateInvoiceTotal(invoice);
  output += `\n>> Tổng cộng hóa đơn: ${totalInvoice.toLocaleString()} VND`;

  alert(output);
}

// Dữ liệu mẫu
const invoice: Invoice = {
  invoiceId: "INV001",
  createdAt: new Date("2024-05-14"),
  orders: [
    {
      orderId: "ORD001",
      customerName: "Nguyễn Văn A",
      deliveryAddress: "Hà Nội",
      isPaid: true,
      items: [
        {
product: { productId: "P001", name: "Áo sơ mi", price: 250000 },
          quantity: 2
        },
        {
          product: { productId: "P002", name: "Quần jean", price: 400000 },
          quantity: 1
        }
      ]
    },
    {
      orderId: "ORD002",
      customerName: "Trần Thị B",
      deliveryAddress: "TP.HCM",
      isPaid: false,
      items: [
        {
          product: { productId: "P003", name: "Váy hoa", price: 700000 },
          quantity: 1,
          note: "size M"
        }
      ]
    }
  ]
};

// Gọi các hàm để test
printInvoice(invoice);

const unpaid = getUnpaidOrders(invoice);
if (unpaid.length > 0) {
  let unpaidOutput = "\n>> Danh sách đơn hàng chưa thanh toán:\n";
  for (const order of unpaid) {
    unpaidOutput += `- Đơn hàng #${order.orderId} của ${order.customerName}\n`;
  }
  alert(unpaidOutput);
}
