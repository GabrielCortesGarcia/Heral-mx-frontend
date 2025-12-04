import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Wrench, Package, ShoppingCart, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";
import { getProducts, Product } from "../utils/productStorage";
import heroImage from "figma:asset/a9f8b6f1201a8f79c91bfd303dd3056333c8b22f.png";
import heralVanImage from "figma:asset/6d25952c6ea151d917ffa081923f86f9b799aaac.png";

const categories = [
  {
    id: "Demolición",
    name: "Demolición",
    icon: Package,
  },
  {
    id: "Concreto",
    name: "Concreto",
    icon: Package,
  },
  {
    id: "Compactado",
    name: "Compactado",
    icon: Wrench,
  },
  {
    id: "Generador",
    name: "Generador",
    icon: Package,
  },
  {
    id: "Forja",
    name: "Forja",
    icon: Package,
  },
  {
    id: "Carpinteria",
    name: "Carpintería",
    icon: Wrench,
  },
];

// Función para obtener 3 productos aleatorios
function getRandomProducts(products: Product[], count: number): Product[] {
  const shuffled = [...products].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Función para determinar la URL de la categoría basada en disponibilidad
const getCategoryUrl = (categoryId: string, allProducts: Product[]) => {
  // Buscar productos en renta para esta categoría
  const hasRenta = allProducts.some(
    (product) => product.category === categoryId && (product.availableFor === "renta" || product.availableFor === "ambos")
  );
  
  // Si hay productos en renta, ir a renta
  if (hasRenta) {
    return `/renta?categoria=${categoryId}`;
  }
  
  // Si no hay en renta, buscar en venta
  const hasVenta = allProducts.some(
    (product) => product.category === categoryId && (product.availableFor === "venta" || product.availableFor === "ambos")
  );
  
  if (hasVenta) {
    return `/venta?categoria=${categoryId}`;
  }
  
  // Si no hay productos, ir a renta por defecto
  return `/renta?categoria=${categoryId}`;
};

export function Home() {
  const [offerProducts, setOfferProducts] = useState<Product[]>([]);
  const [popularRentProducts, setPopularRentProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Cargar todos los productos
    const products = getProducts();
    setAllProducts(products);

    // Obtener últimos 3 productos en oferta (solo de venta)
    const offers = products
      .filter((p) => p.isOffer && p.availableFor === "venta")
      .slice(-3) // Obtener los últimos 3
      .reverse(); // Invertir para mostrar el más reciente primero
    setOfferProducts(offers);

    // Obtener 3 productos aleatorios disponibles para renta
    const rentProducts = products.filter(
      (p) => p.availableFor === "renta" || p.availableFor === "ambos"
    );
    const randomRent = getRandomProducts(rentProducts, 3);
    setPopularRentProducts(randomRent);
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center shadow-lg">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Sitio de construcción con maquinaria"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-8 text-[#f9ba4a] leading-tight" style={{ 
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            fontWeight: 900,
            letterSpacing: '0.02em'
          }}>
            RENTA, VENTA Y REPARACIÓN DE<br />MAQUINARIA LIGERA
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl mb-12 text-black" style={{ WebkitTextStroke: '1px white', textStroke: '1px white' }}>
            ¡Somos tu socio estratégico en la construcción!
          </p>

        </div>
      </section>

      {/* Featured Products - Ofertas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white shadow-md my-8 rounded-lg">
        <div className="flex items-center justify-center mb-8">
          <h2 className="text-center uppercase text-[24px]">PRODUCTOS EN OFERTA</h2>
        </div>

        {offerProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No hay productos en oferta en este momento.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerProducts.map((product) => (
              <div
                key={product.id}
                className="group transition-all shadow-sm hover:shadow-lg"
              >
                <Link
                  to={`/producto/${product.id}`}
                  state={{ mode: "venta" }}
                  className="block relative overflow-hidden aspect-[4/3]"
                >
                  <ImageWithFallback
                    src={product.images[0] || ""}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-[#f9ba4a] text-[#1a1a1a] px-3 py-1 font-semibold">
                    Oferta
                  </div>
                </Link>
                <div className="p-4 bg-white">
                  <h3>{product.name}</h3>
                  <p className="text-2xl text-[#f9ba4a] mt-2">
                    ${product.priceVenta.toLocaleString()}
                  </p>
                  <div className="mt-4 flex items-center justify-end">
                    <Link
                      to={`/producto/${product.id}`}
                      state={{ mode: "venta" }}
                      className="text-[#f9ba4a] hover:text-[#e5a935] transition-colors"
                    >
                      Ver detalles →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Rent Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white shadow-md my-8 rounded-lg">
        <div className="flex items-center justify-center mb-8">
          <h2 className="text-center uppercase text-[24px]">LO MÁS BUSCADO EN RENTA</h2>
        </div>

        {popularRentProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No hay productos disponibles para renta en este momento.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularRentProducts.map((product) => (
              <div
                key={product.id}
                className="group transition-all shadow-sm hover:shadow-lg"
              >
                <Link
                  to={`/producto/${product.id}`}
                  state={{ mode: "renta" }}
                  className="block relative overflow-hidden aspect-[4/3]"
                >
                  <ImageWithFallback
                    src={product.images[0] || ""}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-[#f9ba4a] text-[#1a1a1a] px-3 py-1 font-semibold">
                    Popular
                  </div>
                </Link>
                <div className="p-4 bg-white">
                  <h3>{product.name}</h3>
                  <p className="text-2xl text-[#f9ba4a] mt-2">
                    Desde ${product.priceRentaDia.toLocaleString()}/día
                  </p>
                  <div className="mt-4 flex items-center justify-end">
                    <Link
                      to={`/producto/${product.id}`}
                      state={{ mode: "renta" }}
                      className="text-[#f9ba4a] hover:text-[#e5a935] transition-colors"
                    >
                      Ver detalles →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section 
        className="bg-gradient-to-b from-[#f9ba4a] to-[#e5a935] py-20 shadow-inner my-8 relative overflow-hidden"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(0,0,0,0.1) 0%, transparent 50%),
            repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,.08) 30px, rgba(255,255,255,.08) 60px),
            repeating-linear-gradient(-45deg, transparent, transparent 30px, rgba(0,0,0,.05) 30px, rgba(0,0,0,.05) 60px),
            linear-gradient(to bottom, #f9ba4a, #e5a935)
          `,
          boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.15), inset 0 -4px 8px rgba(255,255,255,0.15)'
        }}
      >
        {/* Elementos decorativos de fondo animados */}
        <motion.div 
          className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-10 right-10 w-40 h-40 bg-black/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h2 
            className="text-center mb-8 text-[36px] font-[Alexandria]"
            style={{
              textShadow: '0 4px 12px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.1)',
              color: '#1a1a1a'
            }}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Categorías
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = category.icon;
              const categoryUrl = getCategoryUrl(category.id, allProducts);
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={categoryUrl}
                    className="block bg-white border-2 border-border hover:border-[#f9ba4a] p-8 transition-all duration-300 group text-center shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-105 rounded-lg"
                  >
                    <Icon className="w-12 h-12 mx-auto mb-4 text-[#f9ba4a] group-hover:scale-125 group-hover:rotate-6 transition-all duration-300" />
                    <h3 className="group-hover:text-[#f9ba4a] transition-colors duration-300">{category.name}</h3>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Repair Service */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 my-8">
        <div className="border-2 border-[#f9ba4a] overflow-hidden shadow-lg rounded-lg">
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-80 lg:h-96">
              <img
                src={heralVanImage}
                alt="Servicio a domicilio - Heral Logistics"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 bg-gradient-to-br from-[#ffdba4] to-[#f9ba4a]/50 flex flex-col justify-center">
              <Wrench className="w-12 h-12 text-[#1a1a1a] mb-4" />
              <h2 className="mb-4">Servicio de Reparación</h2>
              <p className="mb-6 text-lg">
                ¿Tu maquinaria requiere mantenimiento preventivo o correctivo? Contamos con equipo técnico especializado para ayudare.
              </p>
              <Link
                to="/reparacion"
                className="bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white px-8 py-4 transition-colors inline-flex items-center justify-center gap-2 w-fit shadow-md hover:shadow-lg"
              >
                <Wrench className="w-5 h-5" />
                Solicitar reparación
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}