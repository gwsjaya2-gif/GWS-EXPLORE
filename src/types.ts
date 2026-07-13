export interface Plant {
  id: string; // format: GWS-XXXX (where XXXX is random/preset digits)
  name: string;
  scientificName: string;
  family: string;
  zone: 'hidroponik' | 'apotek_hidup' | 'tanaman_hias';
  keterangan: string;      // Keterangan / Deskripsi
  manfaat: string;         // Manfaat & Kegunaan
  bisaDibuat: string;      // Bisa Dibuat Apa Saja?
  masaPanen: string;       // Masa Panen
  masaHidup: string;       // Masa Hidup
  visualSearchQuery: string;
  journalUrl?: string;
  imageUrl?: string;
  isCustom?: boolean;
  addedAt?: string;
}

export type ZoneInfo = {
  id: 'hidroponik' | 'apotek_hidup' | 'tanaman_hias';
  name: string;
  description: string;
  color: string;
  accentColor: string;
};
