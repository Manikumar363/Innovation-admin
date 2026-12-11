import { API_BASE } from '../config/api';
import { toast } from 'react-toastify';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface Founder {
  name: BilingualText;
  description: BilingualText;
  image?: string;
}

export interface HeroSection {
  mainTitle: BilingualText;
  headingTag: BilingualText;
  description: BilingualText;
  founder: Founder;
}

export interface TrustedBrand {
  name: string;
  logoUrl: string;
  websiteUrl?: string;
}

export interface SectorItem {
  id?: string;
  title: BilingualText;
  description: BilingualText;
  icon?: string;
}

export interface AboutSectorsSection {
  image?: string;
  title: BilingualText;
  description: BilingualText;
  location: BilingualText;
  sectors: SectorItem[];
}

// Section 4: Specialized Companies
export interface CompanyItem {
  id?: string;
  name: BilingualText;
  description: BilingualText;
  logoUrl: string;
  websiteUrl?: string;
  color?: string;
}

export interface CompaniesSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  companies: CompanyItem[];
}

// Section 5: Purpose, Vision & Mission
export interface PurposeTag {
  id?: string;
  title: BilingualText;
  description: BilingualText;
}

export interface PurposeSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image?: string;
  tags: PurposeTag[];
}

// Section 4 (above CTA Banner): Key Figures
export interface KeyFigureItem {
  id?: string;
  figure: number;
  label: BilingualText;
}

export interface KeyFiguresSection {
  tagline: BilingualText;
  title: BilingualText;
  description?: BilingualText;
  figures: KeyFigureItem[];
  isActive?: boolean;
}

export interface CmsKeyFiguresData extends KeyFiguresSection {
  _id?: string;
  updatedAt?: string;
}

export const initialCmsKeyFiguresData: CmsKeyFiguresData = {
  tagline: {
    en: 'KEY FIGURES',
    ar: 'أرقام رئيسية',
  },
  title: {
    en: 'Key Figures',
    ar: 'الأرقام الرئيسية',
  },
  description: {
    en: 'Measurable milestones across healthcare, infrastructure, and global supply partnerships.',
    ar: 'إنجازات ملموسة عبر قطاعات الرعاية الصحية والبنية التحتية وشراكات التوريد العالمية.',
  },
  figures: [
    {
      id: 'kf-1',
      figure: 13,
      label: {
        en: 'Business sectors',
        ar: 'قطاعات أعمال',
      },
    },
    {
      id: 'kf-2',
      figure: 149,
      label: {
        en: 'Global equipment suppliers (FDA / CE / ISO)',
        ar: 'موردو المعدات العالميون (FDA / CE / ISO)',
      },
    },
    {
      id: 'kf-3',
      figure: 37,
      label: {
        en: 'Buildings delivered in Baghdad and the governorates',
        ar: 'مبانٍ تم تسليمها في بغداد والمحافظات',
      },
    },
    {
      id: 'kf-4',
      figure: 10,
      label: {
        en: 'Hospitals fully equipped (7 × 100-bed and 3 × 600-bed)',
        ar: 'مستشفيات مجهزة بالكامل (7 × 100 سرير و 3 × 600 سرير)',
      },
    },
  ],
  isActive: true,
};

// Section 6: CTA Banner
export interface BannerSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl?: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl?: string;
}

// Centralized Call-To-Action Banner Interface
export interface CmsCtaBannerData {
  _id?: string;
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
  isActive?: boolean;
  updatedAt?: string;
}

export const initialCmsCtaBannerData: CmsCtaBannerData = {
  tagline: {
    en: "LET'S WORK TOGETHER",
    ar: 'لنعمل معاً',
  },
  title: {
    en: "Let's Build Something That Moves Business Forward.",
    ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
  },
  description: {
    en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
    ar: 'هل تبحث عن منتجات طبية، أو معدات، أو حلول صيدلانية، أو خدمات أعمال؟ فريقنا مستعد لمساعدتك في العثور على ما تحتاجه.',
  },
  primaryButtonText: {
    en: 'Get a Quote',
    ar: 'احصل على عرض سعر',
  },
  primaryButtonUrl: '/quotes',
  secondaryButtonText: {
    en: 'Contact Us',
    ar: 'اتصل بنا',
  },
  secondaryButtonUrl: '/contact',
  isActive: true,
};

// ==================== CENTRALIZED BRAND LOGOS INTERFACES ====================
export interface CentralBrandItem {
  id: string;
  name: BilingualText;
  logoUrl: string;
  websiteUrl?: string;
  order?: number;
}

export interface CmsBrandsData {
  _id?: string;
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  brands: CentralBrandItem[];
  isActive?: boolean;
  updatedAt?: string;
}

export const initialCmsBrandsData: CmsBrandsData = {
  tagline: {
    en: 'TRUSTED BRANDS & PARTNERS',
    ar: 'العلامات التجارية الموثوقة والشركاء',
  },
  title: {
    en: 'Trusted Brands & Partners',
    ar: 'العلامات التجارية والشركاء الموثوقون',
  },
  description: {
    en: 'Partner and investor logos displayed in the trusted brands slider',
    ar: 'شعارات الشركاء والمستثمرين المعروضة في شريط العلامات التجارية الموثوقة',
  },
  brands: [
    {
      id: 'brand-1',
      name: { en: 'Aramco Ventures', ar: 'أرامكو فنتشرز' },
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://aramcoventures.com',
      order: 1,
    },
    {
      id: 'brand-2',
      name: { en: 'NEOM Tech', ar: 'نيوم تك' },
      logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://neom.com',
      order: 2,
    },
    {
      id: 'brand-3',
      name: { en: 'SABIC Horizon', ar: 'سابك هورايزون' },
      logoUrl: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://sabic.com',
      order: 3,
    },
    {
      id: 'brand-4',
      name: { en: 'Global Innovation Hub', ar: 'مركز الابتكار العالمي' },
      logoUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://example.com',
      order: 4,
    },
  ],
  isActive: true,
};

// ==================== CMS CERTIFICATES INTERFACES ====================
export interface CertificateItem {
  id: string;
  certificate: BilingualText;
  holder: BilingualText;
  number: string;
  scope: BilingualText;
  issued: BilingualText;
  expires: BilingualText;
  imageUrl: string;
  pdfUrl: string;
  order?: number;
  isActive?: boolean;
}

export interface CmsCertificatesData {
  _id?: string;
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  certificates: CertificateItem[];
  isActive?: boolean;
  updatedAt?: string;
}

export const initialCmsCertificatesData: CmsCertificatesData = {
  tagline: {
    en: 'ACCREDITATIONS & CERTIFICATIONS',
    ar: 'الاعتمادات والشهادات',
  },
  title: {
    en: 'Our Certificates',
    ar: 'شهاداتنا',
  },
  description: {
    en: 'International quality management certifications and regulatory accreditations.',
    ar: 'شهادات إدارة الجودة الدولية والاعتمادات التنظيمية.',
  },
  certificates: [
    {
      id: 'cert-1',
      certificate: {
        en: 'ISO 9001:2015 Quality Management Systems',
        ar: 'شهادة ISO 9001:2015 لأنظمة إدارة الجودة',
      },
      holder: {
        en: 'Projects Innovator Company Ltd.',
        ar: 'شركة مبتكر المشاريع المحدودة',
      },
      number: 'QMS 4232-25',
      scope: {
        en: 'General trade; trade in medical and laboratory equipment and supplies; commercial agencies; industrial, agricultural and real estate investments; general contracting; hospital management and administrative services (IAF Code 35)',
        ar: 'التجارة العامة؛ تجارة الأجهزة والمستلزمات الطبية والمختبرية؛ الوكالات التجارية؛ الاستثمارات الصناعية والزراعية والعقارية؛ المقاولات العامة؛ إدارة المستشفيات والخدمات الإدارية (IAF Code 35)',
      },
      issued: {
        en: '7 Dec 2025',
        ar: '7 ديسمبر 2025',
      },
      expires: {
        en: '6 Dec 2028',
        ar: '6 ديسمبر 2028',
      },
      imageUrl: '',
      pdfUrl: '',
      order: 1,
      isActive: true,
    },
  ],
  isActive: true,
};

// ==================== CMS OUR COMPANIES INTERFACES ====================
export interface OurCompanyItem {
  id?: string;
  name: BilingualText;
  description: BilingualText;
  logoUrl: string;
  websiteUrl: string;
  color?: string;
  order?: number;
  isActive?: boolean;
}

export interface CmsOurCompaniesData {
  _id?: string;
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  companies: OurCompanyItem[];
  isActive?: boolean;
  updatedAt?: string;
}

export const initialCmsOurCompaniesData: CmsOurCompaniesData = {
  tagline: {
    en: 'SPECIALIZED COMPANIES & DIVISIONS',
    ar: 'الشركات والأقسام المتخصصة',
  },
  title: {
    en: 'Our Companies',
    ar: 'شركاتنا',
  },
  description: {
    en: 'A diversified ecosystem of specialized entities driving excellence across infrastructure, medical technology, and trading.',
    ar: 'منظومة متنوعة من الكيانات المتخصصة التي تقود التميز في البنية التحتية والتكنولوجيا الطبية والتجارة.',
  },
  companies: [
    {
      id: 'company-1',
      name: {
        en: 'Projects Innovator',
        ar: 'مبتكر المشاريع',
      },
      description: {
        en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
        ar: 'تقديم حلول البناء والبنية التحتية المبتكرة التي تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
      },
      logoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156f?auto=format&fit=crop&w=300&q=80',
      websiteUrl: '/projects-innovator',
      color: 'red',
      order: 1,
      isActive: true,
    },
    {
      id: 'company-2',
      name: {
        en: 'Attractive',
        ar: 'أتراكتيف',
      },
      description: {
        en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
        ar: 'مجموعة أعمال متنوعة تقود التميز في قطاعات الرعاية الصحية والبناء والتجارة والاستثمار.',
      },
      logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
      websiteUrl: '/attractive',
      color: 'blue',
      order: 2,
      isActive: true,
    },
    {
      id: 'company-3',
      name: {
        en: 'Medics Innovator',
        ar: 'ميديكس إنوفيتور',
      },
      description: {
        en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
        ar: 'الارتقاء بالرعاية الصحية من خلال الحلول الطبية الموثوقة والمنتجات الصحية عالية الجودة والالتزام بتحسين نتائج المرضى.',
      },
      logoUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80',
      websiteUrl: '/medics-innovator',
      color: 'blue',
      order: 3,
      isActive: true,
    },
  ],
  isActive: true,
};

// ==================== CMS FOUNDER SECTION INTERFACES ====================
export interface FounderCompanyItem {
  id: string;
  numberBadge: string;
  name: BilingualText;
  description: BilingualText;
  linkUrl?: string;
  order?: number;
  isActive?: boolean;
}

export interface FounderBiographyPoint {
  id?: string;
  en: string;
  ar: string;
}

export interface CmsFounderData {
  _id?: string;
  founderProfile: {
    image: string;
    role: BilingualText;
    name: BilingualText;
    subtitle: BilingualText;
  };
  biographySection?: {
    title: BilingualText;
    points: FounderBiographyPoint[];
  };
  messageSection: {
    eyebrow: BilingualText;
    heading: BilingualText;
    greeting: BilingualText;
    introParagraphs: BilingualText[];
    companiesHeading: BilingualText;
    companies: FounderCompanyItem[];
    closingParagraphs: BilingualText[];
    signOff: BilingualText;
    signatureName: BilingualText;
  };
  showcaseSection: {
    image: string;
    label: BilingualText;
    title: BilingualText;
    commitmentCard: {
      label: BilingualText;
      title: BilingualText;
      description: BilingualText;
      linkUrl?: string;
    };
    bottomTagline: BilingualText;
  };
  isActive?: boolean;
  updatedAt?: string;
}

export const initialCmsFounderData: CmsFounderData = {
  founderProfile: {
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    role: {
      en: 'FOUNDER & CEO',
      ar: 'المؤسس والرئيس التنفيذي',
    },
    name: {
      en: 'Dr. Ahmed Dhahir',
      ar: 'د. أحمد ظاهر',
    },
    subtitle: {
      en: 'A message from our founder',
      ar: 'رسالة من مؤسسنا',
    },
  },
  biographySection: {
    title: {
      en: 'Founder biography (short)',
      ar: 'السيرة الذاتية للمؤسس (مختصرة)',
    },
    points: [
      {
        id: 'bio-pt-1',
        en: 'Businessman and expert',
        ar: 'رجل أعمال وخبير',
      },
      {
        id: 'bio-pt-2',
        en: 'Bachelor of Science in Mathematics, University of Baghdad, graduating among the top students in 2006',
        ar: 'بكالوريوس علوم في الرياضيات، جامعة بغداد، متخرج ضمن الطلبة الأوائل عام 2006',
      },
      {
        id: 'bio-pt-3',
        en: 'Professional Doctorate in Insurance and Medical and Professional Malpractice',
        ar: 'دكتوراه مهنية في التأمين والأخطاء الطبية والمهنية',
      },
    ],
  },
  messageSection: {
    eyebrow: {
      en: 'A MESSAGE FROM OUR FOUNDER',
      ar: 'رسالة من مؤسسنا',
    },
    heading: {
      en: 'Building a Vision for Lasting Impact',
      ar: 'بناء رؤية ذات أثر مستدام',
    },
    greeting: {
      en: 'Welcome to Mubtaker Group.',
      ar: 'مرحباً بكم في مجموعة مبتكر.',
    },
    introParagraphs: [
      {
        en: 'Our journey is built on a clear vision: to create meaningful opportunities through innovation, trusted relationships, and responsible business practices.',
        ar: 'تأسست رحلتنا على رؤية واضحة: خلق فرص هادفة من خلال الابتكار، والعلاقات الموثوقة، والممارسات التجارية المسؤولة.',
      },
      {
        en: 'We believe sustainable success comes from understanding the needs of our partners, investing in promising opportunities, and delivering value that lasts.',
        ar: 'نؤمن بأن النجاح المستدام ينبع من فهم احتياجات شركائنا، والاستثمار في الفرص الواعدة، وتقديم قيمة تدوم طويلاً.',
      },
    ],
    companiesHeading: {
      en: 'OUR GROUP OF COMPANIES',
      ar: 'مجموعة شركاتنا',
    },
    companies: [
      {
        id: 'founder-comp-1',
        numberBadge: '01',
        name: {
          en: 'Projects Innovator',
          ar: 'مبتكر المشاريع',
        },
        description: {
          en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
          ar: 'تقديم حلول البناء والبنية التحتية المبتكرة التي تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
        },
        linkUrl: '/projects-innovator',
        order: 1,
        isActive: true,
      },
      {
        id: 'founder-comp-2',
        numberBadge: '02',
        name: {
          en: 'Attractive',
          ar: 'أتراكتيف',
        },
        description: {
          en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
          ar: 'مجموعة أعمال متنوعة تقود التميز في قطاعات الرعاية الصحية والبناء والتجارة والاستثمار.',
        },
        linkUrl: '/attractive',
        order: 2,
        isActive: true,
      },
      {
        id: 'founder-comp-3',
        numberBadge: '03',
        name: {
          en: 'Medics Innovator',
          ar: 'ميديكس إنوفيتور',
        },
        description: {
          en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
          ar: 'الارتقاء بالرعاية الصحية من خلال الحلول الطبية الموثوقة والمنتجات الصحية عالية الجودة والالتزام بتحسين نتائج المرضى.',
        },
        linkUrl: '/medics-innovator',
        order: 3,
        isActive: true,
      },
    ],
    closingParagraphs: [
      {
        en: 'Each company within our group contributes specialized expertise while sharing our commitment to quality, collaboration, and continuous improvement.',
        ar: 'تساهم كل شركة ضمن مجموعتنا بخبراتها المتخصصة مع التزام مشترك بالجودة والتعاون والتحسين المستمر.',
      },
      {
        en: 'As we continue to grow, our focus remains on building trusted partnerships, exploring new opportunities, and contributing positively to the communities we serve.',
        ar: 'مع استمرار نمونا، يظل تركيزنا منصباً على بناء شراكات موثوقة، واستكشاف فرص جديدة، والمساهمة بإيجابية في المجتمعات التي نخدمها.',
      },
    ],
    signOff: {
      en: 'Thank you for being part of our journey.',
      ar: 'شكراً لكونكم جزءاً من رحلتنا.',
    },
    signatureName: {
      en: 'Dr. Ahmed Dhahir',
      ar: 'د. أحمد ظاهر',
    },
  },
  showcaseSection: {
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    label: {
      en: 'LEADERSHIP',
      ar: 'القيادة',
    },
    title: {
      en: 'A Vision Built on Trust',
      ar: 'رؤية مبنية على الثقة',
    },
    commitmentCard: {
      label: {
        en: 'Our Commitment',
        ar: 'التزامنا',
      },
      title: {
        en: 'Long-Term Value',
        ar: 'قيمة طويلة الأمد',
      },
      description: {
        en: 'Building lasting partnerships through integrity, innovation, and shared success.',
        ar: 'بناء شراكات دائمة من خلال النزاهة والابتكار والنجاح المشترك.',
      },
      linkUrl: '/about',
    },
    bottomTagline: {
      en: 'Together, we build opportunities for a better future.',
      ar: 'معاً، نبني فرصاً لمستقبل أفضل.',
    },
  },
  isActive: true,
};

// ==================== PARENT COMPANY INTERFACES ====================
export interface CmsParentCompanyData {
  _id?: string;
  websiteName: BilingualText;
  logo: string;
  image: string;
  shortDescription: BilingualText;
  isActive: boolean;
  updatedAt?: string;
  createdAt?: string;
}

export const initialCmsParentCompanyData: CmsParentCompanyData = {
  websiteName: {
    en: 'Al Mobtaker Group',
    ar: 'مجموعة المبتكر',
  },
  logo: '',
  image: '',
  shortDescription: {
    en: 'The parent holding company overseeing specialized divisions across medical supply, pharmaceuticals, and strategic infrastructure.',
    ar: 'الشركة الأم القابضة التي تشرف على الأقسام المتخصصة في الإمدادات الطبية والمستحضرات الصيدلانية والبنية التحتية الاستراتيجية.',
  },
  isActive: true,
};

// ==================== SERVICE PAGES INTERFACES (REUSABLE COMMON LAYOUT) ====================
export interface KeyFeatureItem {
  id?: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
}

export interface WhyChooseItem {
  id?: string;
  icon?: string;
  text: BilingualText;
}

export interface ServicePageData {
  _id?: string;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  icon: string;
  order: number;
  isActive: boolean;
  overview: {
    badge: BilingualText;
    heading: BilingualText;
    paragraphs: BilingualText[];
    keyFeaturesTitle: BilingualText;
    keyFeatures: KeyFeatureItem[];
  };
  whyChoose: {
    badge: BilingualText;
    heading: BilingualText;
    items: WhyChooseItem[];
  };
  ctaBanner: {
    heading: BilingualText;
    description: BilingualText;
    buttonText?: BilingualText;
    buttonLink?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export const defaultServicePagesData: ServicePageData[] = [
  // 1. Medical & Laboratory Equipment (Exact match to reference UI image)
  {
    slug: 'medical-laboratory-equipment',
    title: {
      en: 'Medical & Laboratory Equipment',
      ar: 'المعدات الطبية والمخبرية',
    },
    subtitle: {
      en: 'Comprehensive medical device solutions and laboratory testing equipment.',
      ar: 'حلول شاملة للأجهزة الطبية ومعدات الفحص والاختبارات المخبرية.',
    },
    icon: 'Microscope',
    order: 1,
    isActive: true,
    overview: {
      badge: {
        en: 'MEDICAL EQUIPMENT SOLUTIONS',
        ar: 'حلول المعدات الطبية',
      },
      heading: {
        en: 'Advanced Equipment for Better Healthcare Outcomes',
        ar: 'معدات متقدمة لتحقيق أفضل النتائج الصحية',
      },
      paragraphs: [
        {
          en: 'We provide a range of medical and laboratory equipment designed to support healthcare professionals, diagnostic centers, hospitals, and research facilities.',
          ar: 'نقدم مجموعة متكاملة من المعدات الطبية والمخبرية المصممة لدعم المتخصصين في الرعاية الصحية ومراكز التشخيص والمستشفيات ومرافق الأبحاث.',
        },
        {
          en: 'Our portfolio includes diagnostic instruments, laboratory analyzers, medical devices, and essential equipment for clinical and research environments. These solutions help healthcare facilities support accurate testing and efficient daily operations.',
          ar: 'تشمل محفظتنا أدوات التشخيص والمحللات المخبرية والأجهزة الطبية والمعدات الأساسية للبيئات السريرية والبحثية، مما يساعد المنشآت على الفحوصات الدقيقة والعمليات اليومية الفعالة.',
        },
        {
          en: 'We focus on equipment reliability, practical functionality, and suitability for different healthcare environments. Our goal is to help organizations identify solutions that align with their operational requirements.',
          ar: 'نركز على موثوقية المعدات والوظائف العملية والملاءمة لمختلف البيئات الصحية. هدفنا هو مساعدة المنظمات في اختيار الحلول التي تتوافق تماماً مع متطلباتها التشغيلية.',
        },
      ],
      keyFeaturesTitle: {
        en: 'Key Features',
        ar: 'الميزات الرئيسية',
      },
      keyFeatures: [
        {
          id: 'feat-1',
          icon: 'Crosshair',
          title: {
            en: 'Diagnostic Precision',
            ar: 'دقة التشخيص الفائقة',
          },
          description: {
            en: 'Equipment designed to support consistent testing and reliable diagnostic workflows.',
            ar: 'معدات مصممة لدعم الفحوصات المتسقة وسير عمل التشخيص فائق الدقة والموثوقية.',
          },
        },
        {
          id: 'feat-2',
          icon: 'Cpu',
          title: {
            en: 'Modern Technology',
            ar: 'أحدث التقنيات التكنولوجية',
          },
          description: {
            en: 'Solutions incorporating modern technologies for clinical and laboratory applications.',
            ar: 'حلول تدمج أحدث التقنيات الرقمية المتقدمة للتطبيقات السريرية والمخبرية.',
          },
        },
        {
          id: 'feat-3',
          icon: 'ShieldCheck',
          title: {
            en: 'Reliable Performance',
            ar: 'أداء معتمد ومستقر',
          },
          description: {
            en: 'Equipment selected with attention to durability, functionality, and operational needs.',
            ar: 'معدات مختارة بعناية لتحقيق أقصى درجات المتانة والاستجابة التشغيلية.',
          },
        },
        {
          id: 'feat-4',
          icon: 'Headphones',
          title: {
            en: 'Technical Assistance',
            ar: 'دعم فني واستشاري متواصل',
          },
          description: {
            en: 'Support with product information, equipment selection, and coordination requirements.',
            ar: 'دعم متكامل بالمعلومات الفنية واختيار المعدات وتنسيق الاحتياجات التشغيلية.',
          },
        },
      ],
    },
    whyChoose: {
      badge: {
        en: 'WHY CHOOSE OUR SOLUTIONS',
        ar: 'لماذا تختار حلولنا',
      },
      heading: {
        en: 'Medical & Laboratory Equipment',
        ar: 'المعدات الطبية والمخبرية',
      },
      items: [
        {
          id: 'why-1',
          icon: 'CheckCircle2',
          text: {
            en: 'Support for clinical and laboratory operations',
            ar: 'دعم شامل للعمليات السريرية والمخبرية المتقدمة',
          },
        },
        {
          id: 'why-2',
          icon: 'CheckCircle2',
          text: {
            en: 'Equipment options for different facility requirements',
            ar: 'خيارات متعددة للأجهزة تناسب مختلف متطلبات المنشآت',
          },
        },
        {
          id: 'why-3',
          icon: 'CheckCircle2',
          text: {
            en: 'Focus on quality and reliable performance',
            ar: 'تركيز دائم على معايير الجودة والأداء فائق الاستقرار',
          },
        },
        {
          id: 'why-4',
          icon: 'CheckCircle2',
          text: {
            en: 'Solutions tailored to operational needs',
            ar: 'حلول مخصصة تلبي كافة الاحتياجات التشغيلية للمستشفيات',
          },
        },
      ],
    },
    ctaBanner: {
      heading: {
        en: 'Find the Right Equipment for Your Facility',
        ar: 'اعثر على المعدات المناسبة لمنشأتك الصحية',
      },
      description: {
        en: 'Contact our team to discuss your medical and laboratory equipment requirements and explore suitable solutions.',
        ar: 'تواصل مع فريقنا المتخصص لمناقشة متطلبات الأجهزة الطبية والمخبرية واستكشاف أنسب الحلول المتوفرة.',
      },
      buttonText: {
        en: 'Submit Quote Request',
        ar: 'طلب عرض أسعار مخصص',
      },
      buttonLink: '/quotes',
    },
  },

  // 2. Laboratory Supplies
  {
    slug: 'laboratory-supplies',
    title: {
      en: 'Laboratory Supplies',
      ar: 'المستلزمات المخبرية',
    },
    subtitle: {
      en: 'Reliable laboratory supplies and essential consumables for research, testing, and diagnostic facilities.',
      ar: 'مستلزمات مخبرية ومواد استهلاكية موثوقة لمرافق الأبحاث والاختبار والتشخيص الطبي.',
    },
    icon: 'FlaskConical',
    order: 2,
    isActive: true,
    overview: {
      badge: {
        en: 'LABORATORY CONSUMABLES & CHEMICALS',
        ar: 'المستهلكات والمواد الكيميائية المخبرية',
      },
      heading: {
        en: 'High-Purity Supplies for Critical Laboratory Workflows',
        ar: 'مستلزمات عالية النقاء لسير العمل المخبري الدقيق',
      },
      paragraphs: [
        {
          en: 'We supply an extensive range of high-grade laboratory consumables, reagents, glassware, and diagnostic kits tailored for modern research and clinical laboratories.',
          ar: 'نوفر مجموعة واسعة من المستهلكات المخبرية والكواشف والأواني الزجاجية وأطقم التشخيص عالية الجودة المصممة للمختبرات البحثية والسريرية.',
        },
        {
          en: 'Our supply chain ensures constant stock availability, strict temperature control during transport, and full batch traceability for demanding regulatory environments.',
          ar: 'تضمن سلسلة التوريد لدينا توافر المخزون المستمر، والتحكم الصارم في درجات الحرارة أثناء النقل، وإمكانية التتبع الكامل للدفعات.',
        },
        {
          en: 'From routine testing disposables to specialized chemical reagents, we support educational, medical, and industrial testing laboratories with prompt, reliable distribution.',
          ar: 'من المستهلكات الروتينية إلى الكواشف الكيميائية المتخصصة، ندعم مختبرات الفحص التعليمية والطبية والصناعية بتوزيع سريع وموثوق.',
        },
      ],
      keyFeaturesTitle: {
        en: 'Key Features',
        ar: 'الميزات الرئيسية',
      },
      keyFeatures: [
        {
          id: 'feat-lab-1',
          icon: 'FlaskConical',
          title: {
            en: 'Certified Purity',
            ar: 'نقاوة معتمدة دولياً',
          },
          description: {
            en: 'Reagents and consumables adhering to ISO and clinical grade chemical standards.',
            ar: 'كواشف ومستهلكات مطابقة للمواصفات القياسية الدولية ومعايير الدرجة السريرية.',
          },
        },
        {
          id: 'feat-lab-2',
          icon: 'Layers',
          title: {
            en: 'Comprehensive Inventory',
            ar: 'مخزون شامل ومتنوع',
          },
          description: {
            en: 'Wide inventory of plasticware, glassware, reagents, and precision pipetting systems.',
            ar: 'مخزون عريض من الأدوات البلاستيكية والزجاجية والكواشف وأنظمة السحب الدقيق.',
          },
        },
        {
          id: 'feat-lab-3',
          icon: 'Truck',
          title: {
            en: 'Cold-Chain Delivery',
            ar: 'سلسلة تبريد لوجستية',
          },
          description: {
            en: 'Temperature-monitored logistics ensuring chemical and biological active integrity.',
            ar: 'شحن ومتابعة درجات الحرارة لضمان سلامة المواد الحيوية والكيميائية الحساسة.',
          },
        },
        {
          id: 'feat-lab-4',
          icon: 'FileCheck',
          title: {
            en: 'Batch Traceability',
            ar: 'تتبع معتمد لكل دفعة',
          },
          description: {
            en: 'Complete certificates of analysis (COA) and material safety data sheets (MSDS) provided.',
            ar: 'شهادات تحليل كاملة وملفات بيانات السلامة الدوائية والمخبرية لكل شحنة.',
          },
        },
      ],
    },
    whyChoose: {
      badge: {
        en: 'WHY CHOOSE OUR SOLUTIONS',
        ar: 'لماذا تختار حلولنا',
      },
      heading: {
        en: 'Laboratory Supplies',
        ar: 'المستلزمات المخبرية',
      },
      items: [
        {
          id: 'why-lab-1',
          icon: 'CheckCircle2',
          text: {
            en: 'Continuous stock availability and reliable scheduled replenishment',
            ar: 'توافر مستمر للمخزون وجداول توريد دورية منتظمة',
          },
        },
        {
          id: 'why-lab-2',
          icon: 'CheckCircle2',
          text: {
            en: 'High-grade analytical and clinical purity certification',
            ar: 'شهادات نقاوة سريرية وتحليلية معتمدة من كبرى المنظمات',
          },
        },
        {
          id: 'why-lab-3',
          icon: 'CheckCircle2',
          text: {
            en: 'Secure temperature-controlled transport nationwide',
            ar: 'نقل مبرد ومراقب رقمياً لجميع مناطق المملكة',
          },
        },
        {
          id: 'why-lab-4',
          icon: 'CheckCircle2',
          text: {
            en: 'Specialized consultation for reagent and testing kit selection',
            ar: 'استشارات متخصصة لاختيار أنسب الكواشف وأطقم الفحص',
          },
        },
      ],
    },
    ctaBanner: {
      heading: {
        en: 'Stock Your Laboratory with Certified Supplies',
        ar: 'زوّد مختبرك بمستلزمات موثوقة ومعتمدة',
      },
      description: {
        en: 'Get in touch with our lab supply specialists to request volume pricing, catalog access, or scheduled deliveries.',
        ar: 'تواصل مع متخصصي التوريد المخبري لدينا لطلب عروض أسعار الكميات وتصفح الكتالوج الشامل.',
      },
      buttonText: {
        en: 'Inquire About Lab Supplies',
        ar: 'طلب استفسار عن المستلزمات',
      },
      buttonLink: '/enquiries',
    },
  },

  // 3. Healthcare Solutions
  {
    slug: 'healthcare-solutions',
    title: {
      en: 'Healthcare Solutions',
      ar: 'حلول الرعاية الصحية',
    },
    subtitle: {
      en: 'Quality healthcare products and integrated operational solutions designed to support medical professionals and facilities.',
      ar: 'منتجات رعاية صحية عالية الجودة وحلول تشغيلية متكاملة مصممة لدعم المنشآت الطبية والكوادر الصحية.',
    },
    icon: 'Stethoscope',
    order: 3,
    isActive: true,
    overview: {
      badge: {
        en: 'INTEGRATED HEALTHCARE SYSTEMS',
        ar: 'أنظمة الرعاية الصحية المتكاملة',
      },
      heading: {
        en: 'Integrated Solutions Driving Clinical Excellence & Patient Care',
        ar: 'حلول متكاملة تقود التميز السريري وسلامة المرضى',
      },
      paragraphs: [
        {
          en: 'We deliver holistic healthcare solutions that combine medical technology, clinical ergonomics, and patient safety systems to modernize healthcare facilities.',
          ar: 'نقدم حلول رعاية صحية شاملة تجمع بين التكنولوجيا الطبية وبيئة العمل السريرية وأنظمة سلامة المرضى لتحديث المنشآت الصحية.',
        },
        {
          en: 'Our services encompass operating room setup, ICU patient monitoring integration, emergency response systems, and specialized clinical consultation.',
          ar: 'تشمل خدماتنا تجهيز غرف العمليات، ودمج أنظمة مراقبة المرضى في العناية المركزة، وأنظمة الاستجابة للطوارئ، والاستشارات السريرية المتخصصة.',
        },
        {
          en: 'By collaborating closely with hospital administrators and clinicians, we engineer turnkey clinical environments that improve workflows and elevate the standard of care.',
          ar: 'من خلال التعاون الوثيق مع إدارات المستشفيات والأطباء، نصمم بيئات سريرية متكاملة تعزز كفاءة سير العمل وترتقي بمستوى الرعاية.',
        },
      ],
      keyFeaturesTitle: {
        en: 'Key Features',
        ar: 'الميزات الرئيسية',
      },
      keyFeatures: [
        {
          id: 'feat-health-1',
          icon: 'Stethoscope',
          title: {
            en: 'Turnkey Clinical Setup',
            ar: 'تجهيز سريري متكامل (تسليم مفتاح)',
          },
          description: {
            en: 'End-to-end planning, procurement, installation, and commissioning of specialized departments.',
            ar: 'تخطيط وتوريد وتركيب وتشغيل متكامل للأقسام الطبية التخصصية.',
          },
        },
        {
          id: 'feat-health-2',
          icon: 'Activity',
          title: {
            en: 'Workflow Optimization',
            ar: 'تحسين كفاءة سير العمل السريري',
          },
          description: {
            en: 'Ergonomic designs and smart medical integrations that reduce response times and staff strain.',
            ar: 'تصاميم مريحة وتكاملات ذكية تقلل أوقات الاستجابة وتدعم الكوادر الطبية.',
          },
        },
        {
          id: 'feat-health-3',
          icon: 'Users',
          title: {
            en: 'Clinician Training',
            ar: 'تدريب سريري وفني معتمد',
          },
          description: {
            en: 'Continuous on-site and remote training programs for doctors, nurses, and bio-technicians.',
            ar: 'برامج تدريبية موقعية ومستمرة للأطباء والتمريض ومهندسي الأجهزة الطبية.',
          },
        },
        {
          id: 'feat-health-4',
          icon: 'Building2',
          title: {
            en: 'Modular Scalability',
            ar: 'قابلية التوسع المعياري',
          },
          description: {
            en: 'Flexible infrastructure that expands smoothly alongside hospital growth and rising patient demand.',
            ar: 'بنية تحتية مرنة تتوسع بسلاسة مع نمو المستشفى وزيادة أعداد المرضى.',
          },
        },
      ],
    },
    whyChoose: {
      badge: {
        en: 'WHY CHOOSE OUR SOLUTIONS',
        ar: 'لماذا تختار حلولنا',
      },
      heading: {
        en: 'Healthcare Solutions',
        ar: 'حلول الرعاية الصحية',
      },
      items: [
        {
          id: 'why-health-1',
          icon: 'CheckCircle2',
          text: {
            en: 'Comprehensive department planning from ICU to primary care clinics',
            ar: 'تخطيط شامل للأقسام من العناية المركزة إلى العيادات التخصصية',
          },
        },
        {
          id: 'why-health-2',
          icon: 'CheckCircle2',
          text: {
            en: 'Full integration with modern hospital information systems (HIS)',
            ar: 'تكامل كامل مع أنظمة معلومات المستشفيات الرقمية الحديثة',
          },
        },
        {
          id: 'why-health-3',
          icon: 'CheckCircle2',
          text: {
            en: 'Preventative bio-engineering maintenance programs included',
            ar: 'برامج صيانة وقائية وهندسة طبية حيوية متقدمة',
          },
        },
        {
          id: 'why-health-4',
          icon: 'CheckCircle2',
          text: {
            en: '24/7 dedicated clinical technical hotline and emergency response',
            ar: 'خط ساخن للاستجابة الفنية والطبية الطارئة على مدار الساعة',
          },
        },
      ],
    },
    ctaBanner: {
      heading: {
        en: 'Transform Your Healthcare Facility Today',
        ar: 'طوّر منشأتك الصحية بأحدث الحلول المتكاملة',
      },
      description: {
        en: 'Consult with our healthcare systems engineers to design solutions customized for your clinical environment.',
        ar: 'استشر مهندسي أنظمة الرعاية الصحية لدينا لتصميم حلول مخصصة لمنشأتك السريرية.',
      },
      buttonText: {
        en: 'Schedule Clinical Consultation',
        ar: 'حجز استشارة سريرية',
      },
      buttonLink: '/enquiries',
    },
  },

  // 4. Quality & Safety Standards
  {
    slug: 'quality-safety-standards',
    title: {
      en: 'Quality & Safety Standards',
      ar: 'معايير الجودة والسلامة',
    },
    subtitle: {
      en: 'Products selected with a rigorous focus on quality, clinical reliability, and compliance with applicable safety standards.',
      ar: 'منتجات مختارة بتركيز صارم على الجودة والموثوقية السريرية والامتثال التام لمعايير السلامة العالمية.',
    },
    icon: 'ShieldCheck',
    order: 4,
    isActive: true,
    overview: {
      badge: {
        en: 'REGULATORY COMPLIANCE & ACCREDITATION',
        ar: 'الامتثال التنظيمي والاعتماد الدولي',
      },
      heading: {
        en: 'Rigorous Safety Protocols & Global Certification Adherence',
        ar: 'بروتوكولات سلامة صارمة والالتزام التام بالاعتمادات الدولية',
      },
      paragraphs: [
        {
          en: 'Patient and staff safety is the foundational pillar of our medical portfolio. Every product and solution we supply complies with stringent international health guidelines.',
          ar: 'سلامة المرضى والكوادر الطبية هي الركيزة الأساسية لمحفظتنا الطبية. كل منتج وحل نوفره يمتثل للمبادئ التوجيهية الصحية العالمية الصارمة.',
        },
        {
          en: 'We adhere strictly to ISO 13485, CE medical device directives, FDA guidelines, and SFDA Saudi regulatory frameworks to ensure unquestioned safety and efficacy.',
          ar: 'نلتزم بشكل صارم بمعايير ISO 13485 وتوجيهات الأجهزة الطبية CE وتوجيهات FDA وأطر العمل التنظيمية للهيئة العامة للغذاء والدواء SFDA.',
        },
        {
          en: 'Our quality assurance team conducts regular vendor audits, calibration checks, and validation testing, giving healthcare institutions total peace of mind.',
          ar: 'يقوم فريق ضمان الجودة لدينا بإجراء عمليات تدقيق دورية للموردين، وفحوصات معايرة، واختبارات تحقق، مما يمنح المنشآت الصحية راحة بال تامة.',
        },
      ],
      keyFeaturesTitle: {
        en: 'Key Features',
        ar: 'الميزات الرئيسية',
      },
      keyFeatures: [
        {
          id: 'feat-qual-1',
          icon: 'ShieldCheck',
          title: {
            en: 'Global Certifications',
            ar: 'اعتمادات دولية معترف بها',
          },
          description: {
            en: 'Compliance with ISO 13485, CE Medical Devices Directive, FDA, and Saudi SFDA requirements.',
            ar: 'امتثال كامل لشهادات ISO 13485 وتوجيهات CE والـ FDA وهيئة الغذاء والدواء السعودية SFDA.',
          },
        },
        {
          id: 'feat-qual-2',
          icon: 'Award',
          title: {
            en: 'Manufacturer Audits',
            ar: 'تدقيق دوري للمصنعين',
          },
          description: {
            en: 'Multi-tiered inspection of global partner manufacturing facilities and cleanroom standards.',
            ar: 'فحص متعدد المراحل لمصانع الشركاء العالميين ومعايير غرف الإنتاج المعقمة.',
          },
        },
        {
          id: 'feat-qual-3',
          icon: 'CheckCheck',
          title: {
            en: 'Pre-Delivery Calibration',
            ar: 'معايرة واختبار قبل التسليم',
          },
          description: {
            en: 'Every precision instrument undergoes rigorous testing and calibration before facility dispatch.',
            ar: 'يخضع كل جهاز دقيق لاختبارات معايرة وضبط صارمة قبل تسليمه للمنشأة.',
          },
        },
        {
          id: 'feat-qual-4',
          icon: 'HeartHandshake',
          title: {
            en: 'Patient-First Safety',
            ar: 'سلامة المريض أولاً',
          },
          description: {
            en: 'Dedicated vigilance and rapid recall coordination protocols to safeguard patients always.',
            ar: 'بروتوكولات يقظة طبية وتنسيق سريع لحماية المرضى والمستخدمين في جميع الظروف.',
          },
        },
      ],
    },
    whyChoose: {
      badge: {
        en: 'WHY CHOOSE OUR SOLUTIONS',
        ar: 'لماذا تختار حلولنا',
      },
      heading: {
        en: 'Quality & Safety Standards',
        ar: 'معايير الجودة والسلامة',
      },
      items: [
        {
          id: 'why-qual-1',
          icon: 'CheckCircle2',
          text: {
            en: 'Full compliance with SFDA, CE, and ISO medical directives',
            ar: 'امتثال كامل لتوجيهات SFDA و CE و ISO الطبية',
          },
        },
        {
          id: 'why-qual-2',
          icon: 'CheckCircle2',
          text: {
            en: 'Comprehensive documentation and calibration certificates provided with each delivery',
            ar: 'وثائق كاملة وشهادات معايرة معتمدة تسلم مع كل شحنة',
          },
        },
        {
          id: 'why-qual-3',
          icon: 'CheckCircle2',
          text: {
            en: 'Zero-compromise approach to medical equipment sterilization and electrical safety',
            ar: 'نهج صارم لا يقبل التهاون في تعقيم الأجهزة ومعايير الأمان الكهربائي',
          },
        },
        {
          id: 'why-qual-4',
          icon: 'CheckCircle2',
          text: {
            en: 'Continuous post-market surveillance and proactive safety advisory updates',
            ar: 'متابعة دورية مستمرة وتحديثات استباقية لإرشادات السلامة',
          },
        },
      ],
    },
    ctaBanner: {
      heading: {
        en: 'Partner with a Certified Quality Leader',
        ar: 'شارك مع رواد الجودة والامتثال الطبي المعتمد',
      },
      description: {
        en: 'Request our quality certificates, compliance documentation, or schedule an accreditation review for your facility.',
        ar: 'اطلب شهادات الجودة ووثائق الامتثال الخاصة بنا أو نسق موعداً لمراجعة الاعتماد لمنشأتك.',
      },
      buttonText: {
        en: 'Request Quality Documentation',
        ar: 'طلب وثائق الجودة والاعتمادات',
      },
      buttonLink: '/enquiries',
    },
  },
];

export interface CmsHomeData {
  _id?: string;
  hero: HeroSection;
  trustedBrands?: TrustedBrand[];
  aboutSectorsSection: AboutSectorsSection;
  companiesSection?: CompaniesSection;
  purposeSection: PurposeSection;
  keyFiguresSection?: KeyFiguresSection;
  bannerSection: BannerSection;
  updatedAt?: string;
}

// ==================== CMS ABOUT US INTERFACES ====================
export interface AboutHeaderSection {
  title: BilingualText;
  description: BilingualText;
}

export interface AboutHeritageSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image: string;
  badgeYear: string;
  badgeText: BilingualText;
}

export interface AboutPointItem {
  id?: string;
  en: string;
  ar: string;
}

export interface AboutVisionSection {
  title: BilingualText;
  points: AboutPointItem[];
}

export interface AboutMissionSection {
  title: BilingualText;
  points: AboutPointItem[];
}

export interface AboutValueItem {
  id?: string;
  value: BilingualText;
  description: BilingualText;
}

export interface AboutValuesSection {
  title: BilingualText;
  items: AboutValueItem[];
}

export interface AboutJourneyItem {
  id?: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface AboutJourneySection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  items: AboutJourneyItem[];
}

// Section 5: Our Leadership
export interface AboutLeaderItem {
  id?: string;
  name: BilingualText;
  role: BilingualText;
  image: string;
  points: AboutPointItem[];
}

export interface AboutLeadershipSection {
  tagline: BilingualText;
  leaders: AboutLeaderItem[];
}

// Section 6: Our Management Team
export interface AboutManagementMember {
  id?: string;
  name: BilingualText;
  role: BilingualText;
  specification?: BilingualText;
  image: string;
}

export interface AboutManagementDivision {
  id?: string;
  badge: string;
  companyName: BilingualText;
  description: BilingualText;
  linkText: BilingualText;
  linkUrl: string;
  logoUrl?: string;
  members: AboutManagementMember[];
}

export interface AboutManagementSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  divisions: AboutManagementDivision[];
}

// Call to Action Banner
export interface AboutBannerSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
}

export interface CmsAboutData {
  _id?: string;
  headerSection: AboutHeaderSection;
  heritageSection: AboutHeritageSection;
  visionSection: AboutVisionSection;
  missionSection: AboutMissionSection;
  valuesSection: AboutValuesSection;
  journeySection: AboutJourneySection;
  leadershipSection: AboutLeadershipSection;
  managementSection: AboutManagementSection;
  bannerSection: AboutBannerSection;
  updatedAt?: string;
}

// ==================== COMPANY PROFILE INTERFACES ====================
export interface CompanyHeaderSection {
  title: BilingualText;
  description: BilingualText;
}

export interface CompanyGroupEntity {
  id?: string;
  entity: BilingualText;
  location: BilingualText;
  role: BilingualText;
}

export interface CompanyGroupStructureSection {
  title: BilingualText;
  entities: CompanyGroupEntity[];
}

export interface CompanyPointItem {
  id?: string;
  en: string;
  ar: string;
}

export interface CompanyPointsSection {
  title: BilingualText;
  points: CompanyPointItem[];
}

export interface CompanyDownloadBox {
  title: BilingualText;
  description: BilingualText;
  buttonText: BilingualText;
  pdfUrl: string;
  pdfName?: string;
}

export interface CmsCompanyData {
  _id?: string;
  headerSection: CompanyHeaderSection;
  groupStructureSection: CompanyGroupStructureSection;
  capabilitiesSection: CompanyPointsSection;
  achievementsSection: CompanyPointsSection;
  accreditationsSection: CompanyPointsSection;
  downloadBox: CompanyDownloadBox;
  updatedAt?: string;
}

// ==================== SERVICES INTERFACES ====================
export interface ServiceFeatureCard {
  id?: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ServiceCardBulletPoint {
  id?: string;
  text: BilingualText;
}

export interface BusinessAreaCard {
  id?: string;
  icon?: string;
  title: BilingualText;
  description: BilingualText;
  shortDescription?: BilingualText;
  bulletPoints?: ServiceCardBulletPoint[];
  linkUrl: string;
}

export interface ServicesHeaderSection {
  title: BilingualText;
  description: BilingualText;
  cards: ServiceFeatureCard[];
}

export interface ServicesBusinessAreasSection {
  title: BilingualText;
  description: BilingualText;
  cards: BusinessAreaCard[];
}

export interface CmsServicesData {
  _id?: string;
  title?: BilingualText;
  description?: BilingualText;
  cards?: BusinessAreaCard[];
  headerSection: ServicesHeaderSection;
  businessAreasSection: ServicesBusinessAreasSection;
  updatedAt?: string;
}

// ==================== SHOP INTERFACES ====================
export interface ShopProductBadge {
  id?: string;
  en: string;
  ar: string;
}

export interface ShopProductSpecification {
  id?: string;
  label: BilingualText;
  value: BilingualText;
}

export const SHOP_DIVISIONS = [
  'Projects Innovator',
  'Attractive',
  'Medics Innovator',
] as const;

export const SHOP_PRODUCT_TYPES = [
  'Medicine',
  'Medical device',
  'Supplies',
] as const;

export const SHOP_PRODUCT_TYPE_AR_MAP: Record<string, string> = {
  medicine: 'أدوية',
  'medical device': 'أجهزة طبية',
  supplies: 'مستلزمات طبية',
};

export const SHOP_PRICING_TYPES = ['Quote Only', 'Fixed Price'] as const;

export const SHOP_CERTIFICATION_PRESETS = ['CE', 'FDA', 'ISO'] as const;

export interface ShopFilterOption {
  value: string;
  label: string;
  en: string;
  ar: string;
  labelEn: string;
  labelAr: string;
  labels: { en: string; ar: string };
  count: number;
}

export interface ShopDynamicFiltersLocale {
  categories: ShopFilterOption[];
  productTypes: ShopFilterOption[];
  dosageForms: ShopFilterOption[];
  manufacturers: ShopFilterOption[];
  divisions: ShopFilterOption[];
  categoryTags: string[];
  productTypeTags: string[];
  dosageFormTags: string[];
  manufacturerTags: string[];
  divisionTags: string[];
}

export interface ShopDynamicFilters extends ShopDynamicFiltersLocale {
  lang?: 'en' | 'ar';
  categoryTagsEn?: string[];
  categoryTagsAr?: string[];
  productTypeTagsEn?: string[];
  productTypeTagsAr?: string[];
  dosageFormTagsEn?: string[];
  dosageFormTagsAr?: string[];
  manufacturerTagsEn?: string[];
  manufacturerTagsAr?: string[];
  divisionTagsEn?: string[];
  divisionTagsAr?: string[];
  en?: ShopDynamicFiltersLocale;
  ar?: ShopDynamicFiltersLocale;
}

export interface ShopProductCard {
  id?: string;
  slug?: string;
  image: string;
  images: string[];
  brand: BilingualText;
  name: BilingualText;
  description: BilingualText;
  productDescription: BilingualText;
  specifications: ShopProductSpecification[];
  badges: ShopProductBadge[];
  categories?: string[];
  categoriesAr?: string[];
  category?: string;
  categoryAr?: string;
  countryOfOrigin?: string;
  certifications?: string[];
  productType?: string;
  productTypeAr?: string;
  pricingType?: 'Quote Only' | 'Fixed Price' | string;
  priceUsd?: string;
  manufacturer?: string;
  manufacturerAr?: string;
  verificationRequired?: boolean;
  isPharmaceutical?: boolean;
  mohRegistrationNo?: string;
  genericName?: string;
  genericNameAr?: string;
  dosageForm?: string;
  dosageFormAr?: string;
  dosageFormStrength?: string;
  dosageFormStrengthAr?: string;
  warranty?: string;
  division?: string;
  buttonText: BilingualText;
  buttonUrl: string;
}

export interface ShopDivisionTag {
  division: string;
  count: number;
}

export interface ShopHeaderSection {
  title: BilingualText;
  description: BilingualText;
  products: ShopProductCard[];
  allProducts?: ShopProductCard[];
}

export interface ShopPagination {
  page: number;
  limit: number;
  total: number;
  totalItems: number;
  totalPages: number;
  count: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage: number | null;
  prevPage: number | null;
  isPaginated: boolean;
}

export interface CmsShopData {
  _id?: string;
  headerSection: ShopHeaderSection;
  availableDivisions?: ShopDivisionTag[];
  divisionTags?: string[];
  filters?: ShopDynamicFilters;
  pagination?: ShopPagination;
  totalProducts?: number;
  filteredCount?: number;
  updatedAt?: string;
}

// ==================== PROJECTS INTERFACES ====================
export interface ProjectCard {
  id?: string;
  category: BilingualText;
  title: BilingualText;
  description: BilingualText;
  client?: BilingualText;
  image?: string;
  linkUrl?: string;
}

export interface ProjectCategoryTag {
  tag: string;
  category: BilingualText;
  count: number;
}

export interface ProjectsHeaderSection {
  title: BilingualText;
  description: BilingualText;
  projects: ProjectCard[];
  allProjects?: ProjectCard[];
  categories?: ProjectCategoryTag[];
  availableCategories?: ProjectCategoryTag[];
  categoryTags?: string[];
  totalProjects?: number;
  filteredCount?: number;
}

export interface ProjectsBannerSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
}

export interface CmsProjectsData {
  _id?: string;
  headerSection: ProjectsHeaderSection;
  bannerSection: ProjectsBannerSection;
  categories?: ProjectCategoryTag[];
  categoryTags?: string[];
  activeCategory?: string;
  totalProjects?: number;
  filteredCount?: number;
  updatedAt?: string;
}

// ==================== PARTNERS INTERFACES ====================
export interface PartnerCard {
  id?: string;
  logoUrl: string;
  category: BilingualText;
  name: BilingualText;
  description: BilingualText;
  websiteUrl: string;
  linkText: BilingualText;
}

export interface PartnersHeaderSection {
  title: BilingualText;
  description: BilingualText;
  partners: PartnerCard[];
  flatPartners?: PartnerCard[];
}

export interface PartnersBannerSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
}

export interface CmsPartnersData {
  _id?: string;
  headerSection: PartnersHeaderSection;
  bannerSection: PartnersBannerSection;
  updatedAt?: string;
}

// ==================== CONTACT INTERFACES ====================
export interface ContactHeaderSection {
  title: BilingualText;
  description: BilingualText;
  enquiryTitle: BilingualText;
  enquiryDescription: BilingualText;
}

export interface OfficeLocation {
  id?: string;
  label: BilingualText;
  name: BilingualText;
  addressLine1?: BilingualText;
  addressLine2: BilingualText;
  cityCountry: BilingualText;
  email: string;
  emailLabel: BilingualText;
  phone?: string;
  phoneLabel?: BilingualText;
  isPrimary?: boolean;
}

export interface ContactCorporateOfficeSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  addressLabel: BilingualText;
  addressLine1: BilingualText;
  addressLine2: BilingualText;
  addressCityCountry: BilingualText;
  emailLabel: BilingualText;
  emailValue: string;
  phoneLabel: BilingualText;
  phoneValue: string;
  locations?: OfficeLocation[];
  workingHoursLabel: BilingualText;
  workingHoursValue: BilingualText;
  workingHoursList?: BilingualText[];
  workingHoursNotes: BilingualText;
  websiteLabel?: BilingualText;
  websiteValue?: string;
  socialMediaLabel: BilingualText;
  socialMediaNotes: BilingualText;
  socialMedia: {
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
  mapLocationUrl: string;
  mapEmbedUrl: string;
  mapButtonText: BilingualText;
}

export interface CmsContactData {
  _id?: string;
  headerSection: ContactHeaderSection;
  corporateOfficeSection: ContactCorporateOfficeSection;
  updatedAt?: string;
}

// ==================== PROJECTS INNOVATOR INTERFACES ====================
export interface BrandLogoItem {
  id: string;
  name: string;
  logoUrl: string;
}

export interface ProjectsInnovatorHeroBannerSection {
  logoUrl: string;
  logoText: BilingualText;
  title: BilingualText;
  titleHighlight: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
  backgroundImageUrl: string;
}

export interface ProjectsInnovatorBrandsSection {
  title: BilingualText;
  brands: BrandLogoItem[];
}

export interface ProjectsInnovatorAboutSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  imageUrl: string;
}

export interface ProjectsInnovatorWorkTogetherSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
}

export interface CmsProjectsInnovatorData {
  _id?: string;
  colorTheme?: string;
  heroBannerSection: ProjectsInnovatorHeroBannerSection;
  brandsSection?: ProjectsInnovatorBrandsSection;
  aboutSection: ProjectsInnovatorAboutSection;
  workTogetherSection: ProjectsInnovatorWorkTogetherSection;
  updatedAt?: string;
}

// ==================== ATTRACTIVE & MEDICS INNOVATOR INTERFACES ====================
export interface CmsAttractiveData {
  _id?: string;
  colorTheme?: string;
  heroBannerSection: ProjectsInnovatorHeroBannerSection;
  brandsSection?: ProjectsInnovatorBrandsSection;
  aboutSection: ProjectsInnovatorAboutSection;
  workTogetherSection: ProjectsInnovatorWorkTogetherSection;
  updatedAt?: string;
}

export interface CmsMedicsInnovatorData {
  _id?: string;
  colorTheme?: string;
  heroBannerSection: ProjectsInnovatorHeroBannerSection;
  brandsSection?: ProjectsInnovatorBrandsSection;
  aboutSection: ProjectsInnovatorAboutSection;
  workTogetherSection: ProjectsInnovatorWorkTogetherSection;
  updatedAt?: string;
}

// ==================== INVESTMENT INTERFACES ====================
export interface InvestmentHeaderSection {
  title: BilingualText;
  description: BilingualText;
}

export interface InvestmentMissionSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image: string;
}

export interface InvestmentDriverItem {
  id?: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export interface InvestmentDriversSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  drivers: InvestmentDriverItem[];
}

export interface InvestmentSectorItem {
  id?: string;
  number: string;
  title: BilingualText;
  description: BilingualText;
  linkUrl?: string;
}

export interface InvestmentSectorsSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  sectors: InvestmentSectorItem[];
}

export interface InvestmentFactorItem {
  id?: string;
  title: BilingualText;
}

export interface InvestmentFoundationBox {
  title: BilingualText;
  description: BilingualText;
}

export interface InvestmentEnvironmentSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  factors: InvestmentFactorItem[];
  foundationBox: InvestmentFoundationBox;
}

export interface InvestmentBannerSection {
  tagline: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryButtonText: BilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: BilingualText;
  secondaryButtonUrl: string;
}

export interface CmsInvestmentData {
  _id?: string;
  headerSection: InvestmentHeaderSection;
  missionSection: InvestmentMissionSection;
  driversSection: InvestmentDriversSection;
  sectorsSection: InvestmentSectorsSection;
  environmentSection: InvestmentEnvironmentSection;
  bannerSection: InvestmentBannerSection;
  updatedAt?: string;
}





export interface CmsSectionItem {
  id: string;
  title: BilingualText;
  subtitle?: BilingualText;
  description?: BilingualText;
  status: 'Active' | 'Draft';
  lastUpdated: string;
  iconName?: string;
  badgeColor?: 'green' | 'purple' | 'orange' | 'red' | 'blue';
  metadata?: Record<string, any>;
}

export interface CmsCardGroup {
  id: string;
  title: BilingualText;
  description: BilingualText;
  iconName: string;
  accentColor: 'green' | 'purple' | 'orange' | 'red' | 'blue';
  items: CmsSectionItem[];
}

export interface CmsTabConfig {
  id: string;
  label: string;
  labelAr: string;
  iconName: string;
  description: string;
  groups: CmsCardGroup[];
}

export const initialCmsHomeData: CmsHomeData = {
  hero: {
    mainTitle: {
      en: 'Driving Innovation for the Next Generation',
      ar: 'قيادة الابتكار للجيل القادم',
    },
    headingTag: {
      en: 'Empowering Visionaries & Sustainable Growth',
      ar: 'تمكين أصحاب الرؤى والنمو المستدام',
    },
    description: {
      en: 'We cultivate forward-thinking ecosystems, transformative investments, and cutting-edge digital solutions tailored to lead regional and global transformation.',
      ar: 'نعمل على تنمية أنظمة بيئية متطلعة للأمام، واستثمارات تحويلية، وحلول رقمية رائدة مصممة لقيادة التحول الإقليمي والعالمي.',
    },
    founder: {
      name: {
        en: 'Dr. Tariq Al-Mansoor',
        ar: 'د. طارق المنصور',
      },
      description: {
        en: 'Founder & Executive Chairman with over 20 years of leadership in venture acceleration, sovereign investment, and technological enterprise development.',
        ar: 'مؤسس ورئيس تنفيذي يتمتع بخبرة تزيد عن 20 عامًا في قيادة تسريع المشاريع، والاستثمار السيادي، وتطوير المشاريع التكنولوجية.',
      },
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
  },
  aboutSectorsSection: {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    title: {
      en: 'Shaping Tomorrow Across Key Industries',
      ar: 'صياغة المستقبل عبر القطاعات الرئيسية',
    },
    description: {
      en: 'Our strategic initiatives bridge visionary capital with high-impact technologies to accelerate real economic transformation across priority global sectors.',
      ar: 'تربط مبادراتنا الاستراتيجية بين رأس المال ذي الرؤية والتقنيات عالية التأثير لتسريع التحول الاقتصادي الحقيقي عبر القطاعات العالمية ذات الأولوية.',
    },
    location: {
      en: 'Riyadh, Kingdom of Saudi Arabia & Dubai, UAE',
      ar: 'الرياض، المملكة العربية السعودية ودبي، الإمارات العربية المتحدة',
    },
    sectors: [
      {
        id: 'sector-1',
        title: {
          en: 'Healthcare',
          ar: 'الرعاية الصحية',
        },
        description: { en: '', ar: '' },
      },
      {
        id: 'sector-2',
        title: {
          en: 'Construction',
          ar: 'البناء والتشييد',
        },
        description: { en: '', ar: '' },
      },
      {
        id: 'sector-3',
        title: {
          en: 'Trading',
          ar: 'التجارة',
        },
        description: { en: '', ar: '' },
      },
      {
        id: 'sector-4',
        title: {
          en: 'Investment',
          ar: 'الاستثمار',
        },
        description: { en: '', ar: '' },
      },
    ],
  },
  // Section 4: Specialized Companies
  companiesSection: {
    tagline: {
      en: 'OUR COMPANIES',
      ar: 'شركاتنا المتخصصة',
    },
    title: {
      en: 'Three Specialized Divisions. One Group',
      ar: 'ثلاثة أقسام متخصصة. مجموعة واحدة',
    },
    description: {
      en: 'Discover the specialized companies driving innovation and excellence across our group.',
      ar: 'اكتشف الشركات المتخصصة التي تقود الابتكار والتميز عبر مجموعتنا.',
    },
    companies: [
      {
        id: 'comp-1',
        name: {
          en: 'Projects Innovator',
          ar: 'مبتكر المشاريع',
        },
        description: {
          en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
          ar: 'تقديم حلول بناء وبنية تحتية مبتكرة تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
        },
        logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
        websiteUrl: '/projects-innovator',
        color: 'red',
      },
      {
        id: 'comp-2',
        name: {
          en: 'Attractive',
          ar: 'أتراكتيف',
        },
        description: {
          en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
          ar: 'مجموعة أعمال متنوعة تدفع التميز عبر الرعاية الصحية والبناء والتجارة والاستثمار.',
        },
        logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80',
        websiteUrl: '/attractive',
        color: 'blue',
      },
      {
        id: 'comp-3',
        name: {
          en: 'Medios Innovator',
          ar: 'مبتكر ميديوس',
        },
        description: {
          en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
          ar: 'الارتقاء بالرعاية الصحية من خلال حلول طبية موثوقة، ومنتجات رعاية صحية عالية الجودة، والتزام بنتائج أفضل للمرضى.',
        },
        logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
        websiteUrl: '/medios-innovator',
        color: 'blue',
      },
    ],
  },
  // Section 5: Purpose, Vision & Mission
  purposeSection: {
    tagline: {
      en: 'OUR PURPOSE',
      ar: 'هدفنا ورؤيتنا',
    },
    title: {
      en: 'Driven by Vision. Defined by Purpose.',
      ar: 'مدفوعون بالرؤية. محددون بالهدف.',
    },
    description: {
      en: 'We bring businesses and people together through strategic investment, responsible development, and long-term partnerships.',
      ar: 'نجمع بين الشركات والأفراد من خلال الاستثمار الاستراتيجي والتنمية المسؤولة والشراكات طويلة الأجل.',
    },
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    tags: [
      {
        id: 'tag-1',
        title: {
          en: 'Our Vision',
          ar: 'رؤيتنا',
        },
        description: {
          en: 'To create meaningful opportunities for businesses and individuals through innovation, growth, and trusted partnerships.',
          ar: 'خلق فرص ذات مغزى للشركات والأفراد من خلال الابتكار والنمو والشراكات الموثوقة.',
        },
      },
      {
        id: 'tag-2',
        title: {
          en: 'Our Mission',
          ar: 'رسالتنا',
        },
        description: {
          en: 'To promote sustainable development by using resources responsibly and delivering lasting value to our partners and communities.',
          ar: 'تعزيز التنمية المستدامة من خلال استخدام الموارد بمسؤولية وتقديم قيمة دائمة لشركائنا ومجتمعاتنا.',
        },
      },
    ],
  },
  // Section 4: Key Figures
  keyFiguresSection: initialCmsKeyFiguresData,
  // Section 5 / 6: Banner
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية، أو معدات، أو حلول صيدلانية، أو خدمات أعمال؟ فريقنا مستعد لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض سعر',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};




export const initialCmsServicesData: CmsServicesData = {
  title: {
    en: 'Our Business Areas',
    ar: 'مجالات أعمالنا',
  },
  description: {
    en: 'Explore the sectors and services that form the Projects Innovator group.',
    ar: 'استكشف القطاعات والخدمات التي تشكل مجموعة مبتكر المشاريع.',
  },
  headerSection: {
    title: {
      en: 'Our Services',
      ar: 'خدماتنا',
    },
    description: {
      en: 'Discover our medical equipment, laboratory supplies, and healthcare solutions designed to support healthcare professionals and facilities.',
      ar: 'اكتشف معداتنا الطبية ومستلزمات المختبرات والحلول الصحية المصممة لدعم المتخصصين والمنشآت الصحية.',
    },
    cards: [
      {
        id: 'card-service-1',
        icon: 'Microscope',
        title: {
          en: 'Comprehensive Medical & Laboratory Solutions',
          ar: 'حلول طبية ومخبرية شاملة',
        },
        description: {
          en: 'We provide comprehensive solutions in medical and laboratory equipment and supplies to support healthcare professionals and facilities.',
          ar: 'نقدم حلولاً شاملة في المعدات والمستلزمات الطبية والمخبرية لدعم المتخصصين والمنشآت الصحية.',
        },
      },
      {
        id: 'card-service-2',
        icon: 'Code2',
        title: {
          en: 'Globally Certified Advanced Technologies',
          ar: 'تقنيات متقدمة معتمدة عالمياً',
        },
        description: {
          en: 'We deliver advanced, globally certified technologies that support modern healthcare services and improve quality of life.',
          ar: 'نقدم تقنيات متطورة ومعتمدة دولياً تدعم خدمات الرعاية الصحية الحديثة وتحسن جودة الحياة.',
        },
      },
      {
        id: 'card-service-3',
        icon: 'ShieldCheck',
        title: {
          en: 'International Standards of Quality & Safety',
          ar: 'معايير الجودة والسلامة الدولية',
        },
        description: {
          en: 'We focus on providing certified products that meet international standards for quality, reliability, and safety.',
          ar: 'نركز على توفير منتجات معتمدة تلبي المعايير الدولية للجودة والموثوقية والسلامة.',
        },
      },
      {
        id: 'card-service-4',
        icon: 'Handshake',
        title: {
          en: 'Strategic Healthcare Partnerships',
          ar: 'شراكات استراتيجية في الرعاية الصحية',
        },
        description: {
          en: 'Through partnerships with leading global and local manufacturers, we serve hospitals, clinics, laboratories, and research centers.',
          ar: 'من خلال الشراكات مع كبرى الشركات المصنعة العالمية والمحلية، نخدم المستشفيات والعيادات والمختبرات ومراكز الأبحاث.',
        },
      },
    ],
  },

  businessAreasSection: {
    title: {
      en: 'Our Business Areas',
      ar: 'مجالات أعمالنا',
    },
    description: {
      en: 'Explore the sectors and services that form the Projects Innovator group.',
      ar: 'استكشف القطاعات والخدمات التي تشكل مجموعة مبتكر المشاريع.',
    },
    cards: [
      {
        id: 'card-area-1',
        title: {
          en: 'Medical & Laboratory Equipment',
          ar: 'المعدات الطبية والمخبرية',
        },
        description: {
          en: 'Comprehensive medical device solutions and laboratory testing equipment.',
          ar: 'حلول شاملة للأجهزة الطبية ومعدات الفحص المخبري.',
        },
        shortDescription: {
          en: 'Comprehensive medical device solutions and laboratory testing equipment.',
          ar: 'حلول شاملة للأجهزة الطبية ومعدات الفحص المخبري.',
        },
        bulletPoints: [
          {
            id: 'bp-1-1',
            text: {
              en: 'Diagnostic & imaging devices',
              ar: 'أجهزة التشخيص والتصوير الطبي',
            },
          },
          {
            id: 'bp-1-2',
            text: {
              en: 'Clinical laboratory analyzers',
              ar: 'أجهزة التحليل المخبري السريري',
            },
          },
          {
            id: 'bp-1-3',
            text: {
              en: 'Maintenance & calibration services',
              ar: 'خدمات الصيانة والمعايرة الدورية',
            },
          },
        ],
        linkUrl: '/services/medical-equipment',
      },
      {
        id: 'card-area-2',
        title: {
          en: 'Laboratory Supplies',
          ar: 'المستلزمات المخبرية',
        },
        description: {
          en: 'Reliable laboratory supplies and essential equipment for research, testing, and diagnostic facilities.',
          ar: 'مستلزمات مخبرية موثوقة ومعدات أساسية لمرافق الأبحاث والاختبار والتشخيص.',
        },
        shortDescription: {
          en: 'Reliable laboratory supplies and essential equipment for research, testing, and diagnostic facilities.',
          ar: 'مستلزمات مخبرية موثوقة ومعدات أساسية لمرافق الأبحاث والاختبار والتشخيص.',
        },
        bulletPoints: [
          {
            id: 'bp-2-1',
            text: {
              en: 'Reagents & chemical consumables',
              ar: 'الكواشف والمستهلكات الكيميائية',
            },
          },
          {
            id: 'bp-2-2',
            text: {
              en: 'Specimen collection & storage',
              ar: 'أدوات جمع العينات وحفظها',
            },
          },
          {
            id: 'bp-2-3',
            text: {
              en: 'Safety & protective laboratory wear',
              ar: 'معدات السلامة والوقاية المخبرية',
            },
          },
        ],
        linkUrl: '/services/laboratory-supplies',
      },
      {
        id: 'card-area-3',
        title: {
          en: 'Healthcare Solutions',
          ar: 'حلول الرعاية الصحية',
        },
        description: {
          en: 'Quality healthcare products and solutions designed to support medical professionals and healthcare facilities.',
          ar: 'منتجات وحلول رعاية صحية عالية الجودة مصممة لدعم المتخصصين في المجال الطبي والمرافق الصحية.',
        },
        shortDescription: {
          en: 'Quality healthcare products and solutions designed to support medical professionals and healthcare facilities.',
          ar: 'منتجات وحلول رعاية صحية عالية الجودة مصممة لدعم المتخصصين في المجال الطبي والمرافق الصحية.',
        },
        bulletPoints: [
          {
            id: 'bp-3-1',
            text: {
              en: 'Hospital & clinic turnkey setup',
              ar: 'تجهيز المستشفيات والعيادات بالكامل',
            },
          },
          {
            id: 'bp-3-2',
            text: {
              en: 'Infection control & sterilization',
              ar: 'مكافحة العدوى وأنظمة التعقيم',
            },
          },
          {
            id: 'bp-3-3',
            text: {
              en: 'Healthcare IT & monitoring systems',
              ar: 'أنظمة المراقبة وتكنولوجيا الرعاية الصحية',
            },
          },
        ],
        linkUrl: '/services/healthcare-solutions',
      },
      {
        id: 'card-area-4',
        title: {
          en: 'Quality & Safety Standards',
          ar: 'معايير الجودة والسلامة',
        },
        description: {
          en: 'Products selected with a focus on quality, reliability, and compliance with applicable safety standards.',
          ar: 'منتجات مختارة مع التركيز على الجودة والموثوقية والامتثال لمعايير السلامة المعمول بها.',
        },
        shortDescription: {
          en: 'Products selected with a focus on quality, reliability, and compliance with applicable safety standards.',
          ar: 'منتجات مختارة مع التركيز على الجودة والموثوقية والامتثال لمعايير السلامة المعمول بها.',
        },
        bulletPoints: [
          {
            id: 'bp-4-1',
            text: {
              en: 'ISO & CE certified products',
              ar: 'منتجات حاصلة على شهادات ISO و CE',
            },
          },
          {
            id: 'bp-4-2',
            text: {
              en: 'Regulatory compliance verification',
              ar: 'التحقق من الامتثال للمعايير التنظيمية',
            },
          },
          {
            id: 'bp-4-3',
            text: {
              en: 'Comprehensive warranty & support',
              ar: 'ضمان شامل ودعم فني متكامل',
            },
          },
        ],
        linkUrl: '/services/standards',
      },
    ],
  },
};

export const initialCmsShopData: CmsShopData = {
  headerSection: {
    title: {
      en: 'Our Products',
      ar: 'منتجاتنا',
    },
    description: {
      en: 'Explore our range of medical equipment and healthcare solutions. Contact our team to request a quote tailored to your requirements.',
      ar: 'استكشف مجموعتنا من المعدات الطبية والحلول الصحية. تواصل مع فريقنا لطلب عرض أسعار مصمم خصيصاً لاحتياجاتك.',
    },
    products: [
      {
        id: 'prod-1',
        slug: 'patient-monitor',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'MedTech',
          ar: 'ميدتك',
        },
        name: {
          en: 'Patient Monitor',
          ar: 'شاشة مراقبة المريض',
        },
        description: {
          en: 'A medical monitoring device designed to track vital signs and support patient observation in clinical environments.',
          ar: 'جهاز مراقبة طبي مصمم لتتبع العلامات الحيوية ودعم ملاحظة المريض في البيئات السريرية.',
        },
        productDescription: {
          en: '<p>A medical monitoring device designed to provide continuous multiparameter monitoring with a user-friendly interface, helping healthcare professionals make faster, more informed clinical decisions.</p><ul><li>High-resolution display for clear waveform visibility</li><li>Multiple parameter monitoring (ECG, SpO2, NIBP, RESP, TEMP)</li><li>Advanced alarm management for patient safety</li><li>Network connectivity (HL7, DICOM)</li><li>Ergonomic and compact clinical design</li></ul>',
          ar: '<p>جهاز مراقبة طبي مصمم لتوفير مراقبة مستمرة متعددة المعايير بواجهة سهلة الاستخدام، مما يساعد المختصين في الرعاية الصحية على اتخاذ قرارات سريرية أسرع وأكثر دقة.</p><ul><li>شاشة عالية الدقة لعرض واضح للموجات الحيوية</li><li>مراقبة متعددة المعايير (ECG, SpO2, NIBP, RESP, TEMP)</li><li>إدارة متقدمة للإنذارات لسلامة المرضى</li><li>اتصال شبكي (HL7, DICOM)</li><li>تصميم سريري مدمج وسهل الاستخدام</li></ul>',
        },
        specifications: [
          { id: 'spec-1-1', label: { en: 'Display', ar: 'الشاشة' }, value: { en: '15.6" TFT LCD', ar: '15.6 بوصة TFT LCD' } },
          { id: 'spec-1-2', label: { en: 'Parameters', ar: 'المعايير' }, value: { en: 'ECG, SpO2, NIBP, RESP, TEMP', ar: 'ECG, SpO2, NIBP, RESP, TEMP' } },
          { id: 'spec-1-3', label: { en: 'Power Supply', ar: 'مصدر الطاقة' }, value: { en: 'AC 100~240V, 50/60Hz', ar: 'AC 100~240V, 50/60Hz' } },
          { id: 'spec-1-4', label: { en: 'Dimensions', ar: 'الأبعاد' }, value: { en: '380 x 280 x 180 mm', ar: '380 × 280 × 180 مم' } },
          { id: 'spec-1-5', label: { en: 'Weight', ar: 'الوزن' }, value: { en: '6.5 kg', ar: '6.5 كجم' } },
        ],
        badges: [
          { id: 'b1-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b1-2', en: 'FDA Registered', ar: 'مسجل لدى FDA' },
          { id: 'b1-3', en: 'ISO Certified', ar: 'معتمد من ISO' },
        ],
        categories: ['Medical Equipment', 'Patient Monitoring'],
        categoriesAr: ['المعدات الطبية', 'مراقبة المرضى'],
        category: 'Medical Equipment',
        categoryAr: 'المعدات الطبية',
        countryOfOrigin: 'Germany',
        certifications: ['CE', 'FDA', 'ISO'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'MedTech',
        manufacturerAr: 'ميدتك',
        verificationRequired: true,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '2 Years Manufacturer Warranty & 24/7 Technical Support',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
      {
        id: 'prod-2',
        slug: 'digital-ultrasound-system',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'SonoCare',
          ar: 'سونوكير',
        },
        name: {
          en: 'Digital Ultrasound System',
          ar: 'نظام الموجات فوق الصوتية الرقمي',
        },
        description: {
          en: 'An ultrasound imaging system designed to support diagnostic examinations in hospitals and healthcare facilities.',
          ar: 'نظام تصوير بالموجات فوق الصوتية مصمم لدعم الفحوصات التشخيصية في المستشفيات والمنشآت الصحية.',
        },
        productDescription: {
          en: '<p>A high-definition digital ultrasound imaging platform engineered to deliver exceptional clarity across radiology, cardiology, and point-of-care diagnostics.</p><ul><li>High-resolution color Doppler imaging</li><li>Ergonomic articulated monitor arm</li><li>Multi-transducer probe connectivity</li><li>Integrated DICOM archiving and export</li></ul>',
          ar: '<p>منصة تصوير رقمية عالية الدقة بالموجات فوق الصوتية مصممة لتقديم وضوح استثنائي في الأشعة والقلب والتشخيص السريري.</p><ul><li>تصوير دوبلر ملون عالي الدقة</li><li>ذراع شاشة مرن ومريح</li><li>دعم متعدد لمجسات الفحص</li><li>أرشفة وتصدير متكامل بنظام DICOM</li></ul>',
        },
        specifications: [
          { id: 'spec-2-1', label: { en: 'Display', ar: 'الشاشة' }, value: { en: '21.5" Full HD LED', ar: '21.5 بوصة Full HD LED' } },
          { id: 'spec-2-2', label: { en: 'Imaging Modes', ar: 'أوضاع التصوير' }, value: { en: 'B, M, Color Doppler, PW, CW', ar: 'B, M, دوبلر ملون, PW, CW' } },
          { id: 'spec-2-3', label: { en: 'Probe Ports', ar: 'منافذ المجسات' }, value: { en: '4 Active Ports', ar: '4 منافذ نشطة' } },
          { id: 'spec-2-4', label: { en: 'Power Supply', ar: 'مصدر الطاقة' }, value: { en: 'AC 100~240V, 50/60Hz', ar: 'AC 100~240V, 50/60Hz' } },
        ],
        badges: [
          { id: 'b2-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b2-2', en: 'ISO Certified', ar: 'معتمد من ISO' },
        ],
        categories: ['Medical Equipment', 'Ultrasound & Diagnostics'],
        categoriesAr: ['المعدات الطبية', 'الموجات فوق الصوتية والتشخيص'],
        category: 'Medical Equipment',
        categoryAr: 'المعدات الطبية',
        countryOfOrigin: 'Japan',
        certifications: ['CE', 'ISO'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'SonoCare',
        manufacturerAr: 'سونوكير',
        verificationRequired: true,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '3 Years On-site Warranty & Calibration Included',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
      {
        id: 'prod-3',
        slug: 'infusion-pump',
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'CareFlow',
          ar: 'كيرفلو',
        },
        name: {
          en: 'Infusion Pump',
          ar: 'مضخة الحقن الوريدي',
        },
        description: {
          en: 'A medical device designed for the controlled delivery of fluids and medications in clinical settings.',
          ar: 'جهاز طبي مصمم للحقن الدقيق والمتحكم فيه للسوائل والأدوية في البيئات السريرية.',
        },
        productDescription: {
          en: '<p>A precision volumetric infusion pump built for ICU, surgical, and general ward fluid administration with intelligent occlusion detection and drug library safety.</p><ul><li>Micro-precision flow rate control (0.1 – 1200 ml/h)</li><li>Dual-CPU safety monitoring architecture</li><li>Air-in-line and dynamic pressure occlusion detection</li><li>Rechargeable backup battery for patient transport</li></ul>',
          ar: '<p>مضخة حقن وريدي حجمية عالية الدقة مصممة للعناية المركزة وغرف العمليات والأقسام العامة مع كشف ذكي للانسداد ومكتبة أدوية آمنة.</p><ul><li>تحكم دقيق في معدل التدفق (0.1 – 1200 مل/ساعة)</li><li>بنية مراقبة أمان ثنائية المعالج</li><li>كشف فقاعات الهواء وضغط الانسداد الديناميكي</li><li>بطارية احتياطية قابلة لإعادة الشحن لنقل المرضى</li></ul>',
        },
        specifications: [
          { id: 'spec-3-1', label: { en: 'Flow Rate Range', ar: 'نطاق معدل التدفق' }, value: { en: '0.1 – 1200 ml/h', ar: '0.1 – 1200 مل/ساعة' } },
          { id: 'spec-3-2', label: { en: 'Accuracy', ar: 'الدقة' }, value: { en: '±5%', ar: '±5%' } },
          { id: 'spec-3-3', label: { en: 'Battery Life', ar: 'عمر البطارية' }, value: { en: 'Up to 6 hours', ar: 'حتى 6 ساعات' } },
          { id: 'spec-3-4', label: { en: 'Weight', ar: 'الوزن' }, value: { en: '2.1 kg', ar: '2.1 كجم' } },
        ],
        badges: [
          { id: 'b3-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b3-2', en: 'FDA Registered', ar: 'مسجل لدى FDA' },
        ],
        categories: ['Healthcare Solutions', 'Infusion & ICU'],
        categoriesAr: ['حلول الرعاية الصحية', 'التسريب الوريدي والعناية المركزة'],
        category: 'Healthcare Solutions',
        categoryAr: 'حلول الرعاية الصحية',
        countryOfOrigin: 'USA',
        certifications: ['CE', 'FDA'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'CareFlow',
        manufacturerAr: 'كيرفلو',
        verificationRequired: true,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '2 Years Standard Warranty',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
    ],
  },
};

export const initialCmsProjectsData: CmsProjectsData = {
  headerSection: {
    title: {
      en: 'Our Projects',
      ar: 'مشاريعنا',
    },
    description: {
      en: 'Explore our projects, discover innovative ideas, and see how we turn our vision into impactful solutions that create lasting value.',
      ar: 'استكشف مشاريعنا، واكتشف الأفكار المبتكرة، وشاهد كيف نحول رؤيتنا إلى حلول مؤثرة تخلق قيمة دائمة.',
    },
    projects: [
      {
        id: 'proj-1',
        category: {
          en: 'Urban Innovation',
          ar: 'الابتكار الحضري',
        },
        client: {
          en: 'Baghdad Municipality',
          ar: 'أمانة بغداد',
        },
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Smart City Development',
          ar: 'تطوير المدن الذكية',
        },
        description: {
          en: 'Developing intelligent urban solutions that improve infrastructure, optimize public services, and create sustainable communities.',
          ar: 'تطوير حلول حضرية ذكية تعمل على تحسين البنية التحتية، وتحسين الخدمات العامة، وبناء مجتمعات مستدامة.',
        },
        linkUrl: '/projects/smart-city',
      },
      {
        id: 'proj-2',
        category: {
          en: 'Technology',
          ar: 'التكنولوجيا والتحول الرقمي',
        },
        client: {
          en: 'Ministry of Communications',
          ar: 'وزارة الاتصالات',
        },
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Digital Transformation',
          ar: 'التحول الرقمي المؤسسي',
        },
        description: {
          en: 'Helping organizations modernize their operations through digital platforms, streamlined workflows, and innovative technologies.',
          ar: 'مساعدة المؤسسات على تحديث عملياتها من خلال المنصات الرقمية، وسير العمل المبسط، والتقنيات المبتكرة.',
        },
        linkUrl: '/projects/digital-transformation',
      },
      {
        id: 'proj-3',
        category: {
          en: 'Sustainability',
          ar: 'الاستدامة والبيئة',
        },
        client: {
          en: 'National Energy Authority',
          ar: 'الهيئة الوطنية للطاقة',
        },
        image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Sustainable Energy Initiative',
          ar: 'مبادرة الطاقة المستدامة',
        },
        description: {
          en: 'Promoting sustainable energy solutions that support environmental responsibility and long-term resource efficiency.',
          ar: 'تعزيز حلول الطاقة المستدامة التي تدعم المسؤولية البيئية وكفاءة الموارد على المدى الطويل.',
        },
        linkUrl: '/projects/sustainable-energy',
      },
      {
        id: 'proj-4',
        category: {
          en: 'Social Impact',
          ar: 'الأثر الاجتماعي',
        },
        client: {
          en: 'Social Development Fund',
          ar: 'صندوق التنمية الاجتماعية',
        },
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Community Development',
          ar: 'تنمية المجتمع المحلي',
        },
        description: {
          en: 'Supporting community growth through inclusive initiatives, local engagement, and improved access to essential opportunities.',
          ar: 'دعم نمو المجتمع من خلال المبادرات الشاملة، والمشاركة المحلية، وتحسين الوصول إلى الفرص الأساسية.',
        },
        linkUrl: '/projects/community-development',
      },
      {
        id: 'proj-5',
        category: {
          en: 'Research & Development',
          ar: 'البحث والتطوير',
        },
        client: {
          en: 'Ministry of Higher Education',
          ar: 'وزارة التعليم العالي',
        },
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Innovation Research Hub',
          ar: 'مركز أبحاث الابتكار',
        },
        description: {
          en: 'Encouraging research, collaboration, and the development of practical solutions to emerging industry challenges.',
          ar: 'تشجيع البحث والتعاون وتطوير حلول عملية لتحديات الصناعة الناشئة.',
        },
        linkUrl: '/projects/innovation-hub',
      },
      {
        id: 'proj-6',
        category: {
          en: 'Education',
          ar: 'التعليم والمعرفة',
        },
        client: {
          en: 'Education Development Board',
          ar: 'مجلس تطوير التعليم',
        },
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        title: {
          en: 'Digital Learning Platform',
          ar: 'منصة التعلم الرقمي',
        },
        description: {
          en: 'Expanding access to learning through digital experiences designed to support knowledge sharing and skill development.',
          ar: 'توسيع نطاق الوصول إلى التعلم من خلال التجارب الرقمية المصممة لدعم مشاركة المعرفة وتنمية المهارات.',
        },
        linkUrl: '/projects/digital-learning',
      },
    ],
  },
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية، معدات، حلول صيدلانية، أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض أسعار',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsPartnersData: CmsPartnersData = {
  headerSection: {
    title: {
      en: 'Our Partners',
      ar: 'شركاؤنا',
    },
    description: {
      en: 'Meet the trusted partners who share our vision, strengthen our capabilities, and help us drive innovation and create lasting impact together.',
      ar: 'تعرف على الشركاء الموثوقين الذين يشاركوننا رؤيتنا، ويعززون قدراتنا، ويساعدوننا في دفع عجلة الابتكار وإحداث تأثير دائم معاً.',
    },
    partners: [
      {
        id: 'partner-1',
        logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Technology Partner',
          ar: 'شريك تكنولوجي',
        },
        name: {
          en: 'Microsoft',
          ar: 'مايكروسوفت',
        },
        description: {
          en: 'Empowering digital transformation through cloud computing, productivity tools, and innovative technology solutions.',
          ar: 'تمكين التحول الرقمي من خلال الحوسبة السحابية، وأدوات الإنتاجية، وحلول التكنولوجيا المبتكرة.',
        },
        websiteUrl: 'https://microsoft.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
      {
        id: 'partner-2',
        logoUrl: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Technology Partner',
          ar: 'شريك تكنولوجي',
        },
        name: {
          en: 'Google',
          ar: 'جوجل',
        },
        description: {
          en: 'Driving innovation through advanced digital technologies, cloud infrastructure, and intelligent solutions.',
          ar: 'قيادة الابتكار من خلال التقنيات الرقمية المتقدمة، والبنية التحتية السحابية، والحلول الذكية.',
        },
        websiteUrl: 'https://google.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
      {
        id: 'partner-3',
        logoUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Cloud Partner',
          ar: 'شريك سحابي',
        },
        name: {
          en: 'Amazon Web Services',
          ar: 'أمازون لخدمات الويب',
        },
        description: {
          en: 'Supporting scalable and reliable digital experiences through cloud infrastructure and modern technology services.',
          ar: 'دعم التجارب الرقمية الموثوقة والقابلة للتطوير من خلال البنية التحتية السحابية والخدمات التكنولوجية الحديثة.',
        },
        websiteUrl: 'https://aws.amazon.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
      {
        id: 'partner-4',
        logoUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Strategic Partner',
          ar: 'شريك استراتيجي',
        },
        name: {
          en: 'IBM',
          ar: 'آي بي إم',
        },
        description: {
          en: 'Combining expertise in AI, data, and enterprise technology to help organizations solve complex challenges.',
          ar: 'الجمع بين الخبرة في الذكاء الاصطناعي، والبيانات، وتكنولوجيا المؤسسات لمساعدة المنظمات في حل التحديات المعقدة.',
        },
        websiteUrl: 'https://ibm.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
      {
        id: 'partner-5',
        logoUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Creative Partner',
          ar: 'شريك إبداعي',
        },
        name: {
          en: 'Adobe',
          ar: 'أدوبي',
        },
        description: {
          en: 'Enabling creative collaboration and engaging digital experiences through design and digital experience solutions.',
          ar: 'تمكين التعاون الإبداعي والتجارب الرقمية الجذابة من خلال حلول التصميم والخبرات الرقمية.',
        },
        websiteUrl: 'https://adobe.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
      {
        id: 'partner-6',
        logoUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80',
        category: {
          en: 'Innovation Partner',
          ar: 'شريك الابتكار',
        },
        name: {
          en: 'NVIDIA',
          ar: 'إنفيديا',
        },
        description: {
          en: 'Advancing innovation through accelerated computing, artificial intelligence, and high-performance computing platforms.',
          ar: 'دفع عجلة الابتكار من خلال الحوسبة المتسارعة، والذكاء الاصطناعي، ومنصات الحوسبة عالية الأداء.',
        },
        websiteUrl: 'https://nvidia.com',
        linkText: {
          en: 'Visit website',
          ar: 'زيارة الموقع',
        },
      },
    ],
  },
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية، معدات، حلول صيدلانية، أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض أسعار',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsContactData: CmsContactData = {
  headerSection: {
    title: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    description: {
      en: 'Get in touch with our team to discuss your ideas, explore collaboration opportunities, or learn more about our solutions.',
      ar: 'تواصل مع فريقنا لمناقشة أفكارك واستكشاف فرص التعاون أو معرفة المزيد عن حلولنا.',
    },
    enquiryTitle: {
      en: 'Send an Enquiry',
      ar: 'أرسل استفسارك',
    },
    enquiryDescription: {
      en: 'Have a question or need more information about our services? Fill out the form below, and our team will get back to you.',
      ar: 'هل لديك سؤال أو تحتاج إلى مزيد من المعلومات حول خدماتنا؟ املأ النموذج أدناه وسيقوم فريقنا بالرد عليك.',
    },
  },
  corporateOfficeSection: {
    tagline: {
      en: 'GET IN TOUCH',
      ar: 'تواصل معنا',
    },
    title: {
      en: 'Corporate Office',
      ar: 'المكتب الرئيسي',
    },
    description: {
      en: 'Visit our headquarters or contact our team for enquiries and collaboration opportunities.',
      ar: 'تفضل بزيارة مقرنا الرئيسي أو تواصل مع فريقنا للاستفسارات وفرص التعاون.',
    },
    addressLabel: {
      en: 'Office Address',
      ar: 'عنوان المكتب',
    },
    addressLine1: {
      en: 'Mobtaker Group Headquarters',
      ar: 'المقر الرئيسي لمجموعة مبتكر',
    },
    addressLine2: {
      en: 'Al-Mansour District',
      ar: 'حي المنصور',
    },
    addressCityCountry: {
      en: 'Baghdad, Iraq',
      ar: 'بغداد، العراق',
    },
    emailLabel: {
      en: 'Email Address',
      ar: 'البريد الإلكتروني',
    },
    emailValue: 'info@mobtakergroup.com',
    phoneLabel: {
      en: 'Phone Number',
      ar: 'رقم الهاتف',
    },
    phoneValue: '+964 (0) 123 456 789',
    locations: [
      {
        id: 'loc_headquarters',
        label: { en: 'Office Address', ar: 'عنوان المكتب' },
        name: { en: 'Mobtaker Group Headquarters', ar: 'المقر الرئيسي لمجموعة مبتكر' },
        addressLine1: { en: 'Mobtaker Group Headquarters', ar: 'المقر الرئيسي لمجموعة مبتكر' },
        addressLine2: { en: 'Al-Mansour District', ar: 'حي المنصور' },
        cityCountry: { en: 'Baghdad, Iraq', ar: 'بغداد، العراق' },
        emailLabel: { en: 'Email Address', ar: 'البريد الإلكتروني' },
        email: 'info@mobtakergroup.com',
        phoneLabel: { en: 'Phone Number', ar: 'رقم الهاتف' },
        phone: '+964 (0) 123 456 789',
        isPrimary: true,
      },
    ],
    workingHoursLabel: {
      en: 'Working Hours',
      ar: 'ساعات العمل',
    },
    workingHoursValue: {
      en: 'Sunday to Thursday, 9:00 AM to 5:00 PM (Baghdad time)',
      ar: 'الأحد إلى الخميس، 9:00 صباحاً حتى 5:00 مساءً (بتوقيت بغداد)',
    },
    workingHoursList: [
      {
        en: 'Sunday to Thursday, 9:00 AM to 5:00 PM (Baghdad time)',
        ar: 'الأحد إلى الخميس، 9:00 صباحاً حتى 5:00 مساءً (بتوقيت بغداد)',
      },
    ],
    workingHoursNotes: {
      en: '[Owner to confirm. Suggested: Sunday to Thursday, 9:00 AM to 5:00 PM (Baghdad time).]',
      ar: '[بانتظار تأكيد المالك. المقترح: الأحد إلى الخميس، 9:00 صباحاً حتى 5:00 مساءً (بتوقيت بغداد).]',
    },
    websiteLabel: {
      en: 'Website',
      ar: 'الموقع الإلكتروني',
    },
    websiteValue: '',
    socialMediaLabel: {
      en: 'Follow Us on Social Media',
      ar: 'تابعنا على وسائل التواصل الاجتماعي',
    },
    socialMediaNotes: {
      en: '[Owner to provide links.]',
      ar: '[بانتظار تزويد الروابط من قبل المالك.]',
    },
    socialMedia: {
      linkedin: 'https://linkedin.com/company/mobtakergroup',
      facebook: 'https://facebook.com/mobtakergroup',
      instagram: 'https://instagram.com/mobtakergroup',
      twitter: 'https://twitter.com/mobtakergroup',
      youtube: 'https://youtube.com/@mobtakergroup',
    },
    mapLocationUrl: 'https://maps.google.com/?q=Al-Mansour,Baghdad,Iraq',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106637.74798679462!2d44.31688691512807!3d33.31524103134958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15577f67a0a74193%3A0x9a7d3298c92a95c4!2sBaghdad%2C%20Iraq!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s',
    mapButtonText: {
      en: 'Open in Maps',
      ar: 'فتح في خرائط جوجل',
    },
  },
};

export const initialCmsProjectsInnovatorData: CmsProjectsInnovatorData = {
  colorTheme: 'red',
  heroBannerSection: {
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    logoText: {
      en: 'PROJECTS INNOVATOR',
      ar: 'شركة مبتكر المشاريع',
    },
    title: {
      en: 'Building Tomorrow',
      ar: 'بناء الغد',
    },
    titleHighlight: {
      en: 'Through Innovation',
      ar: 'من خلال الابتكار',
    },
    description: {
      en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
      ar: 'تقديم حلول مبتكرة في البناء والبنية التحتية لتشكيل المساحات الحديثة وبناء مستقبل أفضل.',
    },
    primaryButtonText: {
      en: 'Explore Our Services',
      ar: 'استكشف خدماتنا',
    },
    primaryButtonUrl: '/services',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
    backgroundImageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
  },
  aboutSection: {
    tagline: {
      en: 'ABOUT PROJECTS INNOVATOR',
      ar: 'عن مبتكر المشاريع',
    },
    title: {
      en: 'More Than a Company, A Platform for Sustainable Growth.',
      ar: 'أكثر من مجرد شركة، منصة للنمو المستدام.',
    },
    description: {
      en: 'Projects Innovator is the parent and holding entity of Mobtaker Group, operating across multiple sectors including healthcare, construction, trading, and investment. We create value through strategic partnerships, innovation, and a commitment to excellence.',
      ar: 'تعتبر مبتكر المشاريع الكيان القابض والأم لمجموعة مبتكر، وتعمل عبر قطاعات متعددة تشمل الرعاية الصحية، والبناء، والتجارة، والاستثمار. نخلق القيمة من خلال الشراكات الاستراتيجية، والابتكار، والالتزام بالتميز.',
    },
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
  },
  workTogetherSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'دعنا نعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية، معدات، حلول دوائية، أو خدمات تجارية؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض أسعار',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsAttractiveData: CmsAttractiveData = {
  colorTheme: 'blue',
  heroBannerSection: {
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    logoText: {
      en: 'ATTRACTIVE',
      ar: 'أتراكتيف',
    },
    title: {
      en: 'Building Tomorrow',
      ar: 'بناء الغد',
    },
    titleHighlight: {
      en: 'Through Innovation',
      ar: 'من خلال الابتكار',
    },
    description: {
      en: 'Delivering innovative solutions, high-grade medical systems, and modern infrastructure that shape a better future.',
      ar: 'تقديم حلول مبتكرة وأنظمة طبية متطورة وبنية تحتية حديثة تشكل مستقبلاً أفضل.',
    },
    primaryButtonText: {
      en: 'Explore Our Services →',
      ar: 'استكشف خدماتنا ←',
    },
    primaryButtonUrl: '/services',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
    backgroundImageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
  },
  aboutSection: {
    tagline: {
      en: 'ABOUT ATTRACTIVE',
      ar: 'عن أتراكتيف',
    },
    title: {
      en: 'More Than a Company, A Platform for Sustainable Growth.',
      ar: 'أكثر من مجرد شركة، منصة للنمو المستدام.',
    },
    description: {
      en: 'Attractive drives excellence across healthcare, advanced equipment, and modern commerce. We forge enduring partnerships and implement state-of-the-art technological solutions that elevate everyday life and drive organizational growth.',
      ar: 'تقود أتراكتيف التميز عبر الرعاية الصحية والمعدات المتقدمة والتجارة الحديثة. نحن نبني شراكات دائمة ونطبق حلولاً تكنولوجية متطورة ترتقي بالحياة اليومية وتدفع النمو المؤسسي.',
    },
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  workTogetherSection: {
    tagline: {
      en: "— LET'S WORK TOGETHER —",
      ar: '— لنعمل معاً —',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Partner with Attractive to innovate and deliver cutting-edge solutions across modern enterprise and healthcare sectors.',
      ar: 'شارك أتراكتيف للابتكار وتقديم حلول متطورة عبر قطاعات الأعمال الحديثة والرعاية الصحية.',
    },
    primaryButtonText: {
      en: 'Get a Quote ↗',
      ar: 'احصل على عرض أسعار ↗',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsMedicsInnovatorData: CmsMedicsInnovatorData = {
  colorTheme: 'red',
  heroBannerSection: {
    logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=150&q=80',
    logoText: {
      en: 'MEDICS INNOVATOR',
      ar: 'ميديكس إنوفيتور',
    },
    title: {
      en: 'Advancing Healthcare',
      ar: 'الارتقاء بالرعاية الصحية',
    },
    titleHighlight: {
      en: 'Through Innovation',
      ar: 'من خلال الابتكار',
    },
    description: {
      en: 'Supplying globally certified medical equipment, diagnostics, and clinical technologies to support modern healthcare facilities and improve lives.',
      ar: 'توريد أجهزة طبية معتمدة عالمياً وحلول تشخيصية وتقنيات سريرية لدعم المرافق الصحية الحديثة وتحسين جودة الحياة.',
    },
    primaryButtonText: {
      en: 'Explore Our Products →',
      ar: 'استكشف منتجاتنا ←',
    },
    primaryButtonUrl: '/shop',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
    backgroundImageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80',
  },
  aboutSection: {
    tagline: {
      en: 'ABOUT MEDICS INNOVATOR',
      ar: 'عن ميديكس إنوفيتور',
    },
    title: {
      en: 'More Than a Medical Provider, A Partner in Clinical Excellence.',
      ar: 'أكثر من مجرد مزود طبي، شريك في التميز السريري.',
    },
    description: {
      en: 'Medics Innovator specializes in delivering certified medical equipment, clinical instrumentation, and hospital infrastructure solutions. We work directly with leading global manufacturers to ensure healthcare providers achieve maximum precision and patient safety.',
      ar: 'تتخصص ميديكس إنوفيتور في تقديم المعدات الطبية المعتمدة والأجهزة السريرية وحلول البنية التحتية للمستشفيات. نعمل مباشرة مع كبرى الشركات المصنعة عالمياً لضمان تحقيق مقدمي الرعاية لأعلى مستويات الدقة وسلامة المرضى.',
    },
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
  },
  workTogetherSection: {
    tagline: {
      en: "— LET'S WORK TOGETHER —",
      ar: '— لنعمل معاً —',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Partner with Medics Innovator to equip your medical facility with world-class clinical technologies and trusted supplies.',
      ar: 'تشارك مع ميديكس إنوفيتور لتجهيز منشأتك الطبية بأحدث التقنيات السريرية العالمية والإمدادات الموثوقة.',
    },
    primaryButtonText: {
      en: 'Get a Quote ↗',
      ar: 'احصل على عرض أسعار ↗',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsInvestmentData: CmsInvestmentData = {
  headerSection: {
    title: {
      en: 'Investment Opportunities',
      ar: 'فرص الاستثمار',
    },
    description: {
      en: 'Explore investment opportunities with Mobtaker Group and discover how we create value through innovation, strategic partnerships, and sustainable growth.',
      ar: 'استكشف فرص الاستثمار مع مجموعة مبتكر واكتشف كيف نخلق القيمة من خلال الابتكار والشراكات الاستراتيجية والنمو المستدام.',
    },
  },
  missionSection: {
    tagline: {
      en: 'INSTITUTIONAL MISSION',
      ar: 'المهمة المؤسسية',
    },
    title: {
      en: 'Best Investment Solutions for Sustainable National Growth',
      ar: 'أفضل الحلول الاستثمارية لتحقيق نمو وطني مستدام',
    },
    description: {
      en: "Mobtaker Group focuses on strategic investment opportunities across commercial real estate, high-throughput industrial facilities, and technology-driven agricultural projects in Iraq's key economic hubs.\n\nWe connect foreign institutional investors with viable, investment-ready domestic opportunities. These carefully selected initiatives help rebuild national infrastructure while creating long-term value for corporate ventures, family offices, and local enterprises.\n\nThrough strategic partners, including Salama Financial Group and leading banking institutions, we aim to facilitate financing solutions, liquidity support, and investment structures designed to manage risk and support sustainable returns.",
      ar: 'تركز مجموعة مبتكر على فرص الاستثمار الاستراتيجي عبر العقارات التجارية، والمرافق الصناعية عالية الإنتاجية، والمشاريع الزراعية القائمة على التكنولوجيا في المراكز الاقتصادية الرئيسية في العراق.\n\nنحن نربط المستثمرين المؤسسيين الأجانب بفرص محلية مجدية وجاهزة للاستثمار. تساعد هذه المبادرات المختارة بعناية في إعادة بناء البنية التحتية الوطنية مع خلق قيمة طويلة الأجل للمشاريع المؤسسية والمكاتب العائلية والشركات المحلية.\n\nمن خلال شركاء استراتيجيين، بما في ذلك مجموعة سلامة المالية والمؤسسات المصرفية الرائدة، نهدف إلى تسهيل حلول التمويل، ودعم السيولة، وهياكل الاستثمار المصممة لإدارة المخاطر ودعم العوائد المستدامة.',
    },
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
  },
  driversSection: {
    tagline: {
      en: 'MACROECONOMIC DRIVERS',
      ar: 'المحركات الاقتصادية الكلية',
    },
    title: {
      en: 'Why Invest in Iraq Now?',
      ar: 'لماذا الاستثمار في العراق الآن؟',
    },
    description: {
      en: "Discover the key sectors and economic opportunities shaping Iraq's investment landscape.",
      ar: 'اكتشف القطاعات الرئيسية والفرص الاقتصادية التي تشكل المشهد الاستثماري في العراق.',
    },
    drivers: [
      {
        id: 'driver-1',
        number: '01',
        title: {
          en: 'Economic Growth',
          ar: 'النمو الاقتصادي',
        },
        description: {
          en: 'Growing demand across key industries creates opportunities for businesses and long-term investors.',
          ar: 'الطلب المتزايد عبر الصناعات الرئيسية يخلق فرصاً للشركات والمستثمرين على المدى الطويل.',
        },
      },
      {
        id: 'driver-2',
        number: '02',
        title: {
          en: 'Infrastructure Development',
          ar: 'تطوير البنية التحتية',
        },
        description: {
          en: 'Reconstruction and modernization initiatives create demand for infrastructure, construction, and essential services.',
          ar: 'مبادرات إعادة الإعمار والتحديث تخلق طلباً على البنية التحتية والبناء والخدمات الأساسية.',
        },
      },
      {
        id: 'driver-3',
        number: '03',
        title: {
          en: 'Natural Resources',
          ar: 'الموارد الطبيعية',
        },
        description: {
          en: "Iraq's significant natural resource base supports opportunities across energy and related industries.",
          ar: 'قاعدة الموارد الطبيعية الكبيرة في العراق تدعم الفرص عبر قطاعات الطاقة والصناعات المرتبطة بها.',
        },
      },
      {
        id: 'driver-4',
        number: '04',
        title: {
          en: 'Agricultural Potential',
          ar: 'الإمكانات الزراعية',
        },
        description: {
          en: 'Technology-driven farming, food production, and supply chain improvements offer opportunities for sustainable development.',
          ar: 'الزراعة القائمة على التكنولوجيا، وإنتاج الغذاء، وتحسين سلاسل التوريد توفر فرصاً للتنمية المستدامة.',
        },
      },
    ],
  },
  sectorsSection: {
    tagline: {
      en: 'OUR FOCUS SECTORS',
      ar: 'قطاعات تركيزنا',
    },
    title: {
      en: 'Explore Our Investment Areas',
      ar: 'استكشف مجالاتنا الاستثمارية',
    },
    description: {
      en: 'We focus on strategic sectors with the potential to support economic development, create business opportunities, and generate long-term value in Iraq.',
      ar: 'نركز على القطاعات الاستراتيجية التي تمتلك القدرة على دعم التنمية الاقتصادية، وخلق فرص الأعمال، وتوليد قيمة طويلة الأجل في العراق.',
    },
    sectors: [
      {
        id: 'sector-1',
        number: '01',
        title: {
          en: 'Industry',
          ar: 'الصناعة',
        },
        description: {
          en: 'Explore opportunities in industrial development, manufacturing, and production facilities that support economic growth.',
          ar: 'استكشف الفرص في التنمية الصناعية، والتصنيع، ومرافق الإنتاج التي تدعم النمو الاقتصادي.',
        },
        linkUrl: '/investment/industry',
      },
      {
        id: 'sector-2',
        number: '02',
        title: {
          en: 'Commercial Real Estate',
          ar: 'العقارات التجارية',
        },
        description: {
          en: 'Discover opportunities in commercial properties and real estate developments in key economic locations.',
          ar: 'اكتشف الفرص في العقارات التجارية والمشاريع العقارية في المواقع الاقتصادية الرئيسية.',
        },
        linkUrl: '/investment/real-estate',
      },
      {
        id: 'sector-3',
        number: '03',
        title: {
          en: 'Agriculture & Food Production',
          ar: 'الزراعة وإنتاج الغذاء',
        },
        description: {
          en: 'Support modern farming, food production, and agricultural technologies that strengthen local supply chains.',
          ar: 'دعم الزراعة الحديثة، وإنتاج الأغذية، والتقنيات الزراعية التي تعزز سلاسل التوريد المحلية.',
        },
        linkUrl: '/investment/agriculture',
      },
      {
        id: 'sector-4',
        number: '04',
        title: {
          en: 'Energy',
          ar: 'الطاقة',
        },
        description: {
          en: 'Explore investment opportunities across energy infrastructure and related industrial services.',
          ar: 'استكشف فرص الاستثمار في البنية التحتية للطاقة والخدمات الصناعية ذات الصلة.',
        },
        linkUrl: '/investment/energy',
      },
      {
        id: 'sector-5',
        number: '05',
        title: {
          en: 'Technology & Innovation',
          ar: 'التكنولوجيا والابتكار',
        },
        description: {
          en: 'Encourage technology-enabled solutions that improve business operations and support digital development.',
          ar: 'تشجيع الحلول المدعومة بالتكنولوجيا التي تحسن العمليات التجارية وتدعم التطور الرقمي.',
        },
        linkUrl: '/investment/technology',
      },
      {
        id: 'sector-6',
        number: '06',
        title: {
          en: 'Infrastructure',
          ar: 'البنية التحتية',
        },
        description: {
          en: 'Identify opportunities in construction, essential services, and infrastructure development.',
          ar: 'تحديد الفرص في مجالات البناء والخدمات الأساسية وتطوير البنية التحتية.',
        },
        linkUrl: '/investment/infrastructure',
      },
    ],
  },
  environmentSection: {
    tagline: {
      en: 'THE INVESTMENT ENVIRONMENT',
      ar: 'البيئة الاستثمارية',
    },
    title: {
      en: 'Factors Encouraging Investment',
      ar: 'عوامل مشجعة على الاستثمار',
    },
    description: {
      en: 'Several economic and strategic factors can create opportunities for investors exploring the Iraqi market.',
      ar: 'تساهم العديد من العوامل الاقتصادية والاستراتيجية في خلق فرص واعدة للمستثمرين الراغبين في دخول السوق العراقي.',
    },
    factors: [
      {
        id: 'factor-1',
        title: {
          en: 'Improving Business Environment',
          ar: 'تحسين بيئة الأعمال',
        },
      },
      {
        id: 'factor-2',
        title: {
          en: 'Strategic Location',
          ar: 'موقع استراتيجي',
        },
      },
      {
        id: 'factor-3',
        title: {
          en: 'Natural Resources',
          ar: 'الموارد الطبيعية',
        },
      },
      {
        id: 'factor-4',
        title: {
          en: 'Market Potential',
          ar: 'إمكانات السوق',
        },
      },
      {
        id: 'factor-5',
        title: {
          en: 'Development Initiatives',
          ar: 'مبادرات التنمية',
        },
      },
      {
        id: 'factor-6',
        title: {
          en: 'Strategic Partnerships',
          ar: 'شراكات استراتيجية',
        },
      },
    ],
    foundationBox: {
      title: {
        en: 'Building a Foundation for Investment',
        ar: 'بناء أساس متين للاستثمار',
      },
      description: {
        en: 'Mobtaker Group works to help investors explore opportunities in Iraq by connecting them with relevant local projects, facilitating strategic partnerships, and addressing potential challenges throughout the investment process. Our goal is to support informed investment decisions and contribute to sustainable economic development.',
        ar: 'تعمل مجموعة مبتكر على مساعدة المستثمرين على استكشاف الفرص في العراق من خلال ربطهم بالمشاريع المحلية المناسبة، وتسهيل الشراكات الاستراتيجية، والتغلب على التحديات طوال عملية الاستثمار. هدفنا هو دعم اتخاذ قرارات استثمارية مدروسة والمساهمة في التنمية الاقتصادية المستدامة.',
      },
    },
  },
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية، معدات، حلول صيدلانية، أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض أسعار',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const initialCmsCompanyData: CmsCompanyData = {
  headerSection: {
    title: {
      en: 'Company Profile',
      ar: 'ملف الشركة',
    },
    description: {
      en: 'Learn more about Mobtaker Group, our vision, and our commitment to innovation and sustainable growth.',
      ar: 'تعرف أكثر على مجموعة مبتكر، ورؤيتنا، والتزامنا بالابتكار والنمو المستدام.',
    },
  },

  groupStructureSection: {
    title: {
      en: 'Group Structure',
      ar: 'هيكل المجموعة',
    },
    entities: [
      {
        id: 'entity-1',
        entity: {
          en: 'Projects Innovator Company',
          ar: 'شركة مبتكر المشاريع',
        },
        location: {
          en: 'Baghdad, Iraq',
          ar: 'بغداد، العراق',
        },
        role: {
          en: 'Parent company and main contracting, management, trading and investment arm',
          ar: 'الشركة الأم والذراع الرئيسي للمقاولات والإدارة والتجارة والاستثمار',
        },
      },
      {
        id: 'entity-2',
        entity: {
          en: 'Medics Innovator Scientific Pharmaceutical Office',
          ar: 'المكتب العلمي الدوائي لميديكس إنوفيتور',
        },
        location: {
          en: 'Baghdad, Iraq',
          ar: 'بغداد، العراق',
        },
        role: {
          en: 'Licensed scientific office for pharmaceutical and medical supplies, licensed by the Iraqi Pharmacists Syndicate, authorised and registered with MOH and KIMADIA',
          ar: 'مكتب علمي مرخص للمستلزمات الصيدلانية والطبية، مرخص من نقابة الصيادلة العراقيين ومعتمد ومسجل لدى وزارة الصحة وكيماديا',
        },
      },
      {
        id: 'entity-3',
        entity: {
          en: 'Attractive Medical Surgical Articles & Import & Export L.L.C S.O.C',
          ar: 'شركة أتراكتيف للمستلزمات الطبية والجراحية والاستيراد والتصدير ذ.م.م',
        },
        location: {
          en: 'Dubai, UAE (Business Bay)',
          ar: 'دبي، الإمارات العربية المتحدة (الخليج التجاري)',
        },
        role: {
          en: 'International sourcing, import and export of medical and surgical products, and international partnerships',
          ar: 'التوريد الدولي واستيراد وتصدير المنتجات الطبية والجراحية والشراكات الدولية',
        },
      },
    ],
  },

  capabilitiesSection: {
    title: {
      en: 'Our Capabilities',
      ar: 'قدراتنا وإمكانياتنا',
    },
    points: [
      {
        id: 'cap-1',
        en: 'In-house engineering and trades. Multidisciplinary engineering staff and our own skilled workforce.',
        ar: 'هندسة وأعمال فنية داخلية. كادر هندسي متعدد التخصصات وقوة عاملة ماهرة خاصة بنا.',
      },
      {
        id: 'cap-2',
        en: 'Own equipment. Two mobile concrete batching plants and our own machinery.',
        ar: 'معدات خاصة. محطتان متنقلتان لخلط الخرسانة وآليات ومعدات خاصة بنا.',
      },
      {
        id: 'cap-3',
        en: 'Supply chain. Contracts with seven aluminium and tempered-glass factories, and with concrete and soil testing offices.',
        ar: 'سلسلة توريد متكاملة. عقود مع سبعة مصانع للألمنيوم والزجاج المقوى ومختبرات فحص التربة والخرسانة.',
      },
      {
        id: 'cap-4',
        en: 'Global supplier network. 149 suppliers of certified medical equipment from Europe, America, Japan, Korea, China and India (FDA, CE, ISO), offered CIF Baghdad with installation, training, maintenance and warranty.',
        ar: 'شبكة موردين عالمية. 149 مورداً للمعدات الطبية المعتمدة من أوروبا وأمريكا واليابان وكوريا والصين والهند (FDA, CE, ISO) بنظام CIF بغداد مع التركيب والتدريب والصيانة والضمان.',
      },
      {
        id: 'cap-5',
        en: 'Pharmaceutical manufacturing. GMP-compliant production capability, including a liquid production line.',
        ar: 'التصنيع الدوائي. قدرات إنتاجية متوافقة مع معايير GMP تشمل خط إنتاج السوائل الدوائية.',
      },
      {
        id: 'cap-6',
        en: 'Experienced advisers. Consultants with more than 45 years of experience across different activities.',
        ar: 'مستشارون ذوو خبرة. استشاريون يمتلكون أكثر من 45 عاماً من الخبرة عبر مختلف الأنشطة.',
      },
      {
        id: 'cap-7',
        en: 'Strong partners. Global and local partners with an excellent reputation, capabilities and experience.',
        ar: 'شركاء أقوياء. شركاء عالميون ومحليون يتمتعون بسمعة ممتازة وقدرات وخبرات عالية.',
      },
    ],
  },

  achievementsSection: {
    title: {
      en: 'Selected Achievements',
      ar: 'أبرز الإنجازات',
    },
    points: [
      {
        id: 'ach-1',
        en: 'Residential towers in Baghdad (14 floors, 400 apartments per tower, smart building systems)',
        ar: 'أبراج سكنية في بغداد (14 طابقاً، 400 شقة لكل برج، أنظمة المباني الذكية)',
      },
    ],
  },

  accreditationsSection: {
    title: {
      en: 'Accreditations and Registrations',
      ar: 'الاعتمادات والتسجيلات',
    },
    points: [
      {
        id: 'acc-1',
        en: 'Ministry of Commerce, Iraq — "Excellent" classification',
        ar: 'وزارة التجارة، العراق — تصنيف الدرجة الممتازة',
      },
      {
        id: 'acc-2',
        en: 'Ministry of Health and KIMADIA — authorised and registered scientific office (Medics Innovator); licensed by the Iraqi Pharmacists Syndicate',
        ar: 'وزارة الصحة وكيماديا — مكتب علمي معتمد ومسجل (ميديكس إنوفيتور)؛ مرخص من نقابة الصيادلة العراقيين',
      },
      {
        id: 'acc-3',
        en: 'ISO 9001:2015 Quality Management certification (Projects Innovator Company Ltd. and Medics Innovator), and GDP and GSDP certifications (Medics Innovator), issued by Global Quality Certification Ltd. (GQC), valid until 6 December 2028',
        ar: 'شهادة إدارة الجودة ISO 9001:2015 (شركة مبتكر المشاريع وميديكس إنوفيتور)، وشهادتا GDP و GSDP (ميديكس إنوفيتور)، صادرة عن Global Quality Certification Ltd. (GQC) وسارية حتى 6 ديسمبر 2028',
      },
      {
        id: 'acc-4',
        en: 'Dubai DED commercial licence — Attractive (licence number to be shown only if the owner approves)',
        ar: 'الرخصة التجارية لدائرة التنمية الاقتصادية في دبي — أتراكتيف',
      },
      {
        id: 'acc-5',
        en: 'Oracle certified technology partner in Iraq',
        ar: 'شريك تقني معتمد من Oracle في العراق',
      },
    ],
  },

  downloadBox: {
    title: {
      en: 'Download Our Company Profile',
      ar: 'تحميل ملف الشركة التعريفي',
    },
    description: {
      en: 'Explore our company overview, group structure, capabilities, achievements, and accreditations in our company profile document.',
      ar: 'استكشف نظرة عامة على شركتنا وهيكل المجموعة والقدرات والإنجازات والاعتمادات في وثيقة ملف الشركة.',
    },
    buttonText: {
      en: 'Download Company Profile (PDF)',
      ar: 'تحميل ملف الشركة (PDF)',
    },
    pdfUrl: '',
    pdfName: 'Mobtaker-Group-Profile.pdf',
  },
};

export const initialCmsAboutData: CmsAboutData = {
  headerSection: {
    title: {
      en: 'About Us',
      ar: 'من نحن',
    },
    description: {
      en: 'Discover our heritage, explore our journey of evolution, and learn about the vision, values, and leadership that drive our commitment to innovation and excellence.',
      ar: 'اكتشف تراثنا، واستكشف مسيرة تطورنا، وتعرف على الرؤية والقيم والقيادة التي تقود التزامنا بالابتكار والتميز.',
    },
  },
  heritageSection: {
    tagline: {
      en: 'OUR HERITAGE',
      ar: 'تراثنا وعراقتنا',
    },
    title: {
      en: 'Built on Trust. Driven by Ambition.',
      ar: 'مبني على الثقة. مدفوع بالطموح.',
    },
    description: {
      en: 'Mobtaker Group brings together specialized businesses under a shared commitment to excellence, trusted partnerships, and sustainable growth.',
      ar: 'تجمع مجموعة مبتكر بين الشركات المتخصصة تحت التزام مشترك بالتميز والشراكات الموثوقة والنمو المستدام.',
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80',
    badgeYear: '2017',
    badgeText: {
      en: 'Established',
      ar: 'سنة التأسيس',
    },
  },
  visionSection: {
    title: {
      en: 'Our Vision',
      ar: 'رؤيتنا',
    },
    points: [
      {
        id: 'vision-pt-1',
        en: 'To be the most trusted diversified group in Iraq and the region, known for quality, integrity and lasting partnerships.',
        ar: 'أن نكون المجموعة المتنوعة الأكثر ثقة في العراق والمنطقة، المعروفة بالجودة والنزاهة والشراكات الدائمة.',
      },
    ],
  },
  missionSection: {
    title: {
      en: 'Our Mission',
      ar: 'رسالتنا',
    },
    points: [
      {
        id: 'mission-pt-1',
        en: 'To deliver reliable products, professional management and complete project solutions that improve healthcare and strengthen businesses, while creating long-term value for our clients, partners and community.',
        ar: 'تقديم منتجات موثوقة وإدارة احترافية وحلول مشاريع متكاملة تسهم في تحسين الرعاية الصحية وتعزيز الأعمال، مع خلق قيمة طويلة الأمد لعملائنا وشركائنا ومجتمعنا.',
      },
    ],
  },
  valuesSection: {
    title: {
      en: 'Our Values',
      ar: 'قيمنا',
    },
    items: [
      {
        id: 'val-item-1',
        value: { en: 'Integrity', ar: 'النزاهة' },
        description: {
          en: 'We act honestly and transparently in every contract and relationship.',
          ar: 'نتصرف بصدق وشفافية في كل عقد وعلاقة.',
        },
      },
      {
        id: 'val-item-2',
        value: { en: 'Quality', ar: 'الجودة' },
        description: {
          en: 'We work only with certified products and proven standards.',
          ar: 'نعمل فقط بمنتجات معتمدة ومعايير مثبتة.',
        },
      },
      {
        id: 'val-item-3',
        value: { en: 'Partnership', ar: 'الشراكة' },
        description: {
          en: 'We treat our clients and partners as long-term allies.',
          ar: 'نتعامل مع عملائنا وشركائنا كحلفاء على المدى الطويل.',
        },
      },
      {
        id: 'val-item-4',
        value: { en: 'Commitment', ar: 'الالتزام' },
        description: {
          en: 'We deliver on time and keep our promises.',
          ar: 'نلتزم بالمواعيد المحددة ونفي بوعودنا.',
        },
      },
      {
        id: 'val-item-5',
        value: { en: 'Innovation', ar: 'الابتكار' },
        description: {
          en: "We look for better, smarter ways to solve our clients' problems.",
          ar: 'نبحث عن طرق أفضل وأكثر ذكاءً لحل مشكلات عملائنا.',
        },
      },
      {
        id: 'val-item-6',
        value: { en: 'Responsibility', ar: 'المسؤولية' },
        description: {
          en: 'We care about patients, communities and the environment.',
          ar: 'نهتم بالمرضى والمجتمعات والبيئة.',
        },
      },
    ],
  },
  journeySection: {
    tagline: {
      en: 'OUR JOURNEY',
      ar: 'مسيرتنا',
    },
    title: {
      en: 'Evolving Through Opportunity',
      ar: 'التطور من خلال الفرص',
    },
    description: {
      en: 'Our journey reflects a commitment to adapting, expanding, and creating lasting value across industries.',
      ar: 'تعكس مسيرتنا التزاماً بالتكيف والتوسع وخلق قيمة دائمة عبر مختلف القطاعات.',
    },
    items: [
      {
        id: 'journey-1',
        number: '01',
        title: {
          en: 'Building a Strong Foundation',
          ar: 'بناء أساس قوي',
        },
        description: {
          en: 'Establishing trusted relationships and developing a foundation for sustainable business growth.',
          ar: 'بناء علاقات موثوقة وتطوير أساس لنمو الأعمال المستدام.',
        },
      },
      {
        id: 'journey-2',
        number: '02',
        title: {
          en: 'Expanding Our Horizons',
          ar: 'توسيع آفاقنا',
        },
        description: {
          en: 'Growing across specialized sectors and exploring opportunities through strategic partnerships.',
          ar: 'النمو عبر القطاعات المتخصصة واستكشاف الفرص من خلال الشراكات الاستراتيجية.',
        },
      },
    ],
  },
  // Our Leadership
  leadershipSection: {
    tagline: {
      en: 'OUR LEADERSHIP',
      ar: 'قيادتنا',
    },
    leaders: [
      {
        id: 'leader-1',
        name: {
          en: 'Dr. Ahmed Dhahir',
          ar: 'د. أحمد ظاهر',
        },
        role: {
          en: 'Founder & CEO',
          ar: 'المؤسس والرئيس التنفيذي',
        },
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        points: [
          {
            id: 'lead-pt-1',
            en: 'Businessman and expert',
            ar: 'رجل أعمال وخبير',
          },
          {
            id: 'lead-pt-2',
            en: 'Bachelor of Science in Mathematics, University of Baghdad, graduating among the top students in 2006',
            ar: 'بكالوريوس علوم في الرياضيات، جامعة بغداد، متخرج ضمن الطلبة الأوائل عام 2006',
          },
          {
            id: 'lead-pt-3',
            en: 'Professional Doctorate in Insurance and Medical and Professional Malpractice',
            ar: 'دكتوراه مهنية في التأمين والأخطاء الطبية والمهنية',
          },
        ],
      },
    ],
  },
  // Section 6: Our Management Team
  managementSection: {
    tagline: {
      en: 'OUR LEADERSHIP & MANAGEMENT',
      ar: 'فريق الإدارة والقيادة',
    },
    title: {
      en: 'Our Management Team',
      ar: 'فريق الإدارة لدينا',
    },
    description: {
      en: 'Specialized executive leadership across our three group divisions.',
      ar: 'قيادة تنفيذية متخصصة عبر أقسام مجموعتنا الثلاثة.',
    },
    divisions: [
      {
        id: 'div-1',
        badge: 'PI',
        companyName: {
          en: 'Projects Innovator',
          ar: 'مبتكر المشاريع',
        },
        description: {
          en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
          ar: 'تقديم حلول بناء وبنية تحتية مبتكرة تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
        },
        linkText: {
          en: 'Projects Innovator ↗',
          ar: 'مبتكر المشاريع ↗',
        },
        linkUrl: '/projects-innovator',
        logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-1-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-1-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
      {
        id: 'div-2',
        badge: 'AT',
        companyName: {
          en: 'Attractive',
          ar: 'أتراكتيف',
        },
        description: {
          en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
          ar: 'مجموعة أعمال متنوعة تقود التميز عبر الرعاية الصحية، البناء، التجارة، والاستثمار.',
        },
        linkText: {
          en: 'Attractive ↗',
          ar: 'أتراكتيف ↗',
        },
        linkUrl: '/attractive',
        logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-2-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-2-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
      {
        id: 'div-3',
        badge: 'MI',
        companyName: {
          en: 'Medics Innovator',
          ar: 'ميديكس إنوفيتور',
        },
        description: {
          en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
          ar: 'الارتقاء بالرعاية الصحية من خلال حلول طبية موثوقة ومنتجات رعاية صحية عالية الجودة والتزام بنتائج أفضل للمرضى.',
        },
        linkText: {
          en: 'Medics Innovator ↗',
          ar: 'ميديكس إنوفيتور ↗',
        },
        linkUrl: '/medics-innovator',
        logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-3-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-3-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
    ],
  },
  // Call to Action Banner
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية أو معدات أو حلول صيدلانية أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض سعر',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};



// Complete 9 CMS Tabs Configuration matching the user's reference design
export const ALL_CMS_TABS: CmsTabConfig[] = [
  {
    id: 'home',
    label: 'Home Page',
    labelAr: 'الصفحة الرئيسية',
    iconName: 'Home',
    description: 'Manage main hero title, tags, founder details, and our sectors portfolio.',
    groups: [
      {
        id: 'home-hero',
        title: { en: 'Section I: Hero & Founder Details', ar: 'القسم الأول: تفاصيل الواجهة الرئيسية والمؤسس' },
        description: { en: 'Manage main title, hero heading tag, description, and founder profile', ar: 'إدارة العنوان الرئيسي، الشعار، الوصف، والملف التعريفي للمؤسس' },
        iconName: 'Sparkles',
        accentColor: 'orange',
        items: [
          {
            id: 'hero-title-tag',
            title: { en: 'Main Title & Heading Tag', ar: 'العنوان الرئيسي والوسم الفرعي' },
            subtitle: { en: 'Core headline and badge for landing display', ar: 'العنوان البارز والوسم المعروض بالصفحة' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'orange',
          },
          {
            id: 'hero-description',
            title: { en: 'Hero Core Description', ar: 'الوصف الرئيسي للواجهة' },
            subtitle: { en: 'Primary mission and introductory copy in EN/AR', ar: 'الرسالة التمهيدية والنص التعريفي باللغتين' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'orange',
          },
          {
            id: 'hero-founder',
            title: { en: 'Founder Executive Profile', ar: 'الملف التعريفي للمؤسس التنفيذي' },
            subtitle: { en: 'Founder name, executive credentials, and portrait image', ar: 'اسم المؤسس، الخبرات التنفيذية، وصورة الملف' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'orange',
          },
        ],
      },
      {
        id: 'home-sectors',
        title: { en: 'Section II: About & Our Sectors', ar: 'القسم الثاني: عن الشركة وقطاعاتنا' },
        description: { en: 'Manage section feature image, location, and dynamic industry sectors list', ar: 'إدارة صورة القسم، الموقع الجغرافي، وقائمة القطاعات الحيوية' },
        iconName: 'Layers',
        accentColor: 'purple',
        items: [
          {
            id: 'sectors-overview',
            title: { en: 'Section Image & Geographic Location', ar: 'صورة القسم والموقع الجغرافي' },
            subtitle: { en: 'Headline image, regional presence, and overview text', ar: 'الصورة الرئيسية، التواجد الإقليمي، والنص العام' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'purple',
          },
          {
            id: 'sectors-portfolio',
            title: { en: 'Our Priority Sectors Portfolio', ar: 'محفظة القطاعات ذات الأولوية' },
            subtitle: { en: 'Interactive sector cards with icons and descriptions', ar: 'بطاقات القطاعات التفاعلية مع الأيقونات والشروحات' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'purple',
          },
        ],
      },
      {
        id: 'home-key-figures',
        title: { en: 'Section IV: Key Figures', ar: 'القسم الرابع: الأرقام الرئيسية' },
        description: { en: 'Highlight core quantitative figures and descriptive labels above the CTA banner', ar: 'عرض الأرقام الرئيسية والتسميات التوضيحية قبل بانر الدعوة لاتخاذ إجراء' },
        iconName: 'TrendingUp',
        accentColor: 'orange',
        items: [
          {
            id: 'key-figures-metrics',
            title: { en: 'Key Figures & Labels', ar: 'الأرقام والتسميات الرئيسية' },
            subtitle: { en: 'Numeric metrics with bilingual labels across sectors, suppliers, buildings, and hospitals', ar: 'مؤشرات رقمية مع تسميات ثنائية اللغة للقطاعات والموردين والمباني والمستشفيات' },
            status: 'Active',
            lastUpdated: '01 Dec 2026',
            badgeColor: 'orange',
          },
        ],
      },
    ],
  },
  {
    id: 'brands',
    label: 'Brand Logos',
    labelAr: 'شعارات العلامات التجارية',
    iconName: 'Sparkles',
    description: 'Centralized brand & partner logos displayed across all website sections and company pages.',
    groups: [
      {
        id: 'brands-group',
        title: { en: 'Centralized Brand Logos', ar: 'شعارات العلامات التجارية الموحدة' },
        description: { en: 'Manage partner, client, and investor logos shared across the entire platform', ar: 'إدارة شعارات الشركاء والعملاء والمستثمرين المعروضة عبر المنصة' },
        iconName: 'Sparkles',
        accentColor: 'orange',
        items: [
          {
            id: 'brands-header-item',
            title: { en: 'Section Header & Description', ar: 'عنوان القسم والوصف' },
            subtitle: { en: 'Tagline, title, and subtitle copy for brand logos showcase', ar: 'الشعار والعنوان والنص التوضيحي لمعرض العلامات التجارية' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'orange',
          },
          {
            id: 'brands-collection-item',
            title: { en: 'Brand Logos Collection', ar: 'مجموعة شعارات العلامات التجارية' },
            subtitle: { en: 'Partner logos, brand names, and external redirect links', ar: 'شعارات الشركاء، أسماء العلامات، والروابط الخارجية' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'green',
          },
        ],
      },
    ],
  },
  {
    id: 'our-companies',
    label: 'Our Companies',
    labelAr: 'شركاتنا المتخصصة',
    iconName: 'Building2',
    description: 'Specialized Companies & Divisions: Projects Innovator, Attractive, and Medics Innovator.',
    groups: [
      {
        id: 'our-companies-group',
        title: { en: 'Our Companies & Divisions', ar: 'الشركات والأقسام المتخصصة' },
        description: { en: 'Interlinked group entities with logos, descriptions, color themes, and dedicated pages', ar: 'كيانات المجموعة المترابطة مع الشعارات والأوصاف وألوان الهوية والصفحات المخصصة' },
        iconName: 'Building2',
        accentColor: 'blue',
        items: [
          {
            id: 'our-companies-header',
            title: { en: 'Section Header & Tagline', ar: 'عنوان وقسم الترويسة' },
            subtitle: { en: 'Section tagline, title, description, and status', ar: 'شعار القسم والعنوان والوصف وحالة النشر' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'blue',
          },
          {
            id: 'our-companies-cards',
            title: { en: 'Specialized Division Cards (3)', ar: 'بطاقات الشركات والأقسام (3)' },
            subtitle: { en: 'Project Innovator, Attractive, Medics Innovator links & color styling', ar: 'روابط وشعارات مبتكر المشاريع وأتراكتيف وميديكس إنوفيتور' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'purple',
          },
        ],
      },
    ],
  },
  {
    id: 'cta-banner',
    label: 'CTA Banner',
    labelAr: 'بانر اتخاذ إجراء',
    iconName: 'Zap',
    description: 'Centralized Call-To-Action banner with title, tagline, description, and action buttons shared across all pages.',
    groups: [
      {
        id: 'cta-banner-group',
        title: { en: 'Centralized Call-To-Action Banner', ar: 'بانر اتخاذ إجراء الموحد' },
        description: { en: 'Manage the global conversion banner used across Home and all subsidiary pages', ar: 'إدارة بانر التحويل الموحد المستخدم في الصفحة الرئيسية وكافة الصفحات التابعة' },
        iconName: 'Zap',
        accentColor: 'red',
        items: [
          {
            id: 'cta-banner-content',
            title: { en: 'Tagline, Main Title & Description', ar: 'الشعار، العنوان الرئيسي والوصف' },
            subtitle: { en: 'Global headlines and copy displayed across every page banner', ar: 'العناوين والنصوص المعروضة في بانر كافة الصفحات' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'orange',
          },
          {
            id: 'cta-banner-actions',
            title: { en: 'Primary & Secondary Action Buttons', ar: 'أزرار الإجراء الرئيسية والفرعية' },
            subtitle: { en: 'Button text labels, routes, and quote/contact triggers', ar: 'نصوص الأزرار والروابط وتوجيه طلبات الأسعار والتواصل' },
            status: 'Active',
            lastUpdated: '05 Nov 2026',
            badgeColor: 'blue',
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About Us',
    labelAr: 'من نحن',
    iconName: 'Info',
    description: 'Manage company mission, heritage, leadership, and operational culture.',
    groups: [
      {
        id: 'about-story',
        title: { en: 'Corporate Heritage & Mission', ar: 'إرث الشركة ورسالتها' },
        description: { en: 'Manage foundational story, mission, and long-term vision', ar: 'إدارة قصة التأسيس والرسالة والرؤية المستقبلية' },
        iconName: 'Info',
        accentColor: 'orange',
        items: [
          {
            id: 'about-story-item',
            title: { en: 'The Innovation Story', ar: 'قصة الابتكار' },
            subtitle: { en: 'Foundational history and key organizational milestones', ar: 'التاريخ التأسيسي وأهم المحطات البارزة' },
            status: 'Active',
            lastUpdated: '20 Jul 2026',
            badgeColor: 'orange',
          },
          {
            id: 'about-mission-item',
            title: { en: 'Vision & Mission Statement', ar: 'بيان الرؤية والرسالة' },
            subtitle: { en: 'Bilingual guiding purpose and institutional aspirations', ar: 'الهدف الاستراتيجي والتطلعات المؤسسية باللغتين' },
            status: 'Active',
            lastUpdated: '20 Jul 2026',
            badgeColor: 'orange',
          },
        ],
      },
      {
        id: 'about-values',
        title: { en: 'Core Values & Culture', ar: 'القيم الجوهرية وثقافة العمل' },
        description: { en: 'Manage guiding values and organizational governance principles', ar: 'إدارة المبادئ الحاكمة وقواعد الحوكمة المؤسسية' },
        iconName: 'Shield',
        accentColor: 'green',
        items: [
          {
            id: 'about-values-list',
            title: { en: 'Guiding Pillars & Ethics', ar: 'الركائز التوجيهية والأخلاقيات' },
            subtitle: { en: 'Transparency, excellence, and sustainable regional stewardship', ar: 'الشفافية، التميز، والاستدامة الإقليمية' },
            status: 'Active',
            lastUpdated: '17 Apr 2026',
            badgeColor: 'green',
          },
        ],
      },
    ],
  },
  {
    id: 'company',
    label: 'Company Profile',
    labelAr: 'ملف الشركة',
    iconName: 'Building2',
    description: 'Manage corporate legal identity, executive board, and institutional certifications.',
    groups: [
      {
        id: 'company-overview',
        title: { en: 'Corporate Structure & Credentials', ar: 'الهيكل المؤسسي والبيانات المعتمدة' },
        description: { en: 'Official registration numbers, tax identities, and executive structure', ar: 'أرقام السجلات الرسمية والهيكل الإداري التنفيذي' },
        iconName: 'Building2',
        accentColor: 'blue',
        items: [
          {
            id: 'company-identity',
            title: { en: 'Legal Identity & Registration', ar: 'الهوية القانونية والسجلات' },
            subtitle: { en: 'Commercial registrations, licensing, and corporate status', ar: 'السجل التجاري، التراخيص، والوضع القانوني' },
            status: 'Active',
            lastUpdated: '17 Apr 2026',
            badgeColor: 'blue',
          },
          {
            id: 'company-board',
            title: { en: 'Executive Leadership Board', ar: 'مجلس الإدارة والقيادة التنفيذية' },
            subtitle: { en: 'Officers, directors, and supervisory committee', ar: 'المدراء التنفيذيون وأعضاء اللجان الإشرافية' },
            status: 'Active',
            lastUpdated: '17 Apr 2026',
            badgeColor: 'blue',
          },
        ],
      },
      {
        id: 'company-certifications',
        title: { en: 'Accreditations & Badges', ar: 'الاعتمادات والشارات الرسمية' },
        description: { en: 'Manage ISO certifications, security audits, and alliance memberships', ar: 'إدارة شهادات الجودة والتدقيق الأمني وعضويات التحالف' },
        iconName: 'Shield',
        accentColor: 'purple',
        items: [
          {
            id: 'company-iso',
            title: { en: 'ISO & Compliance Registry', ar: 'سجل شهادات الجودة والامتثال' },
            subtitle: { en: 'Accredited quality frameworks and compliance badges', ar: 'أطر الجودة المعتمدة وشارات الامتثال الدولي' },
            status: 'Active',
            lastUpdated: '17 Apr 2026',
            badgeColor: 'purple',
          },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    labelAr: 'الخدمات',
    iconName: 'Zap',
    description: 'Manage core technology solutions, enterprise consulting, and specialized services.',
    groups: [
      {
        id: 'services-core',
        title: { en: 'Strategic Service Offerings', ar: 'باقات الخدمات الاستراتيجية' },
        description: { en: 'Primary consulting, advisory, and technology transformation modules', ar: 'الوحدات الاستشارية والتقنية والتحول الرقمي' },
        iconName: 'Zap',
        accentColor: 'orange',
        items: [
          {
            id: 'service-consulting',
            title: { en: 'Venture Advisory & Acceleration', ar: 'الاستشارات وتسريع المشاريع' },
            subtitle: { en: 'Sovereign venture setup and strategic market entrance', ar: 'تأسيس المشاريع السيادية والدخول الاستراتيجي للأسواق' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'orange',
          },
          {
            id: 'service-digital',
            title: { en: 'AI & Enterprise Transformation', ar: 'الذكاء الاصطناعي والتحول المؤسسي' },
            subtitle: { en: 'Next-generation system architecture and digital automation', ar: 'بنية الأنظمة المتقدمة والأتمتة الرقمية' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'orange',
          },
        ],
      },
    ],
  },
  {
    id: 'shop',
    label: 'Shop',
    labelAr: 'المتجر',
    iconName: 'ShoppingBag',
    description: 'Manage medical equipment, healthcare products catalog, certifications, and quote requests.',
    groups: [
      {
        id: 'shop-products',
        title: { en: 'Our Products & Medical Equipment', ar: 'منتجاتنا والمعدات الطبية' },
        description: { en: 'Medical monitoring, diagnostic ultrasound, infusion pumps, and clinical devices', ar: 'المراقبة الطبية، السونار التشخيصي، مضخات الحقن، والأجهزة السريرية' },
        iconName: 'ShoppingBag',
        accentColor: 'orange',
        items: [
          {
            id: 'shop-catalog',
            title: { en: 'Section 1: Our Products', ar: 'القسم الأول: منتجاتنا' },
            subtitle: { en: 'Featured medical devices, brands, specs & certifications', ar: 'الأجهزة الطبية المميزة، العلامات التجارية، والمواصفات والشهادات' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'orange',
          },
        ],
      },
    ],
  },
  {
    id: 'investment',
    label: 'Investment',
    labelAr: 'الاستثمار',
    iconName: 'TrendingUp',
    description: 'Manage sovereign venture initiatives, fund portfolios, and investor relations content.',
    groups: [
      {
        id: 'inv-portfolio',
        title: { en: 'Strategic Investment Portfolios', ar: 'المحافظ الاستثمارية الاستراتيجية' },
        description: { en: 'Asset allocations, priority venture funds, and co-investment programs', ar: 'توزيع الأصول، صناديق المشاريع ذات الأولوية، وبرامج الاستثمار المشترك' },
        iconName: 'TrendingUp',
        accentColor: 'green',
        items: [
          {
            id: 'inv-opportunities',
            title: { en: 'Venture Fund Programs', ar: 'برامج صناديق الاستثمار الجريء' },
            subtitle: { en: 'High-growth frontier tech and sustainable capital funds', ar: 'صناديق التكنولوجيا المتقدمة ورأس المال المستدام' },
            status: 'Active',
            lastUpdated: '26 Oct 2026',
            badgeColor: 'green',
          },
        ],
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    labelAr: 'المشاريع',
    iconName: 'FolderGit2',
    description: 'Smart city initiatives, digital transformation, sustainable energy, and strategic partnerships.',
    groups: [
      {
        id: 'proj-flagship',
        title: { en: 'Our Projects Portfolio', ar: 'محفظة مشاريعنا' },
        description: { en: 'Smart city, digital transformation, research, and community initiatives', ar: 'المدن الذكية، التحول الرقمي، الأبحاث، والمبادرات المجتمعية' },
        iconName: 'FolderGit2',
        accentColor: 'purple',
        items: [
          {
            id: 'proj-flagship-list',
            title: { en: 'Section 1: Our Projects', ar: 'القسم الأول: مشاريعنا' },
            subtitle: { en: '6 Featured strategic initiatives & milestones', ar: '6 مبادرات ومشاريع استراتيجية مميزة' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'purple',
          },
          {
            id: 'proj-banner',
            title: { en: "Section 2: Let's Work Together Banner", ar: 'القسم الثاني: بانر لنعمل معاً' },
            subtitle: { en: 'High-impact CTA banner and engagement quote route', ar: 'بانر دعوة العمل التفاعلي وتوجيه طلبات الأسعار' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
  {
    id: 'partners',
    label: 'Partners',
    labelAr: 'الشركاء',
    iconName: 'Users2',
    description: 'Manage global technology alliances, strategic collaborators, and partnership CTA banner.',
    groups: [
      {
        id: 'partners-alliances',
        title: { en: 'Our Partners & Global Collaborators', ar: 'شركاؤنا والتحالفات العالمية' },
        description: { en: 'Technology leaders, cloud providers, and creative strategic partners', ar: 'رواد التكنولوجيا، مزودو الخدمات السحابية، والشركاء الاستراتيجيين' },
        iconName: 'Users2',
        accentColor: 'blue',
        items: [
          {
            id: 'partners-list',
            title: { en: 'Section 1: Our Partners', ar: 'القسم الأول: شركاؤنا' },
            subtitle: { en: '6 Featured strategic corporate partners & credentials', ar: '6 شركاء استراتيجيين مميزين وبيانات الاعتماد' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'blue',
          },
          {
            id: 'partners-banner',
            title: { en: "Section 2: Let's Work Together Banner", ar: 'القسم الثاني: بانر لنعمل معاً' },
            subtitle: { en: 'Engagement quote banner and contact channels', ar: 'بانر طلب عروض الأسعار وقنوات التواصل' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    labelAr: 'اتصل بنا',
    iconName: 'Mail',
    description: 'Corporate office location, headquarters address, enquiry channels, and interactive maps.',
    groups: [
      {
        id: 'contact-channels',
        title: { en: 'Contact Channels & Headquarters', ar: 'قنوات التواصل والمقر الرئيسي' },
        description: { en: 'Manage inquiry routes, executive office contacts, and physical global locations', ar: 'إدارة قنوات الاستفسار، معلومات التواصل، والمواقع الجغرافية' },
        iconName: 'Mail',
        accentColor: 'red',
        items: [
          {
            id: 'contact-general',
            title: { en: 'Section 1: Contact Us & Enquiry', ar: 'القسم الأول: اتصل بنا والاستفسارات' },
            subtitle: { en: 'Header headlines, descriptions, and enquiry form routing', ar: 'العناوين الرئيسية ونصوص نموذج الاستفسار' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'red',
          },
          {
            id: 'contact-offices',
            title: { en: 'Section 2: Corporate Office & Map', ar: 'القسم الثاني: المكتب الرئيسي والخريطة' },
            subtitle: { en: 'Headquarters address, email, phone, and interactive Google Maps', ar: 'عنوان المقر، البريد، الهاتف، وخريطة جوجل التفاعلية' },
            status: 'Active',
            lastUpdated: '30 Oct 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
  {
    id: 'projects-innovator',
    label: 'Projects Innovator',
    labelAr: 'مبتكر المشاريع',
    iconName: 'Building2',
    description: 'Holding entity banner, about profile, and work together banner.',
    groups: [
      {
        id: 'pi-overview',
        title: { en: 'Projects Innovator Division', ar: 'قسم مبتكر المشاريع' },
        description: { en: 'Manage public holding entity landing page sections', ar: 'إدارة أقسام صفحة الكيان القابض' },
        iconName: 'Building2',
        accentColor: 'red',
        items: [
          {
            id: 'pi-hero',
            title: { en: 'Section 1: Banner', ar: 'القسم الأول: بانر الواجهة' },
            subtitle: { en: 'Building Tomorrow Through Innovation', ar: 'بناء الغد من خلال الابتكار' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'red',
          },
          {
            id: 'pi-about',
            title: { en: 'Section 2: About Projects Innovator', ar: 'القسم الثاني: عن مبتكر المشاريع' },
            subtitle: { en: 'Holding entity platform for sustainable growth', ar: 'منصة الكيان القابض للنمو المستدام' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'purple',
          },
          {
            id: 'pi-banner-cta',
            title: { en: 'Section 3: Let\'s Work Together Banner', ar: 'القسم الثالث: بانر لنعمل معاً' },
            subtitle: { en: 'Call-to-action banner, quotes, and enquiries', ar: 'بانر الحث على اتخاذ إجراء وطلب عروض الأسعار' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
  {
    id: 'attractive',
    label: 'Attractive',
    labelAr: 'أتراكتيف',
    iconName: 'Sparkles',
    description: 'Attractive company hero banner, about profile, and partnership banner.',
    groups: [
      {
        id: 'att-overview',
        title: { en: 'Attractive Division', ar: 'قسم شركة أتراكتيف' },
        description: { en: 'Manage Attractive company hero, profile, and partnership banner', ar: 'إدارة واجهة أتراكتيف والملف التعريفي وبانر الشراكة' },
        iconName: 'Sparkles',
        accentColor: 'blue',
        items: [
          {
            id: 'att-hero',
            title: { en: 'Section 1: Banner', ar: 'القسم الأول: بانر الواجهة' },
            subtitle: { en: 'Logo, headline, highlight, description, and hero background', ar: 'الشعار والعنوان والوصف وخلفية الواجهة' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'blue',
          },
          {
            id: 'att-about',
            title: { en: 'Section 2: About Attractive', ar: 'القسم الثاني: عن أتراكتيف' },
            subtitle: { en: 'Tagline, mission story, and building visual', ar: 'الشعار الفرعي ورؤية الشركة وصورة المقر' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'purple',
          },
          {
            id: 'att-cta',
            title: { en: 'Section 3: Let\'s Work Together Banner', ar: 'القسم الثالث: بانر لنعمل معاً' },
            subtitle: { en: 'Bottom partnership call-to-action and quote triggers', ar: 'دعوة الشراكة السفلية وطلب عروض الأسعار' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
  {
    id: 'medics-innovator',
    label: 'Medics Innovator',
    labelAr: 'ميديكس إنوفيتور',
    iconName: 'Stethoscope',
    description: 'Medics Innovator medical division hero, clinical profile, and consultation banner.',
    groups: [
      {
        id: 'mi-overview',
        title: { en: 'Medics Innovator Division', ar: 'قسم ميديكس إنوفيتور' },
        description: { en: 'Manage clinical technologies landing page hero, profile, and banner', ar: 'إدارة صفحة التقنيات السريرية والملف التعريفي وبانر الشراكة' },
        iconName: 'Stethoscope',
        accentColor: 'blue',
        items: [
          {
            id: 'mi-hero',
            title: { en: 'Section 1: Banner', ar: 'القسم الأول: بانر الواجهة' },
            subtitle: { en: 'Logo, clinical headline, highlight, and medical background', ar: 'الشعار والعنوان الطبي والوصف وخلفية الواجهة' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'blue',
          },
          {
            id: 'mi-about',
            title: { en: 'Section 2: About Medics Innovator', ar: 'القسم الثاني: عن ميديكس إنوفيتور' },
            subtitle: { en: 'Clinical excellence tagline, story, and hospital image', ar: 'رؤية التميز السريري وصورة المنشأة' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'purple',
          },
          {
            id: 'mi-cta',
            title: { en: 'Section 3: Let\'s Work Together Banner', ar: 'القسم الثالث: بانر لنعمل معاً' },
            subtitle: { en: 'Healthcare partnership call-to-action and clinical consultations', ar: 'دعوة الشراكة الطبية والاستشارات السريرية' },
            status: 'Active',
            lastUpdated: '02 Nov 2026',
            badgeColor: 'red',
          },
        ],
      },
    ],
  },
];

const CACHE_KEY = 'cms_home_data';
const TABS_CACHE_KEY = 'cms_all_tabs_data';

const ABOUT_CACHE_KEY = 'cms_about_data';
const COMPANY_CACHE_KEY = 'cms_company_data';
const SERVICES_CACHE_KEY = 'cms_services_data';
const SHOP_CACHE_KEY = 'cms_shop_data';
const PROJECTS_CACHE_KEY = 'cms_projects_data';
const PARTNERS_CACHE_KEY = 'cms_partners_data';
const CONTACT_CACHE_KEY = 'cms_contact_data';
const PROJECTS_INNOVATOR_CACHE_KEY = 'cms_projects_innovator_data';
const ATTRACTIVE_CACHE_KEY = 'cms_attractive_data';
const MEDICS_INNOVATOR_CACHE_KEY = 'cms_medics_innovator_data';
const INVESTMENT_CACHE_KEY = 'cms_investment_data';

async function cmsFetch(url: string, init?: RequestInit, silent = false): Promise<Response> {
  const res = await fetch(url, init);
  if (res.status === 404 && !silent) {
    const cleanUrl = url.replace(API_BASE, '');
    toast.error(`404 Not Found: Server endpoint does not exist (${cleanUrl})`);
  }
  return res;
}

export const cmsService = {


  // CMS Investment Services
  async getCmsInvestment(): Promise<CmsInvestmentData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/investment`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(INVESTMENT_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default investment data:', err);
      const cached = localStorage.getItem(INVESTMENT_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsInvestmentData;
    }
  },

  async updateCmsInvestment(data: CmsInvestmentData): Promise<CmsInvestmentData> {
    try {
      localStorage.setItem(INVESTMENT_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/investment`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(INVESTMENT_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Contact Services
  async getCmsContact(): Promise<CmsContactData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/contact`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(CONTACT_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default contact data:', err);
      const cached = localStorage.getItem(CONTACT_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsContactData;
    }
  },

  async updateCmsContact(data: CmsContactData): Promise<CmsContactData> {
    try {
      localStorage.setItem(CONTACT_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/contact`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(CONTACT_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  async updateContactLocations(locations: OfficeLocation[]): Promise<CmsContactData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/contact/locations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ locations }),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(CONTACT_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      const current = await this.getCmsContact();
      const updated = {
        ...current,
        corporateOfficeSection: {
          ...current.corporateOfficeSection,
          locations,
        },
      };
      return await this.updateCmsContact(updated);
    } catch (err) {
      console.warn('Backend location update failed, falling back to full CMS contact update:', err);
      const current = await this.getCmsContact();
      const primaryLoc = locations.find((l) => l.isPrimary) || locations[0];
      const updated: CmsContactData = {
        ...current,
        corporateOfficeSection: {
          ...current.corporateOfficeSection,
          locations,
          ...(primaryLoc
            ? {
                addressLabel: primaryLoc.label || current.corporateOfficeSection.addressLabel,
                addressLine1: primaryLoc.name || current.corporateOfficeSection.addressLine1,
                addressLine2: primaryLoc.addressLine2 || current.corporateOfficeSection.addressLine2,
                addressCityCountry: primaryLoc.cityCountry || current.corporateOfficeSection.addressCityCountry,
                emailLabel: primaryLoc.emailLabel || current.corporateOfficeSection.emailLabel,
                emailValue: primaryLoc.email || current.corporateOfficeSection.emailValue,
              }
            : {}),
        },
      };
      return await this.updateCmsContact(updated);
    }
  },

  // CMS Projects Innovator Services
  async getCmsProjectsInnovator(): Promise<CmsProjectsInnovatorData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/projects-innovator`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(PROJECTS_INNOVATOR_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default projects innovator data:', err);
      const cached = localStorage.getItem(PROJECTS_INNOVATOR_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsProjectsInnovatorData;
    }
  },

  async updateCmsProjectsInnovator(data: CmsProjectsInnovatorData): Promise<CmsProjectsInnovatorData> {
    try {
      localStorage.setItem(PROJECTS_INNOVATOR_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/projects-innovator`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(PROJECTS_INNOVATOR_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Attractive Services
  async getCmsAttractive(): Promise<CmsAttractiveData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/attractive`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(ATTRACTIVE_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default Attractive data:', err);
      const cached = localStorage.getItem(ATTRACTIVE_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsAttractiveData;
    }
  },

  async updateCmsAttractive(data: CmsAttractiveData): Promise<CmsAttractiveData> {
    try {
      localStorage.setItem(ATTRACTIVE_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/attractive`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(ATTRACTIVE_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Medics Innovator Services
  async getCmsMedicsInnovator(): Promise<CmsMedicsInnovatorData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/medics-innovator`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(MEDICS_INNOVATOR_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default Medics Innovator data:', err);
      const cached = localStorage.getItem(MEDICS_INNOVATOR_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsMedicsInnovatorData;
    }
  },

  async updateCmsMedicsInnovator(data: CmsMedicsInnovatorData): Promise<CmsMedicsInnovatorData> {
    try {
      localStorage.setItem(MEDICS_INNOVATOR_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/medics-innovator`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(MEDICS_INNOVATOR_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Partners Services
  async getCmsPartners(): Promise<CmsPartnersData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/partners`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(PARTNERS_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default partners data:', err);
      const cached = localStorage.getItem(PARTNERS_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsPartnersData;
    }
  },

  async updateCmsPartners(data: CmsPartnersData): Promise<CmsPartnersData> {
    try {
      localStorage.setItem(PARTNERS_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/partners`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(PARTNERS_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Projects Services
  async getCmsProjects(categoryTag?: string): Promise<CmsProjectsData> {
    try {
      const url =
        categoryTag && categoryTag.toLowerCase() !== 'all'
          ? `${API_BASE}/api/cms/projects?category=${encodeURIComponent(categoryTag)}`
          : `${API_BASE}/api/cms/projects`;
      const res = await cmsFetch(url);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        if (!categoryTag || categoryTag.toLowerCase() === 'all') {
          localStorage.setItem(PROJECTS_CACHE_KEY, JSON.stringify(data.data));
        }
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default projects data:', err);
      const cached = localStorage.getItem(PROJECTS_CACHE_KEY);
      const baseData: CmsProjectsData = cached ? JSON.parse(cached) : initialCmsProjectsData;
      if (categoryTag && categoryTag.toLowerCase() !== 'all') {
        const norm = categoryTag.toLowerCase().trim();
        const filtered = (baseData.headerSection?.projects || []).filter((p: ProjectCard) => {
          const en = (p.category?.en || '').toLowerCase().trim();
          const ar = (p.category?.ar || '').toLowerCase().trim();
          return en === norm || ar === norm || en.includes(norm) || ar.includes(norm);
        });
        return {
          ...baseData,
          headerSection: {
            ...baseData.headerSection,
            projects: filtered,
          },
        };
      }
      return baseData;
    }
  },

  async filterProjects(
    categoryTag: string
  ): Promise<{
    projects: ProjectCard[];
    total: number;
    availableCategories: ProjectCategoryTag[];
    data: CmsProjectsData;
  }> {
    const fullData = await this.getCmsProjects(categoryTag);
    return {
      projects: fullData.headerSection?.projects || [],
      total: (fullData.headerSection?.projects || []).length,
      availableCategories:
        fullData.headerSection?.categories || fullData.headerSection?.availableCategories || [],
      data: fullData,
    };
  },

  async getProjectCategories(): Promise<ProjectCategoryTag[]> {
    const fullData = await this.getCmsProjects();
    return fullData.headerSection?.categories || fullData.headerSection?.availableCategories || [];
  },

  async updateCmsProjects(data: CmsProjectsData): Promise<CmsProjectsData> {
    try {
      localStorage.setItem(PROJECTS_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/projects`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(PROJECTS_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  // CMS Shop Services
  async getCmsShop(params?: { division?: string; category?: string; search?: string }): Promise<CmsShopData> {
    try {
      const qs = new URLSearchParams();
      if (params?.division && params.division !== 'all') qs.append('division', params.division);
      if (params?.category && params.category !== 'all') qs.append('category', params.category);
      if (params?.search && params.search.trim()) qs.append('search', params.search.trim());
      const queryStr = qs.toString() ? `?${qs.toString()}` : '';

      const res = await cmsFetch(`${API_BASE}/api/cms/shop${queryStr}`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        if (!queryStr) {
          localStorage.setItem(SHOP_CACHE_KEY, JSON.stringify(data.data));
        }
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default shop data:', err);
      const cached = localStorage.getItem(SHOP_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsShopData;
    }
  },

  async getShopFilters(lang: 'en' | 'ar' = 'en'): Promise<ShopDynamicFilters> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/shop/filters?lang=${lang}`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json?.data) {
          return json.data;
        }
      }
    } catch {
      // Fallback to client derivation
    }

    const shop = await this.getCmsShop();
    const list = shop?.headerSection?.products || [];
    const collect = (extract: (p: ShopProductCard) => Array<{ en: string; ar: string }>) => {
      const map = new Map<string, ShopFilterOption>();
      for (const p of list) {
        for (const rawItem of extract(p)) {
          const valEn = String(rawItem.en || '').trim();
          const valAr = String(rawItem.ar || valEn).trim();
          if (!valEn || /^(n\/?a|none|null|-+|quote\s*only|fixed\s*price)$/i.test(valEn)) continue;
          const key = valEn.toLowerCase();
          if (!map.has(key)) {
            map.set(key, {
              value: valEn,
              label: lang === 'ar' ? valAr : valEn,
              en: valEn,
              ar: valAr,
              labelEn: valEn,
              labelAr: valAr,
              labels: { en: valEn, ar: valAr },
              count: 0,
            });
          }
          map.get(key)!.count += 1;
        }
      }
      return Array.from(map.values()).sort((a, b) => a.en.localeCompare(b.en));
    };

    const categories = collect((p) => {
      const cats = p.categories?.length ? p.categories : p.category ? [p.category] : [];
      return cats.map((c, idx) => ({
        en: c,
        ar: p.categoriesAr?.[idx] || (idx === 0 ? p.categoryAr : '') || c,
      }));
    });
    const productTypes = collect((p) =>
      p.productType
        ? [
            {
              en: p.productType,
              ar:
                p.productTypeAr ||
                SHOP_PRODUCT_TYPE_AR_MAP[p.productType.trim().toLowerCase()] ||
                p.productType,
            },
          ]
        : []
    );
    const dosageForms = collect((p) => {
      const df = (p.dosageForm || p.dosageFormStrength || '').trim();
      const dfAr = (p.dosageFormAr || p.dosageFormStrengthAr || df).trim();
      return df ? [{ en: df, ar: dfAr || df }] : [];
    });
    const manufacturers = collect((p) => {
      const m = (p.manufacturer || p.brand?.en || '').trim();
      const mAr = (p.manufacturerAr || p.brand?.ar || m).trim();
      return m ? [{ en: m, ar: mAr || m }] : [];
    });
    const divisions = collect((p) => (p.division ? [{ en: p.division, ar: p.division }] : []));

    const localize = (items: ShopFilterOption[], target: 'en' | 'ar') =>
      items.map((x) => ({ ...x, label: target === 'ar' ? x.ar : x.en }));

    const enView: ShopDynamicFiltersLocale = {
      categories: localize(categories, 'en'),
      productTypes: localize(productTypes, 'en'),
      dosageForms: localize(dosageForms, 'en'),
      manufacturers: localize(manufacturers, 'en'),
      divisions: localize(divisions, 'en'),
      categoryTags: categories.map((x) => x.en),
      productTypeTags: productTypes.map((x) => x.en),
      dosageFormTags: dosageForms.map((x) => x.en),
      manufacturerTags: manufacturers.map((x) => x.en),
      divisionTags: divisions.map((x) => x.en),
    };
    const arView: ShopDynamicFiltersLocale = {
      categories: localize(categories, 'ar'),
      productTypes: localize(productTypes, 'ar'),
      dosageForms: localize(dosageForms, 'ar'),
      manufacturers: localize(manufacturers, 'ar'),
      divisions: localize(divisions, 'ar'),
      categoryTags: categories.map((x) => x.ar),
      productTypeTags: productTypes.map((x) => x.ar),
      dosageFormTags: dosageForms.map((x) => x.ar),
      manufacturerTags: manufacturers.map((x) => x.ar),
      divisionTags: divisions.map((x) => x.ar),
    };

    return {
      lang,
      categories: lang === 'ar' ? arView.categories : enView.categories,
      productTypes: lang === 'ar' ? arView.productTypes : enView.productTypes,
      dosageForms: lang === 'ar' ? arView.dosageForms : enView.dosageForms,
      manufacturers: lang === 'ar' ? arView.manufacturers : enView.manufacturers,
      divisions: lang === 'ar' ? arView.divisions : enView.divisions,
      categoryTags: lang === 'ar' ? arView.categoryTags : enView.categoryTags,
      categoryTagsEn: enView.categoryTags,
      categoryTagsAr: arView.categoryTags,
      productTypeTags: lang === 'ar' ? arView.productTypeTags : enView.productTypeTags,
      productTypeTagsEn: enView.productTypeTags,
      productTypeTagsAr: arView.productTypeTags,
      dosageFormTags: lang === 'ar' ? arView.dosageFormTags : enView.dosageFormTags,
      dosageFormTagsEn: enView.dosageFormTags,
      dosageFormTagsAr: arView.dosageFormTags,
      manufacturerTags: lang === 'ar' ? arView.manufacturerTags : enView.manufacturerTags,
      manufacturerTagsEn: enView.manufacturerTags,
      manufacturerTagsAr: arView.manufacturerTags,
      divisionTags: lang === 'ar' ? arView.divisionTags : enView.divisionTags,
      en: enView,
      ar: arView,
    };
  },

  async filterCmsShopPaginated(params: {
    division?: string;
    category?: string;
    productType?: string;
    dosageForm?: string;
    manufacturer?: string;
    search?: string;
    lang?: 'en' | 'ar';
    page?: number;
    limit?: number;
  }): Promise<{ products: ShopProductCard[]; pagination: ShopPagination }> {
    try {
      const qs = new URLSearchParams();
      if (params.division && params.division !== 'all') qs.append('division', params.division);
      if (params.category && params.category !== 'all') qs.append('category', params.category);
      if (params.productType && params.productType !== 'all') qs.append('productType', params.productType);
      if (params.dosageForm && params.dosageForm !== 'all') qs.append('dosageForm', params.dosageForm);
      if (params.manufacturer && params.manufacturer !== 'all') qs.append('manufacturer', params.manufacturer);
      if (params.search && params.search.trim()) qs.append('search', params.search.trim());
      if (params.lang) qs.append('lang', params.lang);
      if (params.page && params.page > 0) qs.append('page', String(params.page));
      if (params.limit && params.limit > 0) qs.append('limit', String(params.limit));

      const res = await cmsFetch(`${API_BASE}/api/cms/shop/filter?${qs.toString()}`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && Array.isArray(json?.data?.products)) {
          const products = json.data.products as ShopProductCard[];
          const fallbackTotal = json?.data?.total ?? products.length;
          const pagination: ShopPagination = json?.pagination ||
            json?.data?.pagination || {
              page: params.page || 1,
              limit: params.limit || fallbackTotal,
              total: fallbackTotal,
              totalItems: fallbackTotal,
              totalPages: fallbackTotal > 0 ? 1 : 0,
              count: products.length,
              hasNextPage: false,
              hasPrevPage: false,
              nextPage: null,
              prevPage: null,
              isPaginated: Boolean(params.page || params.limit),
            };
          return { products, pagination };
        }
      }
    } catch {
      // Fallback to client-side filtering on cached shop data
    }

    const shop = await this.getCmsShop();
    const list = shop?.headerSection?.products || [];
    const divNorm = (params.division || '').trim().toLowerCase();
    const catNorm = (params.category || '').trim().toLowerCase();
    const typeNorm = (params.productType || '').trim().toLowerCase();
    const dosageNorm = (params.dosageForm || '').trim().toLowerCase();
    const mfgNorm = (params.manufacturer || '').trim().toLowerCase();
    const searchNorm = (params.search || '').trim().toLowerCase();

    const filtered = list.filter((p) => {
      if (divNorm && divNorm !== 'all') {
        const pd = (p.division || '').trim().toLowerCase();
        if (!pd || (!pd.includes(divNorm) && !divNorm.includes(pd))) return false;
      }
      if (catNorm && catNorm !== 'all') {
        const cats = [...(p.categories || []), ...(p.categoriesAr || []), p.category || '', p.categoryAr || '']
          .map((c) => c.trim().toLowerCase())
          .filter(Boolean);
        if (!cats.some((c) => c === catNorm)) return false;
      }
      if (typeNorm && typeNorm !== 'all') {
        const pts = [p.productType, p.productTypeAr]
          .filter(Boolean)
          .map((v) => String(v).trim().toLowerCase());
        if (!pts.some((v) => v === typeNorm)) return false;
      }
      if (dosageNorm && dosageNorm !== 'all') {
        const dfs = [p.dosageForm, p.dosageFormStrength, p.dosageFormAr, p.dosageFormStrengthAr]
          .filter(Boolean)
          .map((v) => String(v).trim().toLowerCase());
        if (!dfs.some((v) => v === dosageNorm)) return false;
      }
      if (mfgNorm && mfgNorm !== 'all') {
        const m = [p.manufacturer, p.manufacturerAr, p.brand?.en, p.brand?.ar]
          .filter(Boolean)
          .map((v) => String(v).trim().toLowerCase());
        if (!m.some((v) => v === mfgNorm)) return false;
      }
      if (searchNorm) {
        const hay = `${p.name?.en || ''} ${p.name?.ar || ''} ${p.genericName || ''} ${p.genericNameAr || ''}`.toLowerCase();
        if (!hay.includes(searchNorm)) return false;
      }
      return true;
    });

    const isPaginated = Boolean(params.page || params.limit);
    const totalItems = filtered.length;
    const limit = isPaginated ? Math.max(1, params.limit || 12) : totalItems;
    const page = isPaginated ? Math.max(1, params.page || 1) : 1;
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / Math.max(1, limit));
    const items = isPaginated ? filtered.slice((page - 1) * limit, page * limit) : filtered;

    return {
      products: items,
      pagination: {
        page,
        limit,
        total: totalItems,
        totalItems,
        totalPages,
        count: items.length,
        hasNextPage: totalPages > 0 && page < totalPages,
        hasPrevPage: page > 1 && totalPages > 0,
        nextPage: totalPages > 0 && page < totalPages ? page + 1 : null,
        prevPage: page > 1 && totalPages > 0 ? page - 1 : null,
        isPaginated,
      },
    };
  },

  async filterCmsShop(params: {
    division?: string;
    category?: string;
    productType?: string;
    dosageForm?: string;
    manufacturer?: string;
    search?: string;
    lang?: 'en' | 'ar';
    page?: number;
    limit?: number;
  }): Promise<ShopProductCard[]> {
    const result = await this.filterCmsShopPaginated(params);
    return result.products;
  },

  async updateCmsShop(data: CmsShopData): Promise<CmsShopData> {
    try {
      localStorage.setItem(SHOP_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/shop`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(SHOP_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  async bulkImportShopProducts(
    payload: { products: ShopProductCard[]; mode?: 'append' | 'replace' } | FormData
  ): Promise<{ success: boolean; message: string; count: number; data: CmsShopData }> {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const res = await cmsFetch(`${API_BASE}/api/cms/shop/bulk-import`, {
      method: 'POST',
      headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
      body: isFormData ? payload : JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Bulk import failed with status ${res.status}`);
    }
    const result = await res.json();
    if (result && result.success && result.data) {
      localStorage.setItem(SHOP_CACHE_KEY, JSON.stringify(result.data));
    }
    return result;
  },

  async updateSingleShopProduct(
    productIdOrSlug: string,
    updatedProduct: Partial<ShopProductCard>
  ): Promise<CmsShopData> {
    const current = await this.getCmsShop();
    const existingList = current?.headerSection?.products || [];
    const targetIdx = existingList.findIndex(
      (p, i) =>
        (p.id && p.id === productIdOrSlug) ||
        (p.slug && p.slug === productIdOrSlug) ||
        `prod-${i}` === productIdOrSlug
    );
    let nextList: ShopProductCard[];
    if (targetIdx !== -1) {
      nextList = existingList.map((p, i) =>
        i === targetIdx ? ({ ...p, ...updatedProduct } as ShopProductCard) : p
      );
    } else {
      nextList = [...existingList, updatedProduct as ShopProductCard];
    }
    const nextShopData: CmsShopData = {
      ...current,
      headerSection: {
        ...current.headerSection,
        products: nextList,
      },
    };
    return this.updateCmsShop(nextShopData);
  },

  async deleteShopProduct(productIdOrSlug: string): Promise<CmsShopData> {
    const current = await this.getCmsShop();
    const existingList = current?.headerSection?.products || [];
    const nextList = existingList.filter(
      (p, i) =>
        p.id !== productIdOrSlug &&
        p.slug !== productIdOrSlug &&
        `prod-${i}` !== productIdOrSlug
    );
    const nextShopData: CmsShopData = {
      ...current,
      headerSection: {
        ...current.headerSection,
        products: nextList,
      },
    };
    return this.updateCmsShop(nextShopData);
  },

  // CMS Services
  async getCmsServices(): Promise<CmsServicesData> {
    try {
      const res = await cmsFetch(`${API_BASE}/services`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.success) {
          const mainTitle =
            data.title ||
            (data.data && !Array.isArray(data.data) ? data.data.title : undefined) ||
            initialCmsServicesData.title;
          const mainDesc =
            data.description ||
            (data.data && !Array.isArray(data.data) ? data.data.description : undefined) ||
            initialCmsServicesData.description;
          const payload: CmsServicesData = {
            ...initialCmsServicesData,
            title: mainTitle,
            description: mainDesc,
            headerSection: {
              ...initialCmsServicesData.headerSection,
              title: mainTitle,
              description: mainDesc,
            },
            businessAreasSection: {
              ...initialCmsServicesData.businessAreasSection,
              title: mainTitle,
              description: mainDesc,
              cards: [],
            },
            cards: [],
          };
          localStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(payload));
          return payload;
        }
      }
    } catch (err) {
      console.warn('Backend /services unavailable, trying /api/services or cache:', err);
    }

    try {
      const res2 = await cmsFetch(`${API_BASE}/api/services`);
      if (res2.ok) {
        const data = await res2.json();
        if (data && data.success) {
          const mainTitle =
            data.title ||
            (data.data && !Array.isArray(data.data) ? data.data.title : undefined) ||
            initialCmsServicesData.title;
          const mainDesc =
            data.description ||
            (data.data && !Array.isArray(data.data) ? data.data.description : undefined) ||
            initialCmsServicesData.description;
          const payload: CmsServicesData = {
            ...initialCmsServicesData,
            title: mainTitle,
            description: mainDesc,
            headerSection: {
              ...initialCmsServicesData.headerSection,
              title: mainTitle,
              description: mainDesc,
            },
            businessAreasSection: {
              ...initialCmsServicesData.businessAreasSection,
              title: mainTitle,
              description: mainDesc,
              cards: [],
            },
            cards: [],
          };
          localStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(payload));
          return payload;
        }
      }
    } catch {
      // ignore
    }

    const cached = localStorage.getItem(SERVICES_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsServicesData;
  },

  async updateCmsServices(data: CmsServicesData): Promise<CmsServicesData> {
    try {
      localStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/services`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const result = await res.json();
        if (result && result.success) {
          const mainTitle =
            result.title ||
            data.title ||
            data.businessAreasSection?.title ||
            initialCmsServicesData.title;
          const mainDesc =
            result.description ||
            data.description ||
            data.businessAreasSection?.description ||
            initialCmsServicesData.description;
          const payload: CmsServicesData = {
            ...initialCmsServicesData,
            ...data,
            title: mainTitle,
            description: mainDesc,
            headerSection: {
              ...initialCmsServicesData.headerSection,
              title: mainTitle,
              description: mainDesc,
            },
            businessAreasSection: {
              ...initialCmsServicesData.businessAreasSection,
              title: mainTitle,
              description: mainDesc,
              cards: [],
            },
            cards: [],
          };
          localStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(payload));
          return payload;
        }
      }

      // Fallback: /api/services
      const res2 = await cmsFetch(`${API_BASE}/api/services`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (res2.ok) {
        const result = await res2.json();
        if (result && result.success) {
          const mainTitle =
            result.title ||
            data.title ||
            data.businessAreasSection?.title ||
            initialCmsServicesData.title;
          const mainDesc =
            result.description ||
            data.description ||
            data.businessAreasSection?.description ||
            initialCmsServicesData.description;
          const payload: CmsServicesData = {
            ...initialCmsServicesData,
            ...data,
            title: mainTitle,
            description: mainDesc,
            headerSection: {
              ...initialCmsServicesData.headerSection,
              title: mainTitle,
              description: mainDesc,
            },
            businessAreasSection: {
              ...initialCmsServicesData.businessAreasSection,
              title: mainTitle,
              description: mainDesc,
              cards: [],
            },
            cards: [],
          };
          localStorage.setItem(SERVICES_CACHE_KEY, JSON.stringify(payload));
          return payload;
        }
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },


  // CMS Company Profile Services
  async getCmsCompany(): Promise<CmsCompanyData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/company`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(COMPANY_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default company data:', err);
      const cached = localStorage.getItem(COMPANY_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsCompanyData;
    }
  },

  async updateCmsCompany(data: CmsCompanyData): Promise<CmsCompanyData> {
    try {
      localStorage.setItem(COMPANY_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/company`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(COMPANY_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },


  // CMS About Us Services
  async getCmsAbout(): Promise<CmsAboutData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/about`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data && data.success && data.data) {
        localStorage.setItem(ABOUT_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
      throw new Error('Invalid response structure');
    } catch (err) {
      console.warn('Backend unavailable, falling back to cached or default about data:', err);
      const cached = localStorage.getItem(ABOUT_CACHE_KEY);
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          // ignore
        }
      }
      return initialCmsAboutData;
    }
  },

  async updateCmsAbout(data: CmsAboutData): Promise<CmsAboutData> {
    try {
      localStorage.setItem(ABOUT_CACHE_KEY, JSON.stringify(data));
      const res = await cmsFetch(`${API_BASE}/api/cms/about`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result && result.success && result.data) {
        localStorage.setItem(ABOUT_CACHE_KEY, JSON.stringify(result.data));
        return result.data;
      }
      return data;
    } catch (err) {
      console.warn('Backend save failed, saved to local cache:', err);
      return data;
    }
  },

  async getCmsHome(): Promise<CmsHomeData> {
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/home`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && data.data) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
    } catch (err) {
      console.warn('Backend unavailable or error, reading from local cache:', err);
    }

    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsHomeData;
  },

  async updateCmsHome(payload: CmsHomeData): Promise<{ success: boolean; data?: CmsHomeData; message?: string }> {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/home`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save to backend, saved to local cache:', err);
      return {
        success: true,
        data: payload,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async getCmsCtaBanner(): Promise<CmsCtaBannerData> {
    const CTA_CACHE_KEY = 'cms_cta_banner_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/cta-banner`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && data.data) {
        localStorage.setItem(CTA_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
    } catch (err) {
      console.warn('Backend unavailable or error for CTA banner, reading from local cache:', err);
    }

    const cached = localStorage.getItem(CTA_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsCtaBannerData;
  },

  async updateCmsCtaBanner(payload: Partial<CmsCtaBannerData>): Promise<{ success: boolean; data?: CmsCtaBannerData; message?: string }> {
    const CTA_CACHE_KEY = 'cms_cta_banner_data';
    const merged = { ...initialCmsCtaBannerData, ...payload };
    localStorage.setItem(CTA_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/cta-banner`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save CTA banner to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async getCmsKeyFigures(): Promise<CmsKeyFiguresData> {
    const KEY_FIGURES_CACHE_KEY = 'cms_key_figures_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/key-figures`, undefined, true);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && data.data) {
        localStorage.setItem(KEY_FIGURES_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
    } catch (err) {
      console.warn('Backend unavailable or error for Key Figures, reading from local cache:', err);
    }

    const cached = localStorage.getItem(KEY_FIGURES_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsKeyFiguresData;
  },

  async updateCmsKeyFigures(
    payload: Partial<CmsKeyFiguresData>
  ): Promise<{ success: boolean; data?: CmsKeyFiguresData; message?: string }> {
    const KEY_FIGURES_CACHE_KEY = 'cms_key_figures_data';
    const merged: CmsKeyFiguresData = {
      ...initialCmsKeyFiguresData,
      ...payload,
      figures: Array.isArray(payload?.figures) ? payload.figures : initialCmsKeyFiguresData.figures,
    };
    localStorage.setItem(KEY_FIGURES_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(
        `${API_BASE}/api/cms/key-figures`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(merged),
        },
        true
      );
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save Key Figures to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async getCmsBrands(): Promise<CmsBrandsData> {
    const BRANDS_CACHE_KEY = 'cms_brands_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/brands`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      if (data.success && data.data) {
        localStorage.setItem(BRANDS_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
    } catch (err) {
      console.warn('Backend unavailable or error for Brands, reading from local cache:', err);
    }

    const cached = localStorage.getItem(BRANDS_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsBrandsData;
  },

  async updateCmsBrands(payload: Partial<CmsBrandsData>): Promise<{ success: boolean; data?: CmsBrandsData; message?: string }> {
    const BRANDS_CACHE_KEY = 'cms_brands_data';
    const merged = { ...initialCmsBrandsData, ...payload };
    localStorage.setItem(BRANDS_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/brands`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save Brands to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async getCertificates(): Promise<CmsCertificatesData> {
    const CERTIFICATES_CACHE_KEY = 'cms_certificates_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/certificates`, undefined, true);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const json = await res.json();
      if (json.success && json.data) {
        localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(json.data));
        return json.data;
      }
    } catch (err) {
      console.warn('Backend unavailable for Certificates, reading from local cache:', err);
    }

    const cached = localStorage.getItem(CERTIFICATES_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsCertificatesData;
  },

  async updateCertificates(
    payload: Partial<CmsCertificatesData>
  ): Promise<{ success: boolean; data?: CmsCertificatesData; message?: string }> {
    const CERTIFICATES_CACHE_KEY = 'cms_certificates_data';
    const merged: CmsCertificatesData = {
      ...initialCmsCertificatesData,
      ...payload,
      certificates: Array.isArray(payload?.certificates)
        ? payload.certificates
        : initialCmsCertificatesData.certificates,
    };
    localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(
        `${API_BASE}/api/cms/certificates`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(merged),
        },
        true
      );
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(result.data));
      }
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save Certificates to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async addCertificateItem(
    item: Omit<CertificateItem, 'id'> & { id?: string }
  ): Promise<{ success: boolean; data?: CmsCertificatesData; item?: CertificateItem; message?: string }> {
    const CERTIFICATES_CACHE_KEY = 'cms_certificates_data';
    const newItem: CertificateItem = {
      ...item,
      id: item.id || `cert-${Date.now()}`,
      isActive: item.isActive !== false,
    };

    try {
      const res = await cmsFetch(
        `${API_BASE}/api/cms/certificates/item`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newItem),
        },
        true
      );
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(result.data));
      }
      return {
        success: true,
        data: result.data,
        item: result.item || newItem,
        message: result.message || 'Certificate added successfully',
      };
    } catch (err) {
      console.warn('Failed to add Certificate to backend, updating local cache:', err);
      const current = await this.getCertificates();
      const updated: CmsCertificatesData = {
        ...current,
        certificates: [...(current.certificates || []), newItem],
      };
      localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(updated));
      return {
        success: true,
        data: updated,
        item: newItem,
        message: 'Certificate added locally (backend offline)',
      };
    }
  },

  async updateCertificateItem(
    id: string,
    item: Partial<CertificateItem>
  ): Promise<{ success: boolean; data?: CmsCertificatesData; item?: CertificateItem; message?: string }> {
    const CERTIFICATES_CACHE_KEY = 'cms_certificates_data';
    try {
      const res = await cmsFetch(
        `${API_BASE}/api/cms/certificates/item/${encodeURIComponent(id)}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item),
        },
        true
      );
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(result.data));
      }
      return {
        success: true,
        data: result.data,
        item: result.item,
        message: result.message || 'Certificate updated successfully',
      };
    } catch (err) {
      console.warn('Failed to update Certificate on backend, updating local cache:', err);
      const current = await this.getCertificates();
      const updated: CmsCertificatesData = {
        ...current,
        certificates: (current.certificates || []).map((c) =>
          c.id === id ? { ...c, ...item, id } : c
        ),
      };
      localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(updated));
      return {
        success: true,
        data: updated,
        message: 'Certificate updated locally (backend offline)',
      };
    }
  },

  async deleteCertificateItem(
    id: string
  ): Promise<{ success: boolean; data?: CmsCertificatesData; message?: string }> {
    const CERTIFICATES_CACHE_KEY = 'cms_certificates_data';
    try {
      const res = await cmsFetch(
        `${API_BASE}/api/cms/certificates/item/${encodeURIComponent(id)}`,
        { method: 'DELETE' },
        true
      );
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(result.data));
      }
      return {
        success: true,
        data: result.data,
        message: result.message || 'Certificate deleted successfully',
      };
    } catch (err) {
      console.warn('Failed to delete Certificate on backend, updating local cache:', err);
      const current = await this.getCertificates();
      const updated: CmsCertificatesData = {
        ...current,
        certificates: (current.certificates || []).filter((c) => c.id !== id),
      };
      localStorage.setItem(CERTIFICATES_CACHE_KEY, JSON.stringify(updated));
      return {
        success: true,
        data: updated,
        message: 'Certificate deleted locally (backend offline)',
      };
    }
  },

  async getOurCompanies(): Promise<CmsOurCompaniesData> {
    const OUR_COMPANIES_CACHE_KEY = 'cms_our_companies_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/our-companies`);
      const data = await res.json();
      if (data.success && data.data) {
        localStorage.setItem(OUR_COMPANIES_CACHE_KEY, JSON.stringify(data.data));
        return data.data;
      }
    } catch (err) {
      console.warn('Backend unavailable or error for Our Companies, reading from local cache:', err);
    }

    const cached = localStorage.getItem(OUR_COMPANIES_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsOurCompaniesData;
  },

  async updateOurCompanies(payload: Partial<CmsOurCompaniesData>): Promise<{ success: boolean; data?: CmsOurCompaniesData; message?: string }> {
    const OUR_COMPANIES_CACHE_KEY = 'cms_our_companies_data';
    const merged = { ...initialCmsOurCompaniesData, ...payload };
    localStorage.setItem(OUR_COMPANIES_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/our-companies`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      return { success: true, data: result.data, message: result.message };
    } catch (err) {
      console.warn('Failed to save Our Companies to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  // ==================== PARENT COMPANY API METHODS ====================
  async getParentCompany(): Promise<CmsParentCompanyData> {
    const PARENT_COMPANY_CACHE_KEY = 'cms_parent_company_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/parent-company`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          localStorage.setItem(PARENT_COMPANY_CACHE_KEY, JSON.stringify(json.data));
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Backend unavailable or error for Parent Company, reading from local cache:', err);
    }

    const cached = localStorage.getItem(PARENT_COMPANY_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsParentCompanyData;
  },

  async updateParentCompany(
    payload: Partial<CmsParentCompanyData>
  ): Promise<{ success: boolean; data?: CmsParentCompanyData; message?: string }> {
    const PARENT_COMPANY_CACHE_KEY = 'cms_parent_company_data';
    const merged: CmsParentCompanyData = {
      ...initialCmsParentCompanyData,
      ...payload,
      image: typeof payload.image === 'string' ? payload.image : initialCmsParentCompanyData.image,
      websiteName: {
        ...initialCmsParentCompanyData.websiteName,
        ...(payload.websiteName || {}),
      },
      shortDescription: {
        ...initialCmsParentCompanyData.shortDescription,
        ...(payload.shortDescription || {}),
      },
    };
    localStorage.setItem(PARENT_COMPANY_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/parent-company`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(PARENT_COMPANY_CACHE_KEY, JSON.stringify(result.data));
      }
      return { success: true, data: result.data || merged, message: result.message };
    } catch (err) {
      console.warn('Failed to save Parent Company to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  // ==================== FOUNDER SECTION API METHODS ====================
  async getCmsFounder(): Promise<CmsFounderData> {
    const FOUNDER_CACHE_KEY = 'cms_founder_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/founder`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          localStorage.setItem(FOUNDER_CACHE_KEY, JSON.stringify(json.data));
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Backend unavailable or error for Founder section, reading from local cache:', err);
    }

    const cached = localStorage.getItem(FOUNDER_CACHE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // ignore
      }
    }
    return initialCmsFounderData;
  },

  async updateCmsFounder(
    payload: Partial<CmsFounderData>
  ): Promise<{ success: boolean; data?: CmsFounderData; message?: string }> {
    const FOUNDER_CACHE_KEY = 'cms_founder_data';
    const merged = { ...initialCmsFounderData, ...payload };
    localStorage.setItem(FOUNDER_CACHE_KEY, JSON.stringify(merged));

    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/founder`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(merged),
      });
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const result = await res.json();
      if (result.data) {
        localStorage.setItem(FOUNDER_CACHE_KEY, JSON.stringify(result.data));
      }
      return { success: true, data: result.data || merged, message: result.message };
    } catch (err) {
      console.warn('Failed to save Founder section to backend, saved to local cache:', err);
      return {
        success: true,
        data: merged,
        message: 'Saved locally in cache (backend offline)',
      };
    }
  },

  async resetFounderToDefaults(): Promise<CmsFounderData> {
    const FOUNDER_CACHE_KEY = 'cms_founder_data';
    try {
      const res = await cmsFetch(`${API_BASE}/api/cms/founder/reset-defaults`, {
        method: 'POST',
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          localStorage.setItem(FOUNDER_CACHE_KEY, JSON.stringify(json.data));
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Backend reset failed for Founder section, resetting local cache:', err);
    }

    localStorage.setItem(FOUNDER_CACHE_KEY, JSON.stringify(initialCmsFounderData));
    return initialCmsFounderData;
  },

  // ==================== SERVICE PAGES (REUSABLE LAYOUT) API METHODS ====================
  async getAllServices(): Promise<ServicePageData[]> {
    const SERVICES_PAGES_CACHE = 'cms_service_pages_list';
    try {
      const res = await cmsFetch(`${API_BASE}/services`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          const list = Array.isArray(json.data)
            ? json.data
            : (json.data?.services || json.services || []);
          if (Array.isArray(list) && list.length > 0) {
            localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(list));
            return list;
          }
        }
      }
    } catch (err) {
      console.warn('Backend /services unavailable, trying /api/services or cache:', err);
    }

    try {
      const res2 = await cmsFetch(`${API_BASE}/api/services`, undefined, true);
      if (res2.ok) {
        const json = await res2.json();
        if (json.success) {
          const list = Array.isArray(json.data)
            ? json.data
            : (json.data?.services || json.services || []);
          if (Array.isArray(list) && list.length > 0) {
            localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(list));
            return list;
          }
        }
      }
    } catch {
      // ignore
    }

    const cached = localStorage.getItem(SERVICES_PAGES_CACHE);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // ignore
      }
    }

    localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(defaultServicePagesData));
    return defaultServicePagesData;
  },

  async getServiceBySlug(slug: string): Promise<ServicePageData> {
    const cleanSlug = slug.trim().toLowerCase();
    try {
      const res = await cmsFetch(`${API_BASE}/services/${cleanSlug}`, undefined, true);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          return json.data;
        }
      }
    } catch (err) {
      console.warn(`Backend /services/${cleanSlug} unavailable, checking fallback:`, err);
    }

    try {
      const res2 = await cmsFetch(`${API_BASE}/api/services/${cleanSlug}`, undefined, true);
      if (res2.ok) {
        const json = await res2.json();
        if (json.success && json.data) {
          return json.data;
        }
      }
    } catch {
      // ignore
    }

    // Fallback to cache / default
    const all = await this.getAllServices();
    const found = all.find(
      (s) => s.slug.toLowerCase() === cleanSlug || (cleanSlug === 'medical-equipment' && s.slug === 'medical-laboratory-equipment')
    );
    if (found) return found;

    return defaultServicePagesData[0];
  },

  async createServicePage(payload: Partial<ServicePageData>): Promise<{ success: boolean; data?: ServicePageData; message?: string }> {
    const SERVICES_PAGES_CACHE = 'cms_service_pages_list';
    try {
      const res = await cmsFetch(`${API_BASE}/services`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const existing = await this.getAllServices();
          localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify([...existing, json.data]));
          return { success: true, data: json.data, message: 'Service created successfully' };
        }
      }
    } catch (err) {
      console.warn('Backend POST /services failed, writing to local cache:', err);
    }

    // Offline fallback creation
    const existing = await this.getAllServices();
    const newSlug = payload.slug || (payload.title?.en ? payload.title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-') : `service-${Date.now()}`);
    const newDoc: ServicePageData = {
      ...defaultServicePagesData[0],
      ...payload,
      _id: `local-${Date.now()}`,
      slug: newSlug,
      title: payload.title || { en: 'New Service', ar: 'خدمة جديدة' },
      order: existing.length + 1,
      isActive: true,
    } as ServicePageData;

    const updatedList = [...existing, newDoc];
    localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(updatedList));
    return { success: true, data: newDoc, message: 'Created in local cache (backend offline)' };
  },

  async updateServicePage(idOrSlug: string, payload: Partial<ServicePageData>): Promise<{ success: boolean; data?: ServicePageData; message?: string }> {
    const SERVICES_PAGES_CACHE = 'cms_service_pages_list';
    try {
      const res = await cmsFetch(`${API_BASE}/services/${idOrSlug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          const existing = await this.getAllServices();
          const updated = existing.map((s) => (s._id === json.data._id || s.slug === json.data.slug ? json.data : s));
          localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(updated));
          return { success: true, data: json.data, message: 'Service updated successfully' };
        }
      }
    } catch (err) {
      console.warn(`Backend PUT /services/${idOrSlug} failed, updating local cache:`, err);
    }

    // Local fallback update
    const existing = await this.getAllServices();
    let updatedDoc: ServicePageData | null = null;
    const updated = existing.map((s) => {
      if (s._id === idOrSlug || s.slug === idOrSlug) {
        updatedDoc = { ...s, ...payload, updatedAt: new Date().toISOString() };
        return updatedDoc;
      }
      return s;
    });

    localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(updated));
    return {
      success: true,
      data: updatedDoc || (payload as ServicePageData),
      message: 'Saved to local cache (backend offline)',
    };
  },

  async deleteServicePage(idOrSlug: string): Promise<{ success: boolean; message?: string }> {
    const SERVICES_PAGES_CACHE = 'cms_service_pages_list';
    try {
      const res = await cmsFetch(`${API_BASE}/services/${idOrSlug}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const json = await res.json();
        const existing = await this.getAllServices();
        localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(existing.filter((s) => s._id !== idOrSlug && s.slug !== idOrSlug)));
        return { success: true, message: json.message || 'Service deleted' };
      }
    } catch (err) {
      console.warn(`Backend DELETE /services/${idOrSlug} failed:`, err);
    }

    const existing = await this.getAllServices();
    localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(existing.filter((s) => s._id !== idOrSlug && s.slug !== idOrSlug)));
    return { success: true, message: 'Removed from local cache' };
  },

  async resetServicesToDefaults(): Promise<ServicePageData[]> {
    const SERVICES_PAGES_CACHE = 'cms_service_pages_list';
    try {
      const res = await cmsFetch(`${API_BASE}/services/reset-defaults`, { method: 'POST' });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(json.data));
          return json.data;
        }
      }
    } catch (err) {
      console.warn('Backend reset failed, resetting local cache:', err);
    }

    localStorage.setItem(SERVICES_PAGES_CACHE, JSON.stringify(defaultServicePagesData));
    return defaultServicePagesData;
  },

  getAllTabs(): CmsTabConfig[] {
    const cached = localStorage.getItem(TABS_CACHE_KEY);
    if (cached) {
      try {
        const parsed: CmsTabConfig[] = JSON.parse(cached);
        // Merge missing tabs and ensure fresh groups definition from code
        const merged = ALL_CMS_TABS.map((codeTab) => {
          const userTab = parsed.find((p) => p.id === codeTab.id);
          if (!userTab) return codeTab;
          return {
            ...codeTab,
            ...userTab,
            groups: codeTab.groups,
          };
        });
        
        localStorage.setItem(TABS_CACHE_KEY, JSON.stringify(merged));
        return merged;
      } catch {
        // ignore
      }
    }
    return ALL_CMS_TABS;
  },

  saveAllTabs(tabs: CmsTabConfig[]): void {
    localStorage.setItem(TABS_CACHE_KEY, JSON.stringify(tabs));
  },
};
