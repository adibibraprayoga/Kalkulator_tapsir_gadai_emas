
import React, { useState, useCallback } from 'react';
import type { CalculationResult, CalculationInput } from './types';
import { 
  GOLD_PRICE_PER_GRAM_24K, 
  LOAN_TO_VALUE_RATIO, 
  UJRAH_RATE_PER_10_DAYS, 
  LOAN_DURATION_DAYS, 
  ADMINISTRATION_FEE 
} from './constants';
import Header from './components/Header';
import CalculatorForm from './components/CalculatorForm';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = useCallback((data: CalculationInput) => {
    setLoading(true);
    setError(null);
    setResult(null);

    // Simulate async calculation
    setTimeout(() => {
      try {
        if (data.weight <= 0) {
          throw new Error("Berat emas harus lebih dari 0 gram.");
        }

        // 1. Hitung Nilai Taksiran Emas (Taksiran)
        const pureGoldWeight = (data.karat / 24) * data.weight;
        const estimatedValue = pureGoldWeight * GOLD_PRICE_PER_GRAM_24K;

        // 2. Hitung Pinjaman Maksimal (Marhun Bih)
        const maxLoan = estimatedValue * LOAN_TO_VALUE_RATIO;
        
        // 3. Hitung Biaya Titip (Ujrah/Mu'nah)
        const loanPeriods = LOAN_DURATION_DAYS / 10;
        const ujrahPerPeriod = maxLoan * UJRAH_RATE_PER_10_DAYS;
        const totalUjrah = ujrahPerPeriod * loanPeriods;

        // 4. Hitung Uang yang Diterima
        const netProceeds = maxLoan - ADMINISTRATION_FEE;

        // 5. Total Pengembalian
        const totalRepayment = maxLoan + totalUjrah;

        setResult({
          estimatedValue,
          maxLoan,
          ujrahPerPeriod,
          totalUjrah,
          adminFee: ADMINISTRATION_FEE,
          netProceeds,
          loanDuration: LOAN_DURATION_DAYS,
          totalRepayment,
        });
        
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Terjadi kesalahan yang tidak diketahui.");
        }
      } finally {
        setLoading(false);
      }
    }, 500);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 font-sans">
      <div className="w-full max-w-md mx-auto">
        <Header />
        <main className="bg-white dark:bg-gray-900 rounded-lg shadow-xl p-6 sm:p-8 mt-4">
          <CalculatorForm onCalculate={handleCalculate} loading={loading} />
          {error && <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg text-center">{error}</div>}
          {result && !loading && (
            <ResultDisplay result={result} />
          )}
        </main>
        <footer className="text-center mt-6 text-xs text-gray-500 dark:text-gray-400">
          <p>
            <strong>Disclaimer:</strong> Perhitungan ini adalah estimasi. Nilai taksiran, biaya, dan persetujuan pinjaman aktual dapat berbeda sesuai kebijakan Pegadaian Syariah.
          </p>
          <p className="mt-1">Harga emas per gram (24K) yang digunakan: {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(GOLD_PRICE_PER_GRAM_24K)}</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
