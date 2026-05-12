import React from 'react';
import { Card } from './ui/card';
import { Droplets, CloudSun, Sprout, Activity, Brain, Smartphone } from 'lucide-react';

export const FeaturesSection = () => {
  const features = [
    { title: 'Toprak Nem Analizi', desc: 'Sensörlerle toprağın anlık nem seviyesini takip edin.', icon: <Droplets className="w-6 h-6 text-blue-500" /> },
    { title: 'Hava Durumu Entegrasyonu', desc: 'Lokal hava durumu verisiyle don ve yağışları öngörün.', icon: <CloudSun className="w-6 h-6 text-yellow-500" /> },
    { title: 'Otomatik Sulama', desc: 'İhtiyaca göre çalışan akıllı vanalarla suyu israf etmeyin.', icon: <Sprout className="w-6 h-6 text-[#16a34a]" /> },
    { title: 'Mahsul Takibi', desc: 'Bitkilerinizin gelişim aşamalarını adım adım izleyin.', icon: <Activity className="w-6 h-6 text-red-500" /> },
    { title: 'Yapay Zeka Önerileri', desc: 'Geçmiş verilere dayanarak ekim ve gübreleme tavsiyeleri alın.', icon: <Brain className="w-6 h-6 text-purple-500" /> },
    { title: 'Mobil Uygulama', desc: 'Tüm tarlanızı cebinizden 7/24 kesintisiz kontrol edin.', icon: <Smartphone className="w-6 h-6 text-gray-700" /> },
  ];

  return (
    <section id="ozellikler" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">Sistemin Öne Çıkan Özellikleri</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Tarımda dijital dönüşümü yakalamanız için gereken tüm modern araçlar tek bir platformda toplandı.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card key={idx} className="p-6 border border-green-100 hover:shadow-lg hover:border-green-300 transition-all">
              <div className="w-12 h-12 bg-[#f0fdf4] rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};