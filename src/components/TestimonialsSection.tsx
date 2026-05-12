import React from 'react';
import { useQuery } from '@animaapp/playground-react-sdk';
import { Card } from './ui/card';
import { Quote } from 'lucide-react';

export const TestimonialsSection = () => {
  const { data, isPending, error } = useQuery({
    entity: 'Testimonial',
    action: 'list'
  });

  return (
    <section id="referanslar" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">Çiftçilerimiz Ne Diyor?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Sistemimizi kullanan ve verimini artıran kullanıcılarımızın deneyimleri.</p>
        </div>

        {isPending && <div className="text-center text-[#16a34a]">Referanslar yükleniyor...</div>}
        {error && <div className="text-center text-red-500">Referanslar yüklenemedi.</div>}

        {!isPending && !error && data && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.slice(0,3).map((item: any, idx: number) => (
              <Card key={idx} className="p-8 border border-green-100 relative shadow-sm">
                <Quote className="w-10 h-10 text-[#f0fdf4] absolute top-6 right-6" />
                <p className="text-gray-700 italic mb-6 z-10 relative">"{item.quote}"</p>
                <div className="flex flex-col mt-auto pt-4 border-t border-green-50">
                  <span className="font-semibold text-gray-900">{item.customerName}</span>
                  <span className="text-sm text-[#16a34a] mb-3">{item.role} - {item.location}</span>
                  <span className="inline-flex items-center px-3 py-1 bg-[#f0fdf4] text-[#16a34a] text-xs font-semibold rounded-full w-max">
                    {item.kpiResult}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};