import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, Droplet, ArrowUpCircle, HeartPulse, ShieldAlert, Link2, ExternalLink, Printer, QrCode, X, RefreshCw, BookOpen, ChefHat, Calendar, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Plant, ZoneInfo } from '../types';
import { GWS_ZONES } from '../data';
import QRCode from 'qrcode';

interface PlantPanelProps {
  plants: Plant[];
  selectedPlant: Plant | null;
  setSelectedPlant: (plant: Plant | null) => void;
  activeZoneFilter: 'all' | 'hidroponik' | 'apotek_hidup' | 'tanaman_hias';
  setActiveZoneFilter: (filter: 'all' | 'hidroponik' | 'apotek_hidup' | 'tanaman_hias') => void;
  onNavigateToScanner: () => void;
}

export default function PlantPanel({
  plants,
  selectedPlant,
  setSelectedPlant,
  activeZoneFilter,
  setActiveZoneFilter,
  onNavigateToScanner
}: PlantPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [showPlaqueModal, setShowPlaqueModal] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  // Trigger loading skeleton on mount or when activeZoneFilter changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, [activeZoneFilter]);

  // Generate QR Code when a plant is selected
  useEffect(() => {
    if (selectedPlant) {
      // Build an absolute URL containing the applet root URL and plant query
      const baseUrl = window.location.origin + window.location.pathname;
      const targetUrl = `${baseUrl}?scanId=${selectedPlant.id}`;
      
      QRCode.toDataURL(targetUrl, {
        width: 180,
        margin: 1,
        color: {
          dark: '#1C2F15', // beautiful dark botanical evergreen ink
          light: '#F9F8F4'
        }
      })
      .then(url => {
        setQrCodeDataUrl(url);
      })
      .catch(err => {
        console.error("QR Code Generation failed", err);
      });
    } else {
      setQrCodeDataUrl('');
    }
  }, [selectedPlant]);

  // Filter plant list
  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.family.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesZone = activeZoneFilter === 'all' || plant.zone === activeZoneFilter;
    
    return matchesSearch && matchesZone;
  });

  const handlePrint = () => {
    const content = printRef.current?.innerHTML;
    if (!content) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Bloking popup terdeteksi. Izinkan jendela sembul untuk mengeprint.");
      return;
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>Cetak Plakat Tanaman GWS - ${selectedPlant?.name}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=JetBrains+Mono:wght@400;700&display=swap');
            body { 
              font-family: 'Fraunces', serif; 
              display: flex; 
              align-items: center; 
              justify-content: center; 
              height: 100vh; 
              margin: 0;
              background-color: #F9F8F4;
            }
            .plaque {
              border: 5px solid #2D4A22;
              background-color: #F9F8F4;
              padding: 24px;
              width: 440px;
              border-radius: 8px;
              text-align: center;
              box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
              color: #1A1A1A;
            }
            .header {
              font-size: 20px;
              font-weight: 800;
              letter-spacing: 0.05em;
              margin-bottom: 4px;
              text-transform: uppercase;
              color: #2D4A22;
              border-bottom: 1px solid rgba(45, 74, 34, 0.2);
              padding-bottom: 8px;
            }
            .id {
              font-family: 'JetBrains Mono', monospace;
              font-size: 12px;
              background-color: #F0F2ED;
              padding: 3px 6px;
              border-radius: 4px;
              display: inline-block;
              font-weight: bold;
              border: 1px solid rgba(45, 74, 34, 0.2);
              color: #2D4A22;
              margin-bottom: 12px;
              margin-top: 8px;
            }
            .title {
              font-size: 26px;
              font-style: italic;
              font-weight: bold;
              margin-bottom: 2px;
              color: #1A1A1A;
            }
            .scientific {
              font-style: italic;
              font-size: 16px;
              color: #6B705C;
              margin-bottom: 4px;
            }
            .family {
              font-size: 12px;
              color: #6B705C;
              font-family: 'JetBrains Mono', monospace;
              margin-bottom: 16px;
            }
            .qr-container {
              margin: 16px 0;
            }
            .qr-container img {
              border: 1px solid rgba(45, 74, 34, 0.1);
              padding: 6px;
              background: white;
            }
            .footer {
              font-size: 10px;
              color: #2D4A22;
              font-weight: 500;
              margin-top: 16px;
              border-top: 1px dashed rgba(45, 74, 34, 0.3);
              padding-top: 12px;
              text-transform: uppercase;
              letter-spacing: 0.1em;
            }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          <div class="plaque">
            ${content}
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-8 text-[#1A1A1A] animate-fade-in">
      
      {/* Search & Zone Filter Bar Section */}
      <div className="bg-white p-6 rounded-2xl border border-[#2D4A22]/15 shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-6">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-[#2D4A22]/60" />
          <input
            type="text"
            placeholder="Cari tanaman (Sawi, Selada, Pandan, Cabai)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-sm bg-[#F9F8F4] border border-[#2D4A22]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2D4A22]/35 focus:border-[#2D4A22] transition text-[#1A1A1A] font-medium"
          />
        </div>

        {/* Zone Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'Semua Tanaman', icon: BookOpen },
            { id: 'hidroponik', label: 'Hidroponik', icon: Droplet },
            { id: 'apotek_hidup', label: 'Apotek Hidup', icon: HeartPulse },
            { id: 'tanaman_hias', label: 'Tanaman Hias', icon: Sparkles },
          ].map((filterTab) => {
            const Icon = filterTab.icon;
            const isTabActive = activeZoneFilter === filterTab.id;
            return (
              <button
                key={filterTab.id}
                onClick={() => {
                  setActiveZoneFilter(filterTab.id as any);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 cursor-pointer ${
                  isTabActive
                    ? 'bg-[#2D4A22] text-white shadow-sm'
                    : 'bg-[#F9F8F4] text-[#2D4A22] border border-[#2D4A22]/15 hover:bg-[#2D4A22]/5'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{filterTab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid View */}
      <div>
        <div className="mb-4 flex justify-between items-center px-1">
          <span className="text-xs font-mono font-bold text-[#2D4A22] uppercase tracking-wider">
            Daftar Tanaman ({filteredPlants.length})
          </span>
          {searchTerm && (
            <button 
              onClick={() => { setSearchTerm(''); }}
              className="text-xs font-mono text-[#2D4A22] hover:underline font-bold flex items-center gap-0.5"
            >
              Reset Cari
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#2D4A22]/10 shadow-sm overflow-hidden animate-pulse flex flex-col">
                <div className="w-full h-44 bg-[#E6E5DF]" />
                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-16 h-3 bg-[#E6E5DF] rounded" />
                    <div className="w-36 h-5 bg-[#E6E5DF] rounded-md" />
                    <div className="w-24 h-3 bg-[#E6E5DF]/70 rounded" />
                  </div>
                  <div className="w-full h-9 bg-[#E6E5DF]/50 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPlants.length === 0 ? (
          <div className="p-16 text-center space-y-4 bg-white border border-[#2D4A22]/15 rounded-2xl">
            <span className="text-4xl block">🌱</span>
            <p className="text-base font-serif italic text-[#2D4A22]">Tanaman tidak ditemukan</p>
            <p className="text-xs text-[#6B705C] max-w-md mx-auto leading-relaxed">
              Silakan cari kata kunci lain atau analisis botanis tanaman baru di tab &ldquo;Pakar AI&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPlants.map((plant) => {
              const isSelected = selectedPlant?.id === plant.id;
              
              // Determine zone labels
              let zoneLabel = "Koleksi GWS";
              if (plant.zone === 'hidroponik') zoneLabel = "HIDROPONIK";
              else if (plant.zone === 'apotek_hidup') zoneLabel = "APOTEK HIDUP";
              else if (plant.zone === 'tanaman_hias') zoneLabel = "TANAMAN HIAS";

              return (
                <motion.div
                  key={plant.id}
                  onClick={() => setSelectedPlant(plant)}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`bg-white rounded-2xl border transition-all duration-300 group flex flex-col justify-between overflow-hidden cursor-pointer shadow-sm ${
                    isSelected 
                      ? 'border-[#2D4A22] ring-2 ring-[#2D4A22]/20 shadow-lg' 
                      : 'border-[#2D4A22]/15 hover:border-[#2D4A22]/30 hover:shadow-xl hover:shadow-[#2D4A22]/5'
                  }`}
                >
                  <div>
                    {/* Plant Image Thumbnail Cover */}
                    <div className="w-full h-44 relative overflow-hidden bg-[#F9F8F4] border-b border-[#2D4A22]/10">
                      <img
                        src={plant.imageUrl || "https://images.unsplash.com/photo-1463171359979-300c4642e05f?auto=format&fit=crop&w=400&q=80"}
                        alt={plant.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2 flex gap-1 items-center">
                        {plant.isCustom && (
                          <span className="bg-[#2D4A22] text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded shadow-sm">AI</span>
                        )}
                        <span className="bg-white/95 backdrop-blur-sm text-[#2D4A22] border border-[#2D4A22]/15 font-mono text-[8px] font-bold tracking-wider px-2 py-0.5 rounded shadow-sm">
                          {zoneLabel}
                        </span>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-5 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] font-bold text-[#2D4A22]/70 bg-[#F0F2ED] border border-[#2D4A22]/10 px-1.5 py-0.5 rounded">
                          {plant.id}
                        </span>
                        <span className="font-mono text-[9px] text-[#6B705C]">{plant.family}</span>
                      </div>
                      
                      <h3 className="text-lg font-serif italic text-[#1A1A1A] group-hover:text-[#2D4A22] transition-colors duration-200 leading-tight">
                        {plant.name}
                      </h3>
                      
                      <p className="text-xs italic text-[#6B705C] font-serif leading-none">
                        {plant.scientificName}
                      </p>

                      <p className="text-xs text-[#555] line-clamp-2 mt-2 leading-relaxed h-8 font-serif">
                        {plant.keterangan}
                      </p>
                    </div>
                  </div>

                  {/* Card Button Action */}
                  <div className="p-5 pt-0">
                    <button className="w-full flex items-center justify-center gap-1.5 px-4 py-2 bg-white border border-[#2D4A22]/30 text-xs font-bold uppercase tracking-wider text-[#2D4A22] rounded-xl hover:bg-[#2D4A22] hover:text-white hover:border-[#2D4A22] transition-all duration-300 shadow-sm cursor-pointer">
                      <span>Lihat Detail Tanaman</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* CENTER POPUP MODAL: Focused Reading Experience */}
      <AnimatePresence>
        {selectedPlant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-6 overflow-y-auto cursor-pointer"
            onClick={() => setSelectedPlant(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="bg-[#F9F8F4] border border-[#2D4A22]/30 rounded-3xl max-w-2xl w-full relative shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col text-[#1A1A1A] cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedPlant(null)}
                className="absolute right-5 top-5 p-2 rounded-full bg-white/80 hover:bg-white text-[#2D4A22] hover:text-black transition shadow-md z-10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Scrollable Container */}
              <div className="overflow-y-auto p-6 md:p-8 space-y-6 flex-1">
                {/* Dossier Header */}
                <div className="border-b pb-5 border-[#2D4A22]/15 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-bold bg-[#F0F2ED] text-[#2D4A22] px-2 py-0.5 rounded border border-[#2D4A22]/15">
                      ID: {selectedPlant.id}
                    </span>
                    <span className="font-mono text-[10px] font-bold bg-white text-[#6B705C] px-2 py-0.5 rounded border border-[#2D4A22]/10">
                      Family: {selectedPlant.family}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif italic tracking-tight text-[#1A1A1A] pr-10">
                    {selectedPlant.name}
                  </h2>
                  <p className="text-sm font-serif italic text-[#6B705C] leading-none">
                    {selectedPlant.scientificName}
                  </p>
                </div>

                {/* Plant Hero Image Gallery */}
                <div className="relative w-full h-56 md:h-64 rounded-2xl overflow-hidden shadow-inner border border-[#2D4A22]/15 bg-white group">
                  <img
                    src={selectedPlant.imageUrl || "https://images.unsplash.com/photo-1463171359979-300c4642e05f?auto=format&fit=crop&w=800&q=80"}
                    alt={selectedPlant.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-[9px] font-mono tracking-widest uppercase text-[#8FA87A] font-bold">Botanical Exhibition</p>
                    <p className="text-xs font-serif italic text-neutral-200">Koleksi Gambar Rujukan GWS</p>
                  </div>
                  <a
                    href={`https://pinterest.com/search/pins/?q=${encodeURIComponent(selectedPlant.visualSearchQuery || selectedPlant.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 bg-black/60 hover:bg-[#bd081c] backdrop-blur-sm text-white px-3 py-1.5 rounded text-[9px] font-mono font-bold tracking-widest transition uppercase flex items-center gap-1 cursor-pointer shadow-lg"
                  >
                    Cari di Pinterest &rarr;
                  </a>
                </div>

                {/* Action Plang Button Rows inside Modal */}
                <div className="flex flex-wrap gap-2 justify-center py-2 bg-white/50 border border-[#2D4A22]/10 p-3 rounded-2xl">
                  <button
                    onClick={() => setShowPlaqueModal(true)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#2D4A22]/25 text-xs font-bold uppercase tracking-wider text-[#2D4A22] hover:bg-[#2D4A22]/5 transition shadow-sm cursor-pointer"
                  >
                    <QrCode className="h-4 w-4" /> Pratinjau Plakat
                  </button>
                  <button
                    onClick={() => setShowPlaqueModal(true)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2D4A22] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1C2F15] transition shadow-sm cursor-pointer"
                  >
                    <Printer className="h-4 w-4 text-[#8FA87A]" /> Cetak Plang
                  </button>
                </div>

                {/* Dossier Body Content */}
                <div className="space-y-5">
                  {/* Keterangan */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#2D4A22] font-mono flex items-center gap-1.5 pb-1 border-b border-[#2D4A22]/10 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D4A22]" />
                      Keterangan Tanaman
                    </h4>
                    <div className="p-4 rounded-2xl border border-[#2D4A22]/10 bg-white text-[14px] leading-relaxed text-[#4A4A4A] flex gap-3 font-serif">
                      <div className="p-2 h-fit rounded bg-[#F0F2ED] text-[#2D4A22] shrink-0">
                        <BookOpen className="h-4.5 w-4.5" />
                      </div>
                      <p>{selectedPlant.keterangan}</p>
                    </div>
                  </div>

                  {/* Manfaat */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#2D4A22] font-mono flex items-center gap-1.5 pb-1 border-b border-[#2D4A22]/10 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D4A22]" />
                      Manfaat &amp; Kegunaan
                    </h4>
                    <div className="p-4 rounded-2xl border border-[#2D4A22]/10 bg-white text-[14px] leading-relaxed text-[#4A4A4A] flex gap-3 font-serif">
                      <div className="p-2 h-fit rounded bg-[#F0F2ED] text-[#2D4A22] shrink-0">
                        <HeartPulse className="h-4.5 w-4.5" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <p>{selectedPlant.manfaat}</p>
                        {selectedPlant.journalUrl && (
                          <div className="pt-1">
                            <a
                              href={selectedPlant.journalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium font-sans text-white bg-[#2D4A22] hover:bg-[#1C2F15] rounded-lg transition-all duration-200 shadow-sm cursor-pointer group"
                            >
                              <ExternalLink className="h-3.5 w-3.5 group-hover:scale-105 transition-transform" />
                              <span>Buka Referensi Jurnal Ilmiah &rarr;</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bisa Dibuat Apa Saja */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#2D4A22] font-mono flex items-center gap-1.5 pb-1 border-b border-[#2D4A22]/10 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D4A22]" />
                      Bisa Dibuat Apa Saja?
                    </h4>
                    <div className="p-4 rounded-2xl border border-[#2D4A22]/10 bg-white text-[14px] leading-relaxed text-[#4A4A4A] flex gap-3 font-serif">
                      <div className="p-2 h-fit rounded bg-[#F0F2ED] text-[#2D4A22] shrink-0">
                        <ChefHat className="h-4.5 w-4.5" />
                      </div>
                      <p>{selectedPlant.bisaDibuat}</p>
                    </div>
                  </div>

                  {/* Masa Panen & Masa Hidup Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Masa Panen */}
                    <div className="p-4 rounded-2xl border border-[#2D4A22]/10 bg-white flex items-center gap-3">
                      <div className="p-2 rounded bg-[#F0F2ED] text-[#2D4A22] shrink-0">
                        <Calendar className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-bold tracking-wider text-[#6B705C] font-mono leading-none">Masa Panen</p>
                        <p className="text-sm font-serif italic text-[#1A1A1A] font-medium mt-1 leading-none">{selectedPlant.masaPanen}</p>
                      </div>
                    </div>

                    {/* Masa Hidup */}
                    <div className="p-4 rounded-2xl border border-[#2D4A22]/10 bg-white flex items-center gap-3">
                      <div className="p-2 rounded bg-[#F0F2ED] text-[#2D4A22] shrink-0">
                        <Clock className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-bold tracking-wider text-[#6B705C] font-mono leading-none">Masa Hidup</p>
                        <p className="text-sm font-serif italic text-[#1A1A1A] font-medium mt-1 leading-none">{selectedPlant.masaHidup}</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Plakat / QR Plang Plaque */}
      <AnimatePresence>
        {showPlaqueModal && selectedPlant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="bg-[#F9F8F4] rounded-2xl p-6 md:p-8 max-w-sm w-full relative shadow-2xl border border-[#2D4A22]/30 text-[#1A1A1A]"
            >
              <button 
                onClick={() => setShowPlaqueModal(false)}
                className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-[#2D4A22]/5 transition text-[#2D4A22]/60 hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center space-y-5">
                <div>
                  <h3 className="font-serif italic text-xl text-[#2D4A22]">Plang Laboratorium GWS</h3>
                  <p className="text-[11px] text-[#6B705C] font-serif leading-normal mt-1">Plakat kayu/plat tervisualisasi yang dicetak dan digantungkan fisik pada pot spesimen Glintung Water Street.</p>
                </div>

                {/* Simulated Physical Sign Post in Editorial Style */}
                <div className="bg-[#F9F8F4] p-5 rounded-lg border-2 border-[#2D4A22] shadow-sm max-w-xs mx-auto text-left space-y-3 relative overflow-hidden" ref={printRef}>
                  <div className="text-center border-b border-[#2D4A22]/30 pb-2.5">
                    <span className="font-mono text-[8px] font-bold text-[#6B705C] tracking-widest block uppercase leading-none">DATABASE PROTOKOL BOTANI</span>
                    <h4 className="text-base font-serif italic tracking-tight text-[#2D4A22] mt-1 font-bold">Glintung Water Street</h4>
                  </div>

                  <div className="space-y-1 text-center font-serif">
                    <h5 className="text-2xl font-bold italic text-[#1A1A1A] leading-tight title">{selectedPlant.name}</h5>
                    <p className="text-xs italic text-[#6B705C] scientific">{selectedPlant.scientificName}</p>
                    <p className="text-[10px] font-mono font-bold text-[#2D4A22]/80 mt-0.5 family">{selectedPlant.family}</p>
                  </div>

                  <div className="flex justify-center items-center py-1 qr-container">
                    {qrCodeDataUrl ? (
                      <div className="p-1 border border-[#2D4A22]/20 bg-white rounded shadow-sm">
                        <img src={qrCodeDataUrl} alt={`${selectedPlant.name} QR Code`} className="w-28 h-28" />
                      </div>
                    ) : (
                      <div className="w-28 h-28 bg-[#F0F2ED] rounded flex items-center justify-center border border-[#2D4A22]/10">
                        <RefreshCw className="h-5 w-5 text-[#2D4A22] animate-spin" />
                      </div>
                    )}
                  </div>

                  <div className="text-center border-t border-[#2D4A22]/20 pt-2.5 footer">
                    <span className="font-mono text-[9px] font-bold text-[#2D4A22] bg-[#F0F2ED] px-2 py-0.5 rounded border border-[#2D4A22]/15 id">
                      ID: {selectedPlant.id}
                    </span>
                    <p className="text-[9px] text-[#2D4A22]/80 font-bold tracking-wider uppercase mt-2 font-mono">
                      ▲ Scan camera HP untuk profil rujukan
                    </p>
                  </div>
                </div>

                {/* Print plaque actions */}
                <div className="flex gap-2 justify-center pt-2">
                  <button
                    onClick={() => setShowPlaqueModal(false)}
                    className="px-4 py-2 bg-[#E9E9E0] hover:bg-[#d8d8ce] text-[#2D4A22] text-xs font-bold uppercase tracking-wider rounded transition cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handlePrint}
                    className="px-4 py-2 bg-[#2D4A22] hover:bg-[#1C2F15] text-white text-xs font-bold uppercase tracking-wider rounded flex items-center gap-1 transition cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#8FA87A]" /> Cetak Label GWS
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
