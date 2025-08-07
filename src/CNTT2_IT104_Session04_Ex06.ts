// dinh nghĩa kieu Product
interface Product {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount: number;
}

// tao mang 3 san pham mau
const listProduct: Product[] = [
    {
        id: "P001",
        name: "iphone",
        price: 2000,
        category: {id: "c01", name: "thiet bi di dong"},
        discount: 10
    },
      {
        id: "P002",
        name: "samsung",
        price: 1000,
        category: {id: "c04", name: "thiet bi di dong cui"},
        discount: 10
    },
      {
        id: "P001",
        name: "laptop lenovo",
        price: 2000,
        category: {id: "c01", name: "may tinh xach tay"},
        discount: 10
    }

];

// ham tinh gia sau khi giam 
function getFinalPrice(product:     Product): number {
    return product.price - (product.price * product.discount) / 100;

}

// ham in thong tin san pham 
function printProductInfo(product: Product): void {
    alert(`san pham: ${product.name} - gia goc: ${product.price} - gia sau khi giam: ${getFinalPrice(product)} - danh muc: ${product.category.name}`);

}

// goi ham thu 
listProduct.forEach(printProductInfo);
