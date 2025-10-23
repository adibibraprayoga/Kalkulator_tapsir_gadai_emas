
import React, { useState } from 'react';
import type { CalculationInput } from '../types';
import { KARAT_OPTIONS } from '../constants';

interface CalculatorFormProps {
  onCalculate: (data: CalculationInput) => void;
  loading: boolean;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ onCalculate, loading }) => {
  const [weight, setWeight] = useState<string>('');
  const [karat, setKarat] = useState<string>(String(KARAT_OPTIONS[0]));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(weight);
    const karatNum = parseInt(karat, 10);
    if (!isNaN(weightNum) && !isNaN(karatNum) && weightNum > 0) {
      onCalculate({ weight: weightNum, karat: karatNum });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Berat Emas (gram)
        </label>
        <div className="mt-1">
          <input
            type="number"
            id="weight"
            name="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm text-gray-900 dark:text-gray-100"
            placeholder="Contoh: 10.5"
            step="0.01"
            min="0.01"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="karat" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Kadar Emas (Karat)
        </label>
        <div className="mt-1">
          <select
            id="karat"
            name="karat"
            value={karat}
            onChange={(e) => setKarat(e.target.value)}
            className="block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm text-gray-900 dark:text-gray-100"
            required
          >
            {KARAT_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k} Karat
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Menghitung...
          </>
        ) : (
          'Hitung Taksiran'
        )}
      </button>
    </form>
  );
};

export default CalculatorForm;
