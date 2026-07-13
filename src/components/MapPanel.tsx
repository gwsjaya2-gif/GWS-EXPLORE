import React, { useState } from 'react';
import { 
  MapPin, 
  Info, 
  ArrowRight, 
  Droplet, 
  Navigation, 
  Layers, 
  Compass, 
  Sprout, 
  Utensils, 
  Home, 
  Tent, 
  Shield, 
  Store, 
  User,
  Sparkles
} from 'lucide-react';

interface LandmarkDetails {
  status: string;
  activity: string;
  impact: string;
}

interface DalisodoLandmark {
  id: string;
  name: string;
  type: string;
  description: string;
  coords: { x: number; y: number }; // Percentage positions (0 to 100)
  color: string; // Tailwind border and text colors
  accentColor: string; // Tailwind solid background colors
  icon: React.ComponentType<{ className?: string }>;
  details: LandmarkDetails;
  highlightBox?: {
    borderColor: string;
    bgColor: string;
    labelColor: string;
    lineColor: string;
    boxCoords: { x: number; y: number; w: number; h: number };
    linePoints: string; // SVG path points
    labelCoords: { x: number; y: number };
  };
}

const DALISODO_LANDMARKS: DalisodoLandmark[] = [
  {
    id: 'ganissa',
    name: 'Ganissa',
    type: 'Restoran / Warung',
    description: 'Pusat kuliner lokal komunitis GWS Dalisodo yang menyajikan hidangan tradisional nusantara hangat bagi warga sekitar dan pengunjung studi banding.',
    coords: { x: 33.5, y: 32 },
    color: 'border-[#A0522D] bg-[#FFF8DC] text-[#A0522D]',
    accentColor: 'bg-[#A0522D]',
    icon: Utensils,
    details: {
      status: 'Aktif Melayani',
      activity: 'Menyediakan makanan lokal sehat untuk warga, mendukung penyediaan konsumsi higienis bagi program edukasi lingkungan GWS.',
      impact: 'Mendorong sirkulasi ekonomi kreatif berbasis kuliner lokal serta mendukung kesejahteraan pelaku UMKM rukun warga.'
    }
  },
  {
    id: 'dlive_tani',
    name: "D'LIVE TANI",
    type: 'Toko / Usaha Tani',
    description: "Sentra penyedia sarana produksi pertanian urban (urban farming), bibit unggul tanaman obat, media hidroponik, dan wadah edukasi agribisnis.",
    coords: { x: 48, y: 26 },
    color: 'border-emerald-600 bg-emerald-50 text-emerald-800',
    accentColor: 'bg-emerald-600',
    icon: Sprout,
    details: {
      status: 'Mitra Utama Tani',
      activity: 'Penyaluran benih bersertifikat, pelatihan teknik semai hidroponik warga, dan distribusi media tanam organik ramah kantong.',
      impact: 'Meningkatkan literasi kemandirian pangan warga serta menjamin akses saprotan berkualitas tinggi di perkampungan.'
    }
  },
  {
    id: 'masjid_al_hikmah',
    name: 'Masjid Al Hikmah',
    type: 'Masjid / Tempat Ibadah',
    description: 'Pusat ibadah warga, kegiatan rohani keagamaan, serta ruang komunal utama untuk berkoordinasi dan bermusyawarah pembangunan lingkungan.',
    coords: { x: 47.5, y: 41 },
    color: 'border-blue-600 bg-blue-50 text-blue-800',
    accentColor: 'bg-blue-600',
    icon: Home,
    details: {
      status: 'Episentrum Kegiatan Sosial',
      activity: 'Tempat ibadah berjamaah warga, pembinaan spiritual, serta rujukan pertemuan gotong royong mingguan pengelola GWS Dalisodo.',
      impact: 'Memperkokoh kerukunan sosial masyarakat, meningkatkan kepedulian bersama terhadap kelestarian ekosistem sekitar.'
    }
  },
  {
    id: 'kandang_warga',
    name: 'Kandang Warga',
    type: 'Peternakan Komunal',
    description: 'Fasilitas peternakan komunal warga yang dikelola secara kolektif dengan fokus pada kebersihan, kesehatan hewan, dan pemanfaatan sisa pakan.',
    coords: { x: 49.5, y: 49 },
    color: 'border-amber-600 bg-amber-50 text-amber-800',
    accentColor: 'bg-amber-500',
    icon: Layers,
    details: {
      status: 'Sektor Produksi Protein',
      activity: 'Budidaya ternak kambing dan unggas terpadu dengan pakan organik, dilengkapi sistem penanganan limbah bebas bau.',
      impact: 'Menyuplai pupuk kandang berkualitas tinggi untuk pertanian sirkular GWS dan menyediakan protein hewani mandiri.'
    },
    highlightBox: {
      borderColor: 'border-amber-500',
      bgColor: 'bg-amber-50/95',
      labelColor: 'text-amber-800 border-amber-500',
      lineColor: '#D97706',
      boxCoords: { x: 47.5, y: 46.5, w: 4, h: 4 },
      linePoints: 'M 49.5 48.5 L 59 52',
      labelCoords: { x: 59, y: 52 }
    }
  },
  {
    id: 'pembuatan_pupuk',
    name: 'Lokasi Pembuatan Pupuk',
    type: 'Sentra Kompos & Organik',
    description: 'Fasilitas komposting terpadu untuk mengolah limbah organik rukun warga dan sisa kotoran ternak menjadi pupuk organik padat & cair berkualitas.',
    coords: { x: 41.5, y: 50 },
    color: 'border-purple-600 bg-purple-50 text-purple-800',
    accentColor: 'bg-purple-600',
    icon: Shield,
    details: {
      status: 'Pusat Pengolahan Limbah',
      activity: 'Pengumpulan sampah dapur warga, proses fermentasi EM4 anaerobik, penyaringan pupuk organik cair (POC) dan pengemasan pupuk padat.',
      impact: 'Mengurangi tumpukan sampah domestik hingga zero-waste, serta menyediakan nutrisi tanaman murah melimpah untuk hidroponik.'
    },
    highlightBox: {
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-50/95',
      labelColor: 'text-purple-800 border-purple-500',
      lineColor: '#8B5CF6',
      boxCoords: { x: 39.5, y: 48, w: 4, h: 4 },
      linePoints: 'M 41.5 50 L 26 53',
      labelCoords: { x: 9.5, y: 51 }
    }
  },
  {
    id: 'posko',
    name: 'Posko',
    type: 'Pos Koordinasi GWS',
    description: 'Pusat administrasi, pengawasan harian, dan posko relawan lingkungan Dalisodo GWS yang melayani edukasi publik serta kunjungan ekowisata.',
    coords: { x: 47.5, y: 65 },
    color: 'border-red-600 bg-red-50 text-red-800',
    accentColor: 'bg-red-600',
    icon: Tent,
    details: {
      status: 'Siaga Layanan Publik',
      activity: 'Pusat sekretariat bersama, pendataan plakat QR tanaman, pendaftaran kunjungan studi banding, dan koordinasi relawan lapangan.',
      impact: 'Menjadi pusat kemudi program konservasi lingkungan terpadu dan gerbang keterbukaan informasi publik.'
    },
    highlightBox: {
      borderColor: 'border-red-500',
      bgColor: 'bg-red-50/95',
      labelColor: 'text-red-800 border-red-500',
      lineColor: '#DC2626',
      boxCoords: { x: 45.5, y: 62.5, w: 4, h: 4 },
      linePoints: 'M 47.5 64.5 L 58 65',
      labelCoords: { x: 58, y: 65 }
    }
  },
  {
    id: 'jayadi_home',
    name: "Jayadi's Home",
    type: 'Rumah Pemukiman Warga',
    description: 'Rumah percontohan asri yang menerapkan konsep pemukiman hijau mandiri dengan pemanfaatan ruang vertikal dan konservasi air rumah tangga.',
    coords: { x: 38.5, y: 77 },
    color: 'border-slate-600 bg-slate-50 text-slate-800',
    accentColor: 'bg-slate-700',
    icon: User,
    details: {
      status: 'Hunian Ramah Ekologi',
      activity: 'Edukasi pemanfaatan limbah air cucian beras untuk penyiraman, pemeliharaan tanaman hias gantung peneduh, serta sumur resapan pribadi.',
      impact: 'Memberikan role-model nyata yang mudah ditiru oleh rukun tetangga sekitar dalam melestarikan lingkungan rumah.'
    }
  },
  {
    id: 'raja_daging',
    name: 'RAJA DAGING',
    type: 'Toko / Pusat Belanja Daging',
    description: 'Unit usaha ekonomi produktif lokal penyedia daging segar berkualitas guna menunjang kebutuhan protein hewani masyarakat sekitar GWS.',
    coords: { x: 55.5, y: 91 },
    color: 'border-rose-600 bg-rose-50 text-rose-800',
    accentColor: 'bg-rose-600',
    icon: Store,
    details: {
      status: 'Aktif Melayani UMKM',
      activity: 'Penyediaan daging ayam dan sapi segar higienis dengan kontrol kualitas ketat, mendukung ketahanan pangan wilayah.',
      impact: 'Mempermudah akses bahan pangan bergizi warga, serta menggerakkan roda ekonomi pasar rakyat sirkular.'
    }
  }
];

