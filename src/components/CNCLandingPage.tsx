import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Star, Menu, X, Phone, Mail, MapPin, Facebook, Instagram, MessageCircle, Play, Award, Users, Clock, Wrench } from 'lucide-react';

const CNCLandingPage = () => {
  const [currentLang, setCurrentLang] = useState('fr');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Translations
  const translations = {
    fr: {
      nav: {
        home: 'Accueil',
        categories: 'Catégories',
        faq: 'FAQ',
        testimonials: 'Témoignages',
        contact: 'Contact',
        quote: 'Demander un devis'
      },
      hero: {
        title: 'Donnez vie à vos idées avec des panneaux personnalisés CNC !',
        subtitle: 'Nous créons vos panneaux personnalisés avec CNC, adaptés à vos besoins publicitaires et décoratifs.',
        cta1: 'Voir nos réalisations',
        cta2: 'Contactez-nous'
      },
      categories: {
        title: 'Nos Services CNC',
        subtitle: 'Des solutions personnalisées pour tous vos besoins',
        items: [
          {
            title: 'Panneaux Publicitaires',
            description: 'Enseignes lumineuses et panneaux d\'affichage sur mesure'
          },
          {
            title: 'Signalétique Magasins',
            description: 'Solutions de signalisation professionnelle pour commerces'
          },
          {
            title: 'Décoration Intérieure',
            description: 'Éléments décoratifs personnalisés pour espaces privés'
          },
          {
            title: 'Logos & Lettrages 3D',
            description: 'Création de logos en relief et lettrages dimensionnels'
          }
        ]
      },
      gallery: {
        title: 'Nos Réalisations',
        subtitle: 'Découvrez quelques-unes de nos créations les plus remarquables'
      },
      stats: {
        projects: 'Projets Réalisés',
        clients: 'Clients Satisfaits',
        experience: 'Années d\'Expérience',
        quality: 'Garantie Qualité'
      },
      faq: {
        title: 'Questions Fréquentes',
        items: [
          {
            q: 'Combien coûte un panneau personnalisé ?',
            a: 'Le prix varie selon les dimensions, le matériau et la complexité du design. Contactez-nous pour un devis gratuit et personnalisé.'
          },
          {
            q: 'Quel est le délai de fabrication ?',
            a: 'Généralement 3-7 jours ouvrables selon la complexité. Pour des commandes urgentes, nous proposons un service express.'
          },
          {
            q: 'Quels matériaux utilisez-vous ?',
            a: 'Nous travaillons avec du bois, PVC, plexiglas, aluminium et matériaux composites de haute qualité.'
          },
          {
            q: 'Puis-je commander en grande quantité ?',
            a: 'Oui, nous acceptons les commandes en gros avec des tarifs préférentiels pour les professionnels.'
          }
        ]
      },
      testimonials: {
        title: 'Ce que disent nos clients',
        items: [
          {
            name: 'Ahmed Benali',
            company: 'Restaurant Al Fassia',
            text: 'Service excellent ! Nos panneaux sont magnifiques et attirent beaucoup de clients.',
            rating: 5
          },
          {
            name: 'Fatima Zahra',
            company: 'Boutique Mode',
            text: 'Qualité exceptionnelle et livraison rapide. Je recommande vivement !',
            rating: 5
          },
          {
            name: 'Omar Tazi',
            company: 'Garage Moderne',
            text: 'Très professionnel, design parfait pour notre enseigne. Merci !',
            rating: 5
          }
        ]
      },
      contact: {
        title: 'Demandez votre devis gratuit',
        subtitle: 'Contactez-nous dès maintenant pour concrétiser votre projet',
        form: {
          name: 'Nom complet',
          email: 'Email',
          phone: 'Téléphone',
          message: 'Décrivez votre projet',
          submit: 'Envoyer la demande'
        }
      },
      footer: {
        description: 'Spécialiste en création de panneaux personnalisés CNC au Maroc.',
        quickLinks: 'Liens rapides',
        contact: 'Contact',
        rights: 'Tous droits réservés'
      }
    },
    ar: {
      nav: {
        home: 'الصفحة الرئيسية',
        categories: 'الفئات',
        faq: 'الأسئلة',
        testimonials: 'آراء العملاء',
        contact: 'اتصل بنا',
        quote: 'اطلب عرض سعر'
      },
      hero: {
        title: 'خلي الفكرة ديالك تبان ف panneau CNC مخصوص ليك !',
        subtitle: 'كنخدمو ليك panneau CNC بـ design ديالك، كيما بغيتي publicitaire ولا décoratif.',
        cta1: 'شوف الخدمات ديالنا',
        cta2: 'اتصل بينا'
      },
      categories: {
        title: 'الخدمات ديالنا CNC',
        subtitle: 'حلول مخصصة لجميع احتياجاتك',
        items: [
          {
            title: 'لوحات إعلانية',
            description: 'لافتات مضيئة ولوحات إعلانية على القياس'
          },
          {
            title: 'لافتات المحلات',
            description: 'حلول الإشارات المهنية للمحلات التجارية'
          },
          {
            title: 'ديكور داخلي',
            description: 'عناصر زخرفية مخصصة للمساحات الخاصة'
          },
          {
            title: 'شعارات وكتابة 3D',
            description: 'إنشاء شعارات بارزة وكتابات ثلاثية الأبعاد'
          }
        ]
      },
      gallery: {
        title: 'أعمالنا',
        subtitle: 'اكتشف بعض من أبرز إبداعاتنا'
      },
      stats: {
        projects: 'مشاريع منجزة',
        clients: 'عملاء راضون',
        experience: 'سنوات خبرة',
        quality: 'ضمان الجودة'
      },
      faq: {
        title: 'الأسئلة المتكررة',
        items: [
          {
            q: 'بشحال كيكون ثمن البانو المخصص؟',
            a: 'الثمن كيختلف حسب الحجم والمادة وتعقيد التصميم. اتصل بينا باش نعطيوك devis مجاني.'
          },
          {
            q: 'شحال كيتطلب من الوقت باش يكون جاهز؟',
            a: 'عادة من 3 إلى 7 أيام عمل حسب التعقيد. للطلبات العاجلة، عندنا خدمة سريعة.'
          },
          {
            q: 'أشنو هي المواد اللي كتخدمو بيها؟',
            a: 'كنخدمو بالخشب، البلاستيك، البليكسيجلاس، والألمنيوم بجودة عالية.'
          },
          {
            q: 'واش ممكن نطلب كمية كبيرة؟',
            a: 'أيوا، كنقبلو الطلبات الكبيرة مع أسعار خاصة للمهنيين.'
          }
        ]
      },
      testimonials: {
        title: 'آراء عملائنا',
        items: [
          {
            name: 'أحمد بن علي',
            company: 'مطعم الفاسية',
            text: 'خدمة ممتازة! البانوات ديالنا زوينين بزاف وكيجبدو العملاء.',
            rating: 5
          },
          {
            name: 'فاطمة الزهراء',
            company: 'بوتيك الموضة',
            text: 'جودة استثنائية وتسليم سريع. كنوصي بيهم بزاف!',
            rating: 5
          },
          {
            name: 'عمر التازي',
            company: 'الكراج الحديث',
            text: 'مهنيين بزاف، التصميم مزيان للافتة ديالنا. بارك الله فيكم!',
            rating: 5
          }
        ]
      },
      contact: {
        title: 'اطلب عرض السعر المجاني',
        subtitle: 'اتصل بنا دابا باش نحققو المشروع ديالك',
        form: {
          name: 'الاسم الكامل',
          email: 'البريد الإلكتروني',
          phone: 'الهاتف',
          message: 'وصف المشروع',
          submit: 'أرسل الطلب'
        }
      },
      footer: {
        description: 'متخصصون في إنشاء لوحات مخصصة CNC في المغرب.',
        quickLinks: 'روابط سريعة',
        contact: 'اتصل بنا',
        rights: 'جميع الحقوق محفوظة'
      }
    }
  };

  const t  = translations[currentLang];

  // Gallery images with realistic CNC examples
  const galleryImages = [
    {
      id: 1,
      title: 'Enseigne Lumineuse Restaurant',
      category: 'commercial',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23ff6b6b"/><text x="200" y="150" text-anchor="middle" fill="white" font-size="24" font-weight="bold">RESTAURANT</text><text x="200" y="180" text-anchor="middle" fill="%23ffe66d" font-size="18">AL FASSIA</text><circle cx="50" cy="50" r="20" fill="%23ffe66d" opacity="0.8"/><circle cx="350" cy="50" r="20" fill="%23ffe66d" opacity="0.8"/><circle cx="50" cy="250" r="20" fill="%23ffe66d" opacity="0.8"/><circle cx="350" cy="250" r="20" fill="%23ffe66d" opacity="0.8"/></svg>'
    },
    {
      id: 2,
      title: 'Logo 3D Entreprise Tech',
      category: 'logo',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="metallic" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23c0c0c0;stop-opacity:1" /><stop offset="50%" style="stop-color:%23ffffff;stop-opacity:1" /><stop offset="100%" style="stop-color:%23808080;stop-opacity:1" /></linearGradient></defs><rect width="400" height="300" fill="%23f8f9fa"/><polygon points="120,80 280,80 290,70 300,80 300,220 290,230 280,220 120,220 110,230 100,220 100,80 110,70" fill="url(%23metallic)" stroke="%23333" stroke-width="2"/><text x="200" y="160" text-anchor="middle" fill="%232c5aa0" font-size="32" font-weight="bold">TECH</text><text x="200" y="190" text-anchor="middle" fill="%234a90a4" font-size="16">SOLUTIONS</text></svg>'
    },
    {
      id: 3,
      title: 'Panneau Décoratif Moderne',
      category: 'decoration',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23a8e6cf"/><rect x="50" y="50" width="300" height="200" fill="%23ffffff" stroke="%234ecdc4" stroke-width="3" rx="20"/><circle cx="120" cy="120" r="25" fill="%23ff8b94" opacity="0.7"/><circle cx="200" cy="100" r="30" fill="%23ffd3a5" opacity="0.7"/><circle cx="280" cy="140" r="20" fill="%23fd9644" opacity="0.7"/><path d="M 80 200 Q 200 160 320 200" stroke="%234ecdc4" stroke-width="4" fill="none"/><text x="200" y="230" text-anchor="middle" fill="%23555" font-size="14">DÉCORATION MODERNE</text></svg>'
    },
    {
      id: 4,
      title: 'Signalétique Pharmacie',
      category: 'signage',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2300b894"/><rect x="75" y="75" width="250" height="150" fill="%23ffffff" rx="15"/><rect x="185" y="110" width="30" height="80" fill="%2300b894"/><rect x="160" y="135" width="80" height="30" fill="%2300b894"/><text x="200" y="220" text-anchor="middle" fill="%2300b894" font-size="18" font-weight="bold">PHARMACIE</text><text x="200" y="240" text-anchor="middle" fill="%2300b894" font-size="12">24H/24</text></svg>'
    },
    {
      id: 5,
      title: 'Enseigne Café Artisanal',
      category: 'commercial',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%236c5ce7"/><rect x="60" y="60" width="280" height="180" fill="%23a29bfe" rx="20"/><circle cx="140" cy="120" r="30" fill="%23fd79a8" opacity="0.9"/><circle cx="260" cy="120" r="30" fill="%23fdcb6e" opacity="0.9"/><rect x="120" y="140" width="40" height="8" fill="%23ffffff" rx="4"/><rect x="240" y="140" width="40" height="8" fill="%23ffffff" rx="4"/><path d="M 200 160 Q 180 180 160 200 Q 200 180 240 200 Q 220 180 200 160" fill="%23ffffff"/><text x="200" y="230" text-anchor="middle" fill="%23ffffff" font-size="20" font-weight="bold">CAFÉ ATLAS</text></svg>'
    },
    {
      id: 6,
      title: 'Logo 3D Boutique Mode',
      category: 'logo',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23ff7675"/><ellipse cx="200" cy="150" rx="120" ry="80" fill="%23ffffff" opacity="0.9"/><path d="M 140 120 Q 200 100 260 120 Q 240 160 200 170 Q 160 160 140 120" fill="%23e17055"/><circle cx="170" cy="140" r="8" fill="%23d63031"/><circle cx="230" cy="140" r="8" fill="%23d63031"/><text x="200" y="200" text-anchor="middle" fill="%23ffffff" font-size="22" font-weight="bold">ELEGANCE</text><text x="200" y="220" text-anchor="middle" fill="%23ffffff" font-size="14">BOUTIQUE</text></svg>'
    },
    {
      id: 7,
      title: 'Panneau Direction Hôtel',
      category: 'signage',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2374b9ff"/><rect x="50" y="100" width="300" height="100" fill="%23ffffff" rx="10"/><polygon points="330,140 370,150 330,160" fill="%230984e3"/><text x="200" y="130" text-anchor="middle" fill="%230984e3" font-size="16" font-weight="bold">HÔTEL ROYAL</text><text x="200" y="150" text-anchor="middle" fill="%230984e3" font-size="14">RÉCEPTION</text><text x="200" y="170" text-anchor="middle" fill="%230984e3" font-size="12">200m →</text></svg>'
    },
    {
      id: 8,
      title: 'Décoration Murale Abstraite',
      category: 'decoration',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f8f9fa"/><circle cx="100" cy="80" r="40" fill="%23fd79a8" opacity="0.8"/><circle cx="300" cy="100" r="50" fill="%23fdcb6e" opacity="0.8"/><circle cx="150" cy="200" r="35" fill="%236c5ce7" opacity="0.8"/><circle cx="280" cy="220" r="45" fill="%2300b894" opacity="0.8"/><path d="M 60 150 Q 200 100 340 180" stroke="%23ddd" stroke-width="3" fill="none"/><path d="M 80 250 Q 200 200 320 120" stroke="%23ddd" stroke-width="3" fill="none"/></svg>'
    }
  ];

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === t.testimonials.items.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [t.testimonials.items.length]);

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white" dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-900">CNC Pro</h1>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-900 transition-colors">
                  {t.nav.home}
                </button>
                <button onClick={() => scrollToSection('categories')} className="text-gray-700 hover:text-blue-900 transition-colors">
                  {t.nav.categories}
                </button>
                <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-blue-900 transition-colors">
                  {t.nav.faq}
                </button>
                <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-blue-900 transition-colors">
                  {t.nav.testimonials}
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 transition-colors">
                  {t.nav.contact}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setCurrentLang('fr')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    currentLang === 'fr' ? 'bg-blue-900 text-white' : 'text-gray-600 hover:text-blue-900'
                  }`}
                >
                  FR
                </button>
                <button
                  onClick={() => setCurrentLang('ar')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    currentLang === 'ar' ? 'bg-blue-900 text-white' : 'text-gray-600 hover:text-blue-900'
                  }`}
                >
                  AR
                </button>
              </div>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-800 hover:to-blue-600 transition-all transform hover:scale-105"
              >
                {t.nav.quote}
              </button>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-gray-700 hover:text-blue-900"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900">
                {t.nav.home}
              </button>
              <button onClick={() => scrollToSection('categories')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900">
                {t.nav.categories}
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900">
                {t.nav.faq}
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900">
                {t.nav.testimonials}
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900">
                {t.nav.contact}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Play size={20} />
                  {t.hero.cta1}
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all transform hover:scale-105"
                >
                  {t.hero.cta2}
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-white rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Wrench className="text-blue-900" size={48} />
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-900">CNC</div>
                      <div className="text-gray-600">Machine</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-900 h-full w-3/4 rounded-full"></div>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full w-1/2 rounded-full"></div>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full w-5/6 rounded-full"></div>
                    </div>
                  </div>
                  <div className="text-center text-gray-600 font-medium">Precision • Quality • Innovation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-900 text-white rounded-full mx-auto mb-4">
                <Award size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-900 mb-2">500+</div>
              <div className="text-gray-600">{t.stats.projects}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-amber-500 text-white rounded-full mx-auto mb-4">
                <Users size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-900 mb-2">200+</div>
              <div className="text-gray-600">{t.stats.clients}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full mx-auto mb-4">
                <Clock size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-900 mb-2">5+</div>
              <div className="text-gray-600">{t.stats.experience}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-purple-500 text-white rounded-full mx-auto mb-4">
                <Star size={32} />
              </div>
              <div className="text-3xl font-bold text-blue-900 mb-2">100%</div>
              <div className="text-gray-600">{t.stats.quality}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.categories.title}</h2>
            <p className="text-xl text-gray-600">{t.categories.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.categories.items.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500 transition-colors">
                    <Wrench className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.gallery.title}</h2>
            <p className="text-xl text-gray-600">{t.gallery.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                    <span className="text-sm bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.faq.title}</h2>
          </div>
          
          <div className="space-y-6">
            {t.faq.items.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900">{item.q}</span>
                  {expandedFaq === index ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </button>
                {expandedFaq === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-900 to-blue-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{t.testimonials.title}</h2>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${
                        i < t.testimonials.items[currentTestimonial].rating
                          ? 'text-amber-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-lg text-gray-600 mb-6 italic">
                  "{t.testimonials.items[currentTestimonial].text}"
                </p>
                <div>
                  <h4 className="font-bold text-gray-900">
                    {t.testimonials.items[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600">
                    {t.testimonials.items[currentTestimonial].company}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {t.testimonials.items.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-white' : 'bg-blue-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.contact.title}</h2>
            <p className="text-xl text-gray-600">{t.contact.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-colors"
                    placeholder={t.contact.form.name}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-colors"
                    placeholder={t.contact.form.email}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.phone}
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-colors"
                    placeholder={t.contact.form.phone}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-colors resize-none"
                    placeholder={t.contact.form.message}
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white py-4 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-600 transition-all transform hover:scale-105"
                >
                  {t.contact.form.submit}
                </button>
              </form>
            </div>
            
            {/* Contact Info & Map */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contactez-nous</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center">
                      <Phone className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">+212 612 441 246</p>
                      <p className="text-gray-600">Disponible 24h/7j</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                      <Mail className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">miriyassine123@gmail.com</p>
                      <p className="text-gray-600">Réponse rapide garantie</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <MapPin className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Casablanca, Maroc</p>
                      <p className="text-gray-600">Zone industrielle Aïn Sebaa</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white text-center shadow-lg">
                <MessageCircle className="mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold mb-4">Contact WhatsApp</h3>
                <p className="mb-6">Discutez directement avec notre équipe</p>
                <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  <a href="https://wa.me/212612441246" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <MessageCircle size={20} />
                    Ouvrir WhatsApp
                  </a>
                </button>
              </div>
              
              {/* Mock Map */}
              <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 text-blue-900" size={48} />
                  <p className="text-gray-600 font-medium">Localisation de l'atelier</p>
                  <p className="text-sm text-gray-500">Zone industrielle Aïn Sebaa, Casablanca</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">CNC Pro</h3>
              <p className="text-gray-400 mb-6 max-w-md">
                {t.footer.description}
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t.footer.quickLinks}</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-gray-400 hover:text-white transition-colors">
                  {t.nav.home}
                </button>
                <button onClick={() => scrollToSection('categories')} className="block text-gray-400 hover:text-white transition-colors">
                  {t.nav.categories}
                </button>
                <button onClick={() => scrollToSection('faq')} className="block text-gray-400 hover:text-white transition-colors">
                  {t.nav.faq}
                </button>
                <button onClick={() => scrollToSection('testimonials')} className="block text-gray-400 hover:text-white transition-colors">
                  {t.nav.testimonials}
                </button>
              </div>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t.footer.contact}</h4>
              <div className="space-y-2 text-gray-400">
                <p>+212 612 441 246</p>
                <p>miriyassine123@gmail.com</p>
                <p>Casablanca, Maroc</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CNC Pro. {t.footer.rights}.</p>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-16 h-16 bg-green-500 rounded-full shadow-2xl flex items-center justify-center hover:bg-green-600 transition-all transform hover:scale-110 animate-pulse">
          <MessageCircle className="text-white" size={28} />
        </button>
      </div>
    </div>
  );
};

export default CNCLandingPage;