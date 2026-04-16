'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';
import { CheckoutStep } from '@/types';

interface Props {
  currentStep: CheckoutStep;
  canAdvance: (step: CheckoutStep) => boolean;
}

const steps = [
  { step: 1 as CheckoutStep, label: 'Datos Personales' },
  { step: 2 as CheckoutStep, label: 'Dirección' },
  { step: 3 as CheckoutStep, label: 'Pago' },
  { step: 4 as CheckoutStep, label: 'Confirmación' },
];

export default function CheckoutProgress({ currentStep, canAdvance }: Props) {
  return (
    <div className="mb-12">
      {/* Desktop */}
      <div className="hidden sm:flex items-center justify-between">
        {steps.map((s, idx) => (
          <motion.div key={s.step} className="flex-1">
            <div className="flex items-center">
              {/* Circle */}
              <motion.div
                className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center font-semibold ${
                  s.step < currentStep
                    ? 'bg-platzi-green border-platzi-green text-platzi-dark'
                    : s.step === currentStep
                    ? 'border-platzi-green text-platzi-green bg-platzi-dark'
                    : canAdvance(s.step)
                    ? 'border-platzi-green text-platzi-green bg-platzi-dark opacity-70 hover:opacity-100'
                    : 'border-platzi-muted text-gray-500 bg-platzi-dark opacity-40'
                }`}
                whileHover={canAdvance(s.step) ? { scale: 1.1 } : {}}
              >
                {s.step < currentStep ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  s.step
                )}
              </motion.div>

              {/* Line */}
              {idx < steps.length - 1 && (
                <motion.div
                  className={`flex-1 h-1 mx-2 rounded ${
                    s.step < currentStep ? 'bg-platzi-green' : 'bg-platzi-muted'
                  }`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.2 * idx }}
                />
              )}
            </div>

            {/* Label */}
            <p
              className={`text-sm mt-2 font-semibold ${
                s.step <= currentStep ? 'text-platzi-green' : 'text-gray-500'
              }`}
            >
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <motion.div
          className="bg-platzi-muted/30 rounded-lg p-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-gray-400 mb-1">Paso {currentStep} de 4</p>
          <p className="font-semibold text-white">{steps[currentStep - 1].label}</p>
        </motion.div>
      </div>
    </div>
  );
}
