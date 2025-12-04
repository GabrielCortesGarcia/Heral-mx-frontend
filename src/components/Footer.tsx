import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[rgb(92,92,92)] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <Link to="/admin" className="inline-block mb-4">
              <Logo className="h-12 w-auto" />
            </Link>
            <p className="text-gray-300 mt-4">
              Renta, venta y reparación de maquinaria ligera. ¡Somos tu socio estratégico en la construcción!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#f9ba4a] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/catalogo" className="text-gray-300 hover:text-[#f9ba4a] transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-gray-300 hover:text-[#f9ba4a] transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/reparacion" className="text-gray-300 hover:text-[#f9ba4a] transition-colors">
                  Servicio de Reparación
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#f9ba4a] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300">+52 818-050-9204</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#f9ba4a] flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:contacto@heral.com.mx" className="text-gray-300 hover:text-[#f9ba4a] transition-colors">
                    contacto@heral.com.mx
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#f9ba4a] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300">
                    Guadalupe Nuevo León, México.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p className="text-[rgb(0,0,0)]">&copy; {new Date().getFullYear()} HERAL. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}