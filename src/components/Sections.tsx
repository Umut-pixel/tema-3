"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Sections() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {


      // Sweep in from left to right for digital images
      gsap.utils.toArray<HTMLElement>(".sweep-lr").forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.5,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
              once: true,
            },
          }
        );
      });

      // Sector info card hover animations removed
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* About */}
      <section id="about" className="section bg-[#450a0a] text-white py-28 sm:py-36">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="section-title font-ubuntu">Hakkımızda</h2>
            <p className="section-subtitle mt-3 text-white">
              Çok sektörlü yatırımlarımızla sürdürülebilir değer üretiyoruz. Güven,
              şeffaflık ve inovasyon ilkelerimizle büyüyoruz.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-ubuntu font-semibold text-lg">Vizyonumuz</h3>
                <p className="text-neutral-200 mt-2 text-sm">
                  Global ölçekte sürdürülebilir büyüme sağlayan, yenilikçi ve güvenilir bir
                  yatırım grubuna dönüşmek.
                </p>
              </div>
              <div>
                <h3 className="font-ubuntu font-semibold text-lg">Misyonumuz</h3>
                <p className="text-neutral-200 mt-2 text-sm">
                  Toplumsal faydayı gözeterek paydaşlarımıza uzun vadeli değer yaratmak ve
                  etik iş anlayışından ödün vermeden ilerlemek.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { k: "Yıl", v: "+25" },
              { k: "Şirket", v: "12" },
              { k: "Ülke", v: "8" },
            ].map((item) => (
              <div key={item.k} className="p-6 rounded-xl border border-white/20 bg-white/5">
                <div className="text-3xl font-bold text-white">{item.v}</div>
                <div className="text-sm text-neutral-200">{item.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital initiatives */}
      <section className="section">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold">Daha hızlı. Daha kolay. Daha yenilikçi.</h2>
          <p className="text-neutral-700 mt-2 max-w-2xl mx-auto">
            Müşterilerimiz, iş ortaklarımız ve çalışanlarımız için dijital dönüşüm hedeflerimiz ve projelerimiz.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <article className="text-left">
              <div className="relative h-48 rounded-lg overflow-hidden sweep-lr">
                <Image
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1400&auto=format&fit=crop"
                  alt="Digital Academy - Automotive industrial line"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 font-semibold">Digital Academy</h3>
              <p className="text-neutral-700 text-sm mt-2">
                Şirketimizin dijital dönüşümünü ileri taşıyarak kurduğumuz akademimizi sürdürülebilir çözümler
                yaratmak için kullanıyoruz.
              </p>
            </article>

            <article className="text-left">
              <div className="relative h-48 rounded-lg overflow-hidden sweep-lr">
                <Image
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop"
                  alt="Hand Bank"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 font-semibold">Hand Bank</h3>
              <p className="text-neutral-700 text-sm mt-2">
                Bankamız sayesinde müşterilerimize geleceğe yönelik çözümler ve krediler sunuyoruz.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section bg-[#e5e7eb]">
        <div className="container text-center">
          <h2 className="section-title text-black font-bold text-4xl">Faaliyet Alanlarımız</h2>
          <p className="text-black text-lg font-semibold mt-2"> Başarılarımız ve öncülük ettiğimiz endüstrilerdeki benzersiz 
            istatistiklerimizin kaynağı, çalışma arkadaşlarımıza ve iş ortaklarımıza verdiğimiz değer.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8 text-neutral-800">
            {[
              {
                title: "Enerji",
                desc: "Yenilenebilir enerji yatırımlarıyla sürdürülebilir üretim.",
                expandedInfo: {
                  projects: "15+ Güneş Enerjisi Santrali, 8 Rüzgar Enerjisi Projesi",
                  capacity: "500+ MW Kurulu Güç",
                  focus: "Güneş, Rüzgar, Hidroelektrik, Jeotermal Enerji",
                  achievements: "Türkiye'nin en büyük yenilenebilir enerji yatırımcılarından biri"
                }
              },
              { 
                title: "İnşaat", 
                desc: "Şehirler için modern ve dayanıklı yapılar.",
                expandedInfo: {
                  projects: "50+ Konut Projesi, 25+ Ticari Merkez",
                  area: "2.5M+ m² İnşa Edilen Alan",
                  focus: "Akıllı Konut, Yeşil Binalar, Ticari Merkezler",
                  achievements: "Modern şehirlerin geleceğini inşa ediyoruz"
                }
              },
              {
                title: "Teknoloji",
                desc: "Dijital dönüşüm ve verimlilik için yenilikçi çözümler.",
                expandedInfo: {
                  projects: "100+ Dijital Proje, 25+ AI Çözümü",
                  focus: "Yapay Zeka, Bulut Bilişim, IoT, Veri Analizi",
                  satisfaction: "95% Müşteri Memnuniyeti",
                  achievements: "Geleceğin teknolojilerini bugün geliştiriyoruz"
                }
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 transition-all duration-300 cursor-pointer sector-info-card"
                data-sector={card.title.toLowerCase()}
              >
                <div className="mx-auto h-10 w-10 rounded-full border border-neutral-400 flex items-center justify-center">
                  <div className="h-3 w-3 rounded-full bg-neutral-600" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{card.title}</h3>
                <p className="mt-2 opacity-90">{card.desc}</p>
                
                {/* Expanded Information - Always visible */}
                <div className="mt-4 pt-4 border-t border-neutral-300">
                  <div className="space-y-3 text-sm text-left">
                    <div>
                      <h4 className="font-semibold text-neutral-800 mb-2">Projeler & Başarılar</h4>
                      <p className="text-neutral-600">{card.expandedInfo.projects}</p>
                    </div>
                    {card.expandedInfo.capacity && (
                      <div>
                        <h4 className="font-semibold text-neutral-800 mb-2">Kapasite</h4>
                        <p className="text-neutral-600">{card.expandedInfo.capacity}</p>
                      </div>
                    )}
                    {card.expandedInfo.area && (
                      <div>
                        <h4 className="font-semibold text-neutral-800 mb-2">Alan</h4>
                        <p className="text-neutral-600">{card.expandedInfo.area}</p>
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-neutral-800 mb-2">Odak Alanları</h4>
                      <p className="text-neutral-600">{card.expandedInfo.focus}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-800 mb-2">Başarılar</h4>
                      <p className="text-neutral-600">{card.expandedInfo.achievements}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sürdürülebilir ve Kârlı Büyüme Section */}
      <section className="section bg-[#f8fafc]">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-black mb-6">Sürdürülebilir ve Kârlı Büyümeyi Hedefliyoruz</h2>
            <p className="text-lg text-neutral-700 leading-relaxed">
              İşimizde sürdürülebilir ve karlı büyüme elde etmeyi amaçlıyoruz. Bu büyümeye, küresel ölçekteki varlığımızı artırarak ve iş yaptığımız her yerde rekabetçi üstünlüğü olan markalara sahip olarak ulaşabileceğimize inanıyoruz.
            </p>
            <p className="text-lg text-neutral-700 leading-relaxed mt-4">
              Bu yolda başarılı olmak için verimli, esnek ve uzun dönemde değer yaratabilecek iş modelleri geliştiriyoruz.
            </p>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop"
              alt="Sustainable and profitable growth - Business meeting"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Sustainability highlight */}
      <section id="sustainability" className="section bg-[#e5e7eb]">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="section-title">Sürdürülebilirlik</h2>
            <p className="section-subtitle mt-3">
              Tüm süreçlerimizde karbon ayak izimizi azaltmaya ve toplumsal fayda
              yaratmaya odaklanıyoruz.
            </p>
            <a href="/surdurulebilirlik" className="btn btn-primary mt-5">Raporu Görüntüle</a>
          </div>
          <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop"
              alt="Sustainability - Green forest and nature"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* News / Projects */}
      <section id="news" className="section bg-[var(--muted)]">
        <div className="container">
          <h2 className="section-title">Güncel Gelişmeler</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3].map((i) => (
              <article key={i} className="p-5 bg-white rounded-xl border border-[var(--border)]">
                <div className="h-40 rounded-lg bg-neutral-200" />
                <h3 className="mt-3 font-semibold">Proje {i}</h3>
                <p className="text-sm text-neutral-700">
                  Sürdürülebilirlik odaklı yeni yatırımımız başarıyla hayata geçti.
                </p>
                <a className="text-[var(--primary)] mt-2 inline-block" href="#">Devamını oku →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="section bg-[#450a0a] text-white py-24 sm:py-32">
        <div className="container text-center">
          <h2 className="section-title font-ubuntu">Birlikte büyüyelim</h2>
          <p className="section-subtitle mt-3 mx-auto text-neutral-200">
            Ortaklık ve yatırım fırsatları için bizimle iletişime geçin.
          </p>
          <a href="mailto:info@example.com" className="btn btn-primary mt-6">E-posta Gönder</a>
        </div>
      </section>
      <div className="h-px bg-white" />

      <footer className="py-16 bg-[#450a0a] text-white">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div>© {new Date().getFullYear()} Holding Co.</div>
          <div className="flex items-center gap-6">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#sustainability">Sustainability</a>
            <a href="#news">News</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


