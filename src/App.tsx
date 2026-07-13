import React, { useState, useEffect } from 'react';
import { PRELOADED_PLANTS } from './data';
import { Plant } from './types';
import AboutPanel from './components/AboutPanel';
import MapPanel from './components/MapPanel';
import PlantPanel from './components/PlantPanel';
import QRScannerPanel from './components/QRScannerPanel';
import { Leaf, Info, HelpCircle, Map, QrCode, Search, Instagram, Phone, Mail, Globe, Compass } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5.14 1.95A4.5 4.5 0 0 1 14 6" />
  </svg>
);

export default function App() {
  const [plants, setPlants] = useState<Plant[]>(PRELOADED_PLANTS);
  const [activeTab, setActiveTab] = useState<'about' | 'database' | 'map' | 'scanner'>('about');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [activeZoneFilter, setActiveZoneFilter] = useState<'all' | 'hidroponik' | 'apotek_hidup' | 'tanaman_hias'>('all');
  const [scannedPlantId, setScannedPlantId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  // Monitor network status to inform user about offline caching capabilities
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Parse query parameters on load to trigger field QR-Scanning simulation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const scanId = params.get('scanId');
    if (scanId) {
      setScannedPlantId(scanId);
      setActiveTab('scanner');
      
      // Clean query parameter gracefully from browser window address bar
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }
  }, []);

  const handleAddCustomPlant = (newPlant: Plant) => {
    // Add custom tag indicating it has been analyzed by AI in this session
    const enhancedPlant: Plant = {
      ...newPlant,
      isCustom: true,
      addedAt: new Date().toLocaleDateString('id-ID')
    };
    
    setPlants((prev) => {
      // Avoid duplicate IDs
      if (prev.some(p => p.id === enhancedPlant.id)) {
        return prev;
      }
      return [enhancedPlant, ...prev];
    });

    // Automatically set the new plant as selected for immediate viewing
    setSelectedPlant(enhancedPlant);
  };

  const handleSelectZoneFromMap = (zoneId: 'hidroponik' | 'apotek_hidup' | 'tanaman_hias') => {
    setActiveZoneFilter(zoneId);
    setSelectedPlant(null);
    setActiveTab('database');
  };

  const handleSelectPlantFromMap = (plant: Plant) => {
    setSelectedPlant(plant);
    setActiveTab('database');
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#1A1A1A] font-sans flex flex-col justify-between">
      
      {/* Top Banner / Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#F9F8F4]/90 backdrop-blur-md border-b border-[#2D4A22]/20 shadow-sm">
        <div id="nav" className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('about'); setSelectedPlant(null); }}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <span className="p-2 rounded-full bg-[#2D4A22] text-white group-hover:scale-110 transition duration-300">
              <Leaf className="h-4 w-4 fill-current" />
            </span>
            <div>
              <h1 className="font-serif italic text-2xl tracking-tight text-[#1A1A1A]">
                Explore <span className="text-[#2D4A22]">GWS</span>
              </h1>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex items-center gap-2">
            {[
              { id: 'about', label: 'Profil GWS', icon: Compass },
              { id: 'map', label: 'Maps GWS', icon: Map },
              { id: 'database', label: 'Data Tanaman', icon: Search },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    if (tab.id !== 'database') setSelectedPlant(null);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                    isActive
                      ? 'bg-[#2D4A22] text-white'
                      : 'text-[#2D4A22] hover:text-black hover:bg-[#2D4A22]/5'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Community Location Indicator pill & Custom Domain */}
          <div className="text-right hidden sm:block">
            <span className="block text-[#2D4A22] font-serif italic text-sm leading-none font-semibold">Glintung Water Street</span>
            <a 
              href="https://www.gws-explore.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10.5px] font-mono text-[#2D4A22]/70 hover:text-black font-semibold transition-colors mt-0.5 block underline decoration-dotted decoration-[#2D4A22]/30 hover:decoration-solid"
            >
              www.gws-explore.com
            </a>
          </div>
        </div>
      </header>

      {/* Offline Alert Banner */}
      {!isOnline && (
        <div className="bg-[#5C6E53] text-white py-2 px-4 shadow-inner border-b border-[#2D4A22]/20">
          <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2 text-xs font-sans">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E9D8A6]"></span>
              </span>
              <span className="font-medium text-[#F4F1EA]">
                Koneksi internet terputus. Peta interaktif, zonasi, dan basis data tanaman tetap aktif menggunakan salinan cache lokal Anda.
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded font-mono text-[#F4F1EA]">
              Mode Offline Aktif
            </span>
          </div>
        </div>
      )}

      {/* Main Content Area Container with fluid boundary sizing */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex-1 w-full">
        {activeTab === 'about' && <AboutPanel />}
        
        {activeTab === 'map' && (
          <MapPanel
            onSelectZone={handleSelectZoneFromMap}
            onSelectPlant={handleSelectPlantFromMap}
            onNavigateToDatabase={() => setActiveTab('database')}
          />
        )}
        
        {activeTab === 'database' && (
          <PlantPanel
            plants={plants}
            selectedPlant={selectedPlant}
            setSelectedPlant={setSelectedPlant}
            activeZoneFilter={activeZoneFilter}
            setActiveZoneFilter={setActiveZoneFilter}
            onNavigateToScanner={() => {
              setSelectedPlant(null);
              setActiveTab('scanner');
            }}
          />
        )}
        
        {activeTab === 'scanner' && (
          <QRScannerPanel
            plants={plants}
            onSelectPlant={(plant) => {
              setSelectedPlant(plant);
              setActiveTab('database');
            }}
            initialScanId={scannedPlantId}
            clearInitialScanId={() => setScannedPlantId(null)}
          />
        )}
      </main>

      {/* Footer information bar */}
      <footer className="bg-[#1C2F15] text-[#E9E9E0]/80 text-xs border-t border-[#2D4A22]/30 pt-12 pb-16 mt-12">
        <div id="footer-container" className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Info GWS */}
            <div className="space-y-3 text-center md:text-left">
              <p className="font-serif italic text-white text-lg leading-tight">
                Taman Edukasi Botani Glintung Water Street RW 05
              </p>
              <p className="text-[#8FA87A] text-[11.5px] leading-relaxed">
                Inovasi swadaya pengelolaan aliran Sungai Brantas, konservasi air bawah tanah, serta kemandirian pangan sayur perkampungan warga RW 05 Purwantoro, Malang. Didukung digitalisasi plakat QR mandiri lapangan untuk kelestarian ekosistem perkotaan.
              </p>
            </div>

            {/* Column 2: Media Sosial & Kontak */}
            <div className="space-y-4 text-center md:text-left md:border-x md:border-[#2D4A22]/20 md:px-8">
              <h4 className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#8FA87A]">Hubungan & Kontak Publik</h4>
              <div className="space-y-2.5 text-[11px] font-serif">
                <div className="flex items-center justify-center md:justify-start gap-2.5 text-[#E9E9E0] hover:text-white transition duration-200">
                  <Instagram className="h-4 w-4 text-[#8FA87A]" />
                  <span>[Menunggu Link Instagram Warga]</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2.5 text-[#E9E9E0] hover:text-white transition duration-200">
                  <TikTokIcon className="h-4 w-4 text-[#8FA87A]" />
                  <span>[Menunggu Link TikTok Warga]</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2.5 text-[#E9E9E0] hover:text-white transition duration-200">
                  <Phone className="h-4 w-4 text-[#8FA87A]" />
                  <span>[Menunggu Nomor WhatsApp Pengelola]</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2.5 text-[#E9E9E0] hover:text-white transition duration-200">
                  <Mail className="h-4 w-4 text-[#8FA87A]" />
                  <span>[Menunggu Email Resmi GWS]</span>
                </div>
              </div>
            </div>

            {/* Column 3: Identitas GWS / Logo */}
            <div className="flex flex-col items-center md:items-start space-y-3">
              <h4 className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#8FA87A] text-center md:text-left">Identitas Visual GWS</h4>
              <div className="flex items-center gap-3 bg-white/5 border border-[#2D4A22]/30 p-2.5 rounded-lg w-full max-w-xs">
                <div className="p-1.5 rounded bg-[#2D4A22]/20 text-white shrink-0">
                  <TikTokIcon className="h-5 w-5 text-[#8FA87A]" />
                </div>
                <div className="text-[10.5px]">
                  <p className="font-mono font-bold text-white leading-none">LOGO RESMI GWS</p>
                  <p className="text-[#8FA87A] font-serif mt-0.5 leading-tight">[Menggunakan Logo TikTok Sementara]</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#2D4A22]/20 pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-[10px] uppercase font-mono font-bold tracking-widest text-[#8FA87A]">
            <span>© GWS Explore 2026 • RW 05 Purwantoro</span>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Navigator for mobile viewport devices */}
      <div className="md:hidden fixed bottom-4 inset-x-4 z-40 bg-[#1C2F15]/95 backdrop-blur-md rounded-xl border border-[#2D4A22]/30 p-2 shadow-xl flex justify-around items-center">
        {[
          { id: 'about', label: 'Profil', icon: Compass },
          { id: 'map', label: 'Maps GWS', icon: Map },
          { id: 'database', label: 'Data Tanaman', icon: Search },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                if (tab.id !== 'database') setSelectedPlant(null);
              }}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition ${
                isActive ? 'text-[#E9E9E0] bg-white/10' : 'text-[#8FA87A] hover:text-slate-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[9px] font-semibold uppercase mt-1 tracking-wider leading-none">{tab.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
