import React, { useState } from 'react';
import { useMutation } from '@animaapp/playground-react-sdk';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Select } from './ui/select';
import { useToast } from '../hooks/use-toast';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '', email: '', businessSize: 'Küçük (0-50)', message: '', kvkkConsent: false
  });
  const { toast } = useToast();

  const { mutate, isPending } = useMutation({
    entity: 'LeadSubmission',
    action: 'create',
    onSuccess: () => {
      toast({ title: 'Talebiniz Alındı', description: 'İletişim talebiniz başarıyla bize ulaştı.' });
      setFormData({ fullName: '', email: '', businessSize: 'Küçük (0-50)', message: '', kvkkConsent: false });
    },
    onError: () => {
      toast({ title: 'Hata', description: 'Mesajınız gönderilemedi. Lütfen tekrar deneyin.' });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.kvkkConsent) {
      toast({ title: 'Uyarı', description: 'Lütfen KVKK metnini onaylayın.' });
      return;
    }
    mutate(formData);
  };

  return (
    <section id="iletisim" className="py-20 bg-[#14532d] text-white">
      <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row gap-16">
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Sistemle Tanışın</h2>
          <p className="text-green-100 mb-8 leading-relaxed">
            İşletmenize özel çözümlerimiz, fiyatlandırma ve demo kurulum detayları için formu doldurun. Uzman ekibimiz en kısa sürede size dönüş yapsın.
          </p>
          <div className="space-y-4 text-green-200">
            <p className="flex items-center gap-2">✉️ bilgi@akillitarim.com</p>
            <p className="flex items-center gap-2">📞 +90 (850) 123 45 67</p>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-2xl p-8 text-gray-900 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Ad Soyad</Label>
              <Input id="fullName" required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="border-gray-200 focus-visible:ring-[#16a34a]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input id="email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="border-gray-200 focus-visible:ring-[#16a34a]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="businessSize">İşletme Boyutu (Dönüm)</Label>
              <Select id="businessSize" value={formData.businessSize} onChange={(e: any) => setFormData({...formData, businessSize: e.target.value})} className="w-full border-gray-200 focus-visible:ring-[#16a34a] p-2 border rounded-md h-10 text-sm bg-white">
                <option value="Küçük (0-50)">Küçük (0-50)</option>
                <option value="Orta (50-200)">Orta (50-200)</option>
                <option value="Büyük (200+)">Büyük (200+)</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Mesajınız</Label>
              <Textarea id="message" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="border-gray-200 focus-visible:ring-[#16a34a]" />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="kvkk" checked={formData.kvkkConsent} onChange={(e: any) => setFormData({...formData, kvkkConsent: e.target.checked})} className="text-[#16a34a] focus:ring-[#16a34a]" />
              <label htmlFor="kvkk" className="text-sm font-medium leading-none text-gray-600 cursor-pointer">KVKK aydınlatma metnini okudum, onaylıyorum.</label>
            </div>
            <Button type="submit" className="w-full bg-[#16a34a] hover:bg-green-700 text-white h-12 text-base" disabled={isPending}>
              {isPending ? 'Gönderiliyor...' : 'Gönder'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};