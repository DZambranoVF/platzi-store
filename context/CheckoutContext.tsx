'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckoutContextType, CheckoutStep, PersonalData, AddressData, PaymentData, CheckoutFormData } from '@/types';
import {
  validatePersonalData,
  validateAddressData,
  validatePaymentData,
  isPersonalDataValid,
  isAddressDataValid,
  isPaymentDataValid,
} from '@/lib/validations';

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const initialFormData: CheckoutFormData = {
  step1: {
    name: '',
    email: '',
    phone: '',
    errors: {},
  },
  step2: {
    department: '',
    city: '',
    address: '',
    complement: '',
    postalCode: '',
    references: '',
    errors: {},
  },
  step3: {
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    errors: {},
  },
};

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>(1);
  const [formData, setFormData] = useState<CheckoutFormData>(initialFormData);

  const updateStep1 = useCallback((data: PersonalData) => {
    const errors = validatePersonalData(data);
    setFormData((prev) => ({
      ...prev,
      step1: { ...data, errors },
    }));
  }, []);

  const updateStep2 = useCallback((data: AddressData) => {
    const errors = validateAddressData(data);
    setFormData((prev) => ({
      ...prev,
      step2: { ...data, errors },
    }));
  }, []);

  const updateStep3 = useCallback((data: PaymentData) => {
    const errors = validatePaymentData(data);
    setFormData((prev) => ({
      ...prev,
      step3: { ...data, errors },
    }));
  }, []);

  const canAdvance = useCallback((step: CheckoutStep): boolean => {
    switch (step) {
      case 1:
        return isPersonalDataValid(formData.step1);
      case 2:
        return isAddressDataValid(formData.step2);
      case 3:
        return isPaymentDataValid(formData.step3);
      case 4:
        return true; // Step 4 is confirmation only
      default:
        return false;
    }
  }, [formData]);

  const getStepErrors = useCallback(
    (step: CheckoutStep): Record<string, string> => {
      switch (step) {
        case 1:
          return formData.step1.errors;
        case 2:
          return formData.step2.errors;
        case 3:
          return formData.step3.errors;
        case 4:
          return {};
        default:
          return {};
      }
    },
    [formData]
  );

  const reset = useCallback(() => {
    setCurrentStep(1);
    setFormData(initialFormData);
  }, []);

  return (
    <CheckoutContext.Provider
      value={{
        currentStep,
        formData,
        setCurrentStep,
        updateStep1,
        updateStep2,
        updateStep3,
        canAdvance,
        getStepErrors,
        reset,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout must be used within CheckoutProvider');
  }
  return context;
}
