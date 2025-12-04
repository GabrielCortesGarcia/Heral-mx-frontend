import { X, ShoppingCart, Trash2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export interface CartItem {
  id: string;
  name: string;
  image: string;
  mode: "renta" | "venta";
  price: number;
  period?: "hora" | "dia" | "semana" | "mes";
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartSidebar({ isOpen, onClose, items, onRemoveItem, onClearCart }: CartSidebarProps) {
  const navigate = useNavigate();
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    correo: "",
  });

  const handleSendWhatsApp = () => {
    // Mostrar el formulario primero
    setShowForm(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validar que todos los campos estén llenos
    if (!formData.nombre || !formData.telefono || !formData.correo) {
      alert("Por favor, completa todos los campos");
      return;
    }

    const whatsappNumber = "+522202073315";
    let message = "Hola, me gustaría solicitar:\n\n";
    
    // Agregar datos del cliente
    message += `*DATOS DEL CLIENTE*\n`;
    message += `Nombre/Empresa: ${formData.nombre}\n`;
    message += `Teléfono: ${formData.telefono}\n`;
    message += `Correo: ${formData.correo}\n\n`;
    
    message += `*PRODUCTOS SOLICITADOS*\n`;
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Modalidad: ${item.mode === "renta" ? "Renta" : "Venta"}\n`;
      if (item.period) {
        message += `   Período: ${item.period}\n`;
      }
      message += `   Precio estimado: $${item.price.toLocaleString()}\n\n`;
    });

    message += `Total estimado: $${total.toLocaleString()}\n\n`;
    message += "¿Podrían darme más información?";

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    
    // Cerrar el formulario y resetear datos
    setShowForm(false);
    setFormData({ nombre: "", telefono: "", correo: "" });
    
    // Limpiar el carrito
    onClearCart();
    
    // Cerrar el sidebar del carrito
    onClose();
    
    // Redirigir al inicio
    navigate("/");
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setFormData({ nombre: "", telefono: "", correo: "" });
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <h2>Carrito</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-sm transition-colors"
              aria-label="Cerrar carrito"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <ShoppingCart className="w-16 h-16 mb-4 opacity-50" />
                <p>Tu carrito está vacío</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 border border-border rounded-sm"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-sm flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.mode === "renta" ? "Renta" : "Venta"}
                        {item.period && ` - ${item.period}`}
                      </p>
                      <p className="font-semibold text-[#f9ba4a] mt-1">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-sm transition-colors flex-shrink-0"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total estimado:</span>
                <span className="text-2xl font-bold text-[#f9ba4a]">
                  ${total.toLocaleString()}
                </span>
              </div>
              <button
                onClick={handleSendWhatsApp}
                className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-3 px-4 rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Continuar compra por WhatsApp
              </button>
              <p className="text-xs text-center text-muted-foreground">
                Te enviaremos la solicitud completa por WhatsApp
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-[60]"
            onClick={handleCloseForm}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-lg shadow-2xl z-[70] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Tus datos</h3>
              <button
                onClick={handleCloseForm}
                className="p-2 hover:bg-muted rounded-sm transition-colors"
                aria-label="Cerrar formulario"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6">
              Por favor, completa tus datos para continuar con la solicitud por WhatsApp
            </p>

            <form onSubmit={handleSubmitForm} className="space-y-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium mb-2">
                  Nombre / Empresa *
                </label>
                <input
                  type="text"
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#f9ba4a]"
                  placeholder="Ej: Juan Pérez / Constructora ABC"
                  required
                />
              </div>

              <div>
                <label htmlFor="telefono" className="block text-sm font-medium mb-2">
                  Número de Teléfono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#f9ba4a]"
                  placeholder="Ej: 55 1234 5678"
                  required
                />
              </div>

              <div>
                <label htmlFor="correo" className="block text-sm font-medium mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  id="correo"
                  value={formData.correo}
                  onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#f9ba4a]"
                  placeholder="Ej: correo@ejemplo.com"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 px-4 py-2 border border-border rounded-sm hover:bg-muted transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 py-2 rounded-sm transition-colors flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Enviar
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </>
  );
}
