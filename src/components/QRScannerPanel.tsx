import React, { useState, useEffect } from 'react';
import { Camera, QrCode, Sliders, Play, CheckCircle2, RotateCcw, AlertTriangle, HelpCircle, ArrowRight } from 'lucide-react';
import { Plant } from '../types';

interface QRScannerPanelProps {
  plants: Plant[];
  onSelectPlant: (plant: Plant) => void;
  initialScanId?: string | null;
  clearInitialScanId?: () => void;
}

export default function QRScannerPanel({ plants, onSelectPlant, initialScanId, clearInitialScanId }: QRScannerPanelProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [selectedPotId, setSelectedPotId] = useState<string>('');
  const [scanResult, setScanResult] = useState<Plant | null>(null);
  const [progress, setProgress] = useState(0);

  // Handle scans coming from the query parameter scanId (e.g. simulation scanning a real URL)
  useEffect(() => {
    if (initialScanId) {
      const match = plants.find(p => p.id === initialScanId);
      if (match) {
        setScanResult(match);
        if (clearInitialScanId) clearInitialScanId();
      }
    }
  }, [initialScanId, plants, clearInitialScanId]);

  // Handle the scanning simulation progress bar & validation beep
  useEffect(() => {
    let interval: any;
    if (isScanning) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            const plant = plants.find(p => p.id === selectedPotId);
            if (plant) {
              setScanResult(plant);
              // Simple browser sound synthesiser representing a match success beep
              try {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(880, ctx.currentTime); // High A pitch beep
                gain.gain.setValueAtTime(0.1, ctx.currentTime);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                osc.stop(ctx.currentTime + 0.15);
              } catch (e) {
                console.log("Audio synthesis not allowed before user interaction");
              }
            }
            return 100;
          }
          return prev + 5;
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [isScanning, selectedPotId, plants]);

  const startScanSimulation = (potId: string) => {
    setSelectedPotId(potId);
    setScanResult(null);
    setIsScanning(true);
  };

  const handleReset = () => {
    setScanResult(null);
    setSelectedPotId('');
    setProgress(0);
  };

  return (
    <div className="space-y-8 text-[#1A1A1A] animate-fade-in">
      {/* Introduction */}
      <div className="bg-white border border-[#2D4A22]/20 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 rounded-xl bg-[#F0F2ED] text-[#2D4A22] shrink-0">
          <QrCode className="h-8 w-8" />
        </div>
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-2xl font-serif italic text-[#2D4A22]">Pemindai QR Lapangan</h3>
          <p className="text-xs text-[#6B705C] font-serif leading-relaxed">
            Menirukan deskripsi kunjungan wisatawan berkunjung langsung ke Glintung Water Street (GWS). Papan kayu tanaman fisik di sepanjang gang pemukiman warga dipasangi kode QR. Pilihlah salah satu pot kayu di bawah ini atau pindai tag pot untuk melihat cara sistem rujukan ini bekerja seketika.
          </p>
        </div>
      </div>

      {/* Main Grid: Viewfinder Camera Emulator vs Scan Result */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Col: Device Viewfinder Camera Simulator */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-zinc-950 p-6 rounded-2xl text-white relative overflow-hidden aspect-[4/3] shadow-lg border border-[#2D4A22]/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/40 to-black opacity-95" />
          
          {/* Top Indicators */}
          <div className="relative z-10 flex justify-between items-center text-[10px] font-mono text-neutral-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> LIVE CAMERA FEED
            </span>
            <span className="tracking-wider">SHUTTER: 1/120s</span>
          </div>

          {/* Viewfinder focus lines */}
          <div className="absolute inset-x-12 inset-y-16 flex items-center justify-center pointer-events-none">
            {/* Viewfinder crosshairs corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#8FA87A] rounded-tl-sm" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#8FA87A] rounded-tr-sm" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#8FA87A] rounded-bl-sm" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#8FA87A] rounded-br-sm" />

            {/* Viewfinder scanning green laser animation */}
            {isScanning && (
              <div 
                className="absolute left-0 right-0 h-[2px] bg-[#8FA87A] shadow-[0_0_8px_#2D4A22] pointer-events-none animate-pulse"
                style={{ top: `${progress}%` }}
              />
            )}

            {/* Central icon or QR code graphic inside focus */}
            {!isScanning && !scanResult && (
              <div className="text-center space-y-2.5 opacity-40">
                <Camera className="h-8 w-8 text-neutral-400 mx-auto" />
                <p className="text-[11px] text-neutral-500 font-serif italic tracking-wide">Arahkan lensa ke tag pot tanaman GWS</p>
              </div>
            )}

            {isScanning && (
              <div className="text-center space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#8FA87A] font-bold block animate-pulse">MENYINKRONKAN... {progress}%</span>
                <div className="w-40 h-1 bg-zinc-800 rounded-full overflow-hidden mx-auto">
                  <div className="h-full bg-[#8FA87A] rounded-full transition-all duration-75" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            {scanResult && (
              <div className="text-center space-y-3 bg-[#1C2F15]/95 backdrop-blur-md p-5 rounded-lg border border-[#2D4A22]/40 max-w-xs animate-fade-in pointer-events-auto">
                {/* Visual Thumbnail of scanned plant */}
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-[#8FA87A]/30 mx-auto shadow-md">
                  <img
                    src={scanResult.imageUrl || "https://images.unsplash.com/photo-1463171359979-300c4642e05f?auto=format&fit=crop&w=240&q=80"}
                    alt={scanResult.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <CheckCircle2 className="h-5 w-5 text-[#8FA87A] mx-auto animate-bounce" />
                <div>
                  <h4 className="font-serif italic text-white text-lg leading-snug">{scanResult.name}</h4>
                  <p className="text-[10px] font-mono text-[#8FA87A] italic mt-0.5">{scanResult.scientificName}</p>
                </div>
                <button
                  onClick={() => onSelectPlant(scanResult)}
                  className="rounded px-3 py-1.5 bg-[#8FA87A] hover:bg-[#7fa167] text-[#1C2F15] font-bold text-[9px] uppercase tracking-widest flex items-center gap-1 mx-auto transition cursor-pointer"
                >
                  Buka Profil Tanaman <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {/* Bottom Controls / Battery simulation */}
          <div className="relative z-10 flex justify-between items-center text-[10px] font-mono text-neutral-400">
            <span>ZOOM: 1.0X</span>
            <span>CELL: 98%</span>
          </div>
        </div>

        {/* Right Col: Active Field Pot Labeled Directory to scan */}
        <div className="lg:col-span-5 bg-white border border-[#2D4A22]/20 p-6 rounded-2xl shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <h4 className="text-xl font-serif italic text-[#2D4A22]">Pot Labeled QR</h4>
              <p className="text-xs text-[#6B705C] font-serif leading-relaxed">Pilih spesimen pot herba/sayuran di bawah ini dan simulasikan pemindaian di lokasi GWS</p>
            </div>

            {/* List map pots */}
            <div className="grid grid-cols-1 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
              {plants.map((p) => {
                const isSelected = selectedPotId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => startScanSimulation(p.id)}
                    disabled={isScanning}
                    className={`p-3 rounded-lg border text-left flex items-center justify-between transition cursor-pointer ${
                      isSelected
                        ? 'border-[#2D4A22] bg-[#F0F2ED]'
                        : 'border-[#2D4A22]/10 hover:border-[#2D4A22] hover:bg-[#F9F8F4]'
                    } disabled:opacity-50`}
                  >
                    <div>
                      <p className="text-[10px] font-mono text-[#6B705C] font-bold leading-none">{p.id}</p>
                      <h5 className="text-base font-serif italic text-[#1A1A1A] mt-1">{p.name}</h5>
                    </div>
                    <span className="text-[9px] font-bold text-[#2D4A22] font-mono tracking-widest flex items-center gap-1">
                      <Play className="h-2 w-2 fill-current" /> PINDAI
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {scanResult && (
            <div className="pt-4 border-t border-[#2D4A22]/10 flex items-center justify-between">
              <button
                onClick={handleReset}
                className="text-xs font-bold uppercase tracking-wider text-[#6B705C] hover:text-[#1A1A1A] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-[#2D4A22]/60" /> RESET SCAN
              </button>
              <button
                onClick={() => onSelectPlant(scanResult)}
                className="text-xs font-serif italic text-[#2D4A22] hover:text-[#1c2f15] underline decoration-dotted"
              >
                Selengkapnya di Tab Database &rarr;
              </button>
            </div>
          )}
        </div>

      </div>

      {/* QR Field Experience Note banner */}
      <div className="p-5 border border-[#2D4A22]/20 bg-[#F0F2ED]/60 rounded-xl flex gap-3 text-xs text-[#4A4A4A]">
        <HelpCircle className="h-5 w-5 text-[#2D4A22] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-sans font-bold text-[#2D4A22] text-[11px] uppercase tracking-wider block">Saran Implementasi Lapangan:</span>
          <p className="font-serif leading-relaxed">Platform web ini sepenuhnya mendukung integrasi dengan kode QR terdistribusi. Wisatawan yang memindai QR code pada plakat tanaman menggunakan kamera HP bawaan (tanpa aplikasi khusus) akan diarahkan langsung ke halaman entri tanaman ini di website. Sehingga, Anda hanya perlu mencetak plang plakat dari tab database dan menggantungkannya langsung di pot tanaman nyata Glintung Water Street!</p>
        </div>
      </div>
    </div>
  );
}
