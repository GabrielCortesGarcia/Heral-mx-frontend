import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

interface HeaderProps {
  onCartClick: () => void;
  cartItemsCount: number;
}

export function Header({ onCartClick, cartItemsCount }: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/admin" className="flex items-center gap-2">
            <Logo className="h-10 sm:h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              onClick={(e) => {
                if (isActive("/")) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`transition-colors ${
                isActive("/")
                  ? "text-[#f9ba4a] font-semibold"
                  : "text-foreground hover:text-[#f9ba4a]"
              }`}
            >
              Inicio
            </Link>
            <Link
              to="/renta"
              className={`transition-colors ${
                isActive("/renta")
                  ? "text-[#f9ba4a] font-semibold"
                  : "text-foreground hover:text-[#f9ba4a]"
              }`}
            >
              Renta
            </Link>
            <Link
              to="/venta"
              className={`transition-colors ${
                isActive("/venta")
                  ? "text-[#f9ba4a] font-semibold"
                  : "text-foreground hover:text-[#f9ba4a]"
              }`}
            >
              Venta
            </Link>
            <Link
              to="/reparacion"
              className={`transition-colors ${
                isActive("/reparacion")
                  ? "text-[#f9ba4a] font-semibold"
                  : "text-foreground hover:text-[#f9ba4a]"
              }`}
            >
              Reparación
            </Link>
            <Link
              to="/contacto"
              className={`transition-colors ${
                isActive("/contacto")
                  ? "text-[#f9ba4a] font-semibold"
                  : "text-foreground hover:text-[#f9ba4a]"
              }`}
            >
              Contacto
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-muted rounded-sm transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-muted rounded-sm transition-colors"
              aria-label="Carrito"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#f9ba4a] text-[#1a1a1a] text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-semibold">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-sm transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="py-4 border-t border-border">
            <input
              type="text"
              placeholder="Buscar maquinaria..."
              className="w-full px-4 py-2 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#f9ba4a]"
              autoFocus
            />
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-sm transition-colors ${
                isActive("/")
                  ? "bg-[#ffdba4] text-[#1a1a1a] font-semibold"
                  : "hover:bg-muted"
              }`}
            >
              Inicio
            </Link>
            <Link
              to="/renta"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-sm transition-colors ${
                isActive("/renta")
                  ? "bg-[#ffdba4] text-[#1a1a1a] font-semibold"
                  : "hover:bg-muted"
              }`}
            >
              Renta
            </Link>
            <Link
              to="/venta"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-sm transition-colors ${
                isActive("/venta")
                  ? "bg-[#ffdba4] text-[#1a1a1a] font-semibold"
                  : "hover:bg-muted"
              }`}
            >
              Venta
            </Link>
            <Link
              to="/reparacion"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-sm transition-colors ${
                isActive("/reparacion")
                  ? "bg-[#ffdba4] text-[#1a1a1a] font-semibold"
                  : "hover:bg-muted"
              }`}
            >
              Reparación
            </Link>
            <Link
              to="/contacto"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2 rounded-sm transition-colors ${
                isActive("/contacto")
                  ? "bg-[#ffdba4] text-[#1a1a1a] font-semibold"
                  : "hover:bg-muted"
              }`}
            >
              Contacto
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}