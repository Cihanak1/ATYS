import React, { useState } from 'react';
import { useMutation } from '@animaapp/playground-react-sdk';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '../hooks/use-toast';

export const HeroSection = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();
  
  const { mutate, isPending } = useMutation({
    entity: 'DemoRequest',
    action: 'create',
    onSuccess: () => {
      toast({ title: 'Başarılı', description: 'Demo talebiniz alındı. En kısa sürede iletişime geçeceğiz.' });
      setEmail('');
    },
    onError: () => {
      toast({ title: 'Hata', description: 'Bir sorun oluştu. Lütfen tekrar deneyin.' });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutate({ email, status: 'pending' });
  };

  return (
    <section id="hero" className="pt-32 pb-20 px-4 bg-green-50">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-green-900 mb-6 tracking-tight">
          Geleceğin Tarımı, <span className="text-green-600">Bugünden Tarlanızda</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Sensörler, yapay zeka ve otomatik sistemlerle tarlanızı her an izleyin, verimi maksimize edip kaynakları koruyun.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input 
            type="email" 
            placeholder="E-posta adresiniz" 
            className="h-12 text-base bg-white border-green-200 focus-visible:ring-green-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isPending}
            required
          />
          <Button type="submit" className="h-12 px-8 bg-green-600 hover:bg-green-700 text-white text-base whitespace-nowrap" disabled={isPending}>
            {isPending ? 'Gönderiliyor...' : 'Ücretsiz Demo Al'}
          </Button>
        </form>
      </div>
    </section>
  );
};