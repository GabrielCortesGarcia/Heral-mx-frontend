import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { getProducts, Product } from "../utils/productStorage";

export function Rent() {
  const [sortBy, setSortBy] = useState("name-asc");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Cargar productos y filtrar los que están disponibles para renta
    const allProducts = getProducts();
    const rentProducts = allProducts.filter(
      (p) => p.availableFor === "renta" || p.availableFor === "ambos"
    );
    setProducts(rentProducts);
  }, []);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "price-asc":
        return a.priceRentaDia - b.priceRentaDia;
      case "price-desc":
        return b.priceRentaDia - a.priceRentaDia;
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="mb-2">Maquinaria en Renta</h1>
          <p className="text-muted-foreground">
            Equipos disponibles para rentar por día
          </p>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-3">
          <label htmlFor="sort" className="text-sm text-muted-foreground whitespace-nowrap">
            Ordenar por:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border-2 border-border bg-white hover:border-[#f9ba4a] focus:border-[#f9ba4a] focus:outline-none transition-colors min-w-[200px]"
          >
            <option value="name-asc">Nombre (A-Z)</option>
            <option value="name-desc">Nombre (Z-A)</option>
            <option value="price-asc">Precio (Menor a Mayor)</option>
            <option value="price-desc">Precio (Mayor a Menor)</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            No se encontraron productos disponibles para renta.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <Link
              key={product.id}
              to={`/producto/${product.id}`}
              state={{ mode: "renta" }}
              className="group transition-all"
            >
              <div className="relative overflow-hidden aspect-square mb-3">
                <ImageWithFallback
                  src={product.images[0] || ""}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h3 className="text-lg">{product.name}</h3>
                <p className="text-2xl text-[#f9ba4a] mt-2">
                  Desde ${product.priceRentaDia.toLocaleString()} <span className="text-sm">por día</span>
                </p>
                <div className="mt-3">
                  <button className="text-[#f9ba4a] hover:text-[#e5a935] transition-colors text-sm">
                    Ver detalles →
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
