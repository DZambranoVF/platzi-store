'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Phone, ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: '¿Cuáles son los tiempos de envío?',
    answer:
      'Realizamos envíos a toda Colombia en 5-7 días hábiles después de confirmar el pago. Para algunas ciudades el envío es más rápido.',
  },
  {
    question: '¿Cuál es la política de devoluciones?',
    answer:
      'Tenemos una política de devolución de 30 días. Si el producto no cumple tus expectativas, podés devolverlo sin preguntas.',
  },
  {
    question: '¿Ofrecen envío gratis?',
    answer: 'Sí, el envío es gratis en compras mayores a $150.000 COP. Para compras menores, el costo del envío es de $15.000.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer:
      'Aceptamos tarjetas de crédito (Visa, Mastercard, American Express) y pronto integraremos más opciones como transferencia bancaria y billetera digital.',
  },
  {
    question: '¿Los productos tienen garantía?',
    answer:
      'Todos nuestros productos tienen garantía contra defectos de fabricación. Si encuentras algún problema, contáctanos y lo resolvemos.',
  },
  {
    question: '¿Hacen envíos al exterior?',
    answer:
      'Por el momento solo hacemos envíos dentro de Colombia. Estamos trabajando en expandir nuestro servicio internacionalmente.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    subject: 'Pedidos',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', orderNumber: '', subject: 'Pedidos', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-display font-bold text-5xl mb-4">¿Cómo podemos ayudarte?</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Estamos aquí para responder tus preguntas y resolver cualquier problema.
        </p>
      </motion.div>

      {/* Contact & FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-platzi-muted/20 rounded-lg p-8 border border-platzi-muted"
        >
          <h2 className="font-display font-bold text-2xl mb-6">Envíanos un Mensaje</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Nombre *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Número de Pedido (opcional)</label>
              <input
                type="text"
                value={formData.orderNumber}
                onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all"
                placeholder="PLZ-XXXX-XXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Asunto *</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white focus:outline-none focus:border-platzi-green transition-all"
              >
                <option>Pedidos</option>
                <option>Cambios y Devoluciones</option>
                <option>Producto Dañado</option>
                <option>Otro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Mensaje *</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all resize-none h-32"
                placeholder="Cuéntanos qué necesitas..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full hover:shadow-glow-green transition-all disabled:opacity-50"
              disabled={submitted}
            >
              {submitted ? '✓ Mensaje enviado' : 'Enviar Mensaje'}
            </motion.button>
          </form>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {[
            {
              icon: MessageSquare,
              title: 'Chat en Vivo',
              description: 'Soporte en tiempo real',
              action: 'Iniciar chat',
            },
            {
              icon: Mail,
              title: 'Email',
              description: 'soporte@platzistore.co',
              action: 'Enviar email',
            },
            {
              icon: Phone,
              title: 'WhatsApp',
              description: '+57 300 1234567',
              action: 'Escribir',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-platzi-muted/20 rounded-lg p-6 border border-platzi-muted hover:border-platzi-green transition-colors group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4">
                <item.icon className="w-6 h-6 text-platzi-green flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-400 mb-3">{item.description}</p>
                  <button className="text-sm text-platzi-green hover:underline">
                    {item.action} →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* FAQ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="font-display font-bold text-3xl mb-8 text-center">Preguntas Frecuentes</h2>

        <div className="space-y-3 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              className="bg-platzi-muted/20 rounded-lg border border-platzi-muted overflow-hidden"
              whileHover={{ borderColor: '#98CA3F' }}
            >
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-platzi-muted/30 transition-colors"
              >
                <span className="font-semibold text-white text-left">{faq.question}</span>
                <motion.div
                  animate={{ rotate: expandedFAQ === idx ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-platzi-green" />
                </motion.div>
              </button>

              {expandedFAQ === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.2 }}
                  className="px-6 py-4 border-t border-platzi-muted bg-platzi-darker/50"
                >
                  <p className="text-gray-300">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
