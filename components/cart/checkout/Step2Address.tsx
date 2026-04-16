'use client';

import { AddressData } from '@/types';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface Props {
  data: AddressData & { errors: Record<string, string> };
  onChange: (data: AddressData) => void;
}

const departments = ['Antioquia', 'Bogotá', 'Cali', 'Medellín', 'Cartagena'];
const cities: Record<string, string[]> = {
  Antioquia: ['Medellín', 'Bello', 'Envigado'],
  Bogotá: ['Bogotá', 'Soacha', 'Zipaquirá'],
  Cali: ['Cali', 'Palmira', 'Buenaventura'],
  Medellín: ['Medellín', 'Sabaneta', 'La Estrella'],
  Cartagena: ['Cartagena', 'Turbaco', 'Arjona'],
};

export default function Step2Address({ data, onChange }: Props) {
  const handleChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const availableCities = cities[data.department] || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-white mb-2">Departamento *</label>
          <select
            value={data.department}
            onChange={(e) => handleChange('department', e.target.value)}
            className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white focus:outline-none transition-all ${
              data.errors.department
                ? 'border-platzi-pink'
                : 'border-platzi-green/30 focus:border-platzi-green'
            }`}
          >
            <option value="">Selecciona un departamento</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {data.errors.department && (
            <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
              <AlertCircle className="w-4 h-4" />
              {data.errors.department}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-white mb-2">Ciudad *</label>
          <select
            value={data.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white focus:outline-none transition-all ${
              data.errors.city
                ? 'border-platzi-pink'
                : 'border-platzi-green/30 focus:border-platzi-green'
            }`}
          >
            <option value="">Selecciona una ciudad</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {data.errors.city && (
            <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
              <AlertCircle className="w-4 h-4" />
              {data.errors.city}
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">Dirección *</label>
        <input
          type="text"
          value={data.address}
          onChange={(e) => handleChange('address', e.target.value)}
          className={`w-full px-4 py-3 bg-platzi-muted border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-all ${
            data.errors.address ? 'border-platzi-pink' : 'border-platzi-green/30 focus:border-platzi-green'
          }`}
          placeholder="Calle 10 # 5-50 Apto 301"
        />
        {data.errors.address && (
          <div className="flex items-center gap-2 mt-2 text-platzi-pink text-sm">
            <AlertCircle className="w-4 h-4" />
            {data.errors.address}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">Complemento (opcional)</label>
        <input
          type="text"
          value={data.complement || ''}
          onChange={(e) => handleChange('complement', e.target.value)}
          className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all"
          placeholder="Casa roja, timbre azul..."
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-2">Referencias</label>
        <textarea
          value={data.references || ''}
          onChange={(e) => handleChange('references', e.target.value)}
          className="w-full px-4 py-3 bg-platzi-muted border border-platzi-green/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green transition-all h-20 resize-none"
          placeholder="Ej: Frente al parque, cerca a la estación..."
        />
      </div>
    </motion.div>
  );
}
