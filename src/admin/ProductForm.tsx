import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ChevronLeft, Upload, X, Save } from "lucide-react";
import { toast } from "sonner";
import { addProduct, updateProduct, getProductById } from "../utils/productStorage";

interface ProductFormData {
  name: string;
  description: string;
  category: string;
  availableFor: "venta" | "renta";
  priceVenta: string;
  priceRentaDia: string;
  isOffer: boolean;
  images: string[];
}

const categories = ["Demolición", "Concreto", "Compactado", "Generador", "Forja", "Carpinteria"];

export function ProductForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const isEdit = id !== "nuevo";
  
  // Determinar el tipo de producto desde la URL o desde el estado de navegación
  const searchParams = new URLSearchParams(location.search);
  const productType = (searchParams.get("type") as "venta" | "renta") || "venta";

  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    description: "",
    category: categories[0],
    availableFor: productType,
    priceVenta: "",
    priceRentaDia: "",
    isOffer: false,
    images: [],
  });

  // Cargar datos del producto si estamos editando
  useEffect(() => {
    if (isEdit && id) {
      const product = getProductById(id);
      if (product) {
        setFormData({
          name: product.name,
          description: product.description,
          category: product.category,
          availableFor: product.availableFor,
          priceVenta: product.priceVenta.toString(),
          priceRentaDia: product.priceRentaDia.toString(),
          isOffer: product.isOffer,
          images: product.images,
        });
      }
    }
  }, [id, isEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Simulate image upload
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newImages],
      }));
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar que se hayan ingresado los precios necesarios
    if (formData.availableFor === "venta" && !formData.priceVenta) {
      toast.error("Por favor, ingresa el precio de venta");
      return;
    }
    if (formData.availableFor === "renta" && !formData.priceRentaDia) {
      toast.error("Por favor, ingresa el precio de renta por día");
      return;
    }

    // Validar que tenga al menos una imagen
    if (formData.images.length === 0) {
      toast.error("Por favor, agrega al menos una imagen del producto");
      return;
    }
    
    // Preparar datos del producto
    const productData = {
      name: formData.name,
      description: formData.description,
      category: formData.category,
      availableFor: formData.availableFor,
      priceVenta: parseFloat(formData.priceVenta) || 0,
      priceRentaDia: parseFloat(formData.priceRentaDia) || 0,
      isOffer: formData.isOffer,
      images: formData.images,
    };

    try {
      if (isEdit && id) {
        // Actualizar producto existente
        const updated = updateProduct(id, productData);
        if (updated) {
          toast.success("Producto actualizado exitosamente");
          // Navegar a la página correspondiente según el tipo de producto
          const targetPage = formData.availableFor === "venta" ? "/admin/productos-venta" : "/admin/productos-renta";
          navigate(targetPage);
        } else {
          toast.error("No se pudo actualizar el producto");
        }
      } else {
        // Crear nuevo producto
        addProduct(productData);
        toast.success("Producto creado exitosamente");
        // Navegar a la página correspondiente según el tipo de producto
        const targetPage = formData.availableFor === "venta" ? "/admin/productos-venta" : "/admin/productos-renta";
        navigate(targetPage);
      }
    } catch (error) {
      toast.error("Error al guardar el producto");
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <button
        onClick={() => {
          const targetPage = formData.availableFor === "venta" ? "/admin/productos-venta" : "/admin/productos-renta";
          navigate(targetPage);
        }}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ChevronLeft className="w-5 h-5" />
        Volver a productos
      </button>

      <div className="mb-6">
        <h1>{isEdit ? "Editar Producto" : "Nuevo Producto"}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border-2 border-border p-6">
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block mb-2">
                Nombre del producto *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                placeholder="Ej: Excavadora Compacta"
              />
            </div>

            <div>
              <label htmlFor="category" className="block mb-2">
                Categoría *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block mb-2">
              Descripción *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors resize-none"
              placeholder="Describe las características del producto..."
            />
          </div>

          {/* Images */}
          <div>
            <label className="block mb-2">Imágenes del producto</label>
            <div className="border-2 border-dashed border-border rounded-sm p-6 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                Arrastra las imágenes aquí o haz clic para seleccionar
              </p>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-2 cursor-pointer inline-block transition-colors"
              >
                Seleccionar imágenes
              </label>
            </div>

            {formData.images.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mt-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Preview ${index + 1}`}
                      className="w-full aspect-square object-cover border-2 border-border"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-destructive text-white p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Prices */}
          <div>
            <h3 className="mb-4">Precios</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {/* Precio de Venta - Solo si es venta */}
              {formData.availableFor === "venta" && (
                <div>
                  <label htmlFor="priceVenta" className="block mb-2">
                    Venta ($) *
                  </label>
                  <input
                    type="number"
                    id="priceVenta"
                    name="priceVenta"
                    value={formData.priceVenta}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                    placeholder="0"
                  />
                </div>
              )}

              {/* Precio de Renta - Solo si es renta */}
              {formData.availableFor === "renta" && (
                <div>
                  <label htmlFor="priceRentaDia" className="block mb-2">
                    Renta por día ($) *
                  </label>
                  <input
                    type="number"
                    id="priceRentaDia"
                    name="priceRentaDia"
                    value={formData.priceRentaDia}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                    placeholder="0"
                    step="0.01"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Offer Toggle - Solo visible para productos de venta únicamente */}
          {formData.availableFor === "venta" && (
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isOffer"
                name="isOffer"
                checked={formData.isOffer}
                onChange={handleChange}
                className="w-5 h-5 border-2 border-border rounded-sm"
              />
              <label htmlFor="isOffer" className="cursor-pointer">
                Marcar como producto en oferta
              </label>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t-2 border-border">
            <button
              type="submit"
              className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-8 py-3 border-2 border-[#1a1a1a] transition-colors inline-flex items-center gap-2"
            >
              <Save className="w-5 h-5" />
              Guardar producto
            </button>
            <button
              type="button"
              onClick={() => {
                const targetPage = formData.availableFor === "venta" ? "/admin/productos-venta" : "/admin/productos-renta";
                navigate(targetPage);
              }}
              className="px-8 py-3 border-2 border-border hover:bg-muted transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}