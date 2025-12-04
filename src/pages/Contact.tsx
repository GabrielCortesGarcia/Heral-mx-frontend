import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate email sending
    const mailtoLink = `mailto:contacto@heral.com.mx?subject=Contacto desde web - ${formData.name}&body=Nombre: ${formData.name}%0D%0ACorreo: ${formData.email}%0D%0ATeléfono: ${formData.phone}%0D%0A%0D%0AMensaje:%0D%0A${formData.message}`;
    window.location.href = mailtoLink;
    
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="relative">
      {/* Hero Section with Industrial Background */}
      <div 
        className="relative bg-cover bg-center py-12 md:py-16"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 26, 26, 0.85), rgba(26, 26, 26, 0.85)), url('https://images.unsplash.com/photo-1639430257115-f63af9eab97d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwY29uY3JldGUlMjB0ZXh0dXJlfGVufDF8fHx8MTc2NDI4NzgzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-white mb-4 drop-shadow-2xl font-bold text-[20px]">Contáctanos</h1>
            <p className="text-[#ffdba4] drop-shadow-lg font-bold text-[32px]">
              Estamos listos para ayudarte con tu proyecto
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative -mt-12">
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* Contact Cards with 3D Effect */}
          <motion.div 
            className="bg-white border-4 border-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(249,186,74,1)] hover:shadow-[12px_12px_0px_0px_rgba(249,186,74,1)] hover:-translate-y-1 transition-all duration-300 p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-[#f9ba4a] p-3 inline-block border-4 border-[#1a1a1a] mb-4 shadow-lg">
              <Phone className="w-6 h-6 text-[#1a1a1a]" />
            </div>
            <h3 className="mb-2">Teléfono</h3>
            <p className="text-muted-foreground mb-2">+52 818-050-9204</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3">
              <Clock className="w-4 h-4 text-[#f9ba4a]" />
              <span>Lun - Vie: 8:00 AM - 6:00 PM<br />
                Sab: 8:00am - 1:00 pm
              </span>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white border-4 border-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(249,186,74,1)] hover:shadow-[12px_12px_0px_0px_rgba(249,186,74,1)] hover:-translate-y-1 transition-all duration-300 p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-[#f9ba4a] p-3 inline-block border-4 border-[#1a1a1a] mb-4 shadow-lg">
              <Mail className="w-6 h-6 text-[#1a1a1a]" />
            </div>
            <h3 className="mb-2">Correo electrónico</h3>
            <a 
              href="mailto:contacto@heral.com.mx"
              className="text-[#f9ba4a] hover:text-[#e5a935] transition-colors break-all"
            >
              contacto@heral.com.mx
            </a>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3">
              <CheckCircle className="w-4 h-4 text-[#f9ba4a]" />
              <span>Respuesta en 24 horas</span>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white border-4 border-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(249,186,74,1)] hover:shadow-[12px_12px_0px_0px_rgba(249,186,74,1)] hover:-translate-y-1 transition-all duration-300 p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-[#f9ba4a] p-3 inline-block border-4 border-[#1a1a1a] mb-4 shadow-lg">
              <MapPin className="w-6 h-6 text-[#1a1a1a]" />
            </div>
            <h3 className="mb-2">Dirección</h3>
            <p className="text-muted-foreground">
              Guadalupe Nuevo León, México.
            </p>
          </motion.div>
        </div>

        {/* Form and Map Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form with Industrial Style */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="relative bg-white border-4 border-[#1a1a1a] p-8 md:p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)]"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1759310348050-e64fead4f21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHRleHR1cmUlMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc2NDI4NzgzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
                backgroundSize: 'cover',
                backgroundBlendMode: 'overlay',
                backgroundColor: 'rgba(255, 255, 255, 0.95)'
              }}
            >
              <div className="relative z-10">
                <div className="border-l-4 border-[#f9ba4a] pl-6 mb-8">
                  <h2 className="mb-2">Envíanos un mensaje</h2>
                  <p className="text-muted-foreground">Completa el formulario y nos pondremos en contacto contigo</p>
                </div>

                {submitted && (
                  <motion.div 
                    className="bg-green-50 border-4 border-green-500 text-green-800 p-4 mb-6 shadow-lg"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      <p>¡Mensaje enviado! Te contactaremos pronto.</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#1a1a1a] focus:border-[#f9ba4a] focus:shadow-[4px_4px_0px_0px_rgba(249,186,74,0.3)] rounded-none outline-none transition-all bg-white"
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#1a1a1a] focus:border-[#f9ba4a] focus:shadow-[4px_4px_0px_0px_rgba(249,186,74,0.3)] rounded-none outline-none transition-all bg-white"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#1a1a1a] focus:border-[#f9ba4a] focus:shadow-[4px_4px_0px_0px_rgba(249,186,74,0.3)] rounded-none outline-none transition-all bg-white"
                      placeholder="(55) 1234-5678"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block mb-2">
                      Mensaje *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-[#1a1a1a] focus:border-[#f9ba4a] focus:shadow-[4px_4px_0px_0px_rgba(249,186,74,0.3)] rounded-none outline-none transition-all resize-none bg-white"
                      placeholder="Escribe tu mensaje aquí..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] py-4 px-6 border-4 border-[#1a1a1a] transition-all flex items-center justify-center gap-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1"
                  >
                    <Send className="w-5 h-5" />
                    Enviar mensaje
                  </button>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Map and Additional Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Map */}
            <div className="border-4 border-[#1a1a1a] bg-gradient-to-br from-gray-100 to-gray-200 h-[400px] lg:h-full min-h-[400px] flex items-center justify-center shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(249,186,74,0.1)_49%,rgba(249,186,74,0.1)_51%,transparent_52%)] bg-[length:20px_20px]"></div>
              <div className="relative z-10 text-center">
                <div className="bg-[#f9ba4a] p-6 inline-block border-4 border-[#1a1a1a] mb-4 shadow-lg">
                  <MapPin className="w-16 h-16 text-[#1a1a1a]" />
                </div>
                <h3 className="mb-2">Contactanos</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">
                  Conntamos con cobertura en toda el área metropolitana 
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA Section */}
        <motion.div 
          className="mt-10 bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] border-4 border-[#1a1a1a] p-6 md:p-8 text-center shadow-[12px_12px_0px_0px_rgba(249,186,74,1)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-3">¿Necesitas ayuda inmediata?</h2>
          <p className="text-[#ffdba4] mb-6 max-w-2xl mx-auto">
            Nuestro equipo está disponible para atender tus consultas sobre renta, venta o reparación de maquinaria
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+525512345678"
              className="bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] px-6 py-3 border-4 border-white transition-all inline-flex items-center justify-center gap-2 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-1"
            >
              <Phone className="w-5 h-5" />
              Llamar ahora
            </a>
            <a
              href="https://wa.me/525512345678"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-[#1a1a1a] px-6 py-3 border-4 border-white transition-all inline-flex items-center justify-center gap-2 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-1"
            >
              <Mail className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
