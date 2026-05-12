import React from 'react';
import { Droplet, TrendingUp, Users } from 'lucide-react';

export const StatsBar = () => {
  const stats = [
    { icon: <Droplet className="w-8 h-8 text-blue-400" />, value: '%30', label: 'Su Tasarrufu' },
    { icon: <TrendingUp className="w-8 h-8 text-green-400" />, value: '%25', label: 'Verim Artışı' },
    { icon: <Users className="w-8 h-8 text-orange-400" />, value: '500+', label: 'Mutlu Çiftçi' },
  ];

  return (
    <div className="bg-[#14532d] py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-green-800">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center pt-8 md:pt-0 first:pt-0">
              <div className="mb-4 bg-white/10 p-4 rounded-full">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-green-200 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};