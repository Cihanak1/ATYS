import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useMutation, useQuery } from '@animaapp/playground-react-sdk';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, useReducedMotion } from 'framer-motion';
import { Plant, Drop, Gauge, ListChecks, Rows, Robot, WarningCircle, CloudArrowUp, ChartLineUp, Phone, MapPin, List, X, CheckCircle, TelegramLogo } from '@phosphor-icons/react';

// --- UI COMPONENTS ---
const Button = React.forwardRef<HTMLButtonElement, any>(({ className, variant = 'default', ...props }, ref) => {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2";
  const variants: any = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  };
  return <button ref={ref} className={`${base} ${variants[variant]} ${className || ''}`} {...props} />
});

const Input = React.forwardRef<HTMLInputElement, any>(({ className, ...props }, ref) => (
  <input ref={ref} className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`} {...props} />
));

const Textarea = React.forwardRef<HTMLTextAreaElement, any>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`} {...props} />
));

const Label = React.forwardRef<HTMLLabelElement, any>(({ className, ...props }, ref) => (
  <label ref={ref} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ''}`} {...props} />
));

const Card = React.forwardRef<HTMLDivElement, any>(({ className, ...props }, ref) => (
  <div ref={ref} className={`rounded-xl border bg-card text-card-foreground shadow-sm ${className || ''}`} {...props} />
));

const Select = React.forwardRef<HTMLSelectElement, any>(({ className, ...props }, ref) => (
  <select ref={ref} className={`flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`} {...props} />
));

const Checkbox = React.forwardRef<HTMLInputElement, any>(({ className, ...props }, ref) => (
  <input type="checkbox" ref={ref} className={`peer h-4 w-4 shrink-0 rounded-sm border border-input ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`} {...props} />
));


const CardHeader = React.forwardRef<HTMLDivElement, any>(({ className, ...props }, ref) => (
  <div ref={ref} className={`flex flex-col space-y-1.5 p-6 ${className || ''}`} {...props} />
));

const CardTitle = React.forwardRef<HTMLParagraphElement, any>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={`font-semibold leading-none tracking-tight ${className || ''}`} {...props} />
));

const CardDescription = React.forwardRef<HTMLParagraphElement, any>(({ className, ...props }, ref) => (
  <p ref={ref} className={`text-sm text-muted-foreground ${className || ''}`} {...props} />
));

const CardContent = React.forwardRef<HTMLDivElement, any>(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className || ''}`} {...props} />
));

// --- HOOKS ---
function useSeoHead() {
  useEffect(() => {
    document.title = "Akıllı Tarım Sistemleri | Geleceğin Tarımı";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Tarım otomasyonunu gerçek zamanlı veriyle yöneterek suyu koruyun, verimi büyütün.');
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Akıllı Tarım Sistemleri",
      "url": "https://akillitarim.com"
    });
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); }
  }, []);
}

function useSectionReveal(ref: React.RefObject<HTMLElement>) {
  const prefersReducedMotion = useReducedMotion();
  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    let ctx: any;
    (async () => {
      const gsap = (await import('gsap')).default;
      const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);
      
      ctx = gsap.context(() => {
        gsap.fromTo(ref.current, 
          { opacity: 0, y: 32 }, 
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: "top 82%",
            }
          }
        );
      }, ref);
    })();
    return () => ctx && ctx.revert();
  }, [ref, prefersReducedMotion]);
}

function useGsapReveal({ selector, stagger = 0, y = 0 }: { selector: string, stagger?: number, y?: number }) {
  const prefersReducedMotion = useReducedMotion();
  useEffect(() => {
    if (prefersReducedMotion) return;
    let ctx: any;
    (async () => {
      const gsap = (await import('gsap')).default;
      const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);
      
      ctx = gsap.context(() => {
        gsap.fromTo(selector, 
          { opacity: 0, y: y }, 
          { 
            opacity: 1, 
            y: 0, 
            stagger, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
              trigger: selector,
              start: "top 85%",
            }
          }
        );
      });
    })();
    return () => ctx && ctx.revert();
  }, [selector, stagger, y, prefersReducedMotion]);
}

function usePinnedStory(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    let ctx: any;
    (async () => {
      const gsap = (await import('gsap')).default;
      const ScrollTrigger = (await import('gsap/ScrollTrigger')).default;
      gsap.registerPlugin(ScrollTrigger);
      
      ctx = gsap.context(() => {
        ScrollTrigger.matchMedia({
          "(min-width: 1024px)": function() {
            ScrollTrigger.create({
              trigger: ref.current,
              start: "top top",
              end: "+=100%",
              pin: true,
              anticipatePin: 1
            });
          }
        });
      }, ref);
    })();
    return () => ctx && ctx.revert();
  }, [ref]);
}

const RevealSection = ({ children, className, id, as: Component = "section", ...props }: any) => {
  const ref = useRef<any>(null);
  useSectionReveal(ref);
  return <Component ref={ref} id={id} className={className} {...props}>{children}</Component>;
};


