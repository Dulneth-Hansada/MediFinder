// Sample pharmacy_stock records (joined with medicineName). Replace with API calls.
const row = (ps_id, medicineName, price, quantity) =>
  ({ ps_id, medicineName, price, quantity, priceUnit: 'strip', dataSource: 'prototype', isListed: true });

export const sampleStock = [
  row('1', 'Panadol 500mg', 72, 240),
  row('2', 'Augmentin 625mg', 920, 35),
  row('3', 'Amoxil 500mg', 280, 0),
  row('4', 'Losacar 50mg', 310, 120),
];
