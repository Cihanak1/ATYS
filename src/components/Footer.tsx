import React from 'react';
import { Leaf, Twitter, Linkedin, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-800 pb-8 mb-8 gap-6">
          <div className="flex items-center gap-2 text-white">
            <Leaf className="h-6 w-6 text-[#16a34a]" />
            <span className="text-xl font-bold">Akıllı Tarım</span>
          </div>
          <div className="flex gap-6">
            <a href="#ozellikler" className="hover:text-[#16a34a] transition-colors">Özellikler</a>
            <a href="#nasil-calisir" className="hover:text-[#16a34a] transition-colors">Nasıl Çalışır</a>
            <a href="#referanslar" className="hover:text-[#16a34a] transition-colors">Referanslar</a>
            <a href="#iletisim" className="hover:text-[#16a34a] transition-colors">İletişim</a>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Akıllı Tarım Sistemleri. Tüm hakları saklıdır.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};