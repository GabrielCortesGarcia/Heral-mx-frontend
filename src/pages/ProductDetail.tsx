import { useState, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, Wrench, Calendar, ChevronLeft, Check } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CartItem } from "../components/CartSidebar";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const productData: Record<string, any> = {
  "1": {
    name: "Excavadora Compacta",
    brand: "Caterpillar",
    referenceImage: "https://images.unsplash.com/photo-1652922660696-60c68ec51582?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGNhdmF0b3IlMjBjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2NDA3MzM4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1652922660696-60c68ec51582?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGNhdmF0b3IlMjBjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2NDA3MzM4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxleGNhdmF0b3IlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzY0MDczMzg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxleGNhdmF0b3IlMjBtYWNoaW5lfGVufDF8fHx8MTc2NDA3MzM4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1572542750987-43ebf64d2b8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxleGNhdmF0b3IlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDczMzg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Excavadora compacta ideal para trabajos en espacios reducidos. Potente motor diésel, brazo extensible y cabina con aire acondicionado. Perfecta para proyectos de construcción urbana.",
    prices: {
      venta: 850000,
      renta: {
        hora: 450,
        dia: 3500,
        semana: 20000,
        mes: 75000,
      },
    },
  },
  "2": {
    name: "Compresor Industrial",
    brand: "Atlas Copco",
    referenceImage: "https://images.unsplash.com/photo-1563456020111-f02d832ae94c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb21wcmVzc29yJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NjQwODczODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1563456020111-f02d832ae94c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb21wcmVzc29yJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NjQwODczODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1649017109134-f7686437a966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDg4NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmR1c3RyaWFsJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDA4NzM4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Compresor de aire de alta capacidad, ideal para herramientas neumáticas. Tanque de 100 litros, motor de 3HP. Portátil y eficiente.",
    prices: {
      venta: 15000,
      renta: {
        hora: 80,
        dia: 1200,
        semana: 7000,
        mes: 25000,
      },
    },
  },
  "3": {
    name: "Taladro Percutor",
    brand: "DeWalt",
    referenceImage: "https://images.unsplash.com/photo-1593307315564-c96172dc89dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGRyaWxsJTIwdG9vbHx8ZW58MXx8fHwxNzY0MDkxMTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1593307315564-c96172dc89dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGRyaWxsJTIwdG9vbHx8ZW58MXx8fHwxNzY0MDkxMTEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwb3dlciUyMGRyaWxsfGVufDF8fHx8MTc2NDA5MTExMnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkcmlsbCUyMHRvb2x8ZW58MXx8fHwxNzY0MDkxMTEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1614963366795-38e7415bec98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwb3dlciUyMHRvb2xzfGVufDF8fHx8MTc2NDA5MTExMnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Taladro percutor profesional de 1200W. Mandril de 13mm, velocidad variable y función de percusión. Incluye maletín y accesorios.",
    prices: {
      venta: 8500,
      renta: {
        hora: 50,
        dia: 850,
        semana: 4500,
        mes: 15000,
      },
    },
  },
  "4": {
    name: "Andamio Modular 6m",
    brand: "Layher",
    referenceImage: "https://images.unsplash.com/photo-1649691594234-525b1bfe01f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdG9vbHMlMjB3YXJlaG91c2V8ZW58MXx8fHwxNzY0MTc5Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1649691594234-525b1bfe01f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdG9vbHMlMjB3YXJlaG91c2V8ZW58MXx8fHwxNzY0MTc5Njg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzY2FmZm9sZGluZ3xlbnwxfHx8fDE3NjQxNzk2ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2NDE3OTY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Andamio modular de aluminio de alta resistencia, alcanza hasta 6 metros de altura. Sistema de seguridad certificado, fácil montaje y desmontaje. Ideal para trabajos en altura.",
    prices: {
      venta: 35000,
      renta: {
        hora: 150,
        dia: 2100,
        semana: 12000,
        mes: 42000,
      },
    },
  },
  "5": {
    name: "Generador Eléctrico",
    brand: "Honda",
    referenceImage: "https://images.unsplash.com/photo-1649017109134-f7686437a966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDg4NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1649017109134-f7686437a966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYWNoaW5lcnklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY0MDg4NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1621905252507-0d5e7a8e2f8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0b3IlMjBlbGVjdHJpY3xlbnwxfHx8fDE3NjQwODg1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmR1c3RyaWFsJTIwbWFjaGluZXJ5fGVufDF8fHx8MTc2NDA4ODU5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwb3dlciUyMGdlbmVyYXRvcnxlbnwxfHx8fDE3NjQwODg1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Generador eléctrico portátil de 5000W. Motor de gasolina de 4 tiempos, bajo consumo de combustible. Arranque eléctrico y manual. Perfecto para obras sin suministro eléctrico.",
    prices: {
      venta: 45000,
      renta: {
        hora: 200,
        dia: 2800,
        semana: 16000,
        mes: 55000,
      },
    },
  },
  "6": {
    name: "Martillo Demoledor",
    brand: "Bosch",
    referenceImage: "https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    images: [
      "https://images.unsplash.com/photo-1685320198649-781e83a61de4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1593307315564-c96172dc89dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkZW1vbGl0aW9uJTIwaGFtbWVyfGVufDF8fHx8MTc2NDE3OTY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwb3dlciUyMHRvb2x8ZW58MXx8fHwxNzY0MTc5NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Martillo demoledor eléctrico de alta potencia 1500W. Sistema anti-vibración, empuñadura ergonómica. Incluye cinceles y punta plana. Ideal para demoliciones y picado de concreto.",
    prices: {
      venta: 9500,
      renta: {
        hora: 75,
        dia: 950,
        semana: 5500,
        mes: 18000,
      },
    },
  },
};

