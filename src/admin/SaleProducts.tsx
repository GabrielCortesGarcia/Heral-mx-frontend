import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Pencil, Trash2, Filter } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { getProducts, deleteProduct as deleteProductFromStorage, Product } from "../utils/productStorage";

const categories = ["Demolición", "Concreto", "Compactado", "Generador", "Forja", "Carpinteria"];

export function SaleProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    productId: string | null;
  }>({ isOpen: false, productId: null });

  // Cargar productos al montar el componente
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const loadedProducts = getProducts();
    // Filtrar solo productos disponibles para venta
    const saleProducts = loadedProducts.filter(
      (product) => product.availableFor === "venta"
    );
    setProducts(saleProducts);
  };

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "Todas") return true;
    return product.category === selectedCategory;
  });

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm({ isOpen: true, productId: id });
  };

  const confirmDelete = () => {
    if (deleteConfirm.productId) {
      const success = deleteProductFromStorage(deleteConfirm.productId);
      if (success) {
        loadProducts(); // Recargar lista de productos
        toast.success("Producto eliminado exitosamente");
      } else {
        toast.error("Error al eliminar el producto");
      }
    }
    setDeleteConfirm({ isOpen: false, productId: null });
  };

  const cancelDelete = () => {
    setDeleteConfirm({ isOpen: false, productId: null });
  };

  const navigate = useNavigate();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="mb-1">Productos en Venta</h1>
          <p className="text-muted-foreground">
            Administra los productos disponibles para venta
          </p>
        </div>
        <Link
          to="/admin/producto/nuevo?type=venta"
          className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-3 border-2 border-[#1a1a1a] transition-colors inline-flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Producto
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
          >
            <option value="Todas">Todas las categorías</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white border-2 border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b-2 border-border">
              <tr>
                <th className="text-left px-4 py-3">Imagen</th>
                <th className="text-left px-4 py-3">Nombre</th>
                <th className="text-left px-4 py-3">Categoría</th>
                <th className="text-left px-4 py-3">Precio de Venta</th>
                <th className="text-left px-4 py-3">Tipo</th>
                <th className="text-left px-4 py-3">Estado</th>
                <th className="text-right px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-muted-foreground">
                    No se encontraron productos en venta
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border">
                    <td className="px-4 py-3">
                      <ImageWithFallback
                        src={product.images[0] || ""}
                        alt={product.name}
                        className="w-16 h-16 object-cover border border-border"
                      />
                    </td>
                    <td className="px-4 py-3">{product.name}</td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3 text-center">
                      ${(product.priceVenta || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-green-100 text-green-800 px-2 py-1 text-sm rounded">
                        Solo Venta
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {product.isOffer && (
                        <span className="bg-[#f9ba4a] text-[#1a1a1a] px-2 py-1 text-sm">
                          Oferta
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/producto/${product.id}`}
                          className="p-2 hover:bg-muted transition-colors"
                          title="Editar"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteClick(product.id)}
                          className="p-2 hover:bg-destructive/10 text-destructive transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Confirmar eliminación"
        message="¿Estás seguro de eliminar este producto?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}