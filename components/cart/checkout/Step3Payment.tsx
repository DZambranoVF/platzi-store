'use client';

import { PaymentData } from '@/types';
import { motion } from 'framer-motion';
import { AlertCircle, CreditCard } from 'lucide-react';

interface Props {
  data: PaymentData & { errors: Record<string, string> };
  onChange: (data: PaymentData) => void;
}

export default function Step3Payment({ data, onChange }: Props) {
  const handleChange = (field: keyof PaymentData, value: string) => {
    let formatted = value;

    // Format card number (add spaces every 4 digits)
    if (field === 'cardNumber') {
      formatted = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
    }

    // Format expiry (MM/YY)
    if (field === 'expiryDate') {
      formatted = value.replace(/\D/g, '');
      if (formatted.length >= 2) {
        formatted = formatted.slice(0, 2) + '/' + formatted.slice(2, 4);
      }
    }

    // CVV (only numbers, max 4)
    if (field === 'cvv') {
      formatted = value.replace(/\D/g, '').slice(0, 4);
    }

    onChange({ ...data, [field]: formatted });
  };

  const getCardType = () => {
    const num = data.cardNumber.replace(/\s/g, '');
    if (num.startsWith('4')) return 'Visa';
    if (num.startsWith('5')) return 'Mastercard';
    if (num.startsWith('3')) return 'Amex';
    return '';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Card Preview */}
      <motion.div
        className="p-6 rounded-lg bg-gradient-to-br from-platzi-green/20 to-platzi-pink/20 border border-platzi-green/30 aspect-[1.6/1] flex flex-col justify-between relative overflow-hidden group"
        whileHover={{ scale: 1.02 }}
      >
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
          <div className="absolute inset-0 bg-gradient-to-r from-platzi-green via-transparent to-platzi-pink" />
        </div>

        <div className="relative z-10">
          <CreditCard className="w-8 h-8 text-platzi-green/50" />
        </div>

        <div className="relative z-10">
          <p className="text-xs text-gray-400 mb-1">NÚMERO DE TARJETA</p>
          <p className="text-white font-mono text-lg tracking-widest">
            {data.cardNumber || '•••• •••• •••• ••••'}
          </p>
        </div>

        <div className="relative z-10 flex justify-between items-end">
          <div>
            <p className="text-xs text-gray-400 mb-1">TITULAR</p>
            <p className="text-white font-semibold uppercase">
              {data.cardholderName || 'NOMBRE APELLIDO'}
            </p>
          </div>
          <p className="text-white font-mono">{getCardType()}</p>
        </div>
      </motion.div>

      {/* Cardholder Name */}
      <div>
        <label className="block text-sm font-semibold text-white mb-2">Nombre del Titular *</label>
        <input
          type="text"
          value={data.cardholderName}
          onChange={(e) => handleChange('cardholderName', e.target.value.toUpperCase())}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all ${
            data.errors.cardholderName
              ? 'border-platzi-pink'
              : 'border-platzi-green/30 focus:border-platzi-green'
          }`}
          placeholder="JUAN PÉREZ GARCÍA"
        />
        {data.errors.cardholderName && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.cardholderName}
          </div>
        )}
      </div>

      {/* Card Number */}
      <div>
        <label className="block text-sm font-semibold text-white mb-2">Número de Tarjeta *</label>
        <input
          type="text"
          value={data.cardNumber}
          onChange={(e) => handleChange('cardNumber', e.target.value)}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all font-mono ${
            data.errors.cardNumber
              ? 'border-platzi-pink'
              : 'border-platzi-green/30 focus:border-platzi-green'
          }`}
          placeholder="4242 4242 4242 4242"
          maxLength={19}
        />
        {data.errors.cardNumber && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.cardNumber}
          </div>
        )}
      </div>

      {/* Expiry & CVV */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-white mb-2">Vencimiento *</label>
          <input
            type="text"
            value={data.expiryDate}
            onChange={(e) => handleChange('expiryDate', e.target.value)}
            className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all font-mono ${
              data.errors.expiryDate
                ? 'border-platzi-pink'
                : 'border-platzi-green/30 focus:border-platzi-green'
            }`}
            placeholder="12/25"
            maxLength={5}
          />
          {data.errors.expiryDate && (
            <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
              <AlertCircle className="w-4 h-4" />
              {data.errors.expiryDate}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">CVV *</label>
          <input
            type="password"
            value={data.cvv}
            onChange={(e) => handleChange('cvv', e.target.value)}
            className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all font-mono ${
              data.errors.cvv
                ? 'border-platzi-pink'
                : 'border-platzi-green/30 focus:border-platzi-green'
            }`}
            placeholder="•••"
            maxLength={4}
          />
          {data.errors.cvv && (
            <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
              <AlertCircle className="w-4 h-4" />
              {data.errors.cvv}
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4 bg-platzi-muted/30 rounded-lg border border-platzi-green/20">
        <p className="text-xs text-gray-400">
          Esta es una demostración. Usa <strong>4242 4242 4242 4242</strong> para probar.
        </p>
      </div>
    </motion.div>
  );
}
