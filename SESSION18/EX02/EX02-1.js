let products = [
    { id: 1, name: 'Milk', count: 100 },
    { id: 2, name: 'Orange', count: 100 },
    { id: 3, name: 'Butter', count: 100 },
];

let newProduct = { id: 4, name: 'Bread', count: 100 };
products.push(newProduct);

products.splice(1, 1);

let updateProduct = products.find(product => product.id === 3);

if (updateProduct) {
    updateProduct.count = 0;
}

let foundProduct = products.find(product => product.name === 'Butter');

if (foundProduct) {
    console.log(foundProduct);
} else {
    console.log('Không có dữ liệu bạn tìm kiếm');
}

console.log(products);