function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: "smooth" });
}

const plans = [
  {
    name: "Başlangıç",
    price: "₺4.900",
    cadence: "/ay",
    description: "Tek lokasyonlu üreticiler için hızlı başlangıç paketi.",
    popular: false,
    features: [
      "10 sensöre kadar",
      "Temel sulama önerileri",
      "Haftalık rapor",
      "E-posta desteği",
    ],
  },
  {
    name: "Profesyonel",
    price: "₺12.900",
    cadence: "/ay",
    description: "Birden fazla parsel ve aktif ekip yönetimi için ideal plan.",
    popular: true,
    features: [
      "50 sensöre kadar",
      "Yapay zeka öneri motoru",
      "Mobil alarm ve görev akışı",
      "Drone veri entegrasyonu",
    ],
  },
  {
    name: "Kurumsal",
    price: "Özel teklif",
    cadence: "",
    description: "Geniş operasyonlar, çoklu tesisler ve özel entegrasyonlar için.",
    popular: false,
    features: [
      "Sınırsız sensör",
      "Özel raporlama",
      "API ve ERP entegrasyonu",
      "Öncelikli başarı ekibi",
    ],
  },
];

// --- SECTIONS ---

const SiteHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b' : 'bg-transparent'}`}>
      <div className="mx-auto w-full max-w-8xl px-4 sm:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-primary">
          <Plant weight="fill" className="w-8 h-8" />
          <span className="text-xl font-bold tracking-tight text-foreground">Akıllı Tarım</span>
        </a>
        <nav className="hidden md:flex gap-8 font-medium text-sm text-foreground/80">
          <a href="#features" className="hover:text-primary transition-colors">Özellikler</a>
          <a href="#planlar" className="hover:text-primary transition-colors">Fiyatlandırma</a>
          <a href="#about" className="hover:text-primary transition-colors">Hakkımızda</a>
          <a href="#contact" className="hover:text-primary transition-colors">İletişim</a>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="https://t.me/CihanDesign" target="_blank" rel="noreferrer"><Button>Telegram'dan Ulaşın</Button></a>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menü">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-background border-b ${mobileMenuOpen ? 'max-h-64' : 'max-h-0 border-transparent'}`}>
        <nav className="flex flex-col p-4 gap-4 text-sm font-medium">
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Özellikler</a>
          <a href="#planlar" onClick={() => setMobileMenuOpen(false)}>Fiyatlandırma</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>Hakkımızda</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>İletişim</a>
          <a href="https://t.me/CihanDesign" target="_blank" rel="noreferrer"><Button className="w-full mt-2">Telegram'dan Ulaşın</Button></a>
        </nav>
      </div>
    </header>
  );
};