interface ProductDetailProps {
  onAddToCart: (item: Omit<CartItem, "id">) => void;
}

export function ProductDetail({ onAddToCart }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const product = productData[id || ""];

  // Get the mode from location state, default to "renta"
  const initialMode = (location.state as { mode?: "renta" | "venta" })?.mode || "renta";
  const [selectedMode, setSelectedMode] = useState<"renta" | "venta">(initialMode);
  const [selectedPeriod, setSelectedPeriod] = useState<"hora" | "dia" | "semana" | "mes">("dia");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  
  const startDateRef = useRef<DatePicker>(null);
  const endDateRef = useRef<DatePicker>(null);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p>Producto no encontrado</p>
      </div>
    );
  }

  // Calculate rental period and price
  const calculateRentalPrice = () => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // If less than 24 hours, charge by hour
    if (diffHours <= 24) {
      return diffHours * product.prices.renta.hora;
    }
    // If less than 7 days, charge by day
    else if (diffDays <= 7) {
      return diffDays * product.prices.renta.dia;
    }
    // If less than 30 days, charge by week
    else if (diffDays <= 30) {
      const weeks = Math.ceil(diffDays / 7);
      return weeks * product.prices.renta.semana;
    }
    // If more than 30 days, charge by month
    else {
      const months = Math.ceil(diffDays / 30);
      return months * product.prices.renta.mes;
    }
  };

  const getRentalPeriodLabel = () => {
    if (!startDate || !endDate) return "";
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffHours <= 24) {
      return `${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    } else if (diffDays <= 7) {
      return `${diffDays} día${diffDays > 1 ? 's' : ''}`;
    } else if (diffDays <= 30) {
      const weeks = Math.ceil(diffDays / 7);
      return `${weeks} semana${weeks > 1 ? 's' : ''}`;
    } else {
      const months = Math.ceil(diffDays / 30);
      return `${months} mes${months > 1 ? 'es' : ''}`;
    }
  };

  const currentPrice = selectedMode === "venta" 
    ? product.prices.venta 
    : calculateRentalPrice();

  const handleAddToCart = () => {
    if (selectedMode === "renta" && (!startDate || !endDate)) {
      toast.error("Por favor selecciona el rango de fechas para la renta");
      return;
    }
    
    onAddToCart({
      name: product.name,
      image: product.images[0],
      mode: selectedMode,
      price: currentPrice,
      period: selectedMode === "renta" ? getRentalPeriodLabel() : undefined,
    });
    toast.success("Producto agregado al carrito");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ChevronLeft className="w-5 h-5" />
        Volver
      </button>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Gallery */}
        <div>
          <div className="border-2 border-border overflow-hidden mb-4">
            <ImageWithFallback
              src={
                selectedMode === "renta" 
                  ? product.referenceImage 
                  : product.images[Math.min(currentImageIndex, product.images.length - 1)] || product.referenceImage
              }
              alt={product.name}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          {/* Thumbnail Gallery - Only show in venta mode and if there are multiple images */}
          {selectedMode === "venta" && product.images && product.images.length > 1 && (
            <div className="grid grid-cols-5 gap-2">
              {product.images.slice(0, 5).map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`border-2 transition-colors ${
                    currentImageIndex === index
                      ? "border-[#f9ba4a]"
                      : "border-border hover:border-[#f9ba4a]"
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="mb-4 font-bold">{product.name}</h1>
          
          {/* Brand - Only show in venta mode */}
          {selectedMode === "venta" && (
            <div className="mb-4 flex items-center gap-2">
              <span className="text-muted-foreground">Marca:</span>
              <span className="text-[#f9ba4a]">{product.brand}</span>
            </div>
          )}
          
          <p className="text-muted-foreground mb-6">{product.description}</p>

          {/* Period Selector */}
          {selectedMode === "renta" && (
            <div className="mb-6">
              <label className="block mb-3">Período de renta</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Fecha inicio</label>
                  <div className="relative">
                    <DatePicker
                      ref={startDateRef}
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      minDate={new Date()}
                      className="w-full p-3 pr-12 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                    />
                    <Calendar 
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground cursor-pointer" 
                      onClick={() => startDateRef.current?.setFocus()}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Fecha fin</label>
                  <div className="relative">
                    <DatePicker
                      ref={endDateRef}
                      selected={endDate}
                      onChange={(date) => setEndDate(date)}
                      minDate={startDate || undefined}
                      className="w-full p-3 pr-12 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                    />
                    <Calendar 
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground cursor-pointer" 
                      onClick={() => endDateRef.current?.setFocus()}
                    />
                  </div>
                </div>
              </div>
              {startDate && endDate && (
                <div className="mt-3 text-sm text-muted-foreground">
                  Período: {getRentalPeriodLabel()}
                </div>
              )}
            </div>
          )}

          {/* Price */}
          <div className="bg-[#ffdba4] border-2 border-[#f9ba4a] p-6 mb-6">
            <div className="text-sm text-muted-foreground mb-1">
              {selectedMode === "renta" 
                ? (startDate && endDate ? `Precio total por ${getRentalPeriodLabel()}` : "Selecciona el período de renta")
                : "Precio de venta"
              }
            </div>
            <div className="text-4xl text-[#1a1a1a]">
              ${currentPrice.toLocaleString()}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] py-4 px-6 border-2 border-[#1a1a1a] transition-colors"
          >
            Agregar al carrito
          </button>

          <p className="text-sm text-muted-foreground mt-4 text-center">
            El precio es estimado. Te contactaremos para confirmar disponibilidad.
          </p>
        </div>
      </div>
    </div>
  );
}