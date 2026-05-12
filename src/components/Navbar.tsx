import React from 'react';
import { Leaf } from 'lucide-react';
import { Button } from './ui/button';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-green-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-green-700">
          <Leaf className="h-6 w-6" />
          <span className="text-xl font-bold">Akıllı Tarım</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
          <a href="#ozellikler" className="hover:text-green-600 transition-colors">Özellikler</a>
          <a href="#nasil-calisir" className="hover:text-green-600 transition-colors">Nasıl Çalışır</a>
          <a href="#referanslar" className="hover:text-green-600 transition-colors">Referanslar</a>
          <a href="#iletisim" className="hover:text-green-600 transition-colors">İletişim</a>
        </div>
        <a href="#iletisim">
          <Button className="bg-green-600 hover:bg-green-700 text-white">Demo İste</Button>
        </a>
      </div>
    </nav>
  );
};