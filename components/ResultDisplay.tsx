
import React from 'react';
import type { CalculationResult } from '../types';
import InfoTooltip from './InfoTooltip';

interface ResultDisplayProps {
  result: CalculationResult;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const ResultRow: React.FC<{ label: string; value: string; tooltip?: string; isHighlighted?: boolean }> = ({ label, value, tooltip, isHighlighted = false }) => (
  <div className={`flex justify-between items-center py-3 px-4 rounded-lg ${isHighlighted ? 'bg-emerald-50 dark:bg-emerald-900/50' : ''}`}>
    <div className="flex items-center">
      <span className="text-sm text-gray-600 dark:text-gray-300">{label}</span>
      {tooltip && <InfoTooltip text={tooltip} />}
    </div>
    <span className={`text-sm font-semibold ${isHighlighted ? 'text-emerald-700 dark:text-emerald-300' : 'text-gray-800 dark:text-gray-100'}`}>
      {value}
    </span>
  </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  return (
    <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
      <h3 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white text-center mb-4">
        Hasil Estimasi Pinjaman
      </h3>
      <div className="space-y-2">
        <ResultRow 
          label="Nilai Taksiran Emas" 
          value={formatCurrency(result.estimatedValue)}
          tooltip="Estimasi harga jual kembali emas Anda berdasarkan harga pasar saat ini."
        />
        <ResultRow 
          label="Pinjaman Maksimal (Marhun Bih)" 
          value={formatCurrency(result.maxLoan)}
          tooltip="Jumlah pinjaman maksimal yang bisa Anda dapatkan, biasanya persentase dari nilai taksiran."
          isHighlighted
        />
        <ResultRow 
          label="Biaya Titip (Ujrah) per 10 Hari" 
          value={formatCurrency(result.ujrahPerPeriod)}
          tooltip="Biaya sewa tempat untuk penyimpanan barang jaminan yang dihitung setiap 10 hari."
        />
         <ResultRow 
          label="Total Biaya Titip (120 Hari)" 
          value={formatCurrency(result.totalUjrah)}
        />
        <ResultRow 
          label="Biaya Administrasi" 
          value={formatCurrency(result.adminFee)}
          tooltip="Biaya awal yang dikenakan saat proses gadai."
        />
         <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
        <ResultRow 
          label="Dana Bersih Diterima" 
          value={formatCurrency(result.netProceeds)}
          tooltip="Total pinjaman dikurangi biaya administrasi."
          isHighlighted
        />
        <ResultRow 
          label="Total Pengembalian Pokok + Ujrah"
          value={formatCurrency(result.totalRepayment)}
          tooltip="Jumlah total yang harus dibayar pada akhir periode pinjaman (pinjaman pokok + total biaya titip)."
        />
      </div>
    </div>
  );
};

export default ResultDisplay;