const HeroSection = () => {
  const [email, setEmail] = useState('');
  const { mutate, isPending, error, isSuccess } = useMutation({ entity: 'DemoRequest', action: 'create' });
  useGsapReveal({ selector: '.data-hero-reveal', stagger: 0.14, y: 36 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) mutate({ email, status: 'pending' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-foreground">
      <video autoPlay loop muted playsInline poster="https://c.animaapp.com/mp2g2ittE0avdU/img/ai_1-poster.png" className="absolute inset-0 w-full h-full object-cover opacity-60">
        <source src="https://c.animaapp.com/mp2g2ittE0avdU/img/ai_1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-hero-overlay pointer-events-none" />
      
      <div className="section-inner relative z-10 grid lg:grid-cols-2 gap-12 px-4 sm:px-8">
        <div className="flex flex-col justify-center text-white">
          <h1 className="data-hero-reveal text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            Tarım otomasyonunu gerçek zamanlı veriyle yöneterek suyu koruyun, verimi büyütün.
          </h1>
          <p className="data-hero-reveal text-lg md:text-xl text-white/80 mb-10 max-w-xl">
            IoT sensörler, yapay zeka sulama, uzaktan izleme
          </p>
          <div className="data-hero-reveal">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
              <Input type="email" placeholder="Kurumsal e-posta adresiniz" className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-primary" value={email} onChange={e => setEmail(e.target.value)} required />
              <Button type="submit" disabled={isPending} className="h-12 px-8 whitespace-nowrap bg-primary hover:bg-primary/90 text-primary-foreground">
                {isPending ? 'Gönderiliyor...' : 'Demo İste'}
              </Button>
            </form>
            {isSuccess && <p className="text-sm text-green-400 mt-2">Talebiniz başarıyla alındı!</p>}
            {error && <p className="text-sm text-red-400 mt-2">Bir hata oluştu, tekrar deneyin.</p>}
          </div>
        </div>
        
        <div className="hidden lg:flex flex-col justify-center items-end data-hero-reveal">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 text-white w-full max-w-sm">
            <h3 className="font-semibold text-lg mb-6 text-white/90">Beklenen ROI (Yatırım Getirisi)</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"><Drop className="w-6 h-6 text-primary-foreground" /></div>
                <div><div className="text-2xl font-bold">%27</div><div className="text-sm text-white/70">Su Tasarrufu</div></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center"><ListChecks className="w-6 h-6 text-accent" /></div>
                <div><div className="text-2xl font-bold">11s/hafta</div><div className="text-sm text-white/70">Operasyon Zamanı</div></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center"><WarningCircle className="w-6 h-6 text-destructive-foreground" /></div>
                <div><div className="text-2xl font-bold">%42</div><div className="text-sm text-white/70">Hızlı Alarm Tepkisi</div></div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  return (
    <div className="bg-secondary border-y border-border py-8">
      <div className="section-inner px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <p className="text-secondary-foreground font-medium text-lg text-center md:text-left max-w-xs">
          Su ve verim kararlarını veriyle yöneten üreticilerin tercihi.
        </p>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-12 gap-y-6 text-center md:text-left">
          <div><div className="text-3xl font-bold text-primary">120+</div><div className="text-sm text-muted-foreground mt-1">çiftlik tarafından kullanılıyor</div></div>
          <div><div className="text-3xl font-bold text-primary">8</div><div className="text-sm text-muted-foreground mt-1">bölgede aktif saha ağı</div></div>
          <div><div className="text-3xl font-bold text-primary">3,2M</div><div className="text-sm text-muted-foreground mt-1">m² izlenen üretim alanı</div></div>
        </div>
      </div>
    </div>
  );
};

const KpiCard = ({ icon, value, suffix, label }: any) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 1500;
        const increment = value / (duration / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <Card ref={ref} className="p-6 border-none bg-surface hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-highlight text-highlight-foreground rounded-lg flex items-center justify-center mb-6">{icon}</div>
      <div className="text-4xl font-bold text-foreground mb-2">{count}{suffix}</div>
      <p className="text-muted-foreground">{label}</p>
    </Card>
  );
};

const ValuePropsSection = () => {
  return (
    <RevealSection className="section-shell">
      <div className="section-inner grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard icon={<Drop weight="duotone" className="w-6 h-6" />} value={30} suffix="%" label="Daha düşük su tüketimi" />
        <KpiCard icon={<Plant weight="duotone" className="w-6 h-6" />} value={18} suffix="%" label="Verim artışı potansiyeli" />
        <KpiCard icon={<Gauge weight="duotone" className="w-6 h-6" />} value={72} suffix="s" label="Daha erken risk uyarısı" />
        <KpiCard icon={<ListChecks weight="duotone" className="w-6 h-6" />} value={24} suffix="/7" label="Uzaktan izleme" />
      </div>
    </RevealSection>
  );
};

const FeaturesSection = () => {
  return (
    <RevealSection id="features" className="section-shell bg-surface">
      <div className="section-inner grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Toprağın dilini anlayan akıllı sistem</h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Sensör ağımız toprağın nem, sıcaklık ve besin değerlerini anlık ölçer. Bulut tabanlı yapay zeka bu verileri işleyerek sulama ve gübreleme için en doğru zamanı söyler.
          </p>
          <img src="https://c.animaapp.com/mp2g2ittE0avdU/img/ai_2.png" alt="Toprak sensörü" className="rounded-2xl shadow-xl w-full object-cover" />
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <Card className="p-6">
            <Rows className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Hassas Parsel Yönetimi</h3>
            <p className="text-muted-foreground text-sm mb-4">Tarlayı alt bölgelere ayırıp ihtiyaca göre lokal müdahale yapın.</p>
            <a href="#contact" className="text-primary text-sm font-medium link-underline">Satış ekibiyle kullanım senaryosunu konuşun</a>
          </Card>
          <Card className="p-6">
            <Robot className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Otonom Vana Kontrolü</h3>
            <p className="text-muted-foreground text-sm mb-4">Belirlenen eşik değerlerde vanalar otomatik açılır/kapanır.</p>
            <a href="#contact" className="text-primary text-sm font-medium link-underline">Satış ekibiyle kullanım senaryosunu konuşun</a>
          </Card>
          <Card className="p-6">
            <WarningCircle className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Erken Uyarı Sistemi</h3>
            <p className="text-muted-foreground text-sm mb-4">Don riski, aşırı kuraklık gibi durumlarda anında SMS/Push bildirim.</p>
            <a href="#contact" className="text-primary text-sm font-medium link-underline">Satış ekibiyle kullanım senaryosunu konuşun</a>
          </Card>
          <Card className="p-6">
            <CloudArrowUp className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Bulut Senkronizasyonu</h3>
            <p className="text-muted-foreground text-sm mb-4">Geçmişe dönük tüm veriler şifreli şekilde saklanır ve raporlanır.</p>
            <a href="#contact" className="text-primary text-sm font-medium link-underline">Satış ekibiyle kullanım senaryosunu konuşun</a>
          </Card>
          <Card className="p-6 sm:col-span-2">
            <ChartLineUp className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-2">Verim Öngörü Raporları</h3>
            <p className="text-muted-foreground text-sm mb-4">Makine öğrenimi algoritmaları ile hasat dönemi verim tahminleri cebinizde.</p>
            <a href="#contact" className="text-primary text-sm font-medium link-underline">Satış ekibiyle kullanım senaryosunu konuşun</a>
          </Card>
        </div>
      </div>
    </RevealSection>
  );
};

const HowItWorksSection = () => {
  return (
    <RevealSection className="section-shell bg-secondary min-h-screen flex items-center">
      <div className="section-inner w-full">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-foreground">Sistem Nasıl Devreye Alınır?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-background rounded-2xl p-8 relative">
            <div className="text-5xl font-bold text-muted mb-6">01</div>
            <h3 className="text-xl font-semibold mb-3">Kurulum</h3>
            <p className="text-muted-foreground">Sahaya özel keşif sonrası IoT sensörler stratejik noktalara toprağa yerleştirilir.</p>
          </div>
          <div className="bg-background rounded-2xl p-8 relative lg:mt-12">
            <div className="text-5xl font-bold text-muted mb-6">02</div>
            <h3 className="text-xl font-semibold mb-3">Veri Toplama</h3>
            <p className="text-muted-foreground">Sensörler GSM/LoRaWAN üzerinden merkeze anlık nem, EC ve ısı verisi yollar.</p>
          </div>
          <div className="bg-background rounded-2xl p-8 relative lg:mt-24">
            <div className="text-5xl font-bold text-muted mb-6">03</div>
            <h3 className="text-xl font-semibold mb-3">Analiz ve Öneri</h3>
            <p className="text-muted-foreground">Sistem veriyi işler, bitki türüne göre günlük su ve gübre ihtiyacını belirler.</p>
          </div>
          <div className="bg-background rounded-2xl p-8 relative lg:mt-36">
            <div className="text-5xl font-bold text-muted mb-6">04</div>
            <h3 className="text-xl font-semibold mb-3">Otomatik Aksiyon</h3>
            <p className="text-muted-foreground">Onayınızla veya tam otonom şekilde vanalar tetiklenir, süreç tamamlanır.</p>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

const CalculatorSection = () => {
  const [area, setArea] = useState<number>(500);
  const [water, setWater] = useState<number>(1200);

  const savedWater = Math.round(water * area * 0.27);
  const estimatedGain = Math.round(area * 145);

  return (
    <RevealSection className="section-shell">
      <div className="section-inner bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Kendi Tarlanızın ROI'sini Hesaplayın</h2>
          <p className="text-primary-foreground/80 mb-10 text-lg">Mevcut alanınızı ve su tüketiminizi girerek potansiyel kazancınızı anında görün.</p>
          
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium">Arazi Büyüklüğü (Dönüm)</label>
                <span className="font-bold">{area}</span>
              </div>
              <input type="range" min="10" max="5000" step="10" value={area} onChange={e => setArea(Number(e.target.value))} className="w-full accent-highlight" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium">Aylık Ortalama Su Tüketimi (m³/Dönüm)</label>
                <span className="font-bold">{water}</span>
              </div>
              <input type="range" min="100" max="5000" step="50" value={water} onChange={e => setWater(Number(e.target.value))} className="w-full accent-highlight" />
            </div>
          </div>
        </div>
        <div>
          <Card className="bg-background text-foreground p-8">
            <h3 className="text-xl font-bold mb-6 border-b pb-4">Tahmini Yıllık Kazancınız</h3>
            <div className="space-y-6 mb-8">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Korunan Su Miktarı</p>
                <div className="text-3xl font-bold text-primary">{savedWater.toLocaleString('tr-TR')} <span className="text-lg text-muted-foreground font-medium">m³ / yıl</span></div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Tahmini Verim Artış Değeri</p>
                <div className="text-3xl font-bold text-success">₺{estimatedGain.toLocaleString('tr-TR')} <span className="text-lg text-muted-foreground font-medium">/ yıl</span></div>
              </div>
            </div>
            <a href="#contact"><Button className="w-full h-12 text-base">Uzman değerlendirmesi iste</Button></a>
          </Card>
        </div>
      </div>
    </RevealSection>
  );
};

const PricingSection = () => {
  return (
    <section
      id="planlar"
      aria-labelledby="pricing-title"
      className="section-shell bg-secondary"
    >
      <div className="section-inner">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
            Fiyatlandırma
          </p>
          <h2
            id="pricing-title"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            Operasyon ölçeğinize uygun planı seçin, aynı platformda büyüyün.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Şeffaf kapsam, net fiyatlandırma ve gerektiğinde kurumsal entegrasyon desteği.
          </p>
        </div>

        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`border-border bg-background ${
                plan.popular ? "border-primary border-2 shadow-lg" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  {plan.popular && (
                    <span className="rounded-full border border-primary bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      En popüler
                    </span>
                  )}
                </div>
                <CardDescription className="mt-4 text-base leading-relaxed">
                  {plan.description}
                </CardDescription>
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.cadence && (
                    <span className="ml-1 text-base text-muted-foreground">
                      {plan.cadence}
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <CheckCircle
                        size={32}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <span className="text-base leading-7 text-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`mt-8 w-full ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-[#155d4b]"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                  onClick={() => scrollToSection("contact")}
                >
                  Planı konuş
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};


const mockTestimonials = [
  {
    customerName: "Ahmet Yılmaz",
    role: "Sera Yöneticisi",
    location: "Antalya, Türkiye",
    quote: "Akıllı Tarım sistemini kurduğumuzdan beri sulama operasyonlarında tahminleri bir kenara bıraktık. Sensör verisi sayesinde bitkinin tam ihtiyacı olduğu an, tam ihtiyacı olduğu kadar su veriyoruz.",
    kpiResult: "Yıllık su tüketiminde %32 azalma sağlandı."
  },
  {
    customerName: "Zeynep Kaya",
    role: "Açık Alan Üreticisi",
    location: "Konya, Türkiye",
    quote: "Özellikle don riskinin yüksek olduğu gecelerde erken uyarı sistemi hayat kurtarıyor. Otonom vanalarımızla anında müdahale ederek son iki yılda hiçbir ürün kaybı yaşamadık.",
    kpiResult: "Don hasarından doğan ürün kaybı %0."
  },
  {
    customerName: "Caner Tekin",
    role: "Tarım Kooperatifi Başkanı",
    location: "İzmir, Türkiye",
    quote: "Birden fazla üye arazisini tek bir panelden yönetmek bizim için hayaldi. Şimdi tüm parsel verilerini tek bir ekranda görüp, hangi bölgenin neye ihtiyacı olduğunu anında analiz ediyoruz.",
    kpiResult: "Operasyonel iş yükünde %40 iyileşme."
  }
];

const TestimonialsSection = () => {
  const [data, setData] = useState<any>(null);
  const [isPending, setIsPending] = useState(true);
  const error = false;

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockTestimonials);
      setIsPending(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <RevealSection
      as="section"
      aria-labelledby="testimonials-title"
      className="section-shell bg-background"
    >
      <div className="section-inner grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
            Müşteri sonuçları
          </p>
          <h2
            id="testimonials-title"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            Yorumdan öte, doğrulanabilir sonuçlarla güven oluşturuyoruz.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Farklı bölgelerdeki üreticilerin su kullanımı, alarm yanıtı ve saha planlamasında elde ettiği çıktıları görün.
          </p>
          <img
            src="https://c.animaapp.com/mp2g2ittE0avdU/img/ai_5.png"
            alt="Agronomy team walking in greenhouse"
            className="mt-8 h-[340px] w-full rounded-2xl border border-border object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col gap-6">
          {isPending && (
            <Card>
              <CardContent className="p-6 text-base text-muted-foreground">
                Referanslar yükleniyor...
              </CardContent>
            </Card>
          )}

          {error && (
            <Card>
              <CardContent className="p-6 text-base text-muted-foreground">
                Referanslar şu anda yüklenemiyor.
              </CardContent>
            </Card>
          )}

          {!isPending &&
            !error &&
            data?.map((item: any, index: number) => (
              <Card key={index}>
                <CardHeader className="grid gap-6 p-6 md:grid-cols-[1fr_180px] md:items-start">
                  <div>
                    <CardTitle className="text-xl">{item.customerName}</CardTitle>
                    <CardDescription className="mt-1 text-base">
                      {item.role} · {item.location}
                    </CardDescription>
                  </div>
                  <img
                    src={
                      index % 2 === 0
                        ? "https://c.animaapp.com/mp2g2ittE0avdU/img/ai_4.png"
                        : "https://c.animaapp.com/mp2g2ittE0avdU/img/ai_3.png"
                    }
                    alt={
                      index % 2 === 0
                        ? "Farmer portrait in cultivated field"
                        : "Automated sprinkler watering crops"
                    }
                    className="h-36 w-full rounded-xl border border-border object-cover"
                    loading="lazy"
                  />
                </CardHeader>
                <CardContent className="px-6 pb-6 pt-0">
                  <blockquote className="text-lg leading-relaxed text-foreground">
                    "{item.quote}"
                  </blockquote>
                  <div className="mt-5 rounded-xl border border-border bg-highlight p-4">
                    <p className="text-sm uppercase tracking-[0.16em] text-highlight-foreground">
                      Vaka çıktısı
                    </p>
                    <p className="mt-2 text-xl font-semibold text-highlight-foreground">
                      {item.kpiResult}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </RevealSection>
  );
};
const AboutSection = () => {
  return (
    <RevealSection id="about" className="section-shell bg-secondary">
      <div className="section-inner grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative">
          <img src="https://c.animaapp.com/mp2g2ittE0avdU/img/ai_4.png" alt="Hakkımızda" className="rounded-2xl shadow-xl w-full object-cover mb-6 lg:mb-0" />
          <Card className="absolute -bottom-8 -right-8 p-6 bg-background shadow-2xl hidden md:block w-72">
            <h4 className="font-bold mb-4 border-b pb-2">Mevsimsel Takvim</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-primary font-medium">İlkbahar</span><span>Ekim ve Hazırlık</span></div>
              <div className="flex justify-between"><span className="text-success font-medium">Yaz</span><span>Yoğun Sulama Takibi</span></div>
              <div className="flex justify-between"><span className="text-orange-500 font-medium">Sonbahar</span><span>Hasat Öncesi Analiz</span></div>
              <div className="flex justify-between"><span className="text-blue-500 font-medium">Kış</span><span>Don Koruma Modu</span></div>
            </div>
          </Card>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Tarımın geleceğini yazıyoruz</h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Bizler tarım kökenli mühendisler olarak, geleneksel tarımın dijital çağa entegre olması gerektiğine inandık. Ürettiğimiz çözümlerle toprağa hak ettiği değeri veriyoruz.
          </p>
          <div className="grid grid-cols-3 gap-6">
            <div><div className="text-3xl font-bold text-primary mb-2">8</div><div className="text-sm font-medium">Aktif Bölge</div></div>
            <div><div className="text-3xl font-bold text-primary mb-2">120+</div><div className="text-sm font-medium">Üretici</div></div>
            <div><div className="text-3xl font-bold text-primary mb-2">4,9/5</div><div className="text-sm font-medium">Memnuniyet</div></div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
};

const contactSchema = z.object({
  fullName: z.string().min(2, "İsim çok kısa"),
  email: z.string().email("Geçersiz e-posta adresi"),
  businessSize: z.string().min(1, "Lütfen bir boyut seçin"),
  message: z.string().min(10, "Lütfen kısaca ihtiyacınızı anlatın"),
  kvkkConsent: z.boolean().refine(val => val === true, "KVKK onayı zorunludur")
});
type ContactFormValues = z.infer<typeof contactSchema>;

const KvkkModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="bg-card w-full max-w-3xl max-h-[80vh] rounded-xl border shadow-lg flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">Kişisel Verilerin Korunması ve İşlenmesi Aydınlatma Metni</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-6 overflow-y-auto text-sm text-muted-foreground space-y-4">
          <p><strong>1. VERİ SORUMLUSUNUN KİMLİĞİ</strong></p>
          <p>6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, Akıllı Tarım Sistemleri ("Şirket") olarak, veri sorumlusu sıfatıyla, kişisel verilerinizi aşağıda açıklanan amaçlar kapsamında, hukuka ve dürüstlük kurallarına uygun bir şekilde işleyebilecek, kaydedebilecek, saklayabilecek, sınıflandırabilecek, güncelleyebilecek ve mevzuatın izin verdiği hallerde veya işlendikleri amaçla sınırlı olarak üçüncü kişilere açıklayabilecek veya devredebileceğiz.</p>
          <p><strong>2. KİŞİSEL VERİLERİN İŞLENME AMACI</strong></p>
          <p>Toplanan kişisel verileriniz (kimlik, iletişim, lokasyon, müşteri işlem, fiziksel mekan güvenliği, işlem güvenliği, risk yönetimi, hukuki işlem ve uyum bilgileri vb.); Şirketimiz tarafından sunulan ürün ve hizmetlerden sizleri faydalandırmak için gerekli çalışmaların iş birimlerimiz tarafından yapılması, Şirketimiz tarafından sunulan ürün ve hizmetlerin sizlerin beğeni, kullanım alışkanlıkları ve ihtiyaçlarına göre özelleştirilerek sizlere önerilmesi, Şirketimizin ve Şirketimizle iş ilişkisi içerisinde olan kişilerin hukuki ve ticari güvenliğinin temini, Şirketimizin ticari ve iş stratejilerinin belirlenmesi ve uygulanması, İnsan kaynakları politikalarımızın yürütülmesi amaçlarıyla KVKK'nın 5. ve 6. maddelerinde belirtilen kişisel veri işleme şartları ve amaçları dahilinde işlenecektir. Ek olarak sistem analizleri, pazar araştırmaları, istatistiksel çalışmalar, veri tabanı oluşturma, özelleştirilmiş teklifler sunma, kullanıcı deneyimini iyileştirme ve süreç analizi gibi oldukça geniş kapsamlı faaliyetler doğrultusunda da kullanım söz konusu olabilecektir.</p>
          <p><strong>3. İŞLENEN KİŞİSEL VERİLERİN KİMLERE VE HANGİ AMAÇLA AKTARILABİLECEĞİ</strong></p>
          <p>İşlenen kişisel verileriniz; yukarıda belirtilen amaçların gerçekleştirilmesi doğrultusunda, iş ortaklarımıza, tedarikçilerimize, hissedarlarımıza, iştiraklerimize, kanunen yetkili kamu kurumlarına ve özel kişilere, KVKK'nın 8. ve 9. maddelerinde belirtilen kişisel veri aktarma şartları ve amaçları çerçevesinde aktarılabilecektir. Verileriniz ayrıca uluslararası standartlarda hizmet veren bulut bilişim, altyapı ve yazılım hizmeti sunan yurt içi veya yurt dışındaki teknoloji firmalarının sunucularında barındırılabilecek, bu süreçte ilgili uluslararası güvenlik protokollerine uygun şekilde şifrelenerek yedeklenebilecektir.</p>
          <p><strong>4. KİŞİSEL VERİ TOPLAMANIN YÖNTEMİ VE HUKUKİ SEBEBİ</strong></p>
          <p>Kişisel verileriniz, her türlü sözlü, yazılı veya elektronik ortamda, yukarıda yer verilen amaçlar doğrultusunda Şirketçe sunduğumuz ürün ve hizmetlerin belirlenen yasal çerçevede sunulabilmesi ve bu kapsamda Şirketimizin sözleşme ve yasadan doğan mesuliyetlerini eksiksiz ve doğru bir şekilde yerine getirebilmesi gayesi ile edinilir. Bu hukuki sebeple toplanan kişisel verileriniz KVKK'nın 5. ve 6. maddelerinde belirtilen kişisel veri işleme şartları ve amaçları kapsamında bu Aydınlatma Metninin (2) ve (3) numaralı maddelerinde belirtilen amaçlarla da işlenebilmekte ve aktarılabilmektedir.</p>
          <p><strong>5. KİŞİSEL VERİ SAHİBİNİN 11. MADDEDE SAYILAN HAKLARI</strong></p>
          <p>Kişisel veri sahipleri olarak, haklarınıza ilişkin taleplerinizi, işbu Aydınlatma Metninde aşağıda düzenlenen yöntemlerle Şirketimize iletmeniz durumunda Şirketimiz talebin niteliğine göre talebi en geç otuz gün içinde ücretsiz olarak sonuçlandıracaktır. Ancak, Kişisel Verileri Koruma Kurulunca bir ücret öngörülmesi halinde, Şirketimiz tarafından belirlenen tarifedeki ücret alınacaktır. Bu kapsamda kişisel veri sahipleri; kişisel veri işlenip işlenmediğini öğrenme, kişisel verileri işlenmişse buna ilişkin bilgi talep etme, kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme, kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme haklarına sahiptir.</p>
          <p><strong>6. DİĞER HÜKÜMLER</strong></p>
          <p>İşbu aydınlatma metni kapsamında yer alan hususlara ek olarak Şirketimiz tarafından zaman zaman hizmet sağlayıcılar, entegratör firmalar, analitik araçları ve üçüncü taraf eklentileri aracılığıyla çerezler (cookies) veya benzer takip teknolojileri kullanılarak kullanım alışkanlıklarınız hakkında dolaylı veriler de derlenebilir. Şirketimiz işbu KVKK Aydınlatma Metnini mevzuattaki değişiklikler veya şirket politikalarındaki güncellemeler doğrultusunda dilediği zaman değiştirme ve güncelleme hakkını saklı tutar.</p>
        </div>
        <div className="p-6 border-t bg-muted/50 text-right rounded-b-xl">
          <Button onClick={onClose}>Okudum, Anladım</Button>
        </div>
      </div>
    </div>
  );
};

const ContactSection = ({ onOpenKvkk }: { onOpenKvkk: () => void }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });
  const { mutate, isPending, isSuccess, error } = useMutation({ entity: 'LeadSubmission', action: 'create' });

  const onSubmit = (data: ContactFormValues) => {
    mutate(data);
  };

  if (isSuccess) {
    reset();
  }

  return (
    <RevealSection id="contact" className="section-shell">
      <div className="section-inner grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Tarlanız için doğru adımı atın</h2>
          <p className="text-muted-foreground text-lg mb-12">Satış mühendislerimiz tarlanızı ücretsiz uzaktan analiz edip size özel bir çözüm paketi hazırlasın.</p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <TelegramLogo className="w-6 h-6 text-primary shrink-0" />
              <div><h4 className="font-bold">Telegram'dan Ulaşın</h4><p className="text-muted-foreground"><a href="https://t.me/CihanDesign" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">@CihanDesign</a></p></div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-primary shrink-0" />
              <div><h4 className="font-bold">Bizi Arayın</h4><p className="text-muted-foreground">+90 (850) 123 45 67</p></div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary shrink-0" />
              <div><h4 className="font-bold">Merkez Ofis</h4><p className="text-muted-foreground">Fırat Teknokent, Merkez / Elazığ</p></div>
            </div>
          </div>
        </div>
        <Card className="p-8 bg-surface border-none shadow-md">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="fullName">Ad Soyad</Label>
              <Input id="fullName" {...register('fullName')} className="mt-2" />
              {errors.fullName && <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>}
            </div>
            <div>
              <Label htmlFor="email">E-posta</Label>
              <Input id="email" type="email" {...register('email')} className="mt-2" />
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="businessSize">Arazi Büyüklüğü</Label>
              <Select id="businessSize" {...register('businessSize')} className="mt-2">
                <option value="">Seçiniz...</option>
                <option value="0-50">0 - 50 Dönüm</option>
                <option value="50-200">50 - 200 Dönüm</option>
                <option value="200+">200+ Dönüm</option>
              </Select>
              {errors.businessSize && <p className="text-destructive text-sm mt-1">{errors.businessSize.message}</p>}
            </div>
            <div>
              <Label htmlFor="message">Mesajınız / İhtiyacınız</Label>
              <Textarea id="message" {...register('message')} className="mt-2" />
              {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
            </div>
            <div className="flex items-start gap-2">
              <Checkbox id="kvkkConsent" {...register('kvkkConsent')} className="mt-1" />
              <div className="grid gap-1.5 leading-none">
                <label htmlFor="kvkkConsent" className="text-sm font-medium leading-none text-muted-foreground">
                  <button type="button" onClick={onOpenKvkk} className="text-primary hover:underline font-bold transition-colors">KVKK aydınlatma metnini</button> okudum, iletişim kurulmasını onaylıyorum.
                </label>
                {errors.kvkkConsent && <p className="text-destructive text-sm">{errors.kvkkConsent.message}</p>}
              </div>
            </div>
            <Button type="submit" disabled={isPending} className="w-full h-12 text-base">
              {isPending ? 'Gönderiliyor...' : 'Talebi Gönder'}
            </Button>
            {isSuccess && <div className="p-4 bg-success/10 text-success rounded-md text-sm text-center font-medium">Talebiniz başarıyla alındı. Uzmanlarımız en kısa sürede iletişime geçecektir.</div>}
            {error && <div className="p-4 bg-destructive/10 text-destructive rounded-md text-sm text-center font-medium">Gönderim sırasında hata oluştu. Lütfen tekrar deneyin.</div>}
          </form>
        </Card>
      </div>
    </RevealSection>
  );
};

const SiteFooter = ({ onOpenKvkk }: { onOpenKvkk: () => void }) => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="section-inner px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-background/20 pb-12 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Plant weight="fill" className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">Akıllı Tarım</span>
          </div>
          <p className="text-background/70 max-w-sm">Tarım teknolojilerinde lider veri ve otomasyon platformu. Suyu koruyun, verimi artırın.</p>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-lg">Hızlı Erişim</h4>
          <nav className="flex flex-col gap-3 text-background/70">
            <a href="#features" className="hover:text-primary transition-colors w-max">Özellikler</a>
            <a href="#planlar" className="hover:text-primary transition-colors w-max">Fiyatlandırma</a>
            <a href="#about" className="hover:text-primary transition-colors w-max">Hakkımızda</a>
            <a href="#contact" className="hover:text-primary transition-colors w-max">İletişim</a>
          </nav>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-lg">Yasal & İletişim</h4>
          <nav className="flex flex-col gap-3 text-background/70">
            <button onClick={onOpenKvkk} className="hover:text-primary transition-colors text-left w-max">KVKK Aydınlatma Metni</button>
            <a href="#" className="hover:text-primary transition-colors w-max">Çerez Politikası</a>
            <a href="https://t.me/CihanDesign" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors w-max flex items-center gap-2"><TelegramLogo className="w-5 h-5" /> @CihanDesign</a>
            <a href="mailto:info@akillitarim.com" className="hover:text-primary transition-colors w-max">info@akillitarim.com</a>
          </nav>
        </div>
      </div>
      <div className="section-inner px-4 sm:px-8 text-center md:text-left text-sm text-background/50">
        &copy; 2026 Akıllı Tarım Sistemleri. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default function App() {
  const [isKvkkOpen, setIsKvkkOpen] = useState(false);
  
  useSeoHead();
  return (
    <div className="w-full relative selection:bg-primary/20 selection:text-primary">
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustBar />
        <ValuePropsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CalculatorSection />
        <PricingSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection onOpenKvkk={() => setIsKvkkOpen(true)} />
      </main>
      <SiteFooter onOpenKvkk={() => setIsKvkkOpen(true)} />
      <KvkkModal isOpen={isKvkkOpen} onClose={() => setIsKvkkOpen(false)} />
    </div>
  );
}
