"use client";

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import PinPanel from '@/components/PinPanel';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import CursorBlob from '@/components/CursorBlob';
import Reveal from '@/components/Reveal';
import SVGAnimation from '@/components/SVGAnimation';
import FAQ from '@/components/FAQ';
import AnimatedImage from '@/components/AnimatedImage';
import Image from 'next/image';
import { useLenisSmooth } from '@/lib/useLenisSmooth';
import { initGSAP } from '@/lib/gsapClient';
import { 
  Zap, 
  Shield, 
  Globe, 
  Code, 
  Users, 
  Award,
  ArrowRight,
  CheckCircle,
  Leaf,
  Heart,
  Building,
  Target
} from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import ScrollDownCarousel from '@/components/ScrollDownCarousel';
import ProductGallery from '@/components/ProductGallery';
import CountUp from '@/components/CountUp';

/**
 * Ana landing page
 * Tüm animasyonlar ve smooth scroll ile yüksek performanslı deneyim
 */
export default function HomePage() {
  const lenis = useLenisSmooth();

  useEffect(() => {
    // GSAP'i initialize et
    initGSAP();
  }, []);

  const features = [
    {
      icon: Zap,
      title: "Yüksek Performans",
      description: "60fps'ye yakın akıcılık ve optimize edilmiş animasyonlar"
    },
    {
      icon: Shield,
      title: "Güvenli & Stabil",
      description: "Modern güvenlik standartları ve kararlı altyapı"
    },
    {
      icon: Globe,
      title: "Responsive Tasarım",
      description: "Tüm cihazlarda mükemmel görünüm ve kullanım"
    },
    {
      icon: Code,
      title: "Modern Teknoloji",
      description: "Next.js, TypeScript ve en güncel web teknolojileri"
    },
    {
      icon: Users,
      title: "Kullanıcı Odaklı",
      description: "Erişilebilirlik ve kullanıcı deneyimi öncelikli"
    },
    {
      icon: Award,
      title: "Kalite Garantisi",
      description: "Test edilmiş, dokümante edilmiş ve sürdürülebilir kod"
    }
  ];

  const storyItems = [
    "Modern web teknolojileri ile başladık",
    "Kullanıcı deneyimini öncelikli tuttuk",
    "Performans ve erişilebilirliği optimize ettik",
    "Smooth scroll ve animasyonları entegre ettik"
  ];

  const benefits = [
    "60fps'ye yakın akıcı animasyonlar",
    "Mobile-first responsive tasarım",
    "SEO optimize edilmiş yapı",
    "Erişilebilirlik standartlarına uygun",
    "Modern web teknolojileri",
    "Performans odaklı geliştirme"
  ];

  const faqItems1 = [
    {
      question: "Proje geliştirme süreci nasıl işliyor?",
      answer: "Proje geliştirme sürecimiz 4 ana aşamadan oluşur: Analiz ve planlama, tasarım ve prototipleme, geliştirme ve test, yayın ve destek. Her aşamada sizinle yakın işbirliği içinde çalışırız."
    },
    {
      question: "Hangi teknolojileri kullanıyorsunuz?",
      answer: "Modern web teknolojileri kullanıyoruz: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP ve daha fazlası. Her proje için en uygun teknoloji yığınını seçeriz."
    },
    {
      question: "Proje teslim süresi ne kadar?",
      answer: "Proje teslim süresi projenin karmaşıklığına göre değişir. Basit web siteleri 2-4 hafta, karmaşık uygulamalar 8-16 hafta sürebilir. Detaylı zaman çizelgesi proje analizi sonrası belirlenir."
    }
  ];

  const faqItems2 = [
    {
      question: "Sürdürülebilirlik yaklaşımınız nedir?",
      answer: "Sürdürülebilir büyüme için çevre koruma yaklaşımını karar alma süreçlerimize entegre ediyoruz. Sağlıklı bir işin, sağlıkla işleyen bir dünya ve toplumlar olmadan pek bir anlamı olmadığına inanıyoruz."
    },
    {
      question: "Toplumsal fayda projeleriniz var mı?",
      answer: "Evet, büyük ölçekli toplumsal programlara odaklanarak etki yaratıyor, geleceğin fırsatlarını hep birlikte çoğaltıyoruz. Güçlü ve istikrarlı bir toplumun iş dünyasında başarılı olmak için temel olduğuna inanıyoruz."
    },
    {
      question: "İş birliği fırsatları nelerdir?",
      answer: "İş ortaklarımızdan aldığımız güç ve tüm çalışanlarımızın kararlılığıyla hedeflerimize ulaşabiliriz. Yenilikçi yöntemler ve iş birlikleri ile büyük ve karmaşık meselelere çözümler buluyoruz."
    }
  ];

  return (
    <main className="relative min-h-screen">
      <ScrollProgress />
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Innovation Showcase */}
      <section className="relative py-20 bg-[#e5e5e5]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal y={30}>
              <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
                İnovasyon
                <span className="animated-gradient-text"> Merkezi</span>
              </h2>
            </Reveal>
            <Reveal y={30} delay={0.1}>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Modern teknolojiler ile geleceği şekillendiren çözümler geliştiriyoruz. 
                Her proje, yaratıcılık ve teknik mükemmelliğin buluştuğu bir sanat eseridir.
              </p>
            </Reveal>
          </div>

          {/* Information */}
          <div className="mb-16">
            {/* Information Flow */}
            <Reveal x={50} delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 p-5 hover:bg-white/90 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                      <Code className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Stack</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Next.js, TypeScript, Tailwind CSS ve Framer Motion ile 
                      yüksek performanslı web deneyimleri yaratıyoruz.
                    </p>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 p-5 hover:bg-white/90 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Performans</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      60fps'ye yakın akıcı animasyonlar ve optimize edilmiş 
                      kod yapısı ile mükemmel kullanıcı deneyimi sunuyoruz.
                    </p>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 p-5 hover:bg-white/90 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Erişilebilirlik</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Tüm kullanıcılar için erişilebilir, responsive ve 
                      kullanıcı dostu arayüzler tasarlıyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          


          {/* Animated Stats Counter */}
          <Reveal y={40} delay={0.5}>
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
              <motion.div
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  <div className="relative bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                      <CountUp end={150} duration={2} delay={0.5} />+
                    </div>
                    <p className="text-gray-700 font-medium">Başarılı Proje</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  <div className="relative bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                      <CountUp end={99} duration={2} delay={0.6} />%
                    </div>
                    <p className="text-gray-700 font-medium">Müşteri Memnuniyeti</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  <div className="relative bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300">
                    <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                      <CountUp end={24} duration={2} delay={0.7} />/7
                    </div>
                    <p className="text-gray-700 font-medium">Destek Hizmeti</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  <div className="relative bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300">
                    <motion.div
                      className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <CountUp end={5} duration={2} delay={0.8} />+
                    </motion.div>
                    <p className="text-gray-700 font-medium">Yıllık Deneyim</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>
      
      {/* Geleceğe. Birlikte Taahhüdümüz - removed per request */}
      
      {/* Features Section */}
      {/* Scroll-down driven carousel for featured items */}
      <ScrollDownCarousel />

      {/* Geleceğe. Birlikte diyerek */}
      <Section background="dark">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Centered copy on small screens */}
          <Reveal y={40}>
            <div className="md:text-left text-center max-w-2xl md:max-w-none mx-auto">
              <h3 className="font-bold text-4xl sm:text-5xl text-gray-900 leading-tight">
                Geleceğe.
                <br className="md:hidden" />
                <span className="gradient-text"> Birlikte </span>
                diyerek
              </h3>
              <p className="mt-4 text-gray-700 font-normal whitespace-pre-line">
                {`Büyük ve karmaşık meselelere yenilikçi yöntemler ve iş birlikleri ile çözümler bulur,\nToplumda değişimin öncülüğünü yapar,\nİşimizi daha da ileriye taşımak için cesaretle hareket ederiz.`}
              </p>
            </div>
          </Reveal>
          <Reveal y={40} delay={0.15}>
            <div className="relative h-[360px] md:h-[520px] rounded-2xl overflow-hidden">
              <Image
                src="/images/landscpe.jpg"
                alt="Geleceğe Birlikte - Birlik ve beraberlik"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Product Gallery */}
      <ProductGallery />

      {/* Dört Ana Kulvar */}
      <Section background="dark" className="pt-16">
        <div className="text-center">
          <motion.h3 
            className="text-5xl font-bold text-gray-900"
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            whileInView={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              transition: {
                duration: 1.0,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2
              }
            }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Dört Ana Kulvar
          </motion.h3>
          <Reveal y={30} delay={0.1}>
            <p className="mt-2 text-gray-700 font-normal">
              <strong>Geleceğe. Birlikte</strong> yaklaşımında dört ana kulvarı önceliklendiriyoruz.
            </p>
          </Reveal>
          <Reveal y={30} delay={0.2}>
            <p className="mt-2 text-gray-700 font-normal">
              Tüm bu kulvarlarda hep birlikte ilerliyoruz. Birini diğerinden ayırmak, birinin etkisini diğerinden
              ayrı görmek mümkün değil. Önümüzde ulaşacağımız ortak hedefler, birlikte yol alacağımız uzun bir
              yolculuk var.
            </p>
          </Reveal>
          <Reveal y={30} delay={0.3}>
            <div className="mt-5 text-[#b91c1c] text-5xl leading-none">|</div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Card 1 - İş için. Birlikte */}
            <Reveal y={30} delay={0.4}>
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-200">
                <div className="relative h-56 flex-shrink-0">
                  <Image
                    src="/images/energy.jpg"
                    alt="İş ve büyüme"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4 text-white font-semibold text-lg">İş için. Birlikte</div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-semibold text-gray-900">Sürdürülebilir ve Kârlı Büyümeyi Hedefliyoruz</h4>
                  <p className="text-gray-700 mt-2 flex-1">
                    İşimizde sürdürülebilir ve karlı büyüme elde etmeyi amaçlıyoruz. Bu büyümeye, küresel ölçekteki
                    varlığımızı artırarak ve iş yaptığımız her yerde rekabetçi üstünlüğü olan markalara sahip olarak
                    ulaşabileceğimize inanıyoruz. Bu yolda başarılı olmak için verimli, esnek ve uzun dönemde değer
                    yaratabilecek iş modelleri geliştiriyoruz.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 2 - İnsan için. Birlikte */}
            <Reveal y={30} delay={0.5}>
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-200">
                <div className="relative h-56 flex-shrink-0">
                  <Image
                    src="/images/people.jpg"
                    alt="İnsan ve yetkinlik"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4 text-white font-semibold text-lg">İnsan için. Birlikte</div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-semibold text-gray-900">Yetkinlik Odaklı Hareket Ediyoruz</h4>
                  <p className="text-gray-700 mt-2 flex-1">
                    Geleceğin iş modellerini yaratmak için gerekli bilgi ve yetkinliklere sahip, bağlılığı yüksek
                    çalışanlardan oluşan bir topluluk olma hedefiyle hareket ediyoruz. Küresel vizyonumuz doğrultusunda,
                    faaliyet gösterdiğimiz tüm ülkelerde bir yandan çalışan bağlılığını artırmak, diğer yandan çok yönlü
                    yetenekleri Koç Topluluğu'na çekmek, bünyemizde tutmak ve kariyerleri boyunca gelişimlerine destek
                    vermek için çalışıyoruz.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 3 - Dünya için. Birlikte */}
            <Reveal y={30} delay={0.6}>
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-200">
                <div className="relative h-56 flex-shrink-0">
                  <Image
                    src="/images/tree.jpg"
                    alt="Dünya ve çevre"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4 text-white font-semibold text-lg">Dünya için. Birlikte</div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-semibold text-gray-900">Dengeli Yaklaşımı Önemsiyoruz</h4>
                  <p className="text-gray-700 mt-2 flex-1">
                    Sürdürülebilir büyümeye, ancak çevre koruma yaklaşımını karar alma süreçlerimize entegre edersek
                    ulaşabiliriz. Sağlıklı bir işin, sağlıkla işleyen bir dünya ve toplumlar olmadan pek bir anlamı
                    olmadığına inanıyoruz.
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Card 4 - Toplum için. Birlikte */}
            <Reveal y={30} delay={0.7}>
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-200">
                <div className="relative h-56 flex-shrink-0">
                  <Image
                    src="/images/men-shake.jpg"
                    alt="Toplum ve birlik"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4 text-white font-semibold text-lg">Toplum için. Birlikte</div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-semibold text-gray-900">Tüm Toplum… Daha İyiye</h4>
                  <p className="text-gray-700 mt-2 flex-1">
                    Güçlü ve istikrarlı bir toplumun iş dünyasında başarılı olmak için temel olduğuna inanıyoruz. Büyük
                    ölçekli toplumsal programlara odaklanarak etki yaratıyor, geleceğin fırsatlarını hep birlikte
                    çoğaltıyoruz.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* FAQ Section 1 */}
      <FAQ 
        title="Teknoloji ve Geliştirme Hakkında"
        subtitle="Projelerimiz ve teknolojilerimiz hakkında merak edilenler"
        items={faqItems1}
      />

      {/* About Section */}
      <Section 
        id="about" 
        title="Neden Bizi Tercih Etmelisiniz?" 
        subtitle="Geleceği şekillendiren teknolojiler ile modern web deneyimleri yaratıyoruz"
        background="white"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal x={-50}>
            <div className="space-y-6">
              <p className="text-lg text-gray-700">
                Modern web teknolojileri, yüksek performans ve kullanıcı odaklı tasarım 
                anlayışı ile projelerinizi hayata geçiriyoruz. Her detayda kalite ve 
                mükemmellik arayışımız, size en iyi deneyimi sunmamızı sağlıyor.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <Reveal key={index} y={20} delay={index * 0.05}>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
              <MagneticButton
                className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold flex items-center space-x-2 hover:bg-blue-700 transition-colors"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Projeye Başla</span>
                <ArrowRight size={20} />
              </MagneticButton>
            </div>
          </Reveal>
          
          <Reveal x={50}>
            <div className="relative">
              <AnimatedImage
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop"
                alt="Performans ve teknoloji"
                className="aspect-square"
                animationType="pulse"
                delay={0.3}
              />
              
              {/* Overlay content */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/80 to-purple-600/80 rounded-2xl flex flex-col justify-center items-center text-center p-8">
                <div className="text-6xl font-bold mb-4 text-white">100%</div>
                <div className="text-xl font-semibold mb-2 text-white">Performans</div>
                <div className="text-blue-100">
                  Optimize edilmiş animasyonlar ve smooth scroll deneyimi
                </div>
              </div>
              
              {/* SVG Animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <SVGAnimation />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-80 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ Section 2 */}
      <FAQ 
        title="Sürdürülebilirlik ve İş Birliği"
        subtitle="Sürdürülebilir büyüme ve toplumsal fayda hakkında sorular"
        items={faqItems2}
      />

      {/* Contact Section */}
      <Section 
        id="contact" 
        title="İletişim" 
        subtitle="Projeleriniz için bizimle iletişime geçin"
        background="dark"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <Reveal x={-50}>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Hemen Başlayalım
              </h3>
              <p className="text-gray-700 mb-8">
                Projeniz hakkında konuşmak ve size en uygun çözümü bulmak için 
                bizimle iletişime geçin.
              </p>
              <MagneticButton
                className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors animate-dark-glow"
                onClick={() => {
                  window.location.href = 'mailto:info@example.com';
                }}
              >
                E-posta Gönder
              </MagneticButton>
            </div>
          </Reveal>
          
          <Reveal x={50}>
            <AnimatedImage
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
              alt="İletişim ve iş birliği"
              className="h-80"
              animationType="float"
              delay={0.2}
            />
          </Reveal>
        </div>
      </Section>

      <Footer />
      <CursorBlob />
    </main>
  );
}