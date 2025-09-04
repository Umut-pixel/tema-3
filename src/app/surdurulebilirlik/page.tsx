"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export default function Surdurulebilirlik() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const kulvarRef = useRef<HTMLDivElement | null>(null);

  // Page load animation - text from bottom up
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero text from bottom up
      gsap.fromTo(
        ".hero-text",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );
      
      // Animate intro section text from bottom up
      gsap.fromTo(
        ".intro-text",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power2.out", delay: 0.8 }
      );
      
      // Animate statement section text from bottom up
      gsap.fromTo(
        ".statement-text",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power2.out", delay: 1.2 }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  // Only animate elements in the "Dört Ana Kulvar" section
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (!kulvarRef.current) return;
      const targets = kulvarRef.current.querySelectorAll<HTMLElement>(".reveal-y");
      targets.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 48, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.0,
            delay: 0,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    }, kulvarRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`${manrope.variable} font-manrope min-h-screen`}>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522071901873-411886a10004?q=90&w=2400&auto=format&fit=crop"
          alt="People discussing documents"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-end">
          <div className="container pb-10 text-white">
            <h1 className="hero-text text-4xl sm:text-7xl font-bold mt-2">Geleceğe. Birlikte</h1>
            <p className="hero-text max-w-2xl mt-3 text-white/90 font-normal">
              Geleceğe. Birlikte, topluluğu'muzun sürdürülebilir, karlı büyüme yaklaşımıdır.
            </p>
          </div>
        </div>
      </section>

      {/* Intro copy */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="intro-text font-bold text-3xl mb-3">Geleceğe. Birlikte Taahhüdümüz</h2>
          <p className="intro-text text-neutral-800 font-normal">
            <strong>Geleceğe. Birlikte,</strong> Topluluğumuzda yaratacağımız dönüşümü ve iş birliklerine olan
            inancımızı simgeler.
          </p>
          <p className="intro-text mt-3 text-neutral-800 font-normal">
            Çünkü, geleceğimizi, içinde yaşadığımız toplumun ve dünyanın geleceğinden ayrı düşünemeyiz.
          </p>
          <p className="intro-text mt-3 text-neutral-800 font-normal">
            Çünkü, ancak iş ortaklarımızdan aldığımız güç ve tüm çalışanlarımızın kararlılığıyla hedeflerimize
            ulaşabiliriz.
          </p>
        </div>
      </section>

      {/* Statement with image */}
      <section className="section bg-[#e4e4e7]">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="statement-text font-bold text-5xl">Geleceğe. Birlikte diyerek</h3>
            <p className="statement-text mt-3 text-neutral-800 font-normal">
              Büyük ve karmaşık meselelere yenilikçi yöntemler ve iş birlikleri ile çözümler bulur, toplumda
              değişimin öncülüğünü yapar, işimizi daha da ileriye taşımak için cesaretle hareket ederiz.
            </p>
          </div>
          <div className="relative h-[420px] md:h-[560px] rounded-xl md:rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=90&w=1600&auto=format&fit=crop"
              alt="Corporate"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Dört Ana Kulvar (only animated section) */}
      <section ref={kulvarRef} className="section bg-[var(--muted)]">
        <div className="container text-center">
          <h3 className="text-5xl font-bold reveal-y">Dört Ana Kulvar</h3>
          <p className="mt-2 reveal-y text-neutral-700 font-normal">
            <strong>Geleceğe. Birlikte</strong> yaklaşımında dört ana kulvarı önceliklendiriyoruz.
          </p>
          <p className="mt-2 reveal-y text-neutral-700 font-normal">
            Tüm bu kulvarlarda hep birlikte ilerliyoruz. Birini diğerinden ayırmak, birinin etkisini diğerinden
            ayrı görmek mümkün değil. Önümüzde ulaşacağımız ortak hedefler, birlikte yol alacağımız uzun bir
            yolculuk var.
          </p>
          <div className="mt-5 text-[#b91c1c] text-5xl leading-none reveal-y">|</div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Card 1 */}
            <article className="reveal-y rounded-2xl overflow-hidden bg-white border border-[var(--border)]">
              <div className="relative h-56">
                <Image
                  src="https://images.unsplash.com/photo-1581091215367-59ab6b2a7b33?q=80&w=1600&auto=format&fit=crop"
                  alt="Construction workers"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4 text-white font-semibold text-lg">İş için. Birlikte</div>
              </div>
              <div className="p-6">
                <h4 className="font-semibold">Sürdürülebilir ve Kârlı Büyümeyi Hedefliyoruz</h4>
                <p className="text-neutral-700 mt-2">
                  İşimizde sürdürülebilir ve karlı büyüme elde etmeyi amaçlıyoruz. Bu büyümeye, küresel ölçekteki
                  varlığımızı artırarak ve iş yaptığımız her yerde rekabetçi üstünlüğü olan markalara sahip olarak
                  ulaşabileceğimize inanıyoruz. Bu yolda başarılı olmak için verimli, esnek ve uzun dönemde değer
                  yaratabilecek iş modelleri geliştiriyoruz.
                </p>
              </div>
            </article>

            {/* Card 2 */}
            <article className="reveal-y rounded-2xl overflow-hidden bg-white border border-[var(--border)]">
              <div className="relative h-56">
                <Image
                  src="https://images.unsplash.com/photo-1551292831-023188e78222?q=80&w=1600&auto=format&fit=crop"
                  alt="Meeting people"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4 text-white font-semibold text-lg">İnsan için. Birlikte</div>
              </div>
              <div className="p-6">
                <h4 className="font-semibold">Yetkinlik Odaklı Hareket Ediyoruz</h4>
                <p className="text-neutral-700 mt-2">
                  Geleceğin iş modellerini yaratmak için gerekli bilgi ve yetkinliklere sahip, bağlılığı yüksek
                  çalışanlardan oluşan bir topluluk olma hedefiyle hareket ediyoruz. Küresel vizyonumuz doğrultusunda,
                  faaliyet gösterdiğimiz tüm ülkelerde bir yandan çalışan bağlılığını artırmak, diğer yandan çok yönlü
                  yetenekleri Koç Topluluğu’na çekmek, bünyemizde tutmak ve kariyerleri boyunca gelişimlerine destek
                  vermek için çalışıyoruz.
                </p>
              </div>
            </article>

            {/* Card 3 */}
            <article className="reveal-y rounded-2xl overflow-hidden bg-white border border-[var(--border)]">
              <div className="relative h-56">
                <Image
                  src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop"
                  alt="Nature"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4 text-white font-semibold text-lg">Dünya için. Birlikte</div>
              </div>
              <div className="p-6">
                <h4 className="font-semibold">Dengeli Yaklaşımı Önemsiyoruz</h4>
                <p className="text-neutral-700 mt-2">
                  Sürdürülebilir büyümeye, ancak çevre koruma yaklaşımını karar alma süreçlerimize entegre edersek
                  ulaşabiliriz. Sağlıklı bir işin, sağlıkla işleyen bir dünya ve toplumlar olmadan pek bir anlamı
                  olmadığına inanıyoruz.
                </p>
              </div>
            </article>

            {/* Card 4 */}
            <article className="reveal-y rounded-2xl overflow-hidden bg-white border border-[var(--border)]">
              <div className="relative h-56">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"
                  alt="Community"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4 text-white font-semibold text-lg">Toplum için. Birlikte</div>
              </div>
              <div className="p-6">
                <h4 className="font-semibold">Tüm Toplum… Daha İyiye</h4>
                <p className="text-neutral-700 mt-2">
                  Güçlü ve istikrarlı bir toplumun iş dünyasında başarılı olmak için temel olduğuna inanıyoruz. Büyük
                  ölçekli toplumsal programlara odaklanarak etki yaratıyor, geleceğin fırsatlarını hep birlikte
                  çoğaltıyoruz.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#450a0a] text-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-lg mb-4">Geleceğe. Birlikte</h4>
              <p className="text-neutral-200 text-sm">
                Sürdürülebilir büyüme ve toplumsal fayda için çalışıyoruz. 
                Gelecek nesillere daha iyi bir dünya bırakmak hedefiyle.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">İletişim</h4>
              <div className="space-y-2 text-sm text-neutral-200">
                <p>Email: info@gelecegebirlikte.com</p>
                <p>Tel: +90 212 XXX XX XX</p>
                <p>Adres: İzmir, Türkiye</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-4">Takip Et</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-neutral-200 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-neutral-200 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-neutral-200 hover:text-white transition-colors">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-neutral-300">
            <p>© {new Date().getFullYear()} Geleceğe. Birlikte. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


