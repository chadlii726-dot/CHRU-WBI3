
import { Wilaya } from '../types/marketplace';
import wilayaText from './wilaya-commune-arabic.txt?raw';

type WilayaData = {
  code: number;
  name: string;
  communes: { name: string }[];
};

const wilayaData: WilayaData[] = JSON.parse(wilayaText);

export const ALGERIA_WILAYAS: Wilaya[] = wilayaData.map((wilaya) => ({
  code: String(wilaya.code).padStart(2, '0'),
  name: wilaya.name,
  communes: wilaya.communes.map((commune) => commune.name),
}));

export function formatDZD(amount: number): string {
  return `${new Intl.NumberFormat('ar-DZ').format(amount)} د.ج`;
}

export function getWilayaByCode(code: string): Wilaya | undefined {
  return ALGERIA_WILAYAS.find((w) => w.code === code);
}
