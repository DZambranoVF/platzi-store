'use client';

import Link from 'next/link';
import { MessageCircle, Share2, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const InstagramIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
  </svg>
);

const TwitterIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-7 9-7" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      section: 'Compra',
      links: [
        { label: 'Catálogo', href: '/catalogo' },
        { label: 'Ofertas', href: '/catalogo' },
        { label: 'Nuevo', href: '/catalogo' },
      ],
    },
    {
      section: 'Soporte',
      links: [
        { label: 'Contacto', href: '/contacto' },
        { label: 'Envíos', href: '/contacto' },
        { label: 'Devoluciones', href: '/contacto' },
      ],
    },
    {
      section: 'Legal',
      links: [
        { label: 'Términos', href: '#' },
        { label: 'Privacidad', href: '#' },
        { label: 'Cookies', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: InstagramIcon, href: '#', label: 'Instagram' },
    { icon: TwitterIcon, href: '#', label: 'Twitter/X' },
    { icon: MessageCircle, href: '#', label: 'WhatsApp' },
  ];

  return (
    <footer className="bg-platzi-darker border-t border-platzi-muted mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display font-bold text-lg mb-4">
              <span className="text-white">PLATZI</span>
              <span className="text-platzi-green"> STORE</span>
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              Viste el conocimiento. Merchandising premium para la comunidad tech de Latinoamérica.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-platzi-muted hover:bg-platzi-green hover:text-platzi-dark transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.section}>
              <h4 className="font-semibold text-sm text-white mb-4">{section.section}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-platzi-green transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-platzi-muted my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} Platzi Store. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-gray-400 hover:text-platzi-green transition-colors">
              Términos de Servicio
            </Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-platzi-green transition-colors">
              Política de Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
