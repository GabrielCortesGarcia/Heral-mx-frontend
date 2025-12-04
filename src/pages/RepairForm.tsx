import { useState } from "react";
import { Wrench, Calendar, MapPin, Phone, FileText, Send } from "lucide-react";

export function RepairForm() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    date: "",
    description: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send via WhatsApp
    const whatsappNumber = "525512345678";
    const message = `Solicitud de Reparación:\n\nNombre: ${formData.name}\nDirección: ${formData.address}\nFecha solicitada: ${formData.date}\nTeléfono: ${formData.phone}\n\nDescripción del problema:\n${formData.description}`;
    
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    
    setSubmitted(true);
    setFormData({ name: "", address: "", date: "", description: "", phone: "" });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ffdba4] border-2 border-[#f9ba4a] mb-4">
          <Wrench className="w-8 h-8 text-[#1a1a1a]" />
        </div>
        <h1 className="mb-4">Solicitud de Reparación</h1>
        <p className="text-muted-foreground text-lg">
          Completa el formulario y nuestro equipo verificará la disponibilidad por WhatsApp
        </p>
      </div>

      {/* Form */}
      <div className="border-2 border-border p-6 md:p-8 bg-white">
        {submitted && (
          <div className="bg-green-50 border-2 border-green-500 text-green-800 p-4 mb-6">
            <p>¡Solicitud enviada! Te contactaremos pronto por WhatsApp.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-[#f9ba4a]" />
              Nombre del cliente *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
              placeholder="Tu nombre completo"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="flex items-center gap-2 mb-2">
              <Phone className="w-4 h-4 text-[#f9ba4a]" />
              Teléfono *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
              placeholder="(55) 1234-5678"
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-[#f9ba4a]" />
              Dirección del servicio *
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
              placeholder="Dirección completa donde se realizará el servicio"
            />
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-[#f9ba4a]" />
              Fecha solicitada *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="flex items-center gap-2 mb-2">
              <Wrench className="w-4 h-4 text-[#f9ba4a]" />
              Descripción del problema *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors resize-none"
              placeholder="Describe detalladamente el problema con tu maquinaria..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] py-4 px-6 border-2 border-[#1a1a1a] transition-colors flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Enviar solicitud
          </button>

          {/* Note */}
          <div className="bg-[#ffdba4] border-2 border-[#f9ba4a] p-4 text-center">
            <p className="text-sm text-[#1a1a1a]">
              <strong>Nota:</strong> El equipo verificará disponibilidad y te contactará por WhatsApp para confirmar la cita de reparación.
            </p>
          </div>
        </form>
      </div>

      {/* Additional Info */}
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="text-center p-4 border-2 border-border">
          <Calendar className="w-8 h-8 text-[#f9ba4a] mx-auto mb-2" />
          <h3 className="mb-1">Respuesta rápida</h3>
          <p className="text-sm text-muted-foreground">
            Te contactamos en menos de 24 horas
          </p>
        </div>
        <div className="text-center p-4 border-2 border-border">
          <Wrench className="w-8 h-8 text-[#f9ba4a] mx-auto mb-2" />
          <h3 className="mb-1">Técnicos expertos</h3>
          <p className="text-sm text-muted-foreground">
            Personal capacitado y certificado
          </p>
        </div>
        <div className="text-center p-4 border-2 border-border">
          <MapPin className="w-8 h-8 text-[#f9ba4a] mx-auto mb-2" />
          <h3 className="mb-1">Servicio a domicilio</h3>
          <p className="text-sm text-muted-foreground">
            Nosotros vamos hasta tu obra
          </p>
        </div>
        <div className="text-center p-4 border-2 border-border">
          <Phone className="w-8 h-8 text-[#f9ba4a] mx-auto mb-2" />
          <h3 className="mb-1">Soporte continuo</h3>
          <p className="text-sm text-muted-foreground">
            Seguimiento de tu reparación
          </p>
        </div>
      </div>
    </div>
  );
}