export type Language = 'ar' | 'fr';

export type ServiceIconKey =
  | 'landmark'
  | 'gift'
  | 'scale'
  | 'fileSignature'
  | 'building'
  | 'store'
  | 'shield'
  | 'heartHandshake'
  | 'stamp';

export interface ServiceItem {
  id: string;
  index: string;
  icon: ServiceIconKey;
  title: string;
  description: string;
  documents: string[];
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface OfficeContactConfig {
  /** Replace with actual digits in international format without +, e.g. "213550000000" */
  whatsappNumberRaw: string;
  /** Replace with real telephone URI, e.g. "+21335000000" */
  phoneHref: string;
  /** Replace with real email address */
  emailAddress: string;
  mapsShortUrl: string;
  mapsEmbedUrl: string;
  latitude: number;
  longitude: number;
}

export const OFFICE_CONFIG: OfficeContactConfig = {
  whatsappNumberRaw: '',
  phoneHref: '',
  emailAddress: '',
  mapsShortUrl: 'https://maps.app.goo.gl/VDAhqUeBmDmnBB8H8',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=35.70499,4.53527&t=&z=16&ie=UTF8&iwloc=&output=embed',
  latitude: 35.70499,
  longitude: 4.53527,
};

export interface LocalizedContent {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    shortName: string;
    fullName: string;
    titleRole: string;
    city: string;
  };
  nav: {
    about: string;
    services: string;
    procedure: string;
    documents: string;
    contact: string;
    bookCta: string;
    menuOpen: string;
    menuClose: string;
    switchLangLabel: string;
  };
  placeholders: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    hours: string;
    hoursNote: string;
    photoLabel: string;
    photoCaption: string;
    bioPlaceholder: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    operationalBar: {
      locationLabel: string;
      locationValue: string;
      jurisdictionLabel: string;
      jurisdictionValue: string;
      hoursLabel: string;
      hoursValue: string;
    };
  };
  about: {
    kicker: string;
    heading: string;
    roleParagraph1: string;
    roleParagraph2: string;
    bioHeading: string;
    principlesHeading: string;
    principles: {
      title: string;
      detail: string;
    }[];
    dossierImageAlt: string;
    dossierCaption: string;
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    docsLinkLabel: string;
    items: ServiceItem[];
  };
  procedure: {
    kicker: string;
    heading: string;
    intro: string;
    steps: StepItem[];
  };
  documents: {
    kicker: string;
    heading: string;
    intro: string;
    indicativeNotice: string;
    expandAll: string;
    collapseAll: string;
    otherNotesHeading: string;
    otherNotes: string[];
    viewChecklistTab: string;
    viewAccordionTab: string;
    selectLabel: string;
    progressLabel: string;
    resetChecklist: string;
    copyChecklist: string;
    copiedChecklist: string;
    printChecklist: string;
    completeNotice: string;
    legalRefLabel: string;
    serviceRegulations: Record<string, string>;
    copyHeader: string;
    copyReadyLabel: string;
    copyMissingLabel: string;
    proceedToAppointment: string;
  };
  appointment: {
    kicker: string;
    heading: string;
    intro: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      otherService: string;
      date: string;
      message: string;
      messagePlaceholder: string;
    };
    upload: {
      heading: string;
      subheading: string;
      dropPrompt: string;
      browseButton: string;
      formatsNote: string;
      attachedHeading: string;
      removeFile: string;
      localNotice: string;
      privacyTitle: string;
      privacyBody: string;
      consentLabel: string;
      consentRequired: string;
      errorType: string;
      errorSize: string;
      errorMaxFiles: string;
      attachReminder: string;
      messageFilesHeader: string;
      fileCountUnit: string;
    };
    validation: {
      nameRequired: string;
      phoneRequired: string;
      emailInvalid: string;
      serviceRequired: string;
    };
    disclaimerTitle: string;
    disclaimerBody: string;
    submitWhatsapp: string;
    submitEmail: string;
    previewHeading: string;
    copyMessage: string;
    copiedMessage: string;
    resetForm: string;
    readyWhatsappNotice: string;
    readyEmailNotice: string;
    placeholderConfigNotice: string;
    openWhatsappLink: string;
    openEmailLink: string;
    messageTemplate: {
      header: string;
      name: string;
      phone: string;
      email: string;
      service: string;
      date: string;
      message: string;
      notSpecified: string;
      subjectPrefix: string;
    };
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    addressLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    coordsLabel: string;
    openMapCta: string;
    mapTitle: string;
  };
  floating: {
    toggleLabel: string;
    callLabel: string;
    whatsappLabel: string;
    appointmentLabel: string;
    closeLabel: string;
  };
  footer: {
    officeSummary: string;
    quickLinksHeading: string;
    contactHeading: string;
    ethicsNote: string;
    copyright: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  ar: {
    meta: {
      title: 'مكتب الموثق زيتوني حسام – المسيلة | Maître Zitouni Houssam, Notaire',
      description:
        'مكتب الموثق زيتوني حسام بالمسيلة، الجزائر. ضابط عمومي – توثيق وحفظ الحقوق.',
    },
    brand: {
      shortName: 'مكتب الموثق زيتوني حسام',
      fullName: 'مكتب الأستاذ زيتوني حسام – موثق',
      titleRole: 'ضابط عمومي – ولاية المسيلة',
      city: 'المسيلة، الجزائر',
    },
    nav: {
      about: 'عن المكتب',
      services: 'الخدمات',
      procedure: 'سير الإجراءات',
      documents: 'الوثائق المطلوبة',
      contact: 'اتصل بنا',
      bookCta: 'حجز موعد',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      switchLangLabel: 'FR',
    },
    placeholders: {
      address: '[العنوان الكامل للمكتب – بلدية المسيلة، ولاية المسيلة]',
      phone: '[رقم الهاتف]',
      whatsapp: '[رقم واتساب]',
      email: '[البريد الإلكتروني]',
      hours: 'الأحد – الخميس: 08:30 – 16:30 | مغلق الجمعة والسبت',
      hoursNote: '[مثال – يُرجى تحديث أوقات العمل الفعلية]',
      photoLabel: '[صورة الموثق]',
      photoCaption: 'الأستاذ زيتوني حسام – موثق بالمسيلة',
      bioPlaceholder:
        '[مساحة مخصصة للسيرة المهنية للموثق: الشهادات الجامعية، التكوين المهني، المسار الوظيفي وتاريخ التنصيب – يُرجى إدراج المعلومات الرسمية المعتمدة].',
    },
    hero: {
      kicker: 'مكتب التوثيق · ولاية المسيلة، الجزائر',
      headline: 'مكتب الموثق زيتوني حسام',
      subline: 'ضابط عمومي – توثيق وحفظ الحقوق',
      primaryCta: 'حجز موعد',
      secondaryCta: 'الاطلاع على الخدمات',
      imageAlt: 'قاعة مكتب توثيق كلاسيكية مجهزة برفوف كتب قانونية ومكتب خشبي',
      operationalBar: {
        locationLabel: 'الموقع',
        locationValue: 'المسيلة، الجزائر (35.70499, 4.53527)',
        jurisdictionLabel: 'الصفة القانونية',
        jurisdictionValue: 'ضابط عمومي معتمد',
        hoursLabel: 'أوقات الاستقبال',
        hoursValue: '[الأحد–الخميس 08:30–16:30]',
      },
    },
    about: {
      kicker: 'التعريف بالمكتب',
      heading: 'دور الموثق كضابط عمومي في خدمة الأمن القانوني',
      roleParagraph1:
        'يُعدّ الموثق ضابطاً عمومياً مفوضاً من قِبَل السلطة العمومية، يتولى تحرير العقود التي يشترط فيها القانون الصبغة الرسمية، وكذا العقود التي يرغب الأطراف في إضفاء هذه الصبغة عليها، تطبيقاً لأحكام القانون رقم 06-02 المؤرخ في 20 فبراير 2006 المتضمن تنظيم مهنة الموثق.',
      roleParagraph2:
        'ويضطلع المكتب بمهام التحقق من هوية الأطراف وأهليتهم ورضاهم، ومطابقة التصرفات للنصوص التشريعية والتنظيمية السارية، وحفظ أصول العقود الرسمية لضمان حجيتها القانونية وصون حقوق جميع الأطراف على قدم المساواة والحياد.',
      bioHeading: 'المسار المهني والتكوين',
      principlesHeading: 'مبادئ العمل التوثيقي',
      principles: [
        {
          title: 'الحياد والموضوعية',
          detail: 'معالجة متوازنة تحفظ حقوق كافة الأطراف المتعاقدة دون انحياز.',
        },
        {
          title: 'السر المهني',
          detail: 'الالتزام الكامل بكتمان المعلومات والوثائق المودعة لدى المكتب.',
        },
        {
          title: 'الرسمية والحفظ',
          detail: 'إضفاء التاريخ الثابت والحجية القانونية وحفظ أصول العقود في أرشيف المكتب.',
        },
      ],
      dossierImageAlt: 'ملف قانوني كلاسيكي وقلم حبر وختم نحاسي على مكتب خشبي',
      dossierCaption: 'توثيق العقود الرسمية وفق الضوابط التشريعية السارية',
    },
    services: {
      kicker: 'مجالات الاختصاص',
      heading: 'الأعمال والخدمات التوثيقية',
      intro:
        'يستقبل المكتب المواطنين والمتعاملين الاقتصاديين لتحرير وتوثيق مختلف العقود المدنية والعقارية والتجارية وفق الإجراءات القانونية المعتمدة في الجزائر.',
      docsLinkLabel: 'عرض الوثائق الاسترشادية',
      items: [
        {
          id: 'real-estate-sale',
          index: '01',
          icon: 'landmark',
          title: 'عقود البيع والشراء العقاري',
          description:
            'تحرير وتسجيل وشهر عقود نقل الملكية العقارية (سكنات، أراضٍ، محلات تجارية) بعد استيفاء التحقيقات العقارية والجبائية.',
          documents: [
            'بطاقة التعريف الوطنية البيومترية أو رخصة السياقة أو جواز السفر (للبائع والمشتري)',
            'شهادات الميلاد الأصلية للأطراف المعنية',
            'سند الملكية الأصلي المشهر (عقد ملكية، الدفتر العقاري، شهادة حيازة، إلخ)',
            'شهادة السلبية أو الوضعية العقارية صادرة عن المحافظة العقارية',
            'شهادة المطابقة أو رخصة البناء عند الاقتضاء (حسب طبيعة العقار)',
            'مخطط المسح أو بيان حدود ومساحة العقار (إن وجد)',
            'إثبات الحالة الجبائية والبلدية وشهادة عدم المديونية (حسب طبيعة المعاملة)',
            'وصل إثبات دفع الثمن عن طريق الحساب البنكي أو البريدي (وفق التشريع الساري)',
          ],
        },
        {
          id: 'donation',
          index: '02',
          icon: 'gift',
          title: 'عقود الهبة',
          description:
            'إبرام عقود التبرع والهبة العقارية بين الأصول والفروع أو غيرهم، مع ضبط الشروط والقيود القانونية اللازمة لصحتها.',
          documents: [
            'وثائق الهوية السارية لكل من الواهب والموهوب له',
            'شهادات الميلاد الأصلية ودفتر عائلي لإثبات صلة القرابة (عند الهبة للأقارب)',
            'سند الملكية الأصلي المشهر أو الدفتر العقاري',
            'شهادة الوضعية العقارية (الشهادة السلبية) الصادرة عن المحافظة العقارية',
            'شهادة طبية تثبت الأهلية العقلية عند الاقتضاء',
            'موافقة الزوج أو الولي الشرعي حسب الحالة القانونية',
          ],
        },
        {
          id: 'inheritance',
          index: '03',
          icon: 'scale',
          title: 'الفريضة وعقود الميراث',
          description:
            'إعداد شهادات الفريضة الشرعية وتحديد الورثة الشرعيين وأنصبتهم، وتحرير عقود القسمة والتخارج وتصفية التركات.',
          documents: [
            'شهادة وفاة المورث (المتوفى) الأصلية',
            'شهادة ميلاد المورث الأصلية',
            'الدفتر العائلي للمورث وشهادات ميلاد جميع الورثة',
            'بطاقات الهوية السارية للورثة أو من يمثلهم قانوناً',
            'حضور شاهدين راشدين غير وراثيين مصحوبين ببطاقات هويتهما',
            'سندات الملكية الأصلية أو الكشوفات المالية في حال طلب قسمة أو تصفية التركة',
            'شهادة الكفالة أو التعيين القضائي في حالة وجود قُصّر ضمن الورثة',
          ],
        },
        {
          id: 'power-of-attorney',
          index: '04',
          icon: 'fileSignature',
          title: 'الوكالات',
          description:
            'تحرير الوكالات الخاصة والعامة لأغراض التصرف أو الإدارة أو التمثيل أمام الإدارات والجهات القضائية والمصرفية.',
          documents: [
            'بطاقة التعريف الوطنية البيومترية أو جواز السفر الساري للموكل',
            'شهادة ميلاد الموكل (عند الاقتضاء)',
            'النسخة المصورة لبطاقة هوية الوكيل ومعلوماته الكاملة',
            'المستندات المؤيدة لموضوع الوكالة (سند ملكية، بطاقة رمادية، إلخ، حسب طبيعتها)',
          ],
        },
        {
          id: 'company-incorporation',
          index: '05',
          icon: 'building',
          title: 'تأسيس الشركات والقوانين الأساسية',
          description:
            'صياغة القوانين الأساسية لمختلف أشكال الشركات (ذات مسؤولية محدودة، شخص وحيد، مساهمة، تضامن)، وتعديلها وحلها وتصفيتها.',
          documents: [
            'بطاقات الهوية السارية وشهادات الميلاد لجميع الشركاء والمسيرين',
            'شهادة التسمية الصادرة عن المركز الوطني للسجل التجاري (CNRC)',
            'عقد إيجار أو سند ملكية المقر الاجتماعي للشركة',
            'شهادة السوابق العدلية أو التصريح الشرفي للمسير (حسب الحالة)',
            'وصل إيداع رأس المال الاجتماعي لدى المكتب أو البنك وفق القانون التجاري',
            'بطاقة الإقامة وتأشيرة أو وثائق إضافية للشركاء الأجانب إن وجدوا',
          ],
        },
        {
          id: 'commercial-lease',
          index: '06',
          icon: 'store',
          title: 'عقود الإيجار التجاري',
          description:
            'تحرير عقود إيجار المحلات التجارية والمهنية وملاحقها وتجديدها وفسخها وفق أحكام القانون التجاري الجزائري.',
          documents: [
            'بطاقات الهوية السارية للمؤجر والمستأجر (أو القوانين الأساسية للشخص المعنوي)',
            'سند الملكية أو الدفتر العقاري الخاص بالمحل التجاري',
            'نسخة من السجل التجاري أو الاعتماد المهني للمستأجر (عند التوفر)',
            'مخطط المحل أو وصف مكونات العين المؤجرة ومبلغ الكراء والمدة المتفق عليها',
          ],
        },
        {
          id: 'mortgage',
          index: '07',
          icon: 'shield',
          title: 'عقود الرهن الرسمي',
          description:
            'إعداد عقود الرهن الرسمي لضمان القروض البنكية والالتزامات المالية، وإجراءات تجديدها وشطبها ورفع اليد عنها.',
          documents: [
            'بطاقات الهوية السارية للراهن والممثل القانوني للدائن (البنك أو المؤسسة المالية)',
            'عقد القرض أو مقرر التمويل الصادر عن المؤسسة المقرضة',
            'سند الملكية الأصلي المشهر أو الدفتر العقاري للعقار المرهون',
            'شهادة الوضعية العقارية الحديثة (الشهادة السلبية)',
            'موافقة الزوج أو الشركاء في الشيوع إذا تطلب الوضع القانوني ذلك',
          ],
        },
        {
          id: 'marriage-contract',
          index: '08',
          icon: 'heartHandshake',
          title: 'عقود الزواج',
          description:
            'توثيق عقود الزواج وتحديد الصداق والشروط المتفق عليها قانوناً، وإرسال المستخرجات اللازمة للتسجيل بالحالة المدنية.',
          documents: [
            'شهادات الميلاد الأصلية للزوجين (مستخرج حديث)',
            'بطاقات الهوية السارية للزوجين وللولي الشرعي للزوجة',
            'الشهادات الطبية قبل الزواج مطابقة للشرط القانوني وسارية المفعول',
            'حضور شاهدين راشدين مصحوبين ببطاقات الهوية',
            'الوثائق التكميلية للحالات الخاصة (شهادة الوفاة، حكم الطلاق، رخصة إدارية أو قضائية عند الاقتضاء)',
          ],
        },
        {
          id: 'authentication',
          index: '09',
          icon: 'stamp',
          title: 'توثيق وتصحيح الوثائق',
          description:
            'تسليم النسخ التنفيذية والمطابقة للأصل للعقود المحررة بالمكتب، والتصديق على الإمضاءات وتثبيت التاريخ وإيداع المستندات.',
          documents: [
            'النسخة الأصلية للوثيقة المراد توثيقها أو إيداعها أو مطابقتها',
            'بطاقة التعريف الوطنية السارية لطالب الخدمة',
            'الصفة القانونية أو التفويض في حال الطلب باسم شركة أو شخص آخر',
          ],
        },
      ],
    },
    procedure: {
      kicker: 'منهجية العمل',
      heading: 'مراحل إعداد وتوثيق العقد',
      intro:
        'تمر المعاملة التوثيقية بأربع خطوات منظمة لضمان الدقة القانونية وسلامة الإجراءات في كل مرحلة.',
      steps: [
        {
          number: '01',
          title: 'التواصل وحجز الموعد',
          description:
            'يتواصل المعني بالأمر مع المكتب لتحديد طبيعة المعاملة وحجز موعد أولي للاستشارة وتلقي قائمة الوثائق المطلوبة.',
        },
        {
          number: '02',
          title: 'إيداع الوثائق المطلوبة',
          description:
            'يتم إيداع الملف المكون من المستندات الأصلية والنسخ الضرورية لتمكين المكتب من فحص الوضعية القانونية والعقارية والجبائية.',
        },
        {
          number: '03',
          title: 'الصياغة والمراجعة القانونية',
          description:
            'يتولى المكتب تحرير مشروع العقد وفق النصوص القانونية المعمول بها، ومراجعته مع الأطراف للتأكد من وضوح كافة البنود.',
        },
        {
          number: '04',
          title: 'التوقيع والتسجيل',
          description:
            'تُتلى الوثيقة على الأطراف وتُوقّع بحضور الموثق، ثم يُباشر تسجيلها وإشهارها لدى المصالح المختصة وتسليم النسخ الرسمية.',
        },
      ],
    },
    documents: {
      kicker: 'الملف الإداري',
      heading: 'الوثائق المطلوبة حسب نوع العقد',
      intro:
        'تجدون أدناه قائمة بالوثائق الأساسية التي يُطلب تقديمها عادةً لفتح الملف التوثيقي ودراسته.',
      indicativeNotice:
        'تنبيه: ترد هذه القائمة على سبيل الاسترشاد فقط، وقد تختلف الوثائق المطلوبة فعلياً أو يُطلب استكمالها بمستندات إضافية تبعاً للوضعية القانونية الخاصة بكل ملف.',
      expandAll: 'فتح جميع القوائم',
      collapseAll: 'طي جميع القوائم',
      otherNotesHeading: 'ملاحظات تنظيمية عامة',
      otherNotes: [
        'يُشترط تقديم النسخ الأصلية لوثائق الهوية وسندات الملكية للمطابقة أثناء التحرير والتوقيع.',
        'ينبغي أن تكون مستخرجات الحالة المدنية والشهادات الإدارية حديثة وسارية المفعول وفق القواعد المعمول بها.',
        'في حال تمثيل أحد الأطراف بوكالة، يتعين تقديم أصل الوكالة الخاصة أو الرسمية مطابقة للقانون.',
      ],
      viewChecklistTab: 'قائمة تفاعلية حسب الخدمة',
      viewAccordionTab: 'عرض جميع الخدمات',
      selectLabel: 'اختر نوع العقد أو الخدمة التوثيقية',
      progressLabel: 'الوثائق المتوفرة',
      resetChecklist: 'إعادة ضبط القائمة',
      copyChecklist: 'نسخ القائمة',
      copiedChecklist: 'تم النسخ',
      printChecklist: 'طباعة القائمة',
      completeNotice: 'تم تحديد جميع الوثائق الاسترشادية لهذا الملف.',
      legalRefLabel: 'المرجع القانوني الجزائري الاسترشادي',
      serviceRegulations: {
        'real-estate-sale':
          'الأمر 75-74 المتضمن إعداد مسح الأراضي العام وتأسيس السجل العقاري، والقانون المدني الجزائري، وقانون التسجيل والطابع.',
        donation:
          'قانون الأسرة الجزائري (أحكام الهبة)، الأمر 75-74 المتعلق بالشهر العقاري، وقانون التسجيل.',
        inheritance:
          'قانون الأسرة الجزائري (أحكام الميراث والفريضة)، والقانون رقم 06-02 المتضمن تنظيم مهنة الموثق.',
        'power-of-attorney':
          'القانون المدني الجزائري (عقد الوكالة، المادة 571 وما يليها) والقانون رقم 06-02.',
        'company-incorporation':
          'القانون التجاري الجزائري (الأمر 75-59 المعدل والمتمم)، ولا سيما أحكام تأسيس الشركات التجارية والتسجيل لدى CNRC.',
        'commercial-lease':
          'القانون التجاري الجزائري (المادة 169 وما يليها، لا سيما القانون 05-02) وقانون التسجيل.',
        mortgage:
          'القانون المدني الجزائري (الرهن الرسمي، المادة 882 وما يليها) وأحكام الشهر العقاري.',
        'marriage-contract':
          'قانون الأسرة الجزائري (القانون 84-11 المعدل والمتمم بالأمر 05-02) وقانون الحالة المدنية.',
        authentication:
          'القانون رقم 06-02 المتضمن تنظيم مهنة الموثق (القوة الثبوتية وحفظ أصول العقود الرسمية).',
      },
      copyHeader: 'قائمة الوثائق الاسترشادية',
      copyReadyLabel: 'متوفرة',
      copyMissingLabel: 'متبقية',
      proceedToAppointment: 'الانتقال إلى طلب موعد بهذا الاختيار',
    },
    appointment: {
      kicker: 'طلب موعد',
      heading: 'تقديم طلب حجز موعد',
      intro:
        'يمكنكم تعبئة النموذج أدناه لتحضير طلب موعد وإرساله مباشرة عبر واتساب أو البريد الإلكتروني الخاص بالمكتب، مع إمكانية تجهيز قائمة بالملفات الأولية.',
      fields: {
        name: 'الاسم الكامل',
        namePlaceholder: 'مثال: محمد بن عبد الله',
        phone: 'رقم الهاتف',
        phonePlaceholder: 'مثال: 0550 00 00 00',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'example@domain.dz',
        service: 'نوع الخدمة المطلوبة',
        servicePlaceholder: '— اختر نوع العقد أو الخدمة —',
        otherService: 'معاملة توثيقية أخرى',
        date: 'التاريخ المفضّل للموعد',
        message: 'نبذة موجزة عن الطلب',
        messagePlaceholder: 'اذكر موضوع الموعد باختصار دون إدراج معلومات سرية أو أرقام وثائق هوية.',
      },
      upload: {
        heading: 'إرفاق وثائق أولية (اختياري)',
        subheading: 'تُستخدم هذه المساحة لتجهيز ملفاتك الأولية المراد عرضها عند تأكيد الموعد.',
        dropPrompt: 'اسحب الملفات وأفلتها هنا أو اخترها من جهازك',
        browseButton: 'اختيار ملفات',
        formatsNote: 'الصيغ المقبولة: PDF, JPG, PNG, DOC, DOCX · الحجم الأقصى: 10 ميغابايت لكل ملف · حتى 5 ملفات.',
        attachedHeading: 'الملفات المختارة',
        removeFile: 'حذف الملف',
        localNotice:
          'معالجة محلية آمنة: تبقى الملفات التي تختارها داخل متصفحك فقط ولا تُرفع إلى أي خادم خارجي. يُدرج أسماء الملفات في ملخص الطلب لإبلاغ المكتب بالوثائق الجاهزة لديك.',
        privacyTitle: 'الخصوصية والسر المهني والمعايير القانونية الجزائرية',
        privacyBody:
          'وفقاً للقانون رقم 18-07 المؤرخ في 10 يونيو 2018 المتعلق بحماية الأشخاص الطبيعيين في مجال معالجة المعطيات ذات الطابع الشخصي، وواجب السر المهني المفروض على الموثق بموجب القانون رقم 06-02، تقتصر هذه الخدمة على المعاينة والتحضير الأولي للملف. يُرجى الامتناع عن إرسال مستندات مالية أو سرية عبر البريد غير المشفر أو تطبيقات التراسل قبل تلقي توجيهات المكتب الرسمية وإيداع الأصول حضورياً.',
        consentLabel:
          'أقرّ بأنني اطلعت على تنويه حماية المعطيات الشخصية والسر المهني، وأفهم أن الملفات المحددة هنا تُجهّز محلياً لأغراض التحضير الأولي فقط.',
        consentRequired: 'يُرجى تأكيد الموافقة على تنويه الخصوصية والسر المهني قبل تجهيز الطلب.',
        errorType: 'صيغة الملف غير مدعومة. الصيغ المسموح بها: PDF, JPG, PNG, DOC, DOCX.',
        errorSize: 'يتجاوز حجم الملف الحد الأقصى المسموح به (10 ميغابايت).',
        errorMaxFiles: 'يمكنك إرفاق 5 ملفات كحد أقصى في الطلب الواحد.',
        attachReminder:
          'تنبيه: لأسباب تتعلق بالأمان والسرية، لا تُرسل المرفقات تلقائياً عبر روابط واتساب أو البريد. يُرجى إرفاقها يدوياً فقط بعد تأكيد المكتب أو إحضارها يوم الموعد.',
        messageFilesHeader: 'الوثائق الأولية الجاهزة لدى الطالب',
        fileCountUnit: 'ملفات',
      },
      validation: {
        nameRequired: 'يُرجى إدخال الاسم الكامل.',
        phoneRequired: 'يُرجى إدخال رقم الهاتف.',
        emailInvalid: 'يُرجى إدخال عنوان بريد إلكتروني صحيح.',
        serviceRequired: 'يُرجى اختيار نوع الخدمة المطلوبة.',
      },
      disclaimerTitle: 'تنويه قانوني وسرية المعلومات',
      disclaimerBody:
        'لا يُنشئ إرسال هذا النموذج علاقة توثيقية أو التزاماً مهنياً مع المكتب، كما لا يُعدّ الموعد مؤكداً إلا بعد ردّ المكتب. يُرجى عدم إدراج أي معلومات سرية أو حساسة أو تفاصيل مالية أو أرقام وثائق هوية في هذا النموذج.',
      submitWhatsapp: 'تجهيز الإرسال عبر واتساب',
      submitEmail: 'تجهيز الإرسال عبر البريد الإلكتروني',
      previewHeading: 'نص الطلب الجاهز للإرسال',
      copyMessage: 'نسخ نص الطلب',
      copiedMessage: 'تم النسخ',
      resetForm: 'تعديل البيانات',
      readyWhatsappNotice: 'تم تجهيز رسالة طلب الموعد لإرسالها عبر واتساب.',
      readyEmailNotice: 'تم تجهيز رسالة طلب الموعد لإرسالها عبر البريد الإلكتروني.',
      placeholderConfigNotice:
        'ملاحظة للمسؤول عن الموقع: رقم واتساب أو البريد الإلكتروني غير مضبوط بعد في الإعدادات (يظهر حالياً كـ [Placeholder]). يمكنك نسخ نص الطلب أدناه حتى يتم إدراج البيانات الفعلية للمكتب.',
      openWhatsappLink: 'فتح واتساب لإرسال الطلب',
      openEmailLink: 'فتح تطبيق البريد الإلكتروني',
      messageTemplate: {
        header: 'طلب موعد – مكتب الموثق زيتوني حسام (المسيلة)',
        name: 'الاسم الكامل',
        phone: 'رقم الهاتف',
        email: 'البريد الإلكتروني',
        service: 'نوع الخدمة',
        date: 'التاريخ المفضّل',
        message: 'تفاصيل موجزة',
        notSpecified: 'غير محدد',
        subjectPrefix: 'طلب موعد',
      },
    },
    contact: {
      kicker: 'معلومات الاتصال والموقع',
      heading: 'زيارة المكتب والتواصل المباشر',
      intro:
        'يقع مكتب الموثق زيتوني حسام بمدينة المسيلة. يمكنكم الاطلاع على الموقع الجغرافي عبر الخريطة أدناه.',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف',
      whatsappLabel: 'واتساب',
      emailLabel: 'البريد الإلكتروني',
      hoursLabel: 'أوقات العمل',
      coordsLabel: 'الإحداثيات الجغرافية',
      openMapCta: 'فتح الموقع على خرائط Google',
      mapTitle: 'خريطة موقع مكتب الموثق زيتوني حسام بالمسيلة',
    },
    floating: {
      toggleLabel: 'تواصل مع المكتب',
      callLabel: 'اتصال هاتفي',
      whatsappLabel: 'واتساب',
      appointmentLabel: 'حجز موعد',
      closeLabel: 'إغلاق',
    },
    footer: {
      officeSummary:
        'ضابط عمومي – توثيق وحفظ الحقوق. المسيلة، الجمهورية الجزائرية الديمقراطية الشعبية.',
      quickLinksHeading: 'روابط سريعة',
      contactHeading: 'بيانات الاتصال',
      ethicsNote:
        'يحتوي هذا الموقع على معلومات عامة وتعريفية فقط وفق أخلاقيات مهنة التوثيق في الجزائر، ولا يُشكّل بأي حال استشارة قانونية أو عرضاً تجارياً.',
      copyright: `© ${new Date().getFullYear()} مكتب الموثق زيتوني حسام. جميع الحقوق محفوظة.`,
      backToTop: 'العودة إلى الأعلى',
    },
  },
  fr: {
    meta: {
      title: "Étude de Maître Zitouni Houssam – Notaire à M'Sila",
      description:
        "Étude de Maître Zitouni Houssam, Notaire à M'Sila, Algérie. Officier public, au service de la sécurité juridique.",
    },
    brand: {
      shortName: 'Maître Zitouni Houssam',
      fullName: 'Étude de Maître Zitouni Houssam, Notaire',
      titleRole: "Officier public – Wilaya de M'Sila",
      city: "M'Sila, Algérie",
    },
    nav: {
      about: 'L’Étude',
      services: 'Actes & Services',
      procedure: 'Déroulement',
      documents: 'Pièces à fournir',
      contact: 'Contact',
      bookCta: 'Rendez-vous',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      switchLangLabel: 'عربي',
    },
    placeholders: {
      address: "[Adresse complète de l'étude – Commune de M'Sila, Wilaya de M'Sila]",
      phone: '[Numéro de téléphone]',
      whatsapp: '[Numéro WhatsApp]',
      email: '[Adresse e-mail]',
      hours: 'Dimanche – Jeudi : 08h30 – 16h30 | Fermé vendredi et samedi',
      hoursNote: '[Exemple – à remplacer par les horaires effectifs]',
      photoLabel: '[Photo du notaire]',
      photoCaption: "Maître Zitouni Houssam – Notaire à M'Sila",
      bioPlaceholder:
        "[Emplacement réservé à la présentation du notaire : diplômes universitaires, formation notariale, parcours professionnel et date d'installation – à compléter avec les informations officielles.]",
    },
    hero: {
      kicker: "Étude notariale · Wilaya de M'Sila, Algérie",
      headline: 'Étude de Maître Zitouni Houssam',
      subline: 'Officier public, au service de la sécurité juridique',
      primaryCta: 'Prendre rendez-vous',
      secondaryCta: 'Consulter les actes',
      imageAlt: "Intérieur sobre d'une étude notariale classique avec bibliothèque juridique en bois",
      operationalBar: {
        locationLabel: 'Localisation',
        locationValue: "M'Sila, Algérie (35.70499, 4.53527)",
        jurisdictionLabel: 'Qualité',
        jurisdictionValue: 'Officier public',
        hoursLabel: 'Horaires',
        hoursValue: '[Dim–Jeu 08h30–16h30]',
      },
    },
    about: {
      kicker: 'Présentation',
      heading: "Le rôle du notaire, officier public garant de l'authenticité",
      roleParagraph1:
        "Le notaire est un officier public investi par l'autorité publique pour recevoir tous les actes et contrats auxquels les parties doivent ou veulent donner le caractère d'authenticité attaché aux actes de l'autorité publique, conformément à la loi n° 06-02 du 20 février 2006 portant organisation de la profession de notaire.",
      roleParagraph2:
        "L'Étude veille à la vérification de l'identité, de la capacité et du consentement des parties, à la conformité des actes avec la législation en vigueur, ainsi qu'à la conservation des minutes afin d'assurer leur force probante dans le strict respect du devoir de neutralité et d'impartialité.",
      bioHeading: 'Formation et parcours',
      principlesHeading: 'Principes déontologiques',
      principles: [
        {
          title: 'Impartialité',
          detail: 'Un exercice équilibré veillant à la sauvegarde des droits de chaque partie.',
        },
        {
          title: 'Secret professionnel',
          detail: 'Confidentialité absolue des dossiers, actes et informations confiés à l’Étude.',
        },
        {
          title: 'Authenticité et conservation',
          detail: 'Date certaine, force exécutoire et conservation pérenne des minutes notariales.',
        },
      ],
      dossierImageAlt: 'Dossier juridique relié, stylo-plume et sceau en laiton sur un bureau en bois',
      dossierCaption: 'Rédaction et conservation des actes authentiques',
    },
    services: {
      kicker: "Domaines d'intervention",
      heading: 'Actes et services notariaux',
      intro:
        "L'Étude accompagne les particuliers et les opérateurs économiques pour l'établissement des actes civils, immobiliers et commerciaux selon la réglementation algérienne en vigueur.",
      docsLinkLabel: 'Pièces indicatives',
      items: [
        {
          id: 'real-estate-sale',
          index: '01',
          icon: 'landmark',
          title: "Actes de vente et d'acquisition immobilière",
          description:
            'Rédaction, enregistrement et publicité foncière des transferts de propriété (logements, terrains, locaux commerciaux) après vérifications cadastrales et fiscales.',
          documents: [
            "Pièce d'identité biométrique en cours de validité (vendeur et acquéreur)",
            'Extraits de naissance originaux des parties concernées',
            'Titre de propriété original publié (acte, livret foncier, certificat de possession, etc.)',
            'Certificat négatif ou situation foncière délivré par la Conservation foncière',
            'Certificat de conformité ou permis de construire selon la nature du bien',
            'Plan cadastral ou document d’arpentage (le cas échéant)',
            'Justificatifs fiscaux et attestations de situation (selon la nature de la transaction)',
            'Justificatif du paiement du prix par voie bancaire ou postale conformément à la loi',
          ],
        },
        {
          id: 'donation',
          index: '02',
          icon: 'gift',
          title: 'Actes de donation',
          description:
            'Établissement des actes de libéralité et de donation immobilière, avec encadrement des conditions légales de validité et de publicité.',
          documents: [
            "Pièces d'identité en cours de validité du donateur et du donataire",
            'Extraits de naissance et livret de famille établissant le lien de parenté (le cas échéant)',
            'Titre de propriété original publié ou livret foncier',
            'Certificat de situation foncière (certificat négatif)',
            "Certificat médical attestant de la capacité, lorsque les circonstances l'exigent",
            'Autorisation ou présence du représentant légal selon le cas',
          ],
        },
        {
          id: 'inheritance',
          index: '03',
          icon: 'scale',
          title: 'Actes de notoriété successorale (Frédha)',
          description:
            'Établissement de la Frédha déterminant les héritiers légaux et leurs quotes-parts, ainsi que les actes de partage et de liquidation de succession.',
          documents: [
            'Acte de décès original du défunt',
            'Extrait de naissance original du défunt',
            'Livret de famille du défunt et extraits de naissance de l’ensemble des héritiers',
            "Pièces d'identité en cours de validité des héritiers ou de leurs représentants légaux",
            "Présence de deux témoins majeurs non héritiers munis de leurs pièces d'identité",
            'Titres de propriété originaux en cas de partage ou de liquidation',
            'Acte de tutelle ou ordonnance judiciaire en présence d’héritiers mineurs',
          ],
        },
        {
          id: 'power-of-attorney',
          index: '04',
          icon: 'fileSignature',
          title: 'Procurations',
          description:
            "Rédaction de procurations spéciales ou générales aux fins d'administration, de disposition ou de représentation auprès des administrations et institutions.",
          documents: [
            "Pièce d'identité biométrique ou passeport en cours de validité du mandant",
            'Extrait de naissance du mandant (si requis)',
            "Copie de la pièce d'identité et état civil complet du mandataire",
            "Pièces afférentes à l'objet du mandat (titre de propriété, carte grise, etc.)",
          ],
        },
        {
          id: 'company-incorporation',
          index: '05',
          icon: 'building',
          title: 'Constitution de sociétés et statuts',
          description:
            'Rédaction des statuts constitutifs (SARL, EURL, SPA, SNC), modifications statutaires, cessions de parts sociales, dissolutions et liquidations.',
          documents: [
            "Pièces d'identité en cours de validité et extraits de naissance de tous les associés et gérants",
            'Certificat de dénomination délivré par le CNRC',
            'Contrat de bail ou titre de propriété du siège social',
            'Extrait du casier judiciaire ou déclaration sur l’honneur du gérant (selon le cas)',
            'Justificatif de dépôt du capital social conformément au Code de commerce',
            'Documents complémentaires de séjour pour les associés étrangers, le cas échéant',
          ],
        },
        {
          id: 'commercial-lease',
          index: '06',
          icon: 'store',
          title: 'Baux commerciaux',
          description:
            'Établissement, renouvellement, avenant et résiliation des baux commerciaux et professionnels conformément au Code de commerce algérien.',
          documents: [
            "Pièces d'identité en cours de validité du bailleur et du preneur (ou statuts pour personne morale)",
            'Titre de propriété ou livret foncier du local concerné',
            'Copie du registre de commerce ou agrément professionnel du preneur (si disponible)',
            'Désignation précise du local, durée convenue et montant du loyer',
          ],
        },
        {
          id: 'mortgage',
          index: '07',
          icon: 'shield',
          title: "Actes d'hypothèque",
          description:
            'Rédaction des affectations hypothécaires en garantie de concours bancaires ou créances, renouvellements et mainlevées d’hypothèque.',
          documents: [
            "Pièces d'identité du constituant et pouvoir du représentant de l'établissement créancier",
            'Contrat de prêt ou décision de financement émise par la banque',
            'Titre de propriété original publié ou livret foncier du bien hypothéqué',
            'Certificat de situation foncière récent (certificat négatif)',
            "Consentement du conjoint ou des co-indivisaires lorsque la loi l'exige",
          ],
        },
        {
          id: 'marriage-contract',
          index: '08',
          icon: 'heartHandshake',
          title: 'Contrats de mariage',
          description:
            "Réception des contrats de mariage, consignation de la dot et des clauses légales convenues, et transmission pour transcription à l'état civil.",
          documents: [
            'Extraits de naissance originaux récents des deux époux',
            "Pièces d'identité en cours de validité des époux et du tuteur légal (wali)",
            'Certificats médicaux prénuptiaux conformes et en cours de validité',
            "Présence de deux témoins majeurs munis de leurs pièces d'identité",
            'Justificatifs complémentaires selon la situation (acte de décès, jugement de divorce, autorisation requise)',
          ],
        },
        {
          id: 'authentication',
          index: '09',
          icon: 'stamp',
          title: "Authentification et légalisation d'actes",
          description:
            "Délivrance d'expéditions et de copies exécutoires des actes reçus à l'Étude, certifications matérielles et dépôt au rang des minutes.",
          documents: [
            'Original du document à authentifier, déposer ou certifier',
            "Pièce d'identité en cours de validité du requérant",
            'Justificatif de qualité ou pouvoir en cas de demande au nom d’un tiers ou d’une société',
          ],
        },
      ],
    },
    procedure: {
      kicker: 'Méthode de travail',
      heading: "Les étapes d'un dossier notarial",
      intro:
        "Chaque dossier suit un cheminement rigoureux en quatre phases visant à garantir la conformité juridique de l'acte.",
      steps: [
        {
          number: '01',
          title: 'Prise de contact et rendez-vous',
          description:
            "Le demandeur contacte l'Étude afin de préciser la nature de l'opération, convenir d'un rendez-vous et recevoir la liste indicative des pièces.",
        },
        {
          number: '02',
          title: 'Dépôt des pièces justificatives',
          description:
            "Remise des documents requis permettant à l'Étude de procéder aux vérifications d'état civil, foncières, cadastrales et fiscales.",
        },
        {
          number: '03',
          title: 'Rédaction et vérification juridique',
          description:
            "Élaboration du projet d'acte conformément aux textes législatifs en vigueur et relecture préalable avec les parties concernées.",
        },
        {
          number: '04',
          title: "Signature et formalités d'enregistrement",
          description:
            "Lecture de l'acte, recueil des signatures devant le notaire, accomplissement des formalités d'enregistrement et de publicité foncière, puis remise des copies.",
        },
      ],
    },
    documents: {
      kicker: 'Constitution du dossier',
      heading: 'Pièces justificatives par type d’acte',
      intro:
        'Consultez ci-dessous les principaux documents généralement demandés pour l’ouverture et l’étude d’un dossier.',
      indicativeNotice:
        "Mention importante : cette liste est fournie à titre purement indicatif. Selon la nature exacte du dossier et la situation juridique des parties ou du bien, des pièces complémentaires peuvent être requises.",
      expandAll: 'Tout déplier',
      collapseAll: 'Tout replier',
      otherNotesHeading: 'Précisions pratiques',
      otherNotes: [
        "La présentation des originaux des pièces d'identité et titres de propriété est indispensable lors de la vérification et de la signature.",
        "Les actes d'état civil et certificats administratifs doivent être récents et en cours de validité.",
        'En cas de représentation par mandataire, l’original de la procuration conforme doit être joint au dossier.',
      ],
      viewChecklistTab: 'Liste interactive par acte',
      viewAccordionTab: 'Tous les actes',
      selectLabel: "Sélectionnez le type d'acte ou de service",
      progressLabel: 'Pièces réunies',
      resetChecklist: 'Réinitialiser',
      copyChecklist: 'Copier la liste',
      copiedChecklist: 'Copié',
      printChecklist: 'Imprimer',
      completeNotice: "Toutes les pièces indicatives de cette liste ont été cochées.",
      legalRefLabel: 'Référence réglementaire algérienne indicative',
      serviceRegulations: {
        'real-estate-sale':
          'Ordonnance n° 75-74 portant établissement du cadastre général et institution du livre foncier, Code civil algérien et Code de l’enregistrement.',
        donation:
          'Code de la famille algérien (dispositions relatives à la donation), Ordonnance n° 75-74 sur la publicité foncière et Code de l’enregistrement.',
        inheritance:
          'Code de la famille algérien (successions et Frédha) et loi n° 06-02 portant organisation de la profession de notaire.',
        'power-of-attorney':
          'Code civil algérien (contrat de mandat, art. 571 et suivants) et loi n° 06-02.',
        'company-incorporation':
          'Code de commerce algérien (Ordonnance n° 75-59 modifiée et complétée), notamment constitution des sociétés et immatriculation au CNRC.',
        'commercial-lease':
          'Code de commerce algérien (art. 169 et suivants, loi n° 05-02) et Code de l’enregistrement.',
        mortgage:
          'Code civil algérien (hypothèque légale et conventionnelle, art. 882 et suivants) et régime de la publicité foncière.',
        'marriage-contract':
          "Code de la famille algérien (loi n° 84-11 modifiée et complétée par l'ordonnance n° 05-02) et Code de l’état civil.",
        authentication:
          'Loi n° 06-02 portant organisation de la profession de notaire (force probante et conservation des minutes authentiques).',
      },
      copyHeader: 'Liste indicative des pièces à fournir',
      copyReadyLabel: 'Réunie',
      copyMissingLabel: 'À réunir',
      proceedToAppointment: 'Prendre rendez-vous pour cet acte',
    },
    appointment: {
      kicker: 'Demande de rendez-vous',
      heading: 'Solliciter un rendez-vous',
      intro:
        "Renseignez le formulaire ci-dessous afin de préparer votre demande et de la transmettre à l'Étude par WhatsApp ou par courrier électronique, avec préparation facultative de vos pièces préliminaires.",
      fields: {
        name: 'Nom et prénom',
        namePlaceholder: 'Ex. : Mohamed Benabdallah',
        phone: 'Numéro de téléphone',
        phonePlaceholder: 'Ex. : 0550 00 00 00',
        email: 'Adresse e-mail',
        emailPlaceholder: 'exemple@domaine.dz',
        service: "Nature de l'acte ou du service",
        servicePlaceholder: '— Sélectionner une catégorie —',
        otherService: 'Autre acte notarial',
        date: 'Date souhaitée',
        message: 'Objet succinct de la demande',
        messagePlaceholder: "Précisez brièvement l'objet du rendez-vous sans inclure d'informations confidentielles.",
      },
      upload: {
        heading: 'Pièces préliminaires (facultatif)',
        subheading: 'Préparez ici la liste des fichiers que vous souhaitez soumettre lors de la confirmation du rendez-vous.',
        dropPrompt: 'Glissez-déposez vos fichiers ici ou parcourez votre appareil',
        browseButton: 'Parcourir',
        formatsNote: 'Formats acceptés : PDF, JPG, PNG, DOC, DOCX · 10 Mo maximum par fichier · 5 fichiers maximum.',
        attachedHeading: 'Fichiers sélectionnés',
        removeFile: 'Retirer',
        localNotice:
          'Traitement local sécurisé : les fichiers sélectionnés restent strictement dans votre navigateur et ne sont téléversés vers aucun serveur tiers. Seule la liste des noms de fichiers est intégrée au récapitulatif.',
        privacyTitle: 'Confidentialité, secret professionnel et normes juridiques algériennes',
        privacyBody:
          "Conformément à la loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le traitement des données à caractère personnel et au secret professionnel notarial prévu par la loi n° 06-02, ce module est strictement réservé à la préparation préalable de votre dossier. Veuillez éviter d'envoyer des documents financiers sensibles ou copies d'identité via des messageries non chiffrées avant les instructions officielles de l'Étude.",
        consentLabel:
          "Je reconnais avoir pris connaissance des mentions relatives à la protection des données et au secret professionnel, et je comprends que les fichiers joints sont préparés localement à titre préliminaire.",
        consentRequired: "Veuillez cocher la case de confirmation relative à la confidentialité avant de poursuivre.",
        errorType: 'Format non pris en charge. Formats autorisés : PDF, JPG, PNG, DOC, DOCX.',
        errorSize: 'La taille du fichier dépasse la limite autorisée (10 Mo).',
        errorMaxFiles: 'Vous pouvez joindre un maximum de 5 fichiers par demande.',
        attachReminder:
          "Rappel : par mesure de sécurité, les fichiers ne sont pas joints automatiquement aux liens WhatsApp ou e-mail. Joignez-les uniquement après accord de l'Étude ou présentez-les le jour du rendez-vous.",
        messageFilesHeader: 'Pièces préliminaires annoncées par le demandeur',
        fileCountUnit: 'fichier(s)',
      },
      validation: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        phoneRequired: 'Veuillez saisir un numéro de téléphone.',
        emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
        serviceRequired: 'Veuillez sélectionner un type de service.',
      },
      disclaimerTitle: 'Avertissement déontologique et confidentialité',
      disclaimerBody:
        "L'envoi de ce formulaire ne crée pas de relation notariale ni d'engagement de l'Étude, et ne vaut pas confirmation définitive du rendez-vous. Veuillez ne transmettre aucune information confidentielle, financière ou numéro de pièce d'identité dans ce message.",
      submitWhatsapp: 'Préparer via WhatsApp',
      submitEmail: 'Préparer par e-mail',
      previewHeading: 'Récapitulatif prêt à envoyer',
      copyMessage: 'Copier le message',
      copiedMessage: 'Copié',
      resetForm: 'Modifier la demande',
      readyWhatsappNotice: 'Votre message de demande de rendez-vous est prêt pour WhatsApp.',
      readyEmailNotice: 'Votre message de demande de rendez-vous est prêt pour votre messagerie.',
      placeholderConfigNotice:
        "Note à l'éditeur : le numéro WhatsApp ou l'adresse e-mail de l'Étude n'est pas encore renseigné (actuellement en placeholder). Vous pouvez copier le récapitulatif ci-dessous en attendant la mise à jour des coordonnées réelles.",
      openWhatsappLink: 'Ouvrir WhatsApp',
      openEmailLink: 'Ouvrir le client e-mail',
      messageTemplate: {
        header: "Demande de rendez-vous – Étude de Maître Zitouni Houssam (M'Sila)",
        name: 'Nom complet',
        phone: 'Téléphone',
        email: 'E-mail',
        service: 'Type de service',
        date: 'Date souhaitée',
        message: 'Objet succinct',
        notSpecified: 'Non précisé',
        subjectPrefix: 'Demande de rendez-vous',
      },
    },
    contact: {
      kicker: 'Coordonnées et accès',
      heading: "Contacter et localiser l'Étude",
      intro:
        "L'Étude de Maître Zitouni Houssam est située à M'Sila. Retrouvez son emplacement exact sur la carte ci-dessous.",
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-mail',
      hoursLabel: 'Horaires d’ouverture',
      coordsLabel: 'Coordonnées GPS',
      openMapCta: 'Ouvrir dans Google Maps',
      mapTitle: "Carte de localisation de l'Étude de Maître Zitouni Houssam à M'Sila",
    },
    floating: {
      toggleLabel: "Contacter l'Étude",
      callLabel: 'Appeler',
      whatsappLabel: 'WhatsApp',
      appointmentLabel: 'Rendez-vous',
      closeLabel: 'Fermer',
    },
    footer: {
      officeSummary:
        "Officier public, au service de la sécurité juridique. M'Sila, République Algérienne Démocratique et Populaire.",
      quickLinksHeading: 'Navigation',
      contactHeading: 'Coordonnées',
      ethicsNote:
        "Ce site présente des informations générales à caractère informatif, conformément aux règles déontologiques de la profession notariale en Algérie. Il ne constitue ni une consultation juridique ni une sollicitation commerciale.",
      copyright: `© ${new Date().getFullYear()} Étude de Maître Zitouni Houssam, Notaire. Tous droits réservés.`,
      backToTop: 'Haut de page',
    },
  },
};
