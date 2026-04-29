"use client";

import React, { useEffect } from 'react';
import Script from 'next/script';

export default function LandingPage() {
  const TYPEBOT_ID = "my-typebot-t8miisl"; 
  const WHATSAPP_LINK = "https://whatsapp.com";

  return (
    <div className="bg-slate-50 font-sans text-slate-900 min-h-screen selection:bg-blue-100 uppercase tracking-tight">
      {/* Script Typebot dengan pengecekan window yang lebih aman */}
      <Script 
        id="typebot-init" 
        strategy="afterInteractive"
        src="https://jsdelivr.net"
        onLoad={() => {
          if (typeof window !== "undefined") {
            const target = window as any; 
            if (target.Typebot) {
              target.Typebot.initBubble({
                typebot: TYPEBOT_ID,
                previewMessage: { message: "Ada masalah AC? Chat di sini!", autoShowDelay: 5000 },
                theme: { button: { backgroundColor: "#2563eb" } },
              });
            }
          }
        }}
      />

      <nav className="bg-white/80 backdrop-blur-md py-4 px-6 shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">C</div>
            <h2 className="font-black text-xl text-blue-900 tracking-tighter">COOLCARE <span className="text-red-600 font-extrabold text-2xl">AC</span></h2>
          </div>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-bold text-xs shadow-md transition-all active:scale-95">
            Emergency Call
          </a>
        </div>
      </nav>

      <header className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-blue-100">
              ⚡ Layanan Express 24 Jam
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] text-left">
              Kembalikan Sejuknya <br/>
              <span className="text-blue-600 italic underline decoration-blue-200 uppercase text-4xl md:text-6xl">Ruangan Anda.</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-md leading-relaxed text-left normal-case tracking-normal font-medium">
              Jasa cuci, service, dan pasang AC profesional. Teknisi jujur, harga transparan, dan garansi kepuasan pelanggan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-green-100 active:scale-95">
                Hubungi via WhatsApp
              </a>
              <div className="flex items-center justify-center bg-red-600 text-white px-8 py-4 rounded-2xl font-bold text-lg animate-pulse shadow-lg shadow-red-100 cursor-default">
                Cuci AC 50RB!
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video md:aspect-[4/3] border-8 border-white">
              <img 
                src="/foto-teknisi.jpg" 
                alt="Teknisi Professional" 
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = "https://unsplash.com" }}
              />
            </div>
          </div>
        </div>
      </header>

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Layanan Professional Kami</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { t: 'Cuci AC', i: '❄️' }, { t: 'Isi Freon', i: '🔋' }, 
            { t: 'Perbaikan', i: '🛠️' }, { t: 'Bongkar Pasang', i: '🏠' }, 
            { t: 'Jual Beli', i: '💰' }, { t: 'Maintenance', i: '📅' }
          ].map((item) => (
            <div key={item.t} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center">
              <div className="text-4xl mb-3">{item.i}</div>
              <h3 className="font-bold text-xs md:text-sm text-slate-800 uppercase leading-tight">{item.t}</h3>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-white border-t border-slate-100 py-12 text-center mt-auto">
        <div className="max-w-6xl mx-auto px-6 font-black text-xl text-blue-900 tracking-tighter mb-4 uppercase">COOLCARE <span className="text-red-600 font-extrabold">AC</span></div>
        <div className="text-[10px] text-slate-300 uppercase tracking-[0.2em]">© 2024 CoolCare AC</div>
      </footer>
    </div>
  );
}
