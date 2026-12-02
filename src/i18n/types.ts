import { PortfolioCategory } from '../data/studioData';

export type Language = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
  },
  {
    code: 'gu',
    shortLabel: 'ગુ',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
  },
  {
    code: 'hi',
    shortLabel: 'हि',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
  },
];

export interface TranslationSchema {
  meta: {
    pageTitle: string;
    selectLanguageAria: string;
    languageMenuLabel: string;
  };
  preloader: {
    subtitle: string;
  };
  nav: {
    links: {
      home: string;
      about: string;
      services: string;
      projects: string;
      beforeAfter: string;
      process: string;
      testimonials: string;
      contact: string;
    };
    consultation: string;
    instagramAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    activeBadge: string;
    instagram: string;
    facebook: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    exploreCta: string;
    consultationCta: string;
    scrollDown: string;
    slides: {
      caption: string;
      alt: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    para1BeforeFounder: string;
    para1AfterFounder: string;
    para2: string;
    pillars: {
      title: string;
      description: string;
    }[];
    founderRole: string;
    founderBioBeforeFounder: string;
    founderBioBetween: string;
    founderBioAfter: string;
    founderInstagramCta: string;
    studioInstagramCta: string;
    highlights: {
      label: string;
      value: string;
      detail: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    enquireAllCta: string;
    exploreServiceCta: string;
    items: Record<
      string,
      {
        title: string;
        category: string;
        description: string;
        deliverables: string[];
      }
    >;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterTablistAria: string;
    categories: Record<PortfolioCategory, string>;
    featuredEyebrow: string;
    featuredTitle: string;
    openMonographCta: string;
    mobileSwipeHint: string;
    projects: Record<
      string,
      {
        title: string;
        primaryCategoryLabel: string;
        statusLabel: string;
        summary: string;
        designConcept: string;
        materials: string[];
      }
    >;
  };
  beforeAfter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    helperText: string;
    splitInstruction: string;
    splitSuffix: string;
    viewTransformationBtn: string;
    currentlyComparingBtn: string;
    projects: Record<
      string,
      {
        title: string;
        spaceType: string;
        description: string;
        beforeLabel: string;
        afterLabel: string;
      }
    >;
  };
  visualization: {
    eyebrow: string;
    title: string;
    subtitle: string;
    studyTag: string;
    canvasDragLabel: string;
    showControls: string;
    hideControls: string;
    presets: {
      overview: string;
      louvers: string;
      plinth: string;
    };
    moods: {
      golden: string;
      evening: string;
    };
    wireframeMaterials: string;
    wireframeCad: string;
    concepts: Record<
      string,
      {
        title: string;
        category: string;
        conceptNote: string;
      }
    >;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    starsSuffix: string;
    reviewsLabel: string;
    listedPrefix: string;
    listedSuffix: string;
    googleReviewsCta: string;
    editableBadge: string;
    readGoogleCta: string;
    prevReviewAria: string;
    nextReviewAria: string;
    slots: {
      slotLabel: string;
      placeholderNote: string;
      projectTag: string;
    }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    studioHoursLabel: string;
    directContactLabel: string;
    askProjectCta: string;
    ofWord: string;
    expandedWord: string;
    expandAll: string;
    collapseAll: string;
    items: {
      category: string;
      question: string;
      answer: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    studioLabel: string;
    categoryLabel: string;
    founderRoleLabel: string;
    addressLabel: string;
    addressValue: string;
    emailLabel: string;
    hoursLabel: string;
    whatsappBtnLabel: string;
    emailStudioBtn: string;
    instagramBtn: string;
    facebookBtn: string;
    googleMapsBtn: string;
    formTitle: string;
    formSubtitleBeforePhone: string;
    formSubtitleAfterPhone: string;
    errors: {
      name: string;
      phone: string;
      email: string;
      location: string;
    };
    labels: {
      fullName: string;
      phone: string;
      email: string;
      location: string;
      projectType: string;
      budget: string;
      message: string;
    };
    placeholders: {
      fullName: string;
      phone: string;
      email: string;
      location: string;
      message: string;
    };
    budgetOptions: string[];
    submitBtn: string;
    preparedTitle: string;
    preparedDescBeforePhone: string;
    preparedDescAfterPhone: string;
    openWhatsappBtn: string;
    whatsappGreeting: string;
    whatsappEnquiryIntro: string;
    whatsappDefaultMessage: string;
    whatsappFields: {
      name: string;
      phone: string;
      email: string;
      projectType: string;
      location: string;
      budget: string;
      message: string;
    };
    whatsappDirectInquiry: string;
  };
  footer: {
    category: string;
    description: string;
    founderRole: string;
    navigationHeading: string;
    servicesHeading: string;
    contactHeading: string;
    visualizationLink: string;
    faqLink: string;
    instagramBtn: string;
    facebookBtn: string;
    googleMapsBtn: string;
    rightsReserved: string;
    backToTop: string;
  };
  lightbox: {
    closeAria: string;
    uncroppedNote: string;
    prevBtn: string;
    nextBtn: string;
    designConceptHeading: string;
    materialsHeading: string;
    enquireCta: string;
  };
  floatingWhatsapp: {
    closeAria: string;
    openAria: string;
    promptBeforeStudio: string;
    promptAfterStudio: string;
    startChatBtn: string;
    buttonLabel: string;
    prefillMessage: string;
  };
}
