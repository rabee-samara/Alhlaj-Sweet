import React, { useState, useEffect } from 'react';

/* ─────────────────────────────────────────────
   Logo Component — real extracted calligraphy + text
───────────────────────────────────────────── */
const AlHallajLogo = ({ size = 'md', lightText = false }) => {
  const imgSize =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-28 h-28' : 'w-20 h-20';
  const titleSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';
  const subSize =
    size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-xs' : 'text-[9px]';
  const textColor = lightText ? 'text-hallaj-paper' : 'text-hallaj-charcoal';

  return (
    <div className="flex flex-col items-center select-none gap-0.5">
      <img
        src="/images/logo-gold.png"
        alt="شعار حلويات الحلاج"
        className={`${imgSize} object-contain transition-transform duration-300 hover:scale-105`}
      />
      <span className={`font-cairo font-bold ${titleSize} ${textColor} leading-none`}>
        حلويات الحلاج
      </span>
      <span className={`font-montserrat font-semibold ${subSize} text-hallaj-gold tracking-[0.2em] uppercase`}>
        AL HALLAJ SWEETS
      </span>
    </div>
  );
};

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const products = [
  {
    id: 1,
    name: 'بقلاوة ملكية بالفستق الحلبي',
    category: 'baklava',
    shortDesc:
      'رقائق عجين هشة محضرة بالسمن العربي الأصيل ومحشوة بأجود أنواع الفستق الحلبي الأخضر.',
    fullDesc:
      'تُحضر بقلاوة الحلاج الملكية من 40 طبقة رقيقة من العجين المخبوز بعناية ليصل إلى اللون الذهبي المثالي، محشوة بقلب غني من الفستق الحلبي الفاخر درجة أولى، ومسقاة بشراب السكر النقي بنكهة ماء الزهر الطبيعي.',
    price: '120 ر.س',
    weight: '1 كجم (حوالي 36 قطعة)',
    ingredients: 'دقيق فاخر، سمن عربي طبيعي 100%، فستق حلبي أخضر، سكر، ماء زهر.',
    tag: 'الأكثر طلباً',
    image: '/images/baklava-hero.jpg',
  },
  {
    id: 2,
    name: 'كنافة نابلسية خشنة بالجبن',
    category: 'kunafa',
    shortDesc:
      'كنافة ذهبية مقرمشة محشوة بالجبن العكاوي الفاخر ومسقاة بالقطر الموزون.',
    fullDesc:
      'شعيرات الكنافة المحمصة بالسمن البلدي الأصيل، تغطي طبقة سخية من الجبن العكاوي المحلى بعناية ليمنحك قواماً مطاطياً غنياً ومذاقاً متوازناً يذوب في الفم.',
    price: '85 ر.س',
    weight: '1 كجم',
    ingredients:
      'شعيرات كنافة طازجة، جبن عكاوي فاخر، سمن بلدي، فستق حلبي للتزيين، قطر.',
    tag: 'تحضر طازجة يومياً',
    image: '/images/kunafa.jpg',
  },
  {
    id: 3,
    name: 'معمول الحلاج الفاخر بالتمر والجوز',
    category: 'maamoul',
    shortDesc:
      'عجينة السميد الفاخرة بنكهة المحلب والمستكة، محشوة بعجوة التمر الفاخر والجوز.',
    fullDesc:
      'معمول تراثي يُحضّر من أجود أنواع السميد الناعم المعجون بالسمن البقري الصافي والمطيب بالمستكة اليونانية والمحلب، محشو بمعجون تمر الخلاص الفاخر أو الجوز المكرمل.',
    price: '95 ر.س',
    weight: '1 كجم (24 قطعة)',
    ingredients: 'سميد فاخر، سمن طبيعي، تمر خلاص، جوز عين الجمل، مستكة، محلب.',
    tag: 'تراث أصيل',
    image: '/images/maamoul.jpg',
  },
  {
    id: 4,
    name: 'علبة الضيافة الذهبية المشكلة',
    category: 'boxes',
    shortDesc:
      'تشكيلة مختارة بعناية من أرقى الحلويات الشرقية في علبة فاخرة تليق بمناسباتكم.',
    fullDesc:
      'صندوق الإهداء الملكي من حلويات الحلاج، يضم تشكيلة واسعة من البقلاوة، المبرومة، عش البلبل، والبلورية، مرتبة بعناية داخل علبة محفورة بشعار الحلاج الذهبي.',
    price: '180 ر.س',
    weight: '1.5 كجم (علبة معدنية/ورقية فاخرة)',
    ingredients:
      'تشكيلة مكسرات فاخرة (فستق حلبي، كاجو، لوز، صنوبر)، سمن عربي، رقائق عجين.',
    tag: 'مثالية للإهداء',
    image: '/images/gift-box.jpg',
  },
  {
    id: 5,
    name: 'مبرومة الفستق الحلبي الفاخرة',
    category: 'baklava',
    shortDesc:
      'خيوط الكنافة الذهبية الملفوفة بإحكام حول قلب غني من حبات الفستق الحلبي الكاملة.',
    fullDesc:
      'تحفة فنية تجمع بين قرمشة خيوط الكنافة المحمصة وغنى الفستق الحلبي المحمص بخفة، مع نسبة سكر موزونة بعناية لإبراز النكهة الطبيعية للمكسرات.',
    price: '145 ر.س',
    weight: '1 كجم',
    ingredients: 'فستق حلبي كامل، خيوط كنافة، سمن عربي نقي، قطر خفيف.',
    tag: 'نخبة المكسرات',
    image: '/images/mabrouma.jpg',
  },
  {
    id: 6,
    name: 'صينية ضيافة المناسبات الملكية',
    category: 'boxes',
    shortDesc:
      'صينية نحاسية أو ذهبية فاخرة منسقة يدوياً للأعراس والزيارات الرسمية.',
    fullDesc:
      'خيارك الأول لتبييض الوجه في المناسبات الكبيرة، منسقة بأيدي أمهر المختصين وتحتوي على أفخر أصناف البقلاوة والمعمول المغلف بشكل فردي أنيق.',
    price: '320 ر.س',
    weight: '2.5 كجم',
    ingredients: 'مجموعة الحلاج الملكية المختارة من الحلويات الشرقية الفاخرة.',
    tag: 'للمناسبات الخاصة',
    image: '/images/tray.jpg',
  },
];

const testimonials = [
  {
    name: 'عبدالرحمن السديري',
    role: 'عميل دائم',
    comment:
      'بقلاوة الحلاج هي خياري الأول في كل عيد ومناسبة. الطعم الأصيل للسمن العربي وجودة الفستق لا تُضاهى، والتغليف يرفع الرأس كهدية.',
    rating: 5,
  },
  {
    name: 'نورة القحطاني',
    role: 'منسقة حفلات ومناسبات',
    comment:
      'تعاملت معهم لتجهيز ضيافة حفل زفاف، الدقة في المواعيد وفخامة صواني التقديم أبهرت جميع الضيوف. شكراً على هذا الإتقان.',
    rating: 5,
  },
  {
    name: 'طارق المنصور',
    role: 'مدير علاقات عامة',
    comment:
      'نعتمد علب الضيافة الذهبية من حلويات الحلاج لهدايا كبار الشخصيات في شركتنا. الهوية البصرية للمنتج تعكس رقيّاً استثنائياً.',
    rating: 5,
  },
];

const categories = [
  { id: 'all',     label: 'جميع الأصناف' },
  { id: 'baklava', label: 'البقلاوة والمبرومة' },
  { id: 'kunafa',  label: 'الكنافة النابلسية' },
  { id: 'maamoul', label: 'المعمول الفاخر' },
  { id: 'boxes',   label: 'علب الضيافة والهدايا' },
];

const features = [
  {
    icon: '🌿',
    title: 'مكونات طبيعية 100%',
    desc: 'خالية من الزيوت المهدرجة والمواد الحافظة',
  },
  {
    icon: '🔥',
    title: 'تُخبز طازجة يومياً',
    desc: 'تصل إليكم مباشرة من أفراننا بأعلى نضارة',
  },
  {
    icon: '🎁',
    title: 'تغليف ملكي فاخر',
    desc: 'علب محكمة الإغلاق تحفظ النكهة والقرمشة',
  },
  {
    icon: '🚚',
    title: 'توصيل سريع ومبرد',
    desc: 'نضمن وصول طلباتكم بحالة مثالية لباب منزلكم',
  },
];

/* ─────────────────────────────────────────────
   Main App
───────────────────────────────────────────── */
export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct]);

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const waBase = 'https://wa.me/966500000000';

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-hallaj-paper text-hallaj-charcoal font-cairo selection:bg-hallaj-gold selection:text-white"
    >

      {/* ══════════════════════════════════════════
          1. STICKY HEADER
      ══════════════════════════════════════════ */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-hallaj-paper/95 backdrop-blur-md shadow-md border-b border-hallaj-gold/20'
            : 'bg-hallaj-paper/95 backdrop-blur-md border-b border-hallaj-gold/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between">
          <a href="#" aria-label="الصفحة الرئيسية">
            <AlHallajLogo size="sm" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-hallaj-charcoal">
            <a href="#products" className="hover:text-hallaj-gold transition-colors">
              قائمة الحلويات
            </a>
            <a href="#story" className="hover:text-hallaj-gold transition-colors">
              قصتنا وحرفيتنا
            </a>
            <a href="#gifting" className="hover:text-hallaj-gold transition-colors">
              الهدايا والمناسبات
            </a>
            <a href="#reviews" className="hover:text-hallaj-gold transition-colors">
              آراء العملاء
            </a>
            <a href="#branches" className="hover:text-hallaj-gold transition-colors">
              فروعنا
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={waBase}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 bg-hallaj-charcoal text-hallaj-paper text-sm font-bold rounded-full hover:bg-hallaj-gold transition-all duration-300 shadow-sm flex items-center gap-2"
            >
              اطلب عبر واتساب
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-hallaj-charcoal hover:text-hallaj-gold"
            aria-label="القائمة"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-hallaj-paper border-b border-hallaj-gold/20 px-4 pt-2 pb-6 space-y-3">
            {[
              ['#products', 'قائمة الحلويات'],
              ['#story',    'قصتنا وحرفيتنا'],
              ['#gifting',  'الهدايا والمناسبات'],
              ['#reviews',  'آراء العملاء'],
              ['#branches', 'فروعنا'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 font-bold text-hallaj-charcoal hover:text-hallaj-gold"
              >
                {label}
              </a>
            ))}
            <a
              href={waBase}
              target="_blank"
              rel="noreferrer"
              className="block text-center py-3 bg-hallaj-gold text-white font-bold rounded-xl mt-4"
            >
              اطلب الآن عبر واتساب
            </a>
          </div>
        )}
      </header>

      {/* ══════════════════════════════════════════
          2. HERO SECTION
      ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">

            {/* Text side */}
            <div className="lg:col-span-6 text-center lg:text-right space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-hallaj-stone border border-hallaj-gold/30 text-hallaj-goldDark text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-hallaj-gold animate-pulse"></span>
                إرث عريق في صناعة الحلويات الشرقية الفاخرة
              </div>

              <h1 className="font-amiri text-4xl sm:text-5xl lg:text-6xl font-bold text-hallaj-charcoal leading-[1.3]">
                مذاق الأصالة الشرقية{' '}
                <br className="hidden sm:block" />
                <span className="text-hallaj-gold">بصياغة ذهبية فاخرة</span>
              </h1>

              <p className="text-hallaj-slate text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                نأخذكم في رحلة من التذوق الرفيع مع تشكيلة{' '}
                <strong className="text-hallaj-charcoal">حلويات الحلاج</strong>{' '}
                المحضرة يدوياً من أنقى أنواع السمن العربي وأجود محاصيل الفستق
                الحلبي، لتكون عنوان ضيافتكم في كل مناسبة.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="#products"
                  className="px-8 py-4 bg-hallaj-gold text-white font-bold rounded-full hover:bg-hallaj-goldDark transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  استكشف التشكيلة الفاخرة
                </a>
                <a
                  href="#gifting"
                  className="px-8 py-4 bg-white border border-hallaj-charcoal/15 text-hallaj-charcoal font-bold rounded-full hover:border-hallaj-gold hover:text-hallaj-gold transition-all duration-300"
                >
                  علب الهدايا والمناسبات
                </a>
              </div>

              {/* Quick stats */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-hallaj-gold/20 max-w-lg mx-auto lg:mx-0">
                <div>
                  <span className="block font-amiri text-2xl sm:text-3xl font-bold text-hallaj-gold">+25</span>
                  <span className="text-xs text-hallaj-slate font-semibold">عاماً من الخبرة</span>
                </div>
                <div>
                  <span className="block font-amiri text-2xl sm:text-3xl font-bold text-hallaj-gold">100%</span>
                  <span className="text-xs text-hallaj-slate font-semibold">سمن ومكسرات طبيعية</span>
                </div>
                <div>
                  <span className="block font-amiri text-2xl sm:text-3xl font-bold text-hallaj-gold">+40</span>
                  <span className="text-xs text-hallaj-slate font-semibold">صنفاً شرقياً فاخراً</span>
                </div>
              </div>
            </div>

            {/* Image side */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
                <img
                  src="/images/baklava-hero.jpg"
                  alt="بقلاوة حلويات الحلاج الفاخرة"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hallaj-charcoal/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 right-6 left-6 flex items-end justify-between text-white">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-hallaj-goldLight font-bold">
                      مختارات الشيف
                    </span>
                    <p className="font-amiri text-2xl font-bold">بقلاوة الفستق الحلبي الملكية</p>
                  </div>
                  <span className="bg-hallaj-gold text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                    تحضير يومي طازج
                  </span>
                </div>
              </div>

              {/* Floating logo card */}
              <div className="hidden sm:flex absolute -bottom-8 -left-6 bg-hallaj-paper p-5 rounded-2xl shadow-xl border border-hallaj-gold/30">
                <AlHallajLogo size="sm" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          3. TRUST BAR
      ══════════════════════════════════════════ */}
      <section className="bg-hallaj-stone border-y border-hallaj-gold/20 py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="text-2xl bg-hallaj-paper w-12 h-12 rounded-xl flex items-center justify-center shadow-sm border border-hallaj-gold/20 shrink-0">
                  {feat.icon}
                </span>
                <div>
                  <h3 className="font-bold text-hallaj-charcoal text-sm sm:text-base">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-hallaj-slate mt-1 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          4. PRODUCTS CATALOG
      ══════════════════════════════════════════ */}
      <section id="products" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-hallaj-gold font-bold text-sm tracking-wider">
              قائمة التذوق
            </span>
            <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-hallaj-charcoal mt-2">
              تشكيلة حلويات الحلاج الفاخرة
            </h2>
            <p className="text-hallaj-slate text-sm mt-3">
              اختر من بين أرقى الأصناف المحضرة بعناية فائقة لتناسب ذائقتكم الرفيعة
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-hallaj-charcoal text-hallaj-goldLight shadow-md'
                    : 'bg-hallaj-stone text-hallaj-slate hover:bg-hallaj-gold/15 hover:text-hallaj-charcoal'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-hallaj-gold/15 hover:border-hallaj-gold shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative h-64 overflow-hidden bg-hallaj-stone cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 right-4 bg-hallaj-charcoal/90 backdrop-blur-sm text-hallaj-goldLight text-xs font-bold px-3.5 py-1.5 rounded-full">
                    {product.tag}
                  </span>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 text-hallaj-charcoal text-xs font-bold px-4 py-2 rounded-full shadow-md">
                      معاينة التفاصيل
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="text-lg font-bold text-hallaj-charcoal group-hover:text-hallaj-gold transition-colors cursor-pointer"
                      >
                        {product.name}
                      </h3>
                      <span className="font-bold text-hallaj-goldDark text-base shrink-0 bg-hallaj-paper px-3 py-1 rounded-lg border border-hallaj-gold/20">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-hallaj-slate text-xs leading-relaxed mt-3">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-hallaj-stone flex items-center justify-between">
                    <span className="text-xs text-hallaj-slate font-medium">
                      {product.weight}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs font-bold text-hallaj-charcoal hover:text-hallaj-gold flex items-center gap-1.5 transition-colors"
                    >
                      <span>التفاصيل والطلب</span>
                      <span>←</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          5. BRAND STORY / CRAFTSMANSHIP
      ══════════════════════════════════════════ */}
      <section id="story" className="py-20 bg-hallaj-stone/70 border-y border-hallaj-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="/images/maamoul-craft.jpg"
                alt="صناعة المعمول اليدوية"
                className="rounded-2xl object-cover h-64 w-full shadow-md mt-8"
                loading="lazy"
              />
              <img
                src="/images/gift-wrap.jpg"
                alt="تغليف حلويات الحلاج"
                className="rounded-2xl object-cover h-64 w-full shadow-md"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-hallaj-gold font-bold text-sm">
                حكاية شغف وإتقان
              </span>
              <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-hallaj-charcoal leading-snug">
                في حلويات الحلاج، نؤمن أن الضيافة فنٌ يُورّث
              </h2>
              <p className="text-hallaj-slate text-sm sm:text-base leading-relaxed">
                بدأت رحلتنا برؤية واضحة: الحفاظ على الأصالة العريقة لصناعة
                الحلويات الشرقية مع الارتقاء بمعايير الجودة والتقديم لتضاهي
                أرقى دور الضيافة العالمية.
              </p>
              <p className="text-hallaj-slate text-sm sm:text-base leading-relaxed">
                كل قطعة تخرج من مطابخنا تخضع لمعايير دقيقة، بدءاً من اختيار
                حبات الفستق الحلبي الخضراء، ومروراً بضبط درجة حرارة السمن
                البلدي، وانتهاءً بالتغليف الذهبي المحفور الذي يميز علامتنا.
              </p>
              <div className="pt-2">
                <blockquote className="p-5 bg-hallaj-paper rounded-xl border-r-4 border-hallaj-gold">
                  <p className="font-amiri text-lg text-hallaj-charcoal italic leading-relaxed">
                    "سر تميزنا يكمن في احترامنا للمكونات الطبيعية وعدم
                    المساومة على جودة الصنعة مهما تغير الزمن."
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6. GIFTING & EVENTS
      ══════════════════════════════════════════ */}
      <section id="gifting" className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-hallaj-charcoal rounded-3xl overflow-hidden shadow-2xl border border-hallaj-gold/40">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-14 space-y-6">
              <span className="inline-block px-4 py-1 rounded-full bg-hallaj-gold/20 text-hallaj-goldLight text-xs font-bold tracking-wider">
                خدمات كبار الشخصيات والشركات
              </span>
              <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-white leading-tight">
                علب إهداء مخصصة وصواني ضيافة للأعراس والمناسبات الرسمية
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                نقدم حلول ضيافة متكاملة تشمل طباعة شعار شركتكم أو أسماء
                العروسين على الشرائط والعلب الفاخرة، مع تنسيق صواني التقديم
                بأسلوب ملكي يبهر ضيوفكم.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={`${waBase}?text=${encodeURIComponent('مرحباً، أرغب بالاستفسار عن طلبات المناسبات والهدايا')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-3.5 bg-hallaj-gold text-white font-bold rounded-full hover:bg-hallaj-goldLight hover:text-hallaj-charcoal transition-colors"
                >
                  تواصل مع قسم المناسبات
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 h-72 lg:h-full">
              <img
                src="/images/tray.jpg"
                alt="صواني ضيافة الحلاج"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          7. TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section id="reviews" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-hallaj-gold font-bold text-sm">ثقة نعتز بها</span>
            <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-hallaj-charcoal mt-2">
              ماذا يقول عملاؤنا عن حلويات الحلاج؟
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-hallaj-gold/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex text-hallaj-gold text-lg mb-4">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <p className="text-hallaj-slate text-sm leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-hallaj-stone">
                  <h4 className="font-bold text-hallaj-charcoal text-sm">{rev.name}</h4>
                  <span className="text-xs text-hallaj-goldDark">{rev.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          8. FOOTER / BRANCHES
      ══════════════════════════════════════════ */}
      <footer
        id="branches"
        className="bg-hallaj-stone border-t border-hallaj-gold/25 pt-16 pb-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-hallaj-charcoal/10">

            {/* Brand column */}
            <div className="md:col-span-1 flex flex-col items-center md:items-start">
              <AlHallajLogo size="sm" />
              <p className="text-hallaj-slate text-xs mt-4 text-center md:text-right leading-relaxed">
                علامة رائدة في صناعة الحلويات الشرقية الفاخرة، نجمع بين عراقة
                الماضي وفخامة الحاضر.
              </p>
            </div>

            {/* Quick links */}
            <div className="text-center md:text-right space-y-3">
              <h4 className="font-bold text-hallaj-charcoal text-base">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-hallaj-slate">
                {[
                  ['#products', 'قائمة الحلويات'],
                  ['#story',    'قصتنا وحرفيتنا'],
                  ['#gifting',  'طلبات المناسبات'],
                  ['#reviews',  'آراء العملاء'],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-hallaj-gold transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Branches */}
            <div className="text-center md:text-right space-y-3">
              <h4 className="font-bold text-hallaj-charcoal text-base">
                فروعنا وساعات العمل
              </h4>
              <p className="text-xs text-hallaj-slate leading-relaxed">
                <strong className="text-hallaj-charcoal">الفرع الرئيسي:</strong>{' '}
                شارع التحلية، حي العليا
                <br />
                يومياً من 9:00 صباحاً حتى 12:00 منتصف الليل
              </p>
              <p className="text-xs text-hallaj-slate leading-relaxed">
                <strong className="text-hallaj-charcoal">فرع النخيل:</strong>{' '}
                طريق الملك فهد
                <br />
                يومياً من 10:00 صباحاً حتى 11:30 مساءً
              </p>
            </div>

            {/* Contact */}
            <div className="text-center md:text-right space-y-3">
              <h4 className="font-bold text-hallaj-charcoal text-base">
                خدمة العملاء والطلبات
              </h4>
              <p className="text-sm font-bold text-hallaj-charcoal" dir="ltr">
                +966 50 000 0000
              </p>
              <p className="text-xs text-hallaj-goldDark font-semibold">
                info@alhallajsweets.com
              </p>
              <div className="pt-2 flex justify-center md:justify-start gap-3">
                {[['IG', '#'], ['X', '#'], ['SC', '#']].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="w-9 h-9 rounded-full bg-hallaj-paper border border-hallaj-gold/30 flex items-center justify-center text-hallaj-charcoal hover:bg-hallaj-gold hover:text-white transition-colors text-xs font-bold"
                    aria-label={label}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className="pt-8 text-center text-xs text-hallaj-slate">
            © {new Date().getFullYear()} حلويات الحلاج (AL HALLAJ SWEETS). جميع الحقوق
            محفوظة.
          </div>
        </div>
      </footer>

      {/* ══════════════════════════════════════════
          FLOATING WHATSAPP BUTTON
      ══════════════════════════════════════════ */}
      <a
        href={waBase}
        target="_blank"
        rel="noreferrer"
        aria-label="اطلب عبر واتساب"
        className="fixed bottom-8 left-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* ══════════════════════════════════════════
          QUICK VIEW MODAL
      ══════════════════════════════════════════ */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
        >
          <div
            className="bg-hallaj-paper rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-hallaj-gold/40 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto bg-hallaj-stone">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-hallaj-goldDark bg-hallaj-gold/15 px-3 py-1 rounded-full">
                      {selectedProduct.tag}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="text-hallaj-slate hover:text-hallaj-charcoal text-xl font-bold leading-none"
                      aria-label="إغلاق"
                    >
                      ✕
                    </button>
                  </div>

                  <h3 className="font-amiri text-2xl font-bold text-hallaj-charcoal mt-3">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-lg font-bold text-hallaj-gold mt-1">
                    {selectedProduct.price}
                  </p>
                  <p className="text-xs text-hallaj-slate leading-relaxed mt-3">
                    {selectedProduct.fullDesc}
                  </p>

                  <div className="mt-4 pt-3 border-t border-hallaj-stone space-y-2 text-xs">
                    <p>
                      <strong className="text-hallaj-charcoal">الوزن / الكمية:</strong>{' '}
                      <span className="text-hallaj-slate">{selectedProduct.weight}</span>
                    </p>
                    <p>
                      <strong className="text-hallaj-charcoal">المكونات:</strong>{' '}
                      <span className="text-hallaj-slate">{selectedProduct.ingredients}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href={`${waBase}?text=${encodeURIComponent(`مرحباً، أرغب بطلب: ${selectedProduct.name} (${selectedProduct.price})`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-center py-3 bg-hallaj-charcoal text-white font-bold text-sm rounded-xl hover:bg-hallaj-gold transition-colors"
                  >
                    اطلب هذا الصنف الآن عبر واتساب
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
