import { Plant, ZoneInfo } from './types';

export interface Hotspot {
  id: 'hidroponik' | 'apotek_hidup' | 'tanaman_hias';
  name: string;
  coords: { x: string; y: string }; // SVG coordinate percentages
  gps: { lat: number; lng: number }; // Absolute geographic coordinates
  description: string;
}

export const GWS_HOTSPOTS: Hotspot[] = [
  {
    id: 'hidroponik',
    name: 'Gang Utama: Sektor Hidroponik',
    coords: { x: '25%', y: '35%' },
    gps: { lat: -7.944208, lng: 112.641617 },
    description: 'Instalasi pipa air pipa vertikal bertumpuk di sepanjang pagar pembatas jalan pemukiman RW 2 GWS.'
  },
  {
    id: 'apotek_hidup',
    name: 'Sudut Herba: Sektor Apotek Hidup',
    coords: { x: '45%', y: '75%' },
    gps: { lat: -7.944288, lng: 112.641612 },
    description: 'Koleksi Tanaman Obat Keluarga (TOGA) berkhasiat tinggi yang dikembangkan secara organik oleh komunitas GWS.'
  },
  {
    id: 'tanaman_hias',
    name: 'Koridor Hijau: Sektor Tanaman Hias & Lainnya',
    coords: { x: '70%', y: '45%' },
    gps: { lat: -7.944158, lng: 112.641755 },
    description: 'Koridor asri dipenuhi tanaman hias gantung, penyerap polutan udara, dan tanaman rambat peneduh gang.'
  }
];

export const GWS_ZONES: ZoneInfo[] = [
  {
    id: 'hidroponik',
    name: 'Zona Hidroponik',
    description: 'Sistem pertanian urban modern tanpa tanah berbasis aliran air bernutrisi, dipasang rapi di sepanjang pagar warga untuk memanfaatkan ruang gantung pembatas jalan di GWS.',
    color: 'border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50/80 text-emerald-800',
    accentColor: 'bg-emerald-600',
  },
  {
    id: 'apotek_hidup',
    name: 'Zona Apotek Hidup',
    description: 'Koleksi tanaman obat keluarga (TOGA) berkhasiat tradisional yang dikelola secara komunal oleh warga GWS di sudut-sudut jalan strategis sebagai rujukan obat herba mandiri.',
    color: 'border-amber-500 bg-amber-50/50 hover:bg-amber-50/80 text-amber-800',
    accentColor: 'bg-amber-600',
  },
  {
    id: 'tanaman_hias',
    name: 'Zona Tanaman Hias / Lainnya',
    description: 'Koleksi tanaman hias dan peneduh perkampungan GWS, memperindah sela-sela dinding jalan aspal pemukiman dengan rimbun dedaunan dekoratif penyegar sirkulasi udara.',
    color: 'border-blue-500 bg-blue-50/50 hover:bg-blue-50/80 text-blue-800',
    accentColor: 'bg-blue-600',
  },
];

export const PRELOADED_PLANTS: Plant[] = [
  {
    id: 'GWS-1001',
    name: 'Sawi',
    scientificName: 'Brassica rapa',
    family: 'Brassicaceae',
    zone: 'hidroponik',
    imageUrl: 'https://images.unsplash.com/photo-1587570215174-655f9a6339cc?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Sawi merupakan sayuran daun populer yang sangat digemari oleh masyarakat urban karena rasanya yang netral dan budidaya yang mudah.',
    manfaat: 'Mengandung serat tinggi, Vitamin A, K, dan C. Membantu menjaga kesehatan pencernaan, melancarkan metabolisme, serta kaya antioksidan untuk kekebalan tubuh.',
    bisaDibuat: 'Cah Sawi Bawang Putih, Asinan Sawi Hijau, pelengkap mie instan/bakso, isi pangsit, hingga jus sayur sehat.',
    masaPanen: '30 - 40 Hari',
    masaHidup: 'Semusim',
    visualSearchQuery: 'Sawi Brassica rapa',
    journalUrl: 'https://scholar.google.com/scholar?q=Brassica+rapa+glucosinolates+cardiovascular+anti-inflammatory'
  },
  {
    id: 'GWS-1002',
    name: 'Selada',
    scientificName: 'Lactuca sativa',
    family: 'Asteraceae',
    zone: 'hidroponik',
    imageUrl: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Selada adalah sayuran bertekstur renyah dan segar yang sangat cocok ditanam di wilayah urban karena siklus pertumbuhannya yang cepat.',
    manfaat: 'Kaya akan antioksidan, mineral, dan vitamin yang berfungsi menekan stres oksidatif, mengontrol gangguan tidur (efek sedatif ringan), serta hidrasi kulit.',
    bisaDibuat: 'Salad sayur segar, lalapan komplementer makanan berat, pembungkus daging panggang (Ssam), garnish hidangan, dan isian burger.',
    masaPanen: '45 - 60 Hari',
    masaHidup: 'Semusim',
    visualSearchQuery: 'Selada Lactuca sativa',
    journalUrl: 'https://scholar.google.com/scholar?q=Lactuca+sativa+antioxidant+sedative+sleep+quality'
  },
  {
    id: 'GWS-1003',
    name: 'Pandan',
    scientificName: 'Pandanus amaryllifolius',
    family: 'Pandanaceae',
    zone: 'apotek_hidup',
    imageUrl: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Pandan wangi adalah tumbuhan tropis berdaun hijau panjang yang mengeluarkan aroma khas saat disobek atau dipanaskan.',
    manfaat: 'Aroma khasnya mengandung senyawa penenang alami yang mampu mengurangi kecemasan. Daunnya juga berkhasiat mengontrol kadar gula darah dan meredakan nyeri sendi.',
    bisaDibuat: 'Pewarna hijau alami (pasta pandan), pengharum nasi/bubur, kue bolu pandan, kolak manis, teh herba pandan, serta anyaman tradisional.',
    masaPanen: '6 - 8 Bulan (Daun tua)',
    masaHidup: 'Tahunan',
    visualSearchQuery: 'Pandan Pandanus amaryllifolius',
    journalUrl: 'https://scholar.google.com/scholar?q=Pandanus+amaryllifolius+aromatherapy+anxiety+sedative'
  },
  {
    id: 'GWS-1004',
    name: 'Cabai',
    scientificName: 'Capsicum annuum',
    family: 'Solanaceae',
    zone: 'hidroponik',
    imageUrl: 'https://images.unsplash.com/photo-1588252303782-cb80119cb665?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Cabai merupakan bumbu dapur utama penghasil rasa pedas eksotis yang sangat penting bagi kuliner tradisional Nusantara.',
    manfaat: 'Kandungan capsaicin di dalamnya mempercepat metabolisme, meredakan nyeri sendi secara alami, dan merupakan sumber Vitamin C yang melimpah.',
    bisaDibuat: 'Sambal ulek tradisional, bubuk cabai, acar bumbu, minyak cabai (chili oil), hingga saus pedas buatan rumah.',
    masaPanen: '75 - 90 Hari',
    masaHidup: '1 - 2 Tahun',
    visualSearchQuery: 'Cabai Capsicum annuum',
    journalUrl: 'https://scholar.google.com/scholar?q=Capsicum+annuum+capsaicin+analgesic+neuropathic+pain'
  },
  {
    id: 'GWS-1005',
    name: 'Tomat',
    scientificName: 'Solanum lycopersicum',
    family: 'Solanaceae',
    zone: 'hidroponik',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Tomat menghasilkan buah berair manis-asam dengan warna merah cerah saat matang yang kaya akan vitamin esensial.',
    manfaat: 'Sumber likopen (lycopene) tinggi yang sangat baik untuk menangkal radikal bebas, meningkatkan kesehatan kulit, serta melindungi kesehatan mata dari penuaan.',
    bisaDibuat: 'Saus tomat homemade, jus tomat segar, sup hangat, campuran salad, sambal tomat, hingga tumisan pelengkap lauk pauk.',
    masaPanen: '60 - 90 Hari',
    masaHidup: 'Semusim',
    visualSearchQuery: 'Tomat Solanum lycopersicum',
    journalUrl: 'https://scholar.google.com/scholar?q=Solanum+lycopersicum+lycopene+skin+protection+macular+degeneration'
  },
  {
    id: 'GWS-1006',
    name: 'Aglonema',
    scientificName: 'Aglaonema sp.',
    family: 'Araceae',
    zone: 'tanaman_hias',
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Dikenal sebagai "Sri Rejeki", Aglonema adalah tanaman hias daun premium dengan corak warna merah, perak, dan pink yang sangat menawan.',
    manfaat: 'Sebagai penyaring polutan udara dalam ruangan (filter VOCs), meningkatkan kelembapan udara mikro, serta meningkatkan fokus dan mengurangi stres psikologis.',
    bisaDibuat: 'Tanaman hias pot meja, dekorasi estetis sudut ruangan, pembatas koridor asri, dan komoditas tanaman hias bernilai ekonomi tinggi.',
    masaPanen: 'Tidak untuk dipanen (Tanaman Hias)',
    masaHidup: 'Tahunan',
    visualSearchQuery: 'Aglonema plant',
    journalUrl: 'https://scholar.google.com/scholar?q=Aglaonema+indoor+plants+cognitive+function+air+purification'
  },
  {
    id: 'GWS-1007',
    name: 'Bougenville',
    scientificName: 'Bougainvillea sp.',
    family: 'Nyctaginaceae',
    zone: 'tanaman_hias',
    imageUrl: 'https://images.unsplash.com/photo-1589139829562-b9e7da104a37?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Disebut juga bunga kertas karena kelopak bunganya yang tipis and ringan. Tanaman ini berbunga sangat lebat dan rimbun saat terpapar matahari penuh.',
    manfaat: 'Mampu menyerap gas emisi kendaraan bermotor (karbon monoksida dan timbal) secara efektif, meneduhkan lingkungan, serta menyembuhkan batuk secara herbal.',
    bisaDibuat: 'Tanaman hias peneduh halaman, tanaman pagar pembatas jalan, tanaman pot gantung, bonsai bunga artistik bernilai seni.',
    masaPanen: 'Tidak untuk dipanen (Tanaman Hias)',
    masaHidup: 'Tahunan (Hingga Puluhan Tahun)',
    visualSearchQuery: 'Bougainvillea plant',
    journalUrl: 'https://scholar.google.com/scholar?q=Bougainvillea+phytoremediation+air+pollution+lead+absorption'
  },
  {
    id: 'GWS-1008',
    name: 'Krokot',
    scientificName: 'Portulaca oleracea',
    family: 'Portulacaceae',
    zone: 'tanaman_hias',
    imageUrl: 'https://images.unsplash.com/photo-1463171359979-300c4642e05f?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Krokot adalah tanaman sukulen penutup tanah berbatang kemerahan dengan bunga mungil warna-warni yang mekar serempak di pagi hari.',
    manfaat: 'Memiliki kandungan asam lemak Omega-3 tertinggi di antara sayuran hijau. Berkhasiat meredakan peradangan, menurunkan kolesterol, dan menjaga kesehatan jantung.',
    bisaDibuat: 'Tumis krokot bawang putih, salad herba segar, sayur bening, jus nutrisi, dan tanaman hias penutup tanah (groundcover).',
    masaPanen: '4 - 6 Minggu',
    masaHidup: 'Semusim / Tahunan',
    visualSearchQuery: 'Portulaca oleracea krokot',
    journalUrl: 'https://scholar.google.com/scholar?q=Portulaca+oleracea+omega-3+oxidative+stress+anti-inflammatory'
  },
  {
    id: 'GWS-1009',
    name: 'Keladi Putih',
    scientificName: 'Caladium bicolor',
    family: 'Araceae',
    zone: 'tanaman_hias',
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Keladi Putih populer karena bentuk daunnya yang menyerupai hati besar dengan warna putih salju kontras dipadu urat hijau tua yang tegas.',
    manfaat: 'Menyaring partikel debu halus di udara, menambah nilai estetika lanskap urban, serta mendinginkan suhu lingkungan sekitar rumah.',
    bisaDibuat: 'Tanaman hias interior (indoor plant), hiasan taman teduh luar ruangan, dekorasi meja kerja, dan koleksi tanaman botani.',
    masaPanen: 'Tidak untuk dipanen (Tanaman Hias)',
    masaHidup: 'Tahunan',
    visualSearchQuery: 'Caladium bicolor plant',
    journalUrl: 'https://scholar.google.com/scholar?q=Caladium+bicolor+air+filtration+indoor+humidity'
  },
  {
    id: 'GWS-1010',
    name: 'Kunyit',
    scientificName: 'Curcuma longa',
    family: 'Zingiberaceae',
    zone: 'apotek_hidup',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Kunyit merupakan tanaman rempah-rempah yang rimpangnya berwarna kuning tua hingga oranye pekat, berbau khas aromatik bumi.',
    manfaat: 'Kandungan kurkumin bekerja sebagai anti-inflamasi (pereda nyeri) super kuat, meningkatkan daya tahan tubuh, melancarkan pencernaan, dan sebagai antiseptik alami.',
    bisaDibuat: 'Minuman jamu kunyit asam, bumbu dasar masakan (gulai, kari), pewarna nasi kuning alami, teh kunyit madu, serta masker kulit herba.',
    masaPanen: '8 - 10 Bulan',
    masaHidup: 'Tahunan',
    visualSearchQuery: 'Curcuma longa kunyit',
    journalUrl: 'https://scholar.google.com/scholar?q=Curcuma+longa+curcumin+anti-inflammatory+antioxidant'
  },
  {
    id: 'GWS-1011',
    name: 'Jahe',
    scientificName: 'Zingiber officinale',
    family: 'Zingiberaceae',
    zone: 'apotek_hidup',
    imageUrl: 'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=400&q=80',
    keterangan: 'Jahe adalah herba rimpang yang terkenal memberikan efek rasa hangat dan sensasi pedas menyegarkan saat dikonsumsi.',
    manfaat: 'Mengandung senyawa gingerol sebagai anti-mual alami (sangat baik untuk mabuk perjalanan), meringankan gejala flu/batuk, menghangatkan tenggorokan, dan melancarkan sirkulasi darah.',
    bisaDibuat: 'Wedang jahe hangat, sekoteng, jahe instan bubuk, bumbu tumis masakan, permen herba, hingga minyak esensial aroma terapi.',
    masaPanen: '9 - 10 Bulan',
    masaHidup: 'Tahunan',
    visualSearchQuery: 'Zingiber officinale jahe',
    journalUrl: 'https://scholar.google.com/scholar?q=Zingiber+officinale+gingerol+antagonist+5-HT3+nausea'
  }
];