export default function MapPanel() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('posko');

  const activeLandmark = DALISODO_LANDMARKS.find(l => l.id === selectedLandmarkId) || DALISODO_LANDMARKS[5];

  return (
    <div className="space-y-8 text-[#1A1A1A] animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Map Panel Column */}
        <div className="lg:col-span-7 bg-[#FDFBF7] border border-[#2D4A22]/20 rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden">
          {/* Map Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#2D4A22]/10 pb-4">
            <div className="space-y-1">
              <h3 className="text-2xl font-serif italic text-[#2D4A22] flex items-center gap-2">
                <Compass className="h-6 w-6 text-[#2D4A22] animate-spin-slow" /> Denah Ekowisata Glintung Water Street
              </h3>
              <p className="text-xs text-[#6B705C] font-serif">Peta interaktif sebaran sektor pengelolaan lingkungan sirkular GWS</p>
            </div>
          </div>

          {/* Map Container Area */}
          <div className="relative border border-[#2D4A22]/15 rounded-xl overflow-hidden bg-[#F5F3E7] aspect-[1000/1600] shadow-inner select-none">
            {/* Fine Grid overlay */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#8fa87a_1px,transparent_1px),linear-gradient(to_bottom,#8fa87a_1px,transparent_1px)] bg-[size:30px_30px]" />

            {/* SVG Digitalized Map of Dalisodo */}
            <svg 
              className="absolute inset-0 w-full h-full" 
              viewBox="0 0 1000 1600" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* TOPOGRAPHICAL CONTOUR LINES (BACKGROUND) */}
              {/* Left Hill contours */}
              <path d="M -50 200 C 150 220, 200 100, 100 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 300 C 220 320, 260 200, 150 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 450 C 250 480, 280 320, 180 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 600 C 240 640, 260 500, 140 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 750 C 220 800, 240 680, 100 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 900 C 210 950, 210 820, 80 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 1100 C 180 1150, 190 980, 50 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M -50 1300 C 150 1350, 150 1150, 20 -50" stroke="#E6E4CE" strokeWidth="2.5" />

              {/* Right Hill contours */}
              <path d="M 1050 250 C 850 280, 800 150, 900 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 400 C 800 450, 750 280, 820 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 600 C 780 660, 720 480, 780 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 800 C 760 880, 700 680, 740 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 1000 C 780 1100, 720 880, 750 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 1200 C 800 1320, 740 1080, 780 -50" stroke="#E6E4CE" strokeWidth="2.5" />
              <path d="M 1050 1420 C 820 1540, 780 1280, 810 -50" stroke="#E6E4CE" strokeWidth="2.5" />

              {/* VEGETATION / FOREST AREAS (GREEN DECORATIONS) */}
              <g opacity="0.35">
                {/* Left side trees */}
                <circle cx="100" cy="180" r="12" fill="#8FA87A" />
                <circle cx="120" cy="230" r="15" fill="#2D4A22" />
                <circle cx="80" cy="300" r="10" fill="#8FA87A" />
                <circle cx="150" cy="380" r="18" fill="#2D4A22" />
                <circle cx="110" cy="460" r="14" fill="#8FA87A" />
                <circle cx="90" cy="540" r="16" fill="#2D4A22" />
                <circle cx="120" cy="620" r="12" fill="#8FA87A" />
                <circle cx="140" cy="700" r="20" fill="#2D4A22" />
                <circle cx="80" cy="800" r="14" fill="#8FA87A" />
                <circle cx="110" cy="880" r="16" fill="#2D4A22" />
                <circle cx="130" cy="980" r="18" fill="#8FA87A" />
                <circle cx="70" cy="1060" r="12" fill="#2D4A22" />
                <circle cx="100" cy="1150" r="15" fill="#8FA87A" />
                <circle cx="120" cy="1260" r="14" fill="#2D4A22" />

                {/* Right side trees */}
                <circle cx="850" cy="150" r="14" fill="#8FA87A" />
                <circle cx="900" cy="220" r="18" fill="#2D4A22" />
                <circle cx="880" cy="310" r="12" fill="#8FA87A" />
                <circle cx="840" cy="400" r="15" fill="#2D4A22" />
                <circle cx="910" cy="490" r="16" fill="#8FA87A" />
                <circle cx="870" cy="580" r="14" fill="#2D4A22" />
                <circle cx="890" cy="680" r="18" fill="#8FA87A" />
                <circle cx="850" cy="780" r="15" fill="#2D4A22" />
                <circle cx="880" cy="890" r="16" fill="#8FA87A" />
                <circle cx="920" cy="1000" r="20" fill="#2D4A22" />
                <circle cx="860" cy="1120" r="14" fill="#8FA87A" />
                <circle cx="890" cy="1240" r="18" fill="#2D4A22" />
                <circle cx="850" cy="1360" r="16" fill="#8FA87A" />
              </g>

              {/* AGRICULTURAL FIELDS (LAHAN PERTANIAN) GRAPHIC HATCHES */}
              <g opacity="0.15" stroke="#2D4A22" strokeWidth="1.5">
                {/* Field 1 (Left-top) */}
                <rect x="180" y="240" width="100" height="80" rx="4" fill="none" />
                <line x1="190" y1="240" x2="190" y2="320" />
                <line x1="210" y1="240" x2="210" y2="320" />
                <line x1="230" y1="240" x2="230" y2="320" />
                <line x1="250" y1="240" x2="250" y2="320" />
                <line x1="270" y1="240" x2="270" y2="320" />

                {/* Field 2 (Right-middle) */}
                <rect x="750" y="550" width="120" height="90" rx="4" fill="none" />
                <line x1="750" y1="565" x2="870" y2="565" />
                <line x1="750" y1="585" x2="870" y2="585" />
                <line x1="750" y1="605" x2="870" y2="605" />
                <line x1="750" y1="625" x2="870" y2="625" />
              </g>

              {/* VILLAGE BUILDING BLOCKS (RUMAH & BANGUNAN) */}
              <g fill="#FFFFFF" stroke="#B8B6A5" strokeWidth="1.5">
                {/* Scattered buildings along the main road alignment */}
                {/* Upper cluster */}
                <rect x="360" y="80" width="22" height="18" rx="2" transform="rotate(5 360 80)" />
                <rect x="420" y="70" width="16" height="16" rx="2" transform="rotate(-12 420 70)" />
                <rect x="425" y="100" width="18" height="24" rx="2" transform="rotate(15 425 100)" />
                <rect x="345" y="120" width="20" height="20" rx="2" transform="rotate(-5 345 120)" />
                <rect x="410" y="130" width="24" height="18" rx="2" transform="rotate(8 410 130)" />
                <rect x="450" y="135" width="20" height="20" rx="2" transform="rotate(-2 450 135)" />
                <rect x="428" y="165" width="22" height="18" rx="2" transform="rotate(18 428 165)" />
                <rect x="320" y="195" width="24" height="24" rx="2" transform="rotate(-15 320 195)" />
                <rect x="405" y="190" width="18" height="18" rx="2" transform="rotate(5 405 190)" />
                <rect x="490" y="185" width="22" height="22" rx="2" transform="rotate(12 490 185)" />
                
                {/* Middle upper cluster */}
                <rect x="300" y="220" width="20" height="18" rx="2" transform="rotate(-5 300 220)" />
                <rect x="390" y="225" width="24" height="20" rx="2" />
                <rect x="350" y="245" width="22" height="22" rx="2" transform="rotate(15 350 245)" />
                <rect x="430" y="250" width="24" height="24" rx="2" transform="rotate(-8 430 250)" />
                <rect x="495" y="240" width="20" height="20" rx="2" transform="rotate(10 495 240)" />
                <rect x="385" y="275" width="20" height="20" rx="2" transform="rotate(4 385 275)" />
                <rect x="415" y="280" width="24" height="18" rx="2" transform="rotate(-10 415 280)" />
                <rect x="490" y="275" width="22" height="18" rx="2" transform="rotate(15 490 275)" />
                <rect x="525" y="285" width="18" height="22" rx="2" />
                <rect x="325" y="305" width="22" height="24" rx="2" transform="rotate(5 325 305)" />
                <rect x="380" y="305" width="26" height="20" rx="2" transform="rotate(-5 380 305)" />
                <rect x="475" y="315" width="20" height="20" rx="2" transform="rotate(12 475 315)" />
                <rect x="530" y="325" width="24" height="18" rx="2" transform="rotate(-15 530 325)" />

                {/* Middle cluster */}
                <rect x="290" y="335" width="24" height="24" rx="2" transform="rotate(8 290 335)" />
                <rect x="382" y="340" width="22" height="20" rx="2" transform="rotate(-4 382 340)" />
                <rect x="418" y="345" width="24" height="18" rx="2" />
                <rect x="495" y="340" width="22" height="24" rx="2" transform="rotate(18 495 340)" />
                <rect x="315" y="370" width="20" height="20" rx="2" transform="rotate(-10 315 370)" />
                <rect x="348" y="375" width="24" height="22" rx="2" transform="rotate(15 348 375)" />
                <rect x="510" y="380" width="22" height="22" rx="2" transform="rotate(-5 510 380)" />
                <rect x="560" y="385" width="20" height="20" rx="2" transform="rotate(8 560 385)" />
                <rect x="305" y="415" width="24" height="24" rx="2" transform="rotate(5 305 415)" />
                <rect x="340" y="420" width="20" height="20" rx="2" transform="rotate(-12 340 420)" />
                <rect x="375" y="425" width="26" height="18" rx="2" transform="rotate(4 375 425)" />
                <rect x="500" y="420" width="24" height="24" rx="2" />
                <rect x="535" y="430" width="22" height="18" rx="2" transform="rotate(15 535 430)" />

                {/* Center Lower cluster (around Pupuk, Kandang & Posko) */}
                <rect x="290" y="455" width="22" height="22" rx="2" transform="rotate(-8 290 455)" />
                <rect x="325" y="460" width="24" height="20" rx="2" transform="rotate(12 325 460)" />
                <rect x="365" y="465" width="22" height="18" rx="2" transform="rotate(-5 365 465)" />
                <rect x="502" y="465" width="20" height="20" rx="2" transform="rotate(10 502 465)" />
                <rect x="532" y="460" width="24" height="18" rx="2" transform="rotate(-15 532 460)" />
                <rect x="292" y="495" width="24" height="24" rx="2" transform="rotate(5 292 495)" />
                <rect x="345" y="490" width="18" height="18" rx="2" />
                <rect x="495" y="500" width="22" height="22" rx="2" transform="rotate(8 495 500)" />
                <rect x="525" y="495" width="24" height="18" rx="2" transform="rotate(-4 525 495)" />
                <rect x="282" y="535" width="24" height="24" rx="2" transform="rotate(-12 282 535)" />
                <rect x="312" y="540" width="22" height="20" rx="2" transform="rotate(15 312 540)" />
                <rect x="350" y="540" width="24" height="24" rx="2" />
                <rect x="490" y="530" width="20" height="20" rx="2" transform="rotate(5 490 530)" />
                <rect x="520" y="540" width="24" height="22" rx="2" transform="rotate(-10 520 540)" />

                {/* Lower cluster (Posko downwards) */}
                <rect x="300" y="575" width="20" height="20" rx="2" transform="rotate(-5 300 575)" />
                <rect x="330" y="580" width="24" height="18" rx="2" transform="rotate(8 330 580)" />
                <rect x="372" y="585" width="22" height="22" rx="2" transform="rotate(-12 372 585)" />
                <rect x="492" y="575" width="24" height="20" rx="2" transform="rotate(15 492 575)" />
                <rect x="522" y="585" width="18" height="18" rx="2" />
                <rect x="295" y="615" width="24" height="22" rx="2" transform="rotate(5 295 615)" />
                <rect x="335" y="615" width="20" height="20" rx="2" />
                <rect x="370" y="620" width="24" height="24" rx="2" transform="rotate(-8 370 620)" />
                <rect x="498" y="610" width="22" height="18" rx="2" transform="rotate(10 498 610)" />
                <rect x="525" y="620" width="24" height="24" rx="2" transform="rotate(-15 525 620)" />
                
                {/* Jayadi's Home cluster */}
                <rect x="292" y="655" width="22" height="20" rx="2" transform="rotate(-4 292 655)" />
                <rect x="325" y="660" width="24" height="24" rx="2" transform="rotate(15 325 660)" />
                <rect x="365" y="665" width="20" height="20" rx="2" />
                <rect x="495" y="655" width="22" height="22" rx="2" transform="rotate(8 495 655)" />
                <rect x="525" y="660" width="24" height="18" rx="2" transform="rotate(-10 525 660)" />
                <rect x="272" y="695" width="24" height="24" rx="2" transform="rotate(5 272 695)" />
                <rect x="305" y="700" width="20" height="18" rx="2" transform="rotate(-12 305 700)" />
                <rect x="338" y="705" width="22" height="22" rx="2" />
                <rect x="490" y="695" width="24" height="20" rx="2" transform="rotate(12 490 695)" />
                <rect x="520" y="705" width="20" height="20" rx="2" transform="rotate(-5 520 705)" />
                <rect x="282" y="735" width="22" height="18" rx="2" transform="rotate(-8 282 735)" />
                <rect x="312" y="740" width="24" height="24" rx="2" transform="rotate(15 312 740)" />
                <rect x="348" y="740" width="20" height="20" rx="2" />
                <rect x="485" y="730" width="22" height="22" rx="2" transform="rotate(5 485 730)" />
                <rect x="515" y="740" width="24" height="18" rx="2" transform="rotate(-12 515 740)" />

                {/* Bottom cluster (Raja Daging & south edge) */}
                <rect x="270" y="775" width="24" height="24" rx="2" transform="rotate(8 270 775)" />
                <rect x="305" y="780" width="22" height="20" rx="2" transform="rotate(-5 305 780)" />
                <rect x="480" y="775" width="20" height="20" rx="2" transform="rotate(10 480 775)" />
                <rect x="510" y="785" width="24" height="24" rx="2" transform="rotate(-15 510 785)" />
                <rect x="260" y="815" width="22" height="22" rx="2" transform="rotate(-10 260 815)" />
                <rect x="290" y="820" width="24" height="20" rx="2" />
                <rect x="475" y="810" width="24" height="24" rx="2" transform="rotate(5 475 810)" />
                <rect x="510" y="820" width="22" height="18" rx="2" transform="rotate(-12 510 820)" />
                <rect x="252" y="855" width="24" height="24" rx="2" transform="rotate(4 252 855)" />
                <rect x="285" y="860" width="20" height="20" rx="2" transform="rotate(-15 285 860)" />
                <rect x="480" y="850" width="22" height="22" rx="2" transform="rotate(12 480 850)" />
                <rect x="512" y="860" width="24" height="18" rx="2" transform="rotate(-5 512 860)" />
                <rect x="250" y="895" width="22" height="20" rx="2" transform="rotate(-8 250 895)" />
                <rect x="280" y="900" width="24" height="24" rx="2" />
                <rect x="485" y="890" width="24" height="20" rx="2" transform="rotate(15 485 890)" />
                <rect x="515" y="900" width="20" height="20" rx="2" transform="rotate(-10 515 900)" />
                <rect x="255" y="935" width="24" height="24" rx="2" transform="rotate(5 255 935)" />
                <rect x="490" y="930" width="22" height="22" rx="2" transform="rotate(8 490 930)" />
                <rect x="520" y="940" width="24" height="18" rx="2" transform="rotate(-15 520 940)" />
              </g>

              {/* SPECIAL HIGHLIGHTED SQUARES (LOKASI PUPUK, KANDANG, POSKO) WITH COLOR BORDERS & BG */}
              {/* Lokasi Pembuatan Pupuk (Purple Box) */}
              <rect 
                x="395" y="480" width="40" height="40" rx="4" 
                fill="#F3E8FF" stroke="#8B5CF6" strokeWidth="2.5" 
                className={`transition duration-300 ${selectedLandmarkId === 'pembuatan_pupuk' ? 'fill-purple-200 stroke-[3.5px] scale-105' : 'opacity-90'}`}
                style={{ transformOrigin: '415px 500px' }}
              />

              {/* Kandang Warga (Yellow Box) */}
              <rect 
                x="475" y="465" width="40" height="40" rx="4" 
                fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" 
                className={`transition duration-300 ${selectedLandmarkId === 'kandang_warga' ? 'fill-amber-200 stroke-[3.5px] scale-105' : 'opacity-90'}`}
                style={{ transformOrigin: '495px 485px' }}
              />

              {/* Posko (Red Box) */}
              <rect 
                x="455" y="625" width="40" height="40" rx="4" 
                fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" 
                className={`transition duration-300 ${selectedLandmarkId === 'posko' ? 'fill-red-200 stroke-[3.5px] scale-105' : 'opacity-90'}`}
                style={{ transformOrigin: '475px 645px' }}
              />

              {/* ROAD NETWORK LINES (JALAN UTAMA & JALAN LINGKUNGAN) */}
              {/* Secondary Local Roads (Jalan Lingkungan) */}
              <g stroke="#E1DFCE" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
                {/* Left side network */}
                <path d="M 400 180 Q 250 160 150 250" />
                <path d="M 330 250 Q 220 300 200 450" />
                <path d="M 360 460 L 250 500 L 220 650" />
                <path d="M 320 700 L 220 780" />
                <path d="M 280 850 L 200 950" />

                {/* Right side network */}
                <path d="M 450 240 Q 600 220 700 320" />
                <path d="M 520 380 Q 680 400 720 550" />
                <path d="M 500 500 L 620 540 L 680 700" />
                <path d="M 480 660 L 600 720 L 650 850" />
                <path d="M 520 780 L 640 850 L 680 960" />
              </g>
              <g stroke="#FAF9F0" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
                {/* Secondary Local Roads White Fill */}
                <path d="M 400 180 Q 250 160 150 250" />
                <path d="M 330 250 Q 220 300 200 450" />
                <path d="M 360 460 L 250 500 L 220 650" />
                <path d="M 320 700 L 220 780" />
                <path d="M 280 850 L 200 950" />

                <path d="M 450 240 Q 600 220 700 320" />
                <path d="M 520 380 Q 680 400 720 550" />
                <path d="M 500 500 L 620 540 L 680 700" />
                <path d="M 480 660 L 600 720 L 650 850" />
                <path d="M 520 780 L 640 850 L 680 960" />
              </g>

              {/* MAIN ROAD (JALAN UTAMA) - HIGH CONTRAST */}
              {/* Outer stroke representing road shoulders */}
              <path 
                d="M 360 -50 C 350 150, 420 280, 395 480 C 375 640, 475 750, 435 1100 L 450 1650" 
                stroke="#C0BEAF" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" 
              />
              {/* Inner road surface fill */}
              <path 
                d="M 360 -50 C 350 150, 420 280, 395 480 C 375 640, 475 750, 435 1100 L 450 1650" 
                stroke="#F1F0E6" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" 
              />
              {/* Center dashed dividing line */}
              <path 
                d="M 360 -50 C 350 150, 420 280, 395 480 C 375 640, 475 750, 435 1100 L 450 1650" 
                stroke="#D3D1C0" strokeWidth="1.5" strokeDasharray="12 10" strokeLinecap="round" 
              />

              {/* HIGHLIGHTED TARGET POINTER LINES (LEADING TO BOXES) */}
              {/* Lokasi Pembuatan Pupuk connection line */}
              <path d="M 415 500 L 260 530" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 4" />
              
              {/* Kandang Warga connection line */}
              <path d="M 495 485 L 590 520" stroke="#D97706" strokeWidth="2" strokeDasharray="4 4" />

              {/* Posko connection line */}
              <path d="M 475 645 L 580 650" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 4" />

              {/* COMPASS (NORTH INDICATOR) */}
              <g transform="translate(110, 100)">
                <circle cx="0" cy="0" r="45" fill="#FAF9F0" stroke="#2D4A22" strokeWidth="2.5" />
                {/* Dial markings */}
                <line x1="0" y1="-45" x2="0" y2="-38" stroke="#2D4A22" strokeWidth="2" />
                <line x1="0" y1="45" x2="0" y2="38" stroke="#2D4A22" strokeWidth="2" />
                <line x1="-45" y1="0" x2="-38" y2="0" stroke="#2D4A22" strokeWidth="2" />
                <line x1="45" y1="0" x2="38" y2="0" stroke="#2D4A22" strokeWidth="2" />
                
                {/* Star pointer */}
                <path d="M 0 -35 L 7 0 L 0 5 Z" fill="#2D4A22" />
                <path d="M 0 -35 L -7 0 L 0 5 Z" fill="#8FA87A" />
                <path d="M 0 35 L 7 0 L 0 -5 Z" fill="#8FA87A" />
                <path d="M 0 35 L -7 0 L 0 -5 Z" fill="#2D4A22" />
                <path d="M 35 0 L 0 7 L -5 0 Z" fill="#2D4A22" />
                <path d="M 35 0 L 0 -7 L -5 0 Z" fill="#8FA87A" />
                <path d="M -35 0 L 0 7 L 5 0 Z" fill="#8FA87A" />
                <path d="M -35 0 L 0 -7 L 5 0 Z" fill="#2D4A22" />
                
                <text x="0" y="-52" textAnchor="middle" fill="#2D4A22" fontSize="20" fontWeight="bold" fontFamily="serif" italic="true">U</text>
              </g>

              {/* GRAPHICAL SCALE BAR */}
              <g transform="translate(60, 195)">
                <rect x="0" y="0" width="180" height="6" fill="#2D4A22" />
                <rect x="90" y="0" width="90" height="6" fill="#8FA87A" />
                <line x1="0" y1="0" x2="0" y2="12" stroke="#2D4A22" strokeWidth="2" />
                <line x1="90" y1="0" x2="90" y2="12" stroke="#2D4A22" strokeWidth="2" />
                <line x1="180" y1="0" x2="180" y2="12" stroke="#2D4A22" strokeWidth="2" />
                
                <text x="0" y="26" fill="#2D4A22" fontSize="11" fontWeight="700" fontFamily="monospace">0</text>
                <text x="90" y="26" textAnchor="middle" fill="#2D4A22" fontSize="11" fontWeight="700" fontFamily="monospace">100 m</text>
                <text x="180" y="26" textAnchor="end" fill="#2D4A22" fontSize="11" fontWeight="700" fontFamily="monospace">200 ft</text>
              </g>

              {/* MAP TITLE HEADING */}
              <g transform="translate(60, 265)">
                <text x="0" y="0" fill="#2D4A22" fontSize="28" fontWeight="800" fontFamily="serif" letterSpacing="0.5">DENAH EKOWISATA</text>
                <text x="0" y="34" fill="#2D4A22" fontSize="24" fontWeight="500" fontFamily="serif" italic="true">GLINTUNG WATER STREET</text>
              </g>

              {/* MAP LEGEND ("KETERANGAN") BOX */}
              <g transform="translate(640, 50)">
                <rect x="0" y="0" width="300" height="420" rx="10" fill="#FAF9F0" stroke="#2D4A22" strokeWidth="2" />
                <text x="150" y="35" textAnchor="middle" fill="#2D4A22" fontSize="15" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1">KETERANGAN</text>
                <line x1="25" y1="48" x2="275" y2="48" stroke="#2D4A22" strokeWidth="1.2" />

                {/* Legend items */}
                {/* 1. Jalan Utama */}
                <rect x="25" y="70" width="35" height="10" fill="#F1F0E6" stroke="#C0BEAF" strokeWidth="1.5" />
                <line x1="25" y1="75" x2="60" y2="75" stroke="#D3D1C0" strokeWidth="1" strokeDasharray="3 2" />
                <text x="80" y="79" fill="#1A1A1A" fontSize="12" fontWeight="500">Jalan Utama</text>

                {/* 2. Jalan Lingkungan */}
                <rect x="25" y="105" width="35" height="8" fill="#FAF9F0" stroke="#E1DFCE" strokeWidth="1.5" />
                <text x="80" y="113" fill="#1A1A1A" fontSize="12" fontWeight="500">Jalan Lingkungan</text>

                {/* 3. Bangunan */}
                <rect x="25" y="135" width="25" height="18" rx="2" fill="#FFFFFF" stroke="#B8B6A5" strokeWidth="1.5" />
                <text x="80" y="149" fill="#1A1A1A" fontSize="12" fontWeight="500">Bangunan Warga</text>

                {/* 4. Lahan Pertanian */}
                <rect x="25" y="170" width="35" height="18" rx="2" fill="none" stroke="#2D4A22" strokeWidth="1" strokeOpacity="0.3" />
                <line x1="33" y1="170" x2="33" y2="188" stroke="#2D4A22" strokeWidth="1" strokeOpacity="0.3" />
                <line x1="43" y1="170" x2="43" y2="188" stroke="#2D4A22" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="1" />
                <text x="80" y="184" fill="#1A1A1A" fontSize="12" fontWeight="500">Lahan Pertanian</text>

                {/* 5. Vegetasi / Hutan */}
                <circle cx="32" cy="215" r="10" fill="#8FA87A" fillOpacity="0.6" />
                <circle cx="43" cy="210" r="8" fill="#2D4A22" fillOpacity="0.6" />
                <text x="80" y="219" fill="#1A1A1A" fontSize="12" fontWeight="500">Vegetasi / Hutan</text>

                {/* 6. Masjid (Icon) */}
                <g transform="translate(30, 245)">
                  <circle cx="10" cy="10" r="12" fill="#3B82F6" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="1" />
                  <path d="M6 14 L10 5 L14 14 Z" fill="#3B82F6" />
                </g>
                <text x="80" y="259" fill="#1A1A1A" fontSize="12" fontWeight="500">Masjid / Pusat Ibadah</text>

                {/* 7. Restoran / Warung */}
                <g transform="translate(30, 280)">
                  <circle cx="10" cy="10" r="12" fill="#A0522D" fillOpacity="0.15" stroke="#A0522D" strokeWidth="1" />
                  <path d="M7 6 L7 11 M13 6 L13 11 M10 6 L10 14" stroke="#A0522D" strokeWidth="1.5" />
                </g>
                <text x="80" y="294" fill="#1A1A1A" fontSize="12" fontWeight="500">Restoran / Warung</text>

                {/* 8. Toko / Usaha */}
                <g transform="translate(30, 315)">
                  <circle cx="10" cy="10" r="12" fill="#10B981" fillOpacity="0.15" stroke="#10B981" strokeWidth="1" />
                  <path d="M5 8 L10 5 L15 8 L15 15 L5 15 Z" fill="none" stroke="#10B981" strokeWidth="1.5" />
                </g>
                <text x="80" y="329" fill="#1A1A1A" fontSize="12" fontWeight="500">Toko / Usaha Tani</text>

                {/* 9. Rumah Pemukiman */}
                <g transform="translate(30, 350)">
                  <circle cx="10" cy="10" r="12" fill="#4B5563" fillOpacity="0.15" stroke="#4B5563" strokeWidth="1" />
                  <path d="M6 10 L10 6 L14 10 L14 15 L6 15 Z" fill="none" stroke="#4B5563" strokeWidth="1.5" />
                </g>
                <text x="80" y="364" fill="#1A1A1A" fontSize="12" fontWeight="500">Rumah / Pemukiman</text>
              </g>
            </svg>

            {/* INTERACTIVE CLICKABLE LABELS DRAWN ON TOP (YELLOW, PURPLE, RED BOX LABELS) */}
            {/* 1. Lokasi Pembuatan Pupuk (Purple Box Label) */}
            <button
              onClick={() => setSelectedLandmarkId('pembuatan_pupuk')}
              style={{ left: '9.5%', top: '51%' }}
              className={`absolute flex flex-col items-center justify-center border rounded px-3 py-1.5 shadow transition transform hover:scale-105 cursor-pointer max-w-[150px] text-center ${
                selectedLandmarkId === 'pembuatan_pupuk'
                  ? 'bg-purple-600 text-white border-purple-700 ring-4 ring-purple-300'
                  : 'bg-purple-50 text-purple-800 border-purple-500'
              }`}
            >
              <span className="text-[10px] font-bold tracking-tight uppercase leading-none font-mono">LOKASI</span>
              <span className="text-[10px] font-semibold tracking-tight leading-tight mt-0.5">Pembuatan Pupuk</span>
            </button>

            {/* 2. Kandang Warga (Yellow Box Label) */}
            <button
              onClick={() => setSelectedLandmarkId('kandang_warga')}
              style={{ left: '59%', top: '52%' }}
              className={`absolute flex flex-col items-center justify-center border rounded px-4 py-1.5 shadow transition transform hover:scale-105 cursor-pointer ${
                selectedLandmarkId === 'kandang_warga'
                  ? 'bg-amber-600 text-white border-amber-700 ring-4 ring-amber-300'
                  : 'bg-amber-50 text-amber-800 border-amber-500'
              }`}
            >
              <span className="text-[10px] font-bold tracking-tight uppercase leading-none font-mono">KANDANG</span>
              <span className="text-[10px] font-semibold tracking-tight leading-tight mt-0.5">Kandang Warga</span>
            </button>

            {/* 3. Posko (Red Box Label) */}
            <button
              onClick={() => setSelectedLandmarkId('posko')}
              style={{ left: '58%', top: '65%' }}
              className={`absolute flex flex-col items-center justify-center border rounded px-6 py-1.5 shadow transition transform hover:scale-105 cursor-pointer ${
                selectedLandmarkId === 'posko'
                  ? 'bg-red-600 text-white border-red-700 ring-4 ring-red-300'
                  : 'bg-red-50 text-red-800 border-red-500'
              }`}
            >
              <span className="text-[10px] font-bold tracking-tight uppercase leading-none font-mono">POSKO</span>
              <span className="text-[10px] font-semibold tracking-tight leading-tight mt-0.5">Posko GWS</span>
            </button>

            {/* INTERACTIVE MARKERS ON THE MAP FOR OTHER LANDMARKS */}
            {DALISODO_LANDMARKS.map((landmark) => {
              // Hide the markers that are already labeled using boxes to avoid redundancy
              if (landmark.id === 'kandang_warga' || landmark.id === 'pembuatan_pupuk' || landmark.id === 'posko') {
                return null;
              }

              const Icon = landmark.icon;
              const isSelected = selectedLandmarkId === landmark.id;

              return (
                <button
                  key={landmark.id}
                  onClick={() => setSelectedLandmarkId(landmark.id)}
                  style={{ left: `${landmark.coords.x}%`, top: `${landmark.coords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer transition transform ${
                    isSelected ? 'scale-110 z-20' : 'z-10 hover:scale-105'
                  }`}
                >
                  {/* Pin Circle */}
                  <div className={`p-2 rounded-full border shadow-md flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-[#2D4A22] text-white border-[#1C2F15] ring-4 ring-emerald-200' 
                      : 'bg-white text-[#2D4A22] border-[#2D4A22]/35 group-hover:bg-[#F0F2ED]'
                  }`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>

                  {/* Marker label pill */}
                  <div className={`mt-1.5 px-2 py-0.5 rounded shadow-sm text-[9px] font-semibold border transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#2D4A22] text-white border-[#1C2F15]'
                      : 'bg-[#FAF9F0] text-[#1A1A1A] border-[#D5D3C1] group-hover:bg-white'
                  }`}>
                    {landmark.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Details & List Panel Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active Landmark Detail Card */}
          <div className="p-6 rounded-2xl bg-white border border-[#2D4A22]/20 shadow-sm space-y-6 animate-fade-in">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5 justify-between border-b pb-3 border-[#2D4A22]/10">
                <span className={`inline-block px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded ${activeLandmark.color.split(' ')[0]} ${activeLandmark.color.split(' ')[1]}`}>
                  {activeLandmark.type}
                </span>
                <span className="font-mono text-[9px] text-[#2D4A22] font-semibold bg-[#F9F8F4] px-2 py-0.5 border border-[#2D4A22]/15 rounded flex items-center gap-1 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> {activeLandmark.details.status}
                </span>
              </div>

              <h4 className="text-2xl font-serif italic text-[#2D4A22] flex items-center gap-2">
                {React.createElement(activeLandmark.icon, { className: "h-6 w-6 text-[#2D4A22]" })}
                {activeLandmark.name}
              </h4>
              <p className="text-xs text-[#555] leading-relaxed font-serif">
                {activeLandmark.description}
              </p>
            </div>

            {/* Activities & Impact Details */}
            <div className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-[#6B705C] uppercase tracking-widest font-bold block">
                  Aktivitas Pengelolaan:
                </span>
                <p className="text-xs text-[#4A4A4A] bg-[#F9F8F4] p-3 rounded-lg border border-[#2D4A22]/10 font-serif leading-relaxed">
                  {activeLandmark.details.activity}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-[#6B705C] uppercase tracking-widest font-bold block">
                  Dampak Lingkungan &amp; Sosial:
                </span>
                <p className="text-xs text-[#4A4A4A] bg-[#F9F8F4] p-3 rounded-lg border border-[#2D4A22]/10 font-serif leading-relaxed">
                  {activeLandmark.details.impact}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Landmark Navigator List */}
          <div className="p-6 rounded-2xl bg-white border border-[#2D4A22]/20 shadow-sm space-y-4">
            <h5 className="text-[10px] font-mono text-[#6B705C] uppercase tracking-widest font-bold">
              Daftar Sektor Wilayah Dalisodo ({DALISODO_LANDMARKS.length})
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
              {DALISODO_LANDMARKS.map((landmark) => {
                const Icon = landmark.icon;
                const isSelected = selectedLandmarkId === landmark.id;

                return (
                  <button
                    key={landmark.id}
                    onClick={() => setSelectedLandmarkId(landmark.id)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition cursor-pointer ${
                      isSelected
                        ? 'border-[#2D4A22] bg-[#F0F2ED]/50 ring-1 ring-[#2D4A22]/20'
                        : 'border-[#2D4A22]/10 hover:border-[#2D4A22]/40 hover:bg-[#F9F8F4]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg border ${
                        isSelected 
                          ? 'bg-[#2D4A22] text-white border-[#2D4A22]' 
                          : 'bg-[#F9F8F4] text-[#2D4A22] border-[#2D4A22]/10'
                      }`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h6 className="text-xs font-bold text-[#1A1A1A] font-serif">{landmark.name}</h6>
                        <span className="text-[9px] text-[#6B705C] font-mono">{landmark.type}</span>
                      </div>
                    </div>
                    
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
