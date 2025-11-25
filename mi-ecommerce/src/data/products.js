export const products = [
  {
    id: 1,
    title: "Zapatillas Nike",
    category: "calzado",
    price: 45000,
    img: "https://picsum.photos/200?1",
  },
  {
    id: 2,
    title: "Camiseta Adidas",
    category: "ropa",
    price: 25000,
    img: "https://picsum.photos/200?2",
  },
  {
    id: 3,
    title: "Pantalón Puma",
    category: "ropa",
    price: 30000,
    img: "https://picsum.photos/200?3",
  },
  {
    id: 4,
    title: "Ojotas Havaianas",
    category: "calzado",
    price: 12000,
    img: "https://picsum.photos/200?4",
  },
];

// delay artificial de 1 segundo
export const getProducts = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(products), 1000);
  });

export const getProductById = (id) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(products.find((p) => p.id === Number(id))), 1000);
  });

export const getProductsByCategory = (category) =>
  new Promise((resolve) => {
    setTimeout(
      () => resolve(products.filter((p) => p.category === category)),
      1000
    );
  });
