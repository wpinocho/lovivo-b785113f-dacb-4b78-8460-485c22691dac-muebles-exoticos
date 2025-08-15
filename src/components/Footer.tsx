import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  console.log("Footer rendered");

  return (
    <footer className="bg-amber-900 text-amber-100 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-white">
              🌿 Muebles Exóticos
            </h4>
            <p className="text-amber-200 mb-4">
              Especialistas en muebles únicos hechos con las maderas más exóticas del mundo. 
              Calidad, belleza y sostenibilidad en cada pieza.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold mb-4 text-white">Enlaces Rápidos</h5>
            <ul className="space-y-2">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#productos" className="hover:text-white transition-colors">Productos</a></li>
              <li><a href="#sobre-nosotros" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h5 className="font-semibold mb-4 text-white">Categorías</h5>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Mesas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sillones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Estanterías</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Escritorios</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="font-semibold mb-4 text-white">Contacto</h5>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@mueblesexoticos.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Calle Artesanal, Ciudad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
          <p className="text-amber-200">
            © 2024 Muebles Exóticos. Todos los derechos reservados. 
            Hecho con ❤️ para los amantes de la madera fina.
          </p>
        </div>
      </div>
    </footer>
  );
};