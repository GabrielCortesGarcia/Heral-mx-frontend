import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { Toaster } from "sonner@2.0.3";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { CartSidebar, CartItem } from "./components/CartSidebar";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { Rent } from "./pages/Rent";
import { Sale } from "./pages/Sale";
import { ProductDetail } from "./pages/ProductDetail";
import { Contact } from "./pages/Contact";
import { RepairForm } from "./pages/RepairForm";
import { AdminLogin } from "./admin/Login";
import { AdminLayout } from "./admin/AdminLayout";
import { SaleProducts } from "./admin/SaleProducts";
import { RentProducts } from "./admin/RentProducts";
import { ProductForm } from "./admin/ProductForm";
import { Categories } from "./admin/Categories";
import "./styles/datepicker-custom.css";

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (item: Omit<CartItem, "id">) => {
    const newItem: CartItem = {
      ...item,
      id: Date.now().toString(),
    };
    setCartItems((prev) => [...prev, newItem]);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster position="bottom-left" richColors />
      <Routes>
        {/* Public Routes */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col">
              <Header
                onCartClick={() => setCartOpen(true)}
                cartItemsCount={cartItems.length}
              />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/renta" element={<Rent />} />
                  <Route path="/venta" element={<Sale />} />
                  <Route
                    path="/producto/:id"
                    element={<ProductDetail onAddToCart={handleAddToCart} />}
                  />
                  <Route path="/contacto" element={<Contact />} />
                  <Route path="/reparacion" element={<RepairForm />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
              <WhatsAppButton />
              <CartSidebar
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
                items={cartItems}
                onRemoveItem={handleRemoveFromCart}
                onClearCart={handleClearCart}
              />
            </div>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/productos-venta" replace />} />
          <Route path="venta" element={<Navigate to="/admin/productos-venta" replace />} />
          <Route path="renta" element={<Navigate to="/admin/productos-renta" replace />} />
          <Route path="productos-venta" element={<SaleProducts />} />
          <Route path="productos-renta" element={<RentProducts />} />
          <Route path="producto/:id" element={<ProductForm />} />
          <Route path="categorias" element={<Categories />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;