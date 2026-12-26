export type Lang = 'mr' | 'en';

export interface ServiceCategoryContent {
  id: string;
  formValue: string;
  title: string;
  icon: string;
  image: string;
  items: string[];
}

export interface SiteTranslation {
  pageTitle: string;
  brand: {
    name: string;
    tag: string;
    sub: string;
    logoAlt: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    why: string;
    testimonials: string;
    contact: string;
    menuLabel: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    desc: string;
    pills: string[];
    ctaConsult: string;
    ctaCall: string;
    ctaWa: string;
    hours: string;
    imageAlt: string;
  };
  stats: Array<{ value: string; label: string; icon: string }>;
  about: {
    badge: string;
    title: string;
    p1Lead: string;
    p1Body: string;
    p2: string;
    points: string[];
    photoAlt: string;
    contactTitle: string;
    callNow: string;
    chatWa: string;
  };
  teamContacts: Array<{ name: string; phone: string }>;
  servicesSection: {
    badge: string;
    title: string;
    subtitle: string;
    countLabel: string;
    askWa: string;
    inquire: string;
  };
  serviceCategories: ServiceCategoryContent[];
  whySection: {
    badge: string;
    title: string;
    subtitle: string;
    features: Array<{ icon: string; title: string; desc: string }>;
  };
  testimonialsSection: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{ name: string; role: string; text: string; rating: number }>;
  };
  contactSection: {
    badge: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    infoSub: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    mapLink: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabelInput: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceDefault: string;
    serviceOptions: Array<{ value: string; label: string }>;
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
    submittedText: string;
    formNote: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    topServices: string;
    serviceLinks: string[];
    contactHeading: string;
    shortAddress: string;
    rights: string;
  };
  floating: {
    waAria: string;
    waTitle: string;
    waGreeting: string;
    waServicePrefix: string;
    waServiceSuffix: string;
    topLabel: string;
  };
  formWa: {
    greeting: string;
    phone: string;
    service: string;
    defaultService: string;
    message: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteTranslation> = {
  mr: {
    pageTitle: 'साई ऑटो कन्सल्टंट | RTO Agent Services Sangli',
    brand: {
      name: 'साई ऑटो कन्सल्टंट',
      tag: 'RTO',
      sub: '& पी.यु.सी. सेंटर • सांगली',
      logoAlt: 'साई ऑटो कन्सल्टंट लोगो'
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      why: 'वैशिष्ट्ये',
      testimonials: 'अभिप्राय',
      contact: 'संपर्क',
      menuLabel: 'मेनू'
    },
    hero: {
      badge: '✨ महाराष्ट्र शासन मान्यता प्राप्त सेवा केंद्र',
      titleStart: 'सर्व RTO सेवा',
      titleHighlight: 'एकाच ठिकाणी',
      desc: 'ड्रायव्हिंग लायसन्स, वाहन नोंदणी (RC), परमिट, इन्शुरन्स, PUC आणि इतर सर्व RTO कामे अनुभवी टीमकडून वेळेत व खात्रीशीर पूर्ण करून मिळतील.',
      pills: ['✅ 100% खात्रीशीर काम', '⚡ जलद प्रक्रिया', '📍 वखार भाग, सांगली'],
      ctaConsult: 'मोफत सल्ला घ्या',
      ctaCall: 'आत्ता कॉल करा',
      ctaWa: 'WhatsApp चॅट',
      hours: 'सोम–शनि: ९:३० ते ७:००',
      imageAlt: 'साई ऑटो कन्सल्टंट - सांगली RTO सेवा'
    },
    stats: [
      { value: '15+', label: 'वर्षांचा अनुभव', icon: '📅' },
      { value: '5000+', label: 'समाधानी ग्राहक', icon: '😊' },
      { value: '50+', label: 'RTO सेवा', icon: '📋' },
      { value: '24/7', label: 'फोन व WhatsApp सपोर्ट', icon: '📞' }
    ],
    about: {
      badge: 'आमच्याबद्दल',
      title: 'सांगलीतील विश्वासार्ह RTO सेवा केंद्र',
      p1Lead: 'साई ऑटो कन्सल्टंट',
      p1Body: ' हे सांगली येथील विश्वासार्ह RTO एजंट सेवा केंद्र आहे. गेल्या अनेक वर्षांपासून आम्ही वाहन मालक, ड्रायव्हर आणि व्यावसायिक वाहन चालकांना सर्व प्रकारच्या RTO सेवा पुरवत आहोत.',
      p2: 'आमची टीम अनुभवी असून सर्व कागदपत्रे, परमिट, लायसन्स आणि इन्शुरन्स संबंधित कामे खात्रीशीरपणे पूर्ण करते. ग्राहकांना योग्य मार्गदर्शन आणि वेळेत सेवा मिळावी यासाठी आम्ही कटिबद्ध आहोत.',
      points: [
        'अनुभवी व प्रशिक्षित टीम',
        'वेळेत व खात्रीशीर काम',
        'योग्य किंमत व पारदर्शक सेवा',
        'सर्व प्रकारच्या वाहनांची सेवा'
      ],
      photoAlt: 'साई ऑटो कन्सल्टंट ऑफिस सल्लामसलत',
      contactTitle: 'थेट संपर्क साधा',
      callNow: 'आत्ता कॉल करा',
      chatWa: 'WhatsApp वर बोला'
    },
    teamContacts: [
      { name: 'दिलीप पवार', phone: '9422041251' },
      { name: 'रवी', phone: '9172141251' }
    ],
    servicesSection: {
      badge: 'आमच्या सेवा',
      title: 'सर्व वाहन व लायसन्स सेवा',
      subtitle: 'RTO एजंट मार्फत ग्राहकांना खालील वाहन व ड्रायव्हिंग लायसन्स संबंधित सेवा पुरवता येतात.',
      countLabel: 'सेवा',
      askWa: 'WhatsApp वर विचारा',
      inquire: 'चौकशी →'
    },
    serviceCategories: [
      {
        id: 'dl',
        formValue: 'Driving Licence',
        title: 'ड्रायव्हिंग लायसन्स सेवा',
        icon: '🪪',
        image: 'assets/services/dl.jpg',
        items: [
          'Learner Licence (LLR) नवीन काढणे',
          'Permanent Driving Licence',
          'Driving Licence Renewal',
          'Duplicate Driving Licence',
          'Driving Licence Address Change',
          'Name / Date of Birth Correction',
          'Addition of Vehicle Class',
          'International Driving Permit (IDP)',
          'Driving Licence Extract',
          'Driving Test Appointment Booking'
        ]
      },
      {
        id: 'rc',
        formValue: 'Vehicle Registration',
        title: 'वाहन नोंदणी सेवा (RC)',
        icon: '🚗',
        image: 'assets/services/rc.jpg',
        items: [
          'New Vehicle Registration',
          'Temporary Registration',
          'Permanent Registration',
          'RC Smart Card / RC Book',
          'Duplicate RC',
          'RC Renewal',
          'RC Address Change',
          'Ownership Transfer',
          'Hypothecation Addition',
          'Hypothecation Termination',
          'NOC – No Objection Certificate',
          'Inter-State Vehicle Transfer',
          'Re-registration of Vehicle',
          'Vehicle Registration Cancellation',
          'Fitness Certificate'
        ]
      },
      {
        id: 'permit',
        formValue: 'Permit',
        title: 'वाहन परवाना सेवा (Permit)',
        icon: '📄',
        image: 'assets/services/permit.jpg',
        items: [
          'New Permit',
          'National Permit',
          'Tourist Permit',
          'Goods Carrier Permit',
          'Passenger Vehicle Permit',
          'Permit Renewal',
          'Permit Transfer',
          'Permit Duplicate'
        ]
      },
      {
        id: 'other',
        formValue: 'Other',
        title: 'इतर RTO सेवा',
        icon: '⚙️',
        image: 'assets/services/other.jpg',
        items: [
          'Fancy Number Booking',
          'High Security Registration Plate (HSRP)',
          'PUC Certificate',
          'Motor Vehicle Tax Payment',
          'E-Challan Status / Payment Assistance',
          'Vehicle Details / RC Extract',
          'Mobile Number Update in RC',
          'Vehicle Colour Change Permission',
          'Engine / Chassis Number Correction',
          'CNG / LPG Endorsement',
          'Vehicle Fitness Renewal',
          'Vehicle Scrapping / Deregistration'
        ]
      },
      {
        id: 'insurance',
        formValue: 'Insurance',
        title: 'विमा व संबंधित सेवा',
        icon: '🛡️',
        image: 'assets/services/insurance.jpg',
        items: [
          'New Vehicle Insurance',
          'Insurance Renewal',
          'Third-Party Insurance',
          'Comprehensive Insurance',
          'Insurance Claim Assistance',
          'Vehicle Inspection Coordination'
        ]
      },
      {
        id: 'commercial',
        formValue: 'Other',
        title: 'व्यावसायिक वाहन सेवा',
        icon: '🚛',
        image: 'assets/services/commercial.jpg',
        items: [
          'Taxi Registration',
          'Auto Rickshaw Registration',
          'Goods Vehicle Registration',
          'School Bus Registration',
          'Passenger Bus Registration',
          'Commercial Vehicle Fitness',
          'Commercial Permit Renewal',
          'National Permit',
          'Commercial Vehicle Tax'
        ]
      }
    ],
    whySection: {
      badge: 'आमची वैशिष्ट्ये',
      title: 'आम्हाला का निवडावे?',
      subtitle: 'ग्राहकांच्या समाधानासाठी आम्ही सतत कार्यरत आहोत.',
      features: [
        { icon: '⚡', title: 'जलद सेवा', desc: 'सर्व कामे कमीत कमी वेळेत पूर्ण करून दिली जातात.' },
        { icon: '🔒', title: 'विश्वासार्ह', desc: 'सर्व कागदपत्रे व प्रक्रिया पारदर्शकपणे हाताळली जाते.' },
        { icon: '💰', title: 'परवडणारे दर', desc: 'योग्य किंमतीत सर्वोत्तम सेवा देण्याचा आमचा प्रयत्न.' },
        { icon: '🛡️', title: 'इन्शुरन्स सूट', desc: 'सर्व वाहनांचे इन्शुरन्स योग्य डिस्काउंटसह मिळते.' },
        { icon: '💨', title: 'PUC सेंटर', desc: 'सर्व प्रकारच्या वाहनांचे PUC सर्टिफिकेट उपलब्ध.' },
        { icon: '📞', title: '24/7 सपोर्ट', desc: 'कधीही फोनद्वारे मार्गदर्शन व सहाय्य उपलब्ध.' }
      ]
    },
    testimonialsSection: {
      badge: 'ग्राहक अनुभव',
      title: 'ग्राहक अभिप्राय',
      subtitle: 'आमच्या सेवेबद्दल सांगलीतील समाधानी ग्राहक काय म्हणतात.',
      items: [
        {
          name: 'राजेश पाटील',
          role: 'व्यावसायिक वाहन मालक',
          text: 'साई ऑटो कन्सल्टंट यांच्याकडून मला नॅशनल परमिट आणि फिटनेस सर्टिफिकेट मिळवण्यास खूप मदत झाली. काम वेळेत आणि योग्य किंमतीत झाले.',
          rating: 5
        },
        {
          name: 'सुनीता देशमुख',
          role: 'खाजगी वाहन मालक',
          text: 'माझ्या नवीन कारचे रजिस्ट्रेशन आणि इन्शुरन्स दोन्ही एकाच ठिकाणी झाले. खूप चांगली सेवा आणि प्रामाणिक सल्ला.',
          rating: 5
        },
        {
          name: 'अमित जाधव',
          role: 'टॅक्सी चालक',
          text: 'ड्रायव्हिंग लायसन्स रिन्यूअल आणि बॅजसाठी मी यांच्याकडे आलो. सर्व कागदपत्रे व्यवस्थित हाताळली. सर्वांना शिफारस करतो.',
          rating: 5
        }
      ]
    },
    contactSection: {
      badge: 'संपर्क साधा',
      title: 'आम्हाला संपर्क करा',
      subtitle: 'खालील फॉर्म भरा किंवा थेट कॉल / WhatsApp करा. आम्ही लवकरच संपर्क करू.',
      infoTitle: 'संपर्क माहिती',
      infoSub: 'सांगली येथील आमच्या ऑफिसला भेट द्या किंवा फोन करा.',
      addressLabel: 'पत्ता',
      addressLine1: 'महालक्ष्मी चेंबर्स, गाळा नं. २, गुजरात हायस्कूल जवळ,',
      addressLine2: 'वखार भाग, सांगली – ४१६४१६',
      mapLink: '🗺️ Google Maps वर पहा →',
      phoneLabel: 'फोन',
      emailLabel: 'ईमेल',
      hoursLabel: 'वेळ',
      hoursValue: 'सोमवार – शनिवार: सकाळी ९:३० ते सायं ७:००',
      formTitle: 'झटपट चौकशी फॉर्म',
      formSub: 'माहिती भरा व थेट WhatsApp वर मेसेज पाठवा',
      nameLabel: 'तुमचे नाव *',
      namePlaceholder: 'नाव टाका',
      phoneLabelInput: 'मोबाईल नंबर *',
      phonePlaceholder: '10 अंकी मोबाईल नंबर',
      serviceLabel: 'सेवा निवडा',
      serviceDefault: '-- निवडा --',
      serviceOptions: [
        { value: 'Driving Licence', label: 'ड्रायव्हिंग लायसन्स' },
        { value: 'Vehicle Registration', label: 'वाहन नोंदणी' },
        { value: 'Permit', label: 'परमिट' },
        { value: 'Insurance', label: 'इन्शुरन्स' },
        { value: 'PUC', label: 'PUC सर्टिफिकेट' },
        { value: 'Other', label: 'इतर' }
      ],
      messageLabel: 'संदेश',
      messagePlaceholder: 'तुमची चौकशी लिहा...',
      submitText: '💬 व्हाट्सअँपवर पाठवा',
      submittedText: 'पाठवले... ✓',
      formNote: '* फॉर्म सबमिट केल्यावर WhatsApp उघडेल.'
    },
    footer: {
      desc: 'सांगली येथील विश्वासार्ह RTO एजंट सेवा केंद्र. सर्व वाहन व ड्रायव्हिंग लायसन्स सेवा एकाच ठिकाणी.',
      quickLinks: 'जलद लिंक्स',
      topServices: 'प्रमुख सेवा',
      serviceLinks: ['ड्रायव्हिंग लायसन्स', 'वाहन नोंदणी (RC)', 'परमिट सेवा', 'इन्शुरन्स व PUC'],
      contactHeading: 'संपर्क',
      shortAddress: 'महालक्ष्मी चेंबर्स, वखार भाग, सांगली',
      rights: 'साई ऑटो कन्सल्टंट. सर्व हक्क राखीव.'
    },
    floating: {
      waAria: 'WhatsApp वर संपर्क करा',
      waTitle: 'WhatsApp वर चॅट करा',
      waGreeting: 'नमस्कार, मला RTO सेवेबाबत माहिती हवी आहे.',
      waServicePrefix: 'नमस्कार, मला "',
      waServiceSuffix: '" बाबत माहिती हवी आहे.',
      topLabel: 'वर जा'
    },
    formWa: {
      greeting: 'नमस्कार, मी',
      phone: 'फोन',
      service: 'सेवा',
      defaultService: 'सामान्य चौकशी',
      message: 'संदेश'
    }
  },
  en: {
    pageTitle: 'Sai Auto Consultant | RTO Agent Services Sangli',
    brand: {
      name: 'Sai Auto Consultant',
      tag: 'RTO',
      sub: '& PUC Centre • Sangli',
      logoAlt: 'Sai Auto Consultant Logo'
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      why: 'Why Us',
      testimonials: 'Reviews',
      contact: 'Contact',
      menuLabel: 'Menu'
    },
    hero: {
      badge: '✨ Maharashtra Govt. Approved Service Centre',
      titleStart: 'All RTO Services',
      titleHighlight: 'Under One Roof',
      desc: 'Driving Licence, Vehicle Registration (RC), Permits, Vehicle Insurance, PUC and all other RTO documentation handled reliably and on time by our experienced team.',
      pills: ['✅ 100% Reliable Service', '⚡ Fast Processing', '📍 Vakhar Bhag, Sangli'],
      ctaConsult: 'Get Free Consultation',
      ctaCall: 'Call Now',
      ctaWa: 'WhatsApp Chat',
      hours: 'Mon–Sat: 9:30 AM to 7:00 PM',
      imageAlt: 'Sai Auto Consultant - Sangli RTO Services'
    },
    stats: [
      { value: '15+', label: 'Years Experience', icon: '📅' },
      { value: '5000+', label: 'Happy Clients', icon: '😊' },
      { value: '50+', label: 'RTO Services', icon: '📋' },
      { value: '24/7', label: 'Phone & WhatsApp Support', icon: '📞' }
    ],
    about: {
      badge: 'About Us',
      title: 'Trusted RTO Service Centre in Sangli',
      p1Lead: 'Sai Auto Consultant',
      p1Body: ' is a trusted RTO agent and consultancy centre in Sangli. For over 15 years, we have been serving private vehicle owners, drivers, and commercial fleet operators with complete RTO solutions.',
      p2: 'Our experienced team handles all paperwork, permits, driving licences, and insurance coordination with complete transparency and speed. We are committed to honest guidance and timely delivery.',
      points: [
        'Experienced & Trained Team',
        'Timely & Reliable Work',
        'Fair Pricing & Transparency',
        'All Vehicle Categories Covered'
      ],
      photoAlt: 'Sai Auto Consultant Office Consultation',
      contactTitle: 'Direct Contact',
      callNow: 'Call Now',
      chatWa: 'Chat on WhatsApp'
    },
    teamContacts: [
      { name: 'Dilip Pawar', phone: '9422041251' },
      { name: 'Ravi', phone: '9172141251' }
    ],
    servicesSection: {
      badge: 'Our Services',
      title: 'Complete Vehicle & Licence Services',
      subtitle: 'Comprehensive RTO, permit, insurance, and PUC services available through our experienced team.',
      countLabel: 'Services',
      askWa: 'Ask on WhatsApp',
      inquire: 'Inquire →'
    },
    serviceCategories: [
      {
        id: 'dl',
        formValue: 'Driving Licence',
        title: 'Driving Licence Services',
        icon: '🪪',
        image: 'assets/services/dl.jpg',
        items: [
          'New Learner Licence (LLR)',
          'Permanent Driving Licence',
          'Driving Licence Renewal',
          'Duplicate Driving Licence',
          'Driving Licence Address Change',
          'Name / Date of Birth Correction',
          'Addition of Vehicle Class',
          'International Driving Permit (IDP)',
          'Driving Licence Extract',
          'Driving Test Appointment Booking'
        ]
      },
      {
        id: 'rc',
        formValue: 'Vehicle Registration',
        title: 'Vehicle Registration (RC)',
        icon: '🚗',
        image: 'assets/services/rc.jpg',
        items: [
          'New Vehicle Registration',
          'Temporary Registration',
          'Permanent Registration',
          'RC Smart Card / RC Book',
          'Duplicate RC',
          'RC Renewal',
          'RC Address Change',
          'Ownership Transfer',
          'Hypothecation Addition',
          'Hypothecation Termination',
          'NOC – No Objection Certificate',
          'Inter-State Vehicle Transfer',
          'Re-registration of Vehicle',
          'Vehicle Registration Cancellation',
          'Fitness Certificate'
        ]
      },
      {
        id: 'permit',
        formValue: 'Permit',
        title: 'Vehicle Permit Services',
        icon: '📄',
        image: 'assets/services/permit.jpg',
        items: [
          'New Permit',
          'National Permit',
          'Tourist Permit',
          'Goods Carrier Permit',
          'Passenger Vehicle Permit',
          'Permit Renewal',
          'Permit Transfer',
          'Permit Duplicate'
        ]
      },
      {
        id: 'other',
        formValue: 'Other',
        title: 'Other RTO Services',
        icon: '⚙️',
        image: 'assets/services/other.jpg',
        items: [
          'Fancy Number Booking',
          'High Security Registration Plate (HSRP)',
          'PUC Certificate',
          'Motor Vehicle Tax Payment',
          'E-Challan Status / Payment Assistance',
          'Vehicle Details / RC Extract',
          'Mobile Number Update in RC',
          'Vehicle Colour Change Permission',
          'Engine / Chassis Number Correction',
          'CNG / LPG Endorsement',
          'Vehicle Fitness Renewal',
          'Vehicle Scrapping / Deregistration'
        ]
      },
      {
        id: 'insurance',
        formValue: 'Insurance',
        title: 'Insurance & Related Services',
        icon: '🛡️',
        image: 'assets/services/insurance.jpg',
        items: [
          'New Vehicle Insurance',
          'Insurance Renewal',
          'Third-Party Insurance',
          'Comprehensive Insurance',
          'Insurance Claim Assistance',
          'Vehicle Inspection Coordination'
        ]
      },
      {
        id: 'commercial',
        formValue: 'Other',
        title: 'Commercial Vehicle Services',
        icon: '🚛',
        image: 'assets/services/commercial.jpg',
        items: [
          'Taxi Registration',
          'Auto Rickshaw Registration',
          'Goods Vehicle Registration',
          'School Bus Registration',
          'Passenger Bus Registration',
          'Commercial Vehicle Fitness',
          'Commercial Permit Renewal',
          'National Permit',
          'Commercial Vehicle Tax'
        ]
      }
    ],
    whySection: {
      badge: 'Our Strengths',
      title: 'Why Choose Us?',
      subtitle: 'Dedicated to fast, transparent, and customer-first RTO assistance.',
      features: [
        { icon: '⚡', title: 'Fast Service', desc: 'All documentation and applications processed in minimal turnaround time.' },
        { icon: '🔒', title: 'Trusted & Transparent', desc: 'Every document and RTO procedure is handled honestly and transparently.' },
        { icon: '💰', title: 'Affordable Fees', desc: 'Best-in-class consultancy at fair and reasonable charges.' },
        { icon: '🛡️', title: 'Insurance Discounts', desc: 'Get vehicle insurance policies with attractive renewal discounts.' },
        { icon: '💨', title: 'PUC Centre', desc: 'Authorised PUC emission testing and certificates for all vehicles.' },
        { icon: '📞', title: '24/7 Support', desc: 'Call or WhatsApp anytime for guidance and status updates.' }
      ]
    },
    testimonialsSection: {
      badge: 'Client Stories',
      title: 'Customer Reviews',
      subtitle: 'What our satisfied clients in Sangli say about our service.',
      items: [
        {
          name: 'Rajesh Patil',
          role: 'Commercial Vehicle Owner',
          text: 'Sai Auto Consultant helped me get my National Permit and fitness certificate smoothly. Work was completed on time and at a fair fee.',
          rating: 5
        },
        {
          name: 'Sunita Deshmukh',
          role: 'Private Car Owner',
          text: 'Both my new car registration and insurance were handled under one roof. Very polite service and honest guidance.',
          rating: 5
        },
        {
          name: 'Amit Jadhav',
          role: 'Taxi Driver',
          text: 'I visited them for my driving licence renewal and badge work. Every paper was handled cleanly. Highly recommended to everyone.',
          rating: 5
        }
      ]
    },
    contactSection: {
      badge: 'Get in Touch',
      title: 'Contact Us',
      subtitle: 'Fill out the quick form below or call / WhatsApp us directly. We will get back to you promptly.',
      infoTitle: 'Contact Information',
      infoSub: 'Visit our Sangli office or reach out by phone anytime.',
      addressLabel: 'Address',
      addressLine1: 'Mahalaxmi Chambers, Gala No. 2, Near Gujarat High School,',
      addressLine2: 'Vakhar Bhag, Sangli – 416416',
      mapLink: '🗺️ View on Google Maps →',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Working Hours',
      hoursValue: 'Monday – Saturday: 9:30 AM to 7:00 PM',
      formTitle: 'Quick Inquiry Form',
      formSub: 'Fill in your details to send an instant WhatsApp message',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Enter your full name',
      phoneLabelInput: 'Mobile Number *',
      phonePlaceholder: '10-digit mobile number',
      serviceLabel: 'Select Service',
      serviceDefault: '-- Select --',
      serviceOptions: [
        { value: 'Driving Licence', label: 'Driving Licence' },
        { value: 'Vehicle Registration', label: 'Vehicle Registration' },
        { value: 'Permit', label: 'Permit' },
        { value: 'Insurance', label: 'Insurance' },
        { value: 'PUC', label: 'PUC Certificate' },
        { value: 'Other', label: 'Other' }
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Write your inquiry here...',
      submitText: '💬 Send on WhatsApp',
      submittedText: 'Sent... ✓',
      formNote: '* Submitting the form will open WhatsApp.'
    },
    footer: {
      desc: 'Trusted RTO Agent Service Centre in Sangli. Complete vehicle registration, driving licence, permit, insurance & PUC services under one roof.',
      quickLinks: 'Quick Links',
      topServices: 'Key Services',
      serviceLinks: ['Driving Licence', 'Vehicle Registration (RC)', 'Permit Services', 'Insurance & PUC'],
      contactHeading: 'Contact',
      shortAddress: 'Mahalaxmi Chambers, Vakhar Bhag, Sangli',
      rights: 'Sai Auto Consultant. All rights reserved.'
    },
    floating: {
      waAria: 'Contact on WhatsApp',
      waTitle: 'Chat on WhatsApp',
      waGreeting: 'Hello, I would like information regarding RTO services.',
      waServicePrefix: 'Hello, I would like information about "',
      waServiceSuffix: '".',
      topLabel: 'Back to top'
    },
    formWa: {
      greeting: 'Hello, I am',
      phone: 'Phone',
      service: 'Service',
      defaultService: 'General Inquiry',
      message: 'Message'
    }
  }
};
