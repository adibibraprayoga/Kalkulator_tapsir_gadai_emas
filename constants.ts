
// Harga Emas per Gram untuk Emas Murni (24 Karat) dalam IDR
export const GOLD_PRICE_PER_GRAM_24K = 1350000;

// Rasio Pinjaman terhadap Nilai Taksiran (Marhun Bih), e.g., 90%
export const LOAN_TO_VALUE_RATIO = 0.90;

// Tarif Ujrah (Biaya Titip) per 10 hari, sebagai persentase dari nilai pinjaman
export const UJRAH_RATE_PER_10_DAYS = 0.006; // 0.6%

// Jangka Waktu Pinjaman standar dalam hari
export const LOAN_DURATION_DAYS = 120;

// Biaya Administrasi Tetap dalam IDR
export const ADMINISTRATION_FEE = 20000;

// Opsi kadar emas (karat) yang tersedia
export const KARAT_OPTIONS = Array.from({ length: 15 }, (_, i) => 24 - i); // [24, 23, ..., 10]
