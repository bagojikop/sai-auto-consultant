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
    ratingNote: string;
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
  ctaBanner: {
    badge: string;
    title: string;
    desc: string;
    callBtn: string;
    waBtn: string;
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
    tagline: string;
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
    pageTitle: 'RTO Agent & Consultant in Sangli | साई ऑटो कन्सल्टंट',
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
      badge: '✨ सांगलीतील विश्वासार्ह व शासन मान्यताप्राप्त RTO सेवा केंद्र',
      titleStart: 'तुमची सर्व RTO कामे',
      titleHighlight: 'सोपी, जलद आणि खात्रीशीर',
      desc: 'सांगलीत शिकाऊ व जड वाहन परवाना, वाहन नोंदणी (RC), मालकी हस्तांतरण आणि परमिट अर्जासाठी आमचे RTO एजंट मार्गदर्शन करतात. विमा आणि PUC सेवाही उपलब्ध आहेत.',
      pills: ['🤝 आपुलकीचे मार्गदर्शन', '⚡ वेळेत पूर्ण काम', '📍 वखार भाग, सांगली'],
      ctaConsult: 'मोफत सल्ला घ्या',
      ctaCall: 'आत्ता कॉल करा',
      ctaWa: 'WhatsApp चॅट',
      hours: 'सोम–शनि: सकाळी ९:३० ते सायं ७:००',
      imageAlt: 'साई ऑटो कन्सल्टंट - सांगली RTO सेवा',
      ratingNote: '⭐ ५०००+ आनंदी ग्राहक • १५+ वर्षांचा विश्वास'
    },
    stats: [
      { value: '15+', label: 'वर्षांचा विश्वास व अनुभव', icon: '📅' },
      { value: '5000+', label: 'आनंदी व समाधानी ग्राहक', icon: '😊' },
      { value: '50+', label: 'संपूर्ण RTO व PUC सेवा', icon: '📋' },
      { value: '24/7', label: 'आपुलकीचा फोन व WhatsApp सपोर्ट', icon: '📞' }
    ],
    about: {
      badge: 'आमची ओळख',
      title: 'आपुलकी, विश्वास आणि अचूक सेवेचे सांगलीतील केंद्र',
      p1Lead: 'साई ऑटो कन्सल्टंट',
      p1Body: ' हे केवळ RTO काम करणारे केंद्र नसून वाहन मालकांच्या विश्वासाचे स्थान आहे. गेल्या १५+ वर्षांपासून आम्ही सांगलीतील कुटुंबे, चालक आणि व्यावसायिक वाहन मालकांना सन्मानाने व प्रामाणिकपणे सेवा देत आहोत.',
      p2: 'सरकारी कागदपत्रे, परमिट, ड्रायव्हिंग लायसन्स किंवा इन्शुरन्स — प्रत्येक काम आमची अनुभवी टीम सोप्या भाषेत समजावून सांगते आणि वेळेत पूर्ण करून देते.',
      points: [
        'अनुभवी व नम्र टीमचे मार्गदर्शन',
        'वेळेत, अचूक व खात्रीशीर काम',
        'पारदर्शक आणि योग्य शुल्क',
        'दुचाकीपासून ते अवजड वाहनांपर्यंत सर्व सेवा'
      ],
      photoAlt: 'साई ऑटो कन्सल्टंट ऑफिस सल्लामसलत',
      contactTitle: 'प्रेमाने थेट संपर्क साधा',
      callNow: 'आत्ता कॉल करा',
      chatWa: 'WhatsApp वर बोला'
    },
    teamContacts: [
      { name: 'दिलीप पवार', phone: '9422041251' },
      { name: 'रवी', phone: '9172141251' }
    ],
    servicesSection: {
      badge: 'आमच्या सेवा',
      title: 'तुमच्या गरजेनुसार सर्व RTO व वाहन सेवा',
      subtitle: 'तुमच्या वेळेची बचत हीच आमची जबाबदारी — सर्व आवश्यक कागदपत्रे व सेवा एकाच ठिकाणी.',
      countLabel: 'सेवा',
      askWa: 'WhatsApp वर विचारा',
      inquire: 'चौकशी करा →'
    },
    serviceCategories: [
      {
        id: 'dl',
        formValue: 'Driving Licence',
        title: 'ड्रायव्हिंग लायसन्स सेवा',
        icon: '🪪',
        image: 'assets/services/dl.jpg',
        items: [
          'शिकाऊ वाहन परवाना (Learner’s Licence) अर्ज',
          'जड वाहन चालक परवाना (Heavy Vehicle Licence) अर्जासाठी मार्गदर्शन',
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
        title: 'इतर RTO व PUC सेवा',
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
        title: 'विमा व सुरक्षा सेवा',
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
      badge: 'आमचे वेगळेपण',
      title: 'ग्राहक आमचीच निवड का करतात?',
      subtitle: 'प्रत्येक ग्राहकाचे काम स्वतःचे समजून पूर्ण करण्याची आमची कार्यपद्धती.',
      features: [
        { icon: '⚡', title: 'वेळेची बचत व जलद काम', desc: 'RTO रांगेत वेळ न घालवता तुमचे काम अचूक आणि वेळेत पूर्ण होते.' },
        { icon: '🔒', title: '१००% विश्वास आणि पारदर्शकता', desc: 'प्रत्येक कागदपत्र सुरक्षित हाताळले जाते आणि प्रत्येक टप्प्याची स्पष्ट माहिती दिली जाते.' },
        { icon: '💰', title: 'योग्य व परवडणारे दर', desc: 'कोणत्याही लपविलेल्या खर्चाशिवाय योग्य आणि प्रामाणिक दरात सेवा.' },
        { icon: '🛡️', title: 'इन्शुरन्सवर खास सवलत', desc: 'तुमच्या वाहनासाठी योग्य विमा योजना आणि आकर्षक नूतनीकरण सूट.' },
        { icon: '💨', title: 'अधिकृत PUC सेंटर', desc: 'सर्व प्रकारच्या दुचाकी, चारचाकी व व्यावसायिक वाहनांसाठी झटपट PUC प्रमाणपत्र.' },
        { icon: '📞', title: 'आपुलकीचा २४/७ आधार', desc: 'काहीही शंका असल्यास एका फोन किंवा WhatsApp मेसेजवर तात्काळ मार्गदर्शन.' }
      ]
    },
    testimonialsSection: {
      badge: 'ग्राहकांचे प्रेम',
      title: 'समाधानी ग्राहकांचे गोड अनुभव',
      subtitle: 'सांगलीतील वाहन मालक व चालकांचा आमच्यावर असलेला विश्वास हीच आमची खरी कमाई आहे.',
      items: [
        {
          name: 'राजेश पाटील',
          role: 'व्यावसायिक वाहन मालक, सांगली',
          text: 'साई ऑटो कन्सल्टंट यांच्याकडून मला नॅशनल परमिट आणि फिटनेस सर्टिफिकेट खूप सहज मिळाले. दिलीपजी व टीमचे बोलणे खूप नम्र आणि काम वेळेत झाले.',
          rating: 5
        },
        {
          name: 'सुनीता देशमुख',
          role: 'खाजगी कार मालक, सांगली',
          text: 'माझ्या नवीन कारचे रजिस्ट्रेशन आणि इन्शुरन्स दोन्ही एकाच ठिकाणी अगदी निश्चिंतपणे झाले. खूप आपुलकीची सेवा आणि प्रामाणिक सल्ला मिळाला.',
          rating: 5
        },
        {
          name: 'अमित जाधव',
          role: 'टॅक्सी चालक',
          text: 'ड्रायव्हिंग लायसन्स रिन्यूअल आणि बॅजसाठी मी यांच्याकडे आलो होतो. सर्व कागदपत्रे न थकता व्यवस्थित हाताळली. प्रत्येक वाहनचालकाला नक्की शिफारस करेन.',
          rating: 5
        }
      ]
    },
    ctaBanner: {
      badge: '💬 मोफत आणि गोड मार्गदर्शन',
      title: 'RTO कागदपत्रांबाबत कोणतीही अडचण आहे का?',
      desc: 'काळजी करू नका! फक्त एक कॉल किंवा WhatsApp मेसेज करा — कोणती कागदपत्रे लागतील याची संपूर्ण माहिती आम्ही तुम्हाला आनंदाने देऊ.',
      callBtn: 'आत्ता कॉल करा',
      waBtn: 'WhatsApp वर विचारा'
    },
    contactSection: {
      badge: 'संपर्क साधा',
      title: 'चला, तुमचे काम सोपे करूया!',
      subtitle: 'खालील फॉर्म भरा किंवा थेट कॉल / WhatsApp करा. आमची टीम तुम्हाला प्रेमाने मार्गदर्शन करेल.',
      infoTitle: 'आमच्या कार्यालयाची माहिती',
      infoSub: 'सांगली येथील आमच्या ऑफिसला अवश्य भेट द्या किंवा फोनवर बोला.',
      addressLabel: 'कार्यालयाचा पत्ता',
      addressLine1: 'महालक्ष्मी चेंबर्स, गाळा नं. २, गुजरात हायस्कूल जवळ,',
      addressLine2: 'वखार भाग, सांगली – ४१६४१६',
      mapLink: '🗺️ Google Maps वर दिशा पहा →',
      phoneLabel: 'संपर्क क्रमांक',
      emailLabel: 'ईमेल पत्ता',
      hoursLabel: 'कामाची वेळ',
      hoursValue: 'सोमवार – शनिवार: सकाळी ९:३० ते सायं ७:००',
      formTitle: 'झटपट चौकशी फॉर्म',
      formSub: 'तुमची माहिती भरा — थेट WhatsApp वर मेसेज पाठवून त्वरित मदत मिळवा',
      nameLabel: 'तुमचे शुभ नाव *',
      namePlaceholder: 'तुमचे पूर्ण नाव लिहा',
      phoneLabelInput: 'मोबाईल नंबर *',
      phonePlaceholder: '10 अंकी मोबाईल नंबर',
      serviceLabel: 'कोणती सेवा हवी आहे?',
      serviceDefault: '-- सेवा निवडा --',
      serviceOptions: [
        { value: 'Driving Licence', label: 'ड्रायव्हिंग लायसन्स' },
        { value: 'Vehicle Registration', label: 'वाहन नोंदणी (RC)' },
        { value: 'Permit', label: 'परमिट सेवा' },
        { value: 'Insurance', label: 'वाहन इन्शुरन्स' },
        { value: 'PUC', label: 'PUC सर्टिफिकेट' },
        { value: 'Other', label: 'इतर RTO सेवा' }
      ],
      messageLabel: 'तुमचा संदेश',
      messagePlaceholder: 'तुम्हाला कोणती माहिती हवी आहे ते येथे लिहा...',
      submitText: '💬 WhatsApp वर पाठवा',
      submittedText: 'पाठवले... ✓ लवकरच संपर्क करू!',
      formNote: '* फॉर्म सबमिट केल्यावर थेट WhatsApp उघडेल आणि तुमची चौकशी आम्हाला मिळेल.'
    },
    footer: {
      desc: 'सांगली येथील विश्वासार्ह व आपुलकीचे RTO आणि PUC सेवा केंद्र. तुमची सर्व वाहन व लायसन्स कामे आता अगदी सहज एकाच छताखाली.',
      tagline: 'तुमच्या सुरक्षित आणि निश्चिंत प्रवासासाठी सदैव तत्पर!',
      quickLinks: 'जलद दुवे',
      topServices: 'प्रमुख सेवा',
      serviceLinks: ['ड्रायव्हिंग लायसन्स', 'वाहन नोंदणी (RC)', 'परमिट सेवा', 'इन्शुरन्स व PUC'],
      contactHeading: 'संपर्क',
      shortAddress: 'महालक्ष्मी चेंबर्स, वखार भाग, सांगली',
      rights: 'साई ऑटो कन्सल्टंट. सर्व हक्क राखीव.'
    },
    floating: {
      waAria: 'WhatsApp वर संपर्क करा',
      waTitle: 'WhatsApp वर प्रेमाने बोला',
      waGreeting: 'नमस्कार, मला साई ऑटो कन्सल्टंटच्या RTO सेवेबाबत माहिती हवी आहे.',
      waServicePrefix: 'नमस्कार, मला "',
      waServiceSuffix: '" बाबत सविस्तर माहिती हवी आहे.',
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
    pageTitle: 'RTO Agent & Consultant in Sangli | Sai Auto Consultant',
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
      badge: '✨ Trusted & Govt. Approved RTO Service Centre in Sangli',
      titleStart: 'Every RTO Service Made',
      titleHighlight: 'Simple, Fast & Stress-Free',
      desc: 'Our RTO agents in Sangli help you apply for learner’s and heavy vehicle licences, register vehicles, transfer RC ownership and obtain permits. We also offer insurance and PUC services.',
      pills: ['🤝 Warm & Honest Guidance', '⚡ On-Time Delivery', '📍 Vakhar Bhag, Sangli'],
      ctaConsult: 'Get Free Consultation',
      ctaCall: 'Call Now',
      ctaWa: 'WhatsApp Chat',
      hours: 'Mon–Sat: 9:30 AM to 7:00 PM',
      imageAlt: 'Sai Auto Consultant - Sangli RTO Services',
      ratingNote: '⭐ 5000+ Happy Clients • 15+ Years of Trust'
    },
    stats: [
      { value: '15+', label: 'Years of Trust & Care', icon: '📅' },
      { value: '5000+', label: 'Happy Vehicle Owners', icon: '😊' },
      { value: '50+', label: 'Complete RTO & PUC Services', icon: '📋' },
      { value: '24/7', label: 'Friendly Phone & WhatsApp Support', icon: '📞' }
    ],
    about: {
      badge: 'Who We Are',
      title: 'Where Warmth, Trust & Reliable RTO Service Meet',
      p1Lead: 'Sai Auto Consultant',
      p1Body: ' is more than an RTO agency — we are your dependable partner on every road. For over 15 years in Sangli, we have served families, new drivers, and commercial fleet owners with genuine care and honesty.',
      p2: 'Whether it is a new driving licence, vehicle transfer, permit renewal, or insurance, our team explains every step clearly and completes your paperwork smoothly and on time.',
      points: [
        'Polite, Experienced & Helpful Team',
        'Timely, Accurate & Guaranteed Work',
        'Transparent & Fair Pricing',
        'Complete Care for All Vehicle Types'
      ],
      photoAlt: 'Sai Auto Consultant Office Consultation',
      contactTitle: 'Speak With Us Directly',
      callNow: 'Call Now',
      chatWa: 'Chat on WhatsApp'
    },
    teamContacts: [
      { name: 'Dilip Pawar', phone: '9422041251' },
      { name: 'Ravi', phone: '9172141251' }
    ],
    servicesSection: {
      badge: 'Our Services',
      title: 'RTO Consultant Services in Sangli',
      subtitle: 'Choose a service to ask which documents you need and how to prepare your application.',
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
          'Learner’s Licence (Learning Licence) Application',
          'Heavy Vehicle Driving Licence Application Assistance',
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
        title: 'Other RTO & PUC Services',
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
        title: 'Insurance & Protection Services',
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
      badge: 'Why Families & Drivers Love Us',
      title: 'Why Choose Sai Auto Consultant?',
      subtitle: 'We treat every client’s application with personal care, clarity, and speed.',
      features: [
        { icon: '⚡', title: 'Fast & Hassle-Free', desc: 'Skip long queues — we process every form cleanly and finish your work on schedule.' },
        { icon: '🔒', title: '100% Honest & Transparent', desc: 'Every document is kept safe and every step is shared clearly with no surprises.' },
        { icon: '💰', title: 'Fair & Honest Pricing', desc: 'Clear, reasonable consultancy charges with zero hidden costs.' },
        { icon: '🛡️', title: 'Insurance Savings', desc: 'Right coverage for your vehicle along with attractive renewal discounts.' },
        { icon: '💨', title: 'Authorised PUC Centre', desc: 'Quick emission testing and certified PUC certificates for every vehicle class.' },
        { icon: '📞', title: 'Always Here for You', desc: 'Friendly support by phone or WhatsApp whenever you have a question.' }
      ]
    },
    testimonialsSection: {
      badge: 'Words of Appreciation',
      title: 'What Our Happy Clients Say',
      subtitle: 'The trust and goodwill of Sangli’s vehicle owners is our proudest reward.',
      items: [
        {
          name: 'Rajesh Patil',
          role: 'Commercial Fleet Owner, Sangli',
          text: 'Sai Auto Consultant made my National Permit and fitness certificate effortless. Dilipji and his team are very courteous and deliver right on time.',
          rating: 5
        },
        {
          name: 'Sunita Deshmukh',
          role: 'Private Car Owner, Sangli',
          text: 'Both my new car registration and insurance were completed smoothly under one roof. Warm service and truly honest guidance.',
          rating: 5
        },
        {
          name: 'Amit Jadhav',
          role: 'Taxi Driver',
          text: 'I came for my driving licence renewal and badge work. Every document was handled patiently and neatly. I warmly recommend them to everyone.',
          rating: 5
        }
      ]
    },
    ctaBanner: {
      badge: '💬 Friendly & Free Guidance',
      title: 'Not Sure Which RTO Documents You Need?',
      desc: 'No worries at all! Call us or send a quick WhatsApp message — we will gladly guide you step by step.',
      callBtn: 'Call Us Now',
      waBtn: 'Ask on WhatsApp'
    },
    contactSection: {
      badge: 'Get in Touch',
      title: 'Let’s Make Your RTO Work Effortless!',
      subtitle: 'Send your inquiry below or call / WhatsApp us directly — our friendly team is ready to help.',
      infoTitle: 'Visit or Reach Us',
      infoSub: 'Drop by our Sangli office anytime during working hours or give us a call.',
      addressLabel: 'Office Address',
      addressLine1: 'Mahalaxmi Chambers, Gala No. 2, Near Gujarat High School,',
      addressLine2: 'Vakhar Bhag, Sangli – 416416',
      mapLink: '🗺️ Get Directions on Google Maps →',
      phoneLabel: 'Phone Numbers',
      emailLabel: 'Email Address',
      hoursLabel: 'Working Hours',
      hoursValue: 'Monday – Saturday: 9:30 AM to 7:00 PM',
      formTitle: 'Quick Inquiry Form',
      formSub: 'Share your details and connect directly on WhatsApp in seconds',
      nameLabel: 'Your Good Name *',
      namePlaceholder: 'Enter your full name',
      phoneLabelInput: 'Mobile Number *',
      phonePlaceholder: '10-digit mobile number',
      serviceLabel: 'Which Service Do You Need?',
      serviceDefault: '-- Choose a service --',
      serviceOptions: [
        { value: 'Driving Licence', label: 'Driving Licence' },
        { value: 'Vehicle Registration', label: 'Vehicle Registration (RC)' },
        { value: 'Permit', label: 'Permit Services' },
        { value: 'Insurance', label: 'Vehicle Insurance' },
        { value: 'PUC', label: 'PUC Certificate' },
        { value: 'Other', label: 'Other RTO Service' }
      ],
      messageLabel: 'Your Message',
      messagePlaceholder: 'Tell us how we can help you today...',
      submitText: '💬 Send on WhatsApp',
      submittedText: 'Sent... ✓ We will reach out soon!',
      formNote: '* Submitting opens WhatsApp so your message reaches our team instantly.'
    },
    footer: {
      desc: 'Your warm, trustworthy RTO & PUC service centre in Sangli. Making every vehicle document and licence process effortless under one roof.',
      tagline: 'Always here for your safe and worry-free journey!',
      quickLinks: 'Quick Links',
      topServices: 'Key Services',
      serviceLinks: ['Driving Licence', 'Vehicle Registration (RC)', 'Permit Services', 'Insurance & PUC'],
      contactHeading: 'Contact',
      shortAddress: 'Mahalaxmi Chambers, Vakhar Bhag, Sangli',
      rights: 'Sai Auto Consultant. All rights reserved.'
    },
    floating: {
      waAria: 'Contact on WhatsApp',
      waTitle: 'Chat with us on WhatsApp',
      waGreeting: 'Hello, I would like friendly guidance regarding RTO services at Sai Auto Consultant.',
      waServicePrefix: 'Hello, I would like details about "',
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
