import React from 'react';
import { Leaf, Award, Compass, Heart, Users, Droplet, Globe, Instagram, Phone, Mail, Image, MapPin } from 'lucide-react';

export default function AboutPanel() {
  return (
    <div className="space-y-12 animate-fade-in text-[#1A1A1A]">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden rounded-2xl bg-[#2D4A22] text-white shadow-md border border-[#2D4A22]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#1C2F15] via-[#2D4A22] to-[#142210] opacity-95" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#8FA87A]/10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[#E9E9E0]/10 blur-3xl" />

        <div className="relative z-10 px-6 py-20 md:px-12 md:py-24 text-center max-w-4xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9F8F4]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E9E9E0] border border-[#F9F8F4]/20">
            <Compass className="h-4 w-4 text-[#8FA87A]" /> Ekowisata Edukasi Mandiri RW 05
          </span>
          <h1 className="font-serif italic tracking-tight text-5xl md:text-7xl text-[#F9F8F4] leading-tight">
            Explore GWS
          </h1>
          <p className="text-lg md:text-2xl font-light text-[#E9E9E0] italic font-serif">
            &ldquo;Pemberdayaan Masyarakat dan Kelestarian Alam di RW 05&rdquo;
          </p>
          <div className="mx-auto h-[1px] w-28 bg-[#8FA87A]/40" />
          <p className="text-sm md:text-base text-[#E9E9E0]/90 max-w-2xl mx-auto leading-relaxed font-serif">
            Platform edukasi digital yang dirancang khusus untuk mendokumentasikan kekayaan botani dan sistem sirkular terpadu di kawasan Glintung Water Street (GWS). Berpusat pada RW 05, kami mengelola aliran Sungai Brantas yang melintasi kawasan GWS didukung curah hujan Kota Malang, serta konservasi air bawah tanah yang diintegrasikan dengan pertanian urban hidroponik modern dan peternakan mandiri.
          </p>
        </div>
      </div>

      {/* Grid: Ekowisata GWS & Visi Platform */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <div className="flex flex-col justify-between p-8 rounded-2xl bg-white border border-[#2D4A22]/20 shadow-sm hover:shadow-md transition duration-300 space-y-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#2D4A22]/5 rounded-full" />
          <div className="space-y-4">
            <div className="inline-flex p-3 rounded-lg bg-[#F0F2ED] text-[#2D4A22]">
              <Globe className="h-5 w-5" />
            </div>
            <h2 className="text-3xl font-serif italic text-[#2D4A22] border-b pb-3 border-[#2D4A22]/10">
              Ekowisata GWS RW 05
            </h2>
            <p className="text-[#4A4A4A] leading-relaxed text-sm font-serif">
              Glintung Water Street (GWS) di lingkungan RW 05 Purwantoro, Kota Malang merupakan episentrum gerakan lingkungan mandiri yang mengubah lanskap padat perkotaan menjadi laboratorium hijau terpadu. Inti utama dari gerakan ekowisata GWS ini terletak pada kesadaran gotong royong warga dalam mengelola lingkungan hidup, menciptakan ketahanan pangan yang tangguh, serta meminimalkan limpasan air hujan kembali ke dalam bumi.
            </p>
            <p className="text-[#4A4A4A] leading-relaxed text-sm font-serif">
              Kawasan edukasi ini memadukan keasrian tanaman rimbun, lorong-lorong gang yang tertata estetik, kolam-kolam budidaya perikanan, serta peternakan mikro terpadu. Di sini, keterbatasan lahan diubah secara kreatif menjadi peluang produktif demi masa depan perkotaan yang berkelanjutan.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#6B705C] font-bold tracking-widest uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#2D4A22]" />
            <span>Konteks: RW 05, Purwantoro, Kota Malang</span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-8 rounded-2xl bg-white border border-[#2D4A22]/20 shadow-sm hover:shadow-md transition duration-300 space-y-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#8FA87A]/5 rounded-full" />
          <div className="space-y-4">
            <div className="inline-flex p-3 rounded-lg bg-[#F0F2ED] text-[#2D4A22]">
              <Award className="h-5 w-5" />
            </div>
            <h2 className="text-3xl font-serif italic text-[#2D4A22] border-b pb-3 border-[#2D4A22]/10">
              Pilar &amp; Tata Kelola
            </h2>
            <p className="text-[#4A4A4A] leading-relaxed text-sm font-serif">
              Untuk menyukseskan visi kemandirian lingkungan di RW 05, GWS mengusung berbagai pilar utama sirkular yang dikelola langsung oleh warga:
            </p>
            <div className="space-y-3.5 pt-2">
              <div className="flex gap-3 items-start">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D4A22] shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#2D4A22] font-mono">Pengelolaan Air &amp; Konservasi</h4>
                  <p className="text-xs text-[#555] font-serif leading-relaxed mt-0.5">Aliran Sungai Brantas yang melintasi daerah GWS menjadi sumber utama yang didukung oleh curah hujan tinggi Kota Malang serta konservasi air bawah tanah.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D4A22] shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#2D4A22] font-mono">Ketahanan Pangan &amp; Peternakan</h4>
                  <p className="text-xs text-[#555] font-serif leading-relaxed mt-0.5">Penyediaan sayuran mandiri yang diintegrasikan dengan pemeliharaan ternak lokal warga seperti lele, ayam, dan bebek guna mendukung kedaulatan pangan lokal.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D4A22] shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#2D4A22] font-mono">Tanaman Hidroponik Perkotaan</h4>
                  <p className="text-xs text-[#555] font-serif leading-relaxed mt-0.5">Sistem budidaya sayuran modern non-tanah hidroponik di sepanjang gang pemukiman yang memaksimalkan pemanfaatan ruang sempit secara produktif.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-[#6B705C] font-bold tracking-widest uppercase">
            <span>Program: Sinergi Pangan &amp; Energi Hijau RW 05</span>
          </div>
        </div>
      </div>

      {/* Key Highlights / Stats Bento */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Leaf, label: "Hortikultura", value: "Sistem Hidroponik", desc: "Pertanian Tanpa Tanah" },
          { icon: Users, label: "Pilar Gerakan", value: "Swadaya RW 05", desc: "Kelola Gotong Royong" },
          { icon: Droplet, label: "Fokus Air", value: "Aliran S. Brantas", desc: "Serta Konservasi Air Tanah" },
          { icon: Heart, label: "Peternakan Mikro", value: "Lele, Ayam &amp; Bebek", desc: "Siklus Ketahanan Pangan" },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="p-6 rounded-xl border border-[#2D4A22]/15 bg-white shadow-sm flex flex-col justify-between hover:-translate-y-1 transition duration-300">
              <div className="flex justify-between items-start gap-4">
                <span className="text-[#6B705C] text-[10px] font-bold uppercase tracking-widest font-mono">{item.label}</span>
                <span className="p-1.5 rounded bg-[#F0F2ED] text-[#2D4A22]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-5">
                <h3 className="text-xl font-serif italic text-[#2D4A22] tracking-tight">{item.value}</h3>
                <p className="text-[11px] text-[#555] mt-1 font-serif leading-tight">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* GWS Community Principles Banner */}
      <div className="p-8 rounded-2xl bg-[#2D4A22] text-white relative overflow-hidden border border-[#2D4A22]/10">
        <div className="absolute inset-x-0 bottom-0 h-1 bg-[#8FA87A]" />
        <div className="flex flex-col lg:flex-row items-center gap-8 justify-between relative z-10">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <h3 className="text-2xl font-serif italic">Terbuka Untuk Studi Banding &amp; Wisata Edukasi</h3>
            <p className="text-sm text-[#E9E9E0] font-serif leading-relaxed">
              Glintung Water Street RW 05 Malang rutin menerima akademisi, delegasi pemerintah, LSM, hingga pecinta lingkungan umum dari seluruh belahan nusantara dan internasional untuk memelajari konsep penataan permukiman tangguh pangan perkotaan.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <span className="px-3.5 py-1.5 rounded bg-[#F9F8F4]/10 text-[#E9E9E0] text-[10px] font-mono uppercase tracking-wider font-semibold border border-[#F9F8F4]/20">
              #SadarLingkungan
            </span>
            <span className="px-3.5 py-1.5 rounded bg-[#F9F8F4]/10 text-[#E9E9E0] text-[10px] font-mono uppercase tracking-wider font-semibold border border-[#F9F8F4]/20">
              #UrbanEcoSchool
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
