# Modern Landing Page

Yüksek performanslı, smooth scroll animasyonlu modern landing page. Next.js 14+, TypeScript, Tailwind CSS, Framer Motion, GSAP ve Lenis ile geliştirilmiştir.

## 🚀 Özellikler

- **Smooth Scroll**: Lenis ile yumuşak kaydırma deneyimi
- **Scroll Progress**: Sayfa üstünde progress bar
- **Animasyonlar**: Framer Motion ve GSAP ile 60fps'ye yakın akıcı animasyonlar
- **Parallax**: Çok katmanlı parallax efektleri
- **Pin Panel**: Scroll ile sabitlenen interaktif bölüm
- **Magnetic Button**: Mouse ile manyetik etki yapan butonlar
- **Cursor Blob**: İmleci takip eden blur efekti
- **Responsive**: Mobile-first tasarım (320px - 1440px+)
- **Erişilebilirlik**: prefers-reduced-motion desteği ve semantic HTML
- **Performance**: GPU hızlandırmalı animasyonlar

## 🛠️ Teknoloji Yığını

- **Next.js 14+** (App Router, TypeScript)
- **Tailwind CSS** (JIT)
- **Framer Motion** (micro-interactions)
- **GSAP + ScrollTrigger** (scroll animasyonları)
- **Lenis** (smooth scrolling)
- **Lucide React** (ikonlar)
- **React Intersection Observer** (performanslı görünürlük kontrolü)

## 📁 Proje Yapısı

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Section.tsx
│   ├── Reveal.tsx
│   ├── ParallaxLayers.tsx
│   ├── PinPanel.tsx
│   ├── MagneticButton.tsx
│   ├── CursorBlob.tsx
│   └── ScrollProgress.tsx
├── lib/
│   ├── gsapClient.ts
│   ├── useLenisSmooth.ts
│   └── useIsomorphicLayoutEffect.ts
└── styles/
    └── animations.css
```

## 🎯 Ana Bileşenler

### Reveal Component
Scroll ile tetiklenen reveal animasyonu:
```tsx
<Reveal y={24} delay={0.1}>
  <h2>Başlık</h2>
</Reveal>
```

### MagneticButton
Mouse pozisyonuna göre manyetik etki:
```tsx
<MagneticButton onClick={handleClick}>
  Tıkla
</MagneticButton>
```

### PinPanel
Scroll ile sabitlenen panel:
```tsx
<PinPanel 
  id="story" 
  title="Hikayemiz" 
  items={['Öğe 1', 'Öğe 2']} 
/>
```

## 🚀 Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcıda `http://localhost:3000` adresini açın

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1440px+
- **Large**: 1440px+

## ♿ Erişilebilirlik

- `prefers-reduced-motion` desteği
- Semantic HTML yapısı
- Klavye navigasyonu
- ARIA etiketleri
- Yüksek kontrast oranları

## 🎨 Animasyon Performansı

- Sadece `transform` ve `opacity` kullanımı
- GPU hızlandırma (`will-change`, `transform3d`)
- `requestAnimationFrame` ile optimize edilmiş animasyonlar
- Layout thrash önleme

## 🔧 Özelleştirme

### Renk Paleti
`src/app/globals.css` dosyasında CSS değişkenleri:
```css
:root {
  --background: #f9fafb;
  --foreground: #0f0f0f;
  --primary: #d90429;
}
```

### Animasyon Hızları
`src/styles/animations.css` dosyasında keyframe'ler ve utility sınıfları.

## 📊 Performans Optimizasyonları

- **Code Splitting**: Dinamik import'lar
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: Intersection Observer
- **Bundle Size**: Tree shaking ve minimal dependencies
- **Caching**: Static generation ve ISR

## 🧪 Test

```bash
# Linting
npm run lint

# Type checking
npm run type-check

# Build test
npm run build
```

## 📄 Lisans

MIT License

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

- Email: info@example.com
- Website: https://example.com