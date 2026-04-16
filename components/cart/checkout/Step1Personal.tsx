'use client';

import { PersonalData } from '@/types';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface Props {
  data: PersonalData & { errors: Record<string, string> };
  onChange: (data: PersonalData) => void;
}

export default function Step1Personal({ data, onChange }: Props) {
  const handleChange = (field: keyof PersonalData, value: string) => {
    onChange({ ...data, name: data.name, email: data.email, phone: data.phone, [field]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-semibold text-white mb-2">Nombre Completo *</label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all ${
            data.errors.name
              ? 'border-platzi-pink focus:shadow-glow-pink'
              : 'border-platzi-green/30 focus:border-platzi-green focus:shadow-glow-green'
          }`}
          placeholder="Juan Pérez"
        />
        {data.errors.name && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.name}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">Email *</label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all ${
            data.errors.email
              ? 'border-platzi-pink focus:shadow-glow-pink'
              : 'border-platzi-green/30 focus:border-platzi-green focus:shadow-glow-green'
          }`}
          placeholder="correo@ejemplo.com"
        />
        {data.errors.email && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.email}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">Teléfono *</label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all ${
            data.errors.phone
              ? 'border-platzi-pink focus:shadow-glow-pink'
              : 'border-platzi-green/30 focus:border-platzi-green focus:shadow-glow-green'
          }`}
          placeholder="+57 300 1234567"
        />
        {data.errors.phone && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.phone}
          </div>
        )}
      </div>
    </motion.div>
  );
}
