// Utilidades para manejar el almacenamiento de productos en localStorage

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  availableFor: "venta" | "renta" | "ambos";
  priceVenta: number;
  priceRentaDia: number;
  isOffer: boolean;
  images: string[];
}

const STORAGE_KEY = "heral_products";
const VERSION_KEY = "heral_products_version";
const CURRENT_VERSION = "2"; // Incrementar esto para forzar reseteo

// Obtener todos los productos
export function getProducts(): Product[] {
  try {
    const storedVersion = localStorage.getItem(VERSION_KEY);
    
    // Si la versión no coincide, resetear productos
    if (storedVersion !== CURRENT_VERSION) {
      const initialProducts = getInitialProducts();
      saveProducts(initialProducts);
      localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
      return initialProducts;
    }
    
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const products = JSON.parse(stored);
      if (products.length > 0) {
        return products;
      }
    }
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
  
  const initialProducts = getInitialProducts();
  saveProducts(initialProducts);
  localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  return initialProducts;
}

// Guardar todos los productos
export function saveProducts(products: Product[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error("Error al guardar productos:", error);
  }
}

// Agregar un nuevo producto
export function addProduct(product: Omit<Product, "id">): Product {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

// Actualizar un producto existente
export function updateProduct(id: string, product: Omit<Product, "id">): Product | null {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  
  if (index === -1) {
    return null;
  }
  
  const updatedProduct: Product = {
    ...product,
    id,
  };
  
  products[index] = updatedProduct;
  saveProducts(products);
  return updatedProduct;
}

// Eliminar un producto
export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  
  if (filtered.length === products.length) {
    return false; // No se encontró el producto
  }
  
  saveProducts(filtered);
  return true;
}

// Obtener un producto por ID
export function getProductById(id: string): Product | null {
  const products = getProducts();
  return products.find((p) => p.id === id) || null;
}

// Resetear productos a los valores iniciales
export function resetProducts(): void {
  const initialProducts = getInitialProducts();
  saveProducts(initialProducts);
  localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
}

// Productos iniciales de ejemplo
function getInitialProducts(): Product[] {
  return [
    {
      id: "1",
      name: "Martillo Demoledor",
      description: "Martillo demoledor de alta potencia para trabajos pesados. Ideal para romper concreto y mampostería.",
      category: "Demolición",
      availableFor: "ambos",
      priceVenta: 25000,
      priceRentaDia: 850,
      isOffer: true,
      images: ["https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080"],
    },
    {
      id: "2",
      name: "Mezcladora de Concreto",
      description: "Mezcladora de concreto de alta capacidad. Perfecta para grandes volúmenes de mezcla.",
      category: "Concreto",
      availableFor: "ambos",
      priceVenta: 45000,
      priceRentaDia: 1200,
      isOffer: true,
      images: ["https://images.unsplash.com/photo-1649017109134-f7686437a966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDg4NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080"],
    },
    {
      id: "3",
      name: "Compactador de Placa",
      description: "Compactador vibratorio de placa para suelos y asfalto. Alta eficiencia y bajo mantenimiento.",
      category: "Compactado",
      availableFor: "renta",
      priceVenta: 0,
      priceRentaDia: 950,
      isOffer: false,
      images: ["https://images.unsplash.com/photo-1652922660696-60c68ec51582?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGNhdmF0b3IlMjBjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2NDA3MzM4Nnww&ixlib=rb-4.1.0&q=80&w=1080"],
    },
    {
      id: "4",
      name: "Generador Eléctrico 10kW",
      description: "Generador eléctrico portátil de 10kW. Ideal para sitios sin suministro eléctrico.",
      category: "Generador",
      availableFor: "venta",
      priceVenta: 85000,
      priceRentaDia: 0,
      isOffer: true,
      images: ["https://images.unsplash.com/photo-1649017109134-f7686437a966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDg4NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080"],
    },
    {
      id: "5",
      name: "Equipo de Soldadura MIG",
      description: "Equipo de soldadura MIG/MAG profesional. Incluye accesorios completos.",
      category: "Forja",
      availableFor: "renta",
      priceVenta: 0,
      priceRentaDia: 750,
      isOffer: false,
      images: ["https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080"],
    },
    {
      id: "6",
      name: "Sierra Circular de Mesa",
      description: "Sierra circular profesional de mesa. Ideal para cortes precisos en madera.",
      category: "Carpinteria",
      availableFor: "ambos",
      priceVenta: 18000,
      priceRentaDia: 650,
      isOffer: false,
      images: ["https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080"],
    },
  ];
}
