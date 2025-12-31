import type { PriceList, ProductList } from '../types/raw.types';

export const productList: ProductList[] = [
  {
    ATK: [
      {
        key: 'id-1',
        value: 'Pensil',
      },
      {
        key: 'id-2',
        value: 'Buku',
      },
      {
        key: 'id-3',
        value: 'Penghapus',
      },
      {
        key: 'id-4',
        value: 'Papan Tulis',
      },
    ],
    FURNITURE: [
      {
        key: 'id-5',
        value: 'Kursi',
      },
      {
        key: 'id-6',
        value: 'Meja',
      },
      {
        key: 'id-7',
        value: 'Lemari',
      },
      {
        key: 'id-8',
        value: 'Lampu Tidur',
      },
    ],
  },
];

export const priceList: PriceList[] = [
  {
    ATK: [
      {
        key: 'id-1',
        value: 5000,
      },
      {
        key: 'id-2',
        value: 12000,
      },
      {
        key: 'id-3',
        value: 2500,
      },
      {
        key: 'id-4',
        value: 75000,
      },
    ],
    FURNITURE: [
      {
        key: 'id-5',
        value: 20000,
      },
      {
        key: 'id-6',
        value: 30000,
      },
      {
        key: 'id-7',
        value: 75000,
      },
      {
        key: 'id-8',
        value: 12000,
      },
    ],
  },
];
