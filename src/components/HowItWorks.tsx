import React from 'react';
import { Cpu, LineChart, Settings } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Sensör Kurulumu', desc: 'Tarlanızın stratejik noktalarına kablosuz sensörler yerleştirilir.', icon: <Cpu className="w-8 h-8 text-[#16a34a]" /> },
    { num: '02', title: 'Veriyi İzle', desc: 'Toprak ve hava verileri anlık olarak bulut sisteme aktarılır.', icon: <LineChart className="w-8 h-8 text-[#16a34a]" /> },
    { num: '03', title: 'Otomatik Yönet', desc: 'Yapay zeka sayesinde sulama ve gübreleme otomatik ayarlanır.', icon: <Settings className="w-8 h-8 text-[#16a34a]" /> },
  ];

  return (
    <section id="nasil-calisir" className="py-20 bg-[#f0fdf4]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-16 text-center">Nasıl Çalışır?</h2>
        <div className="flex flex-col md:flex-row gap-12 relative">
          {steps.map((step, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center text-center relative z-10">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-[#16a34a] font-bold border-4 border-green-100">
                {step.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
              <div className="absolute top-10 -z-10 w-full hidden md:block" style={{ left: '50%' }}>
                {idx < steps.length - 1 && <div className="h-0.5 bg-green-200 w-full" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};