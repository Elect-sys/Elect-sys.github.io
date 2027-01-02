document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

  const WHATSAPP_EG = '201080074617';

  // =========================================================================
  // 0. Bilingual (AR / EN) Engine (Default follows URL ?lang= or saved pref)
  // =========================================================================
  const I18N = {
    ar: {
      docTitle: 'ELECTRICAL-SYSTEMS | نُضيء عالمك — مهندس أحمد غرابيل',
      'nav.about': 'نبذة عنا',
      'nav.services': 'الخدمات',
      'nav.products': 'المنتجات',
      'nav.gallery': 'المعرض',
      'nav.credentials': 'الاعتمادات',
      'nav.apps': 'التطبيقات وQR',
      'nav.store': 'المتجر ↗',
      'nav.contact': 'تواصل معنا',
      'nav.book': 'احجز معنا',
      'nav.home': 'الرئيسية',
      'nav.backHome': 'العودة للرئيسية ←',
      'drawer.catalog': 'كتالوج المنتجات الذكية',
      'drawer.gallery': 'صفحة المعرض الكاملة',
      'drawer.store': 'متجر Beealy ↗',
      'drawer.archive': 'الأرشيف والسيرة الذاتية ↗',
      'hero.badge': 'معتمد من وزارة الطاقة السعودية · MEAC-23-045',
      'hero.h1': 'نُضيء<br>عالمك',
      'hero.supervisor': 'بإشراف: <strong>مهندس أحمد غرابيل</strong> · مشرف كهرباء أول',
      'hero.desc': 'هندسة كهربائية متكاملة، أتمتة المباني الذكية (KNX/DALI/BMS)، لوحات القوى والتحكم، كتالوج المنتجات الذكية، وتنفيذ دقيق في مصر والسعودية والكويت.',
      'hero.ctaServices': 'احجز معنا <span class="arrow">←</span>',
      'hero.ctaGallery': 'معرض المنتجات الذكية ↗',
      'hero.ctaCv': 'السيرة الذاتية والشهادات ↗',
      'hero.ctaLinkedin': 'لينكدإن ↗',
      'about.kicker': 'دقة هندسية معتمدة',
      'about.stat1': 'عاماً من الخبرة الميدانية في مصر والمملكة العربية السعودية والكويت',
      'about.stat2': 'مشروعاً كبرى — بلايا الساحل الشمالي، العاصمة الإدارية R7، استاد جدة، ومقر وزارة الطاقة',
      'about.stat3': 'معايير الجودة QA/QC واعتماد وزارة الطاقة السعودية (تقييم جيد جداً / مناسب)',
      'services.kicker': 'الخدمات والتسعير',
      'services.title': 'تركيبات هندسية دقيقة (ساعة/مقايسة)',
      'services.ourServices': 'خدماتنا ←',
      'srv1.title': 'أتمتة المنازل والمباني الذكية (KNX · DALI · BMS)',
      'srv1.desc': 'تركيب وتوصيل وبرمجة مشغلات KNX على قضيب DIN، بوابات إضاءة DALI، لوحات اللمس الذكية، مشاهد التكييف والستائر، والربط مع BMS.',
      'srv1.price': '(ساعة/مقايسة)',
      'srv1.meta': 'تتوفر مقايسات مشاريع كاملة',
      'srv2.title': 'لوحات القوى والتحكم (MDB · SMDB · PLC · VFD)',
      'srv2.desc': 'تجميع وتوصيل وتنظيم البارات النحاسية واختبار لوحات التوزيع الرئيسية والفرعية، خزائن التحكم الصناعية، محركات التردد VFD، وحلقات PLC (4-20 mA).',
      'srv2.price': '(ساعة/مقايسة)',
      'srv2.meta': 'تنفيذ وإشراف لوحات متخصص',
      'srv3.title': 'الإنارة المعمارية والتأسيس والتشطيبات',
      'srv3.desc': 'تركيب دقيق لبروفايلات الليد الغاطسة، كشافات التراك المغناطيسي، وحدات الإضاءة المعمارية، التأسيس الكهربائي، والصيانة الدورية للفلل والمحلات.',
      'srv3.price': '(ساعة/مقايسة)',
      'srv3.meta': 'تركيب وصيانة وتأسيس',
      'srv4.title': 'أنظمة التأريض والحماية من الصواعق (Earthing & SPD)',
      'srv4.desc': 'تجهيز بارات التأريض النحاسية، أوتاد ومرابط التأريض، الضفائر النحاسية، مانعات الصواعق، موانع الاندفاع المفاجئ SPD، وقياس مقاومة الأرضي.',
      'srv4.price': '(ساعة/مقايسة)',
      'srv4.meta': 'مطابق لكود بحرة والمواصفات',
      'srv5.title': 'شبكات المعلومات والتيار الخفيف (IT Networks & ELV)',
      'srv5.desc': 'تمديد كابلات Cat6A والألياف البصرية، تنظيم راكات الشبكات وPatch Panels، سويتشات PoE، كاميرات المراقبة، التحكم بالدخول، وتكامل الأنظمة.',
      'srv5.price': '(ساعة/مقايسة)',
      'srv5.meta': 'بنية شبكية وتيار خفيف',
      'srv6.title': 'الفحص الهندسي واختبارات التشغيل (QA/QC & Testing)',
      'srv6.desc': 'اختبارات مقاومة العزل (Megger) والاستمرارية والأحمال، مراجعة المخططات التنفيذية Shop Drawings، حصر الكميات BOQ، وإعداد ملفات التسليم للاستشاري.',
      'srv6.price': '(ساعة/مقايسة)',
      'srv6.meta': 'فحص وتسليم استشاري',
      'srv7.title': 'شواحن السيارات الكهربائية وإدارة الأحمال الذكية',
      'srv7.desc': 'تركيب محطات شحن السيارات الكهربائية Level 2 مع موازنة الأحمال الذكية وحماية RCD/RCBO مخصصة للمنازل والجراجات التجارية.',
      'srv7.price': '(ساعة/مقايسة)',
      'srv7.meta': 'شواحن منزلية وتجارية',
      'btn.bookNow': 'احجز الآن',
      'cat.kicker': 'كتالوج منتجات الأنظمة الذكية',
      'cat.priceSummary': '50 منتجاً ذكياً متاحاً · الأسعار بالجنيه المصري تبدأ من 780 ج.م إلى 38,500 ج.م (شاملة المواصفات في المعرض الكامل)',
      'cat.openGallery': 'عرض المعرض الكامل ←',
      'cat.storeBtn': 'متجر Beealy',
      'cat.searchPlaceholder': 'ابحث في المنتجات الذكية (KNX, DALI, Wi-Fi, BMS, CCTV)...',
      'cat.all': 'الكل',
      'cat.wifi': 'تحكم بالتطبيق / Wi-Fi',
      'cat.curtain': 'ستائر وشتر',
      'cat.cctv': 'كاميرات CCTV',
      'cat.net': 'شبكات Wi-Fi',
      'cat.pir': 'حساسات حركة',
      'quotes.eyebrow': 'اعتمادات موثقة وإنجازات ميدانية',
      'q1.cite': 'وزارة الطاقة السعودية والمجموعة الاستشارية (MEAC-23-045 · شركة وجا)',
      'q1.text': '«اعتماد رسمي كمشرف كهرباء لمشروع تجهيز مبنى وزارة الطاقة بالظهران — التقييم العام: جيد جداً / مناسب.»',
      'q2.cite': 'CRCC-SAMA / شركة المناعي — استاد جدة والقرى المحيطة',
      'q2.text': '«إشراف دقيق على حزم الأعمال الكهربائية، المخططات التنفيذية، أنظمة التأريض، والالتزام بمعايير كابلات بحرة للحماية من الصواعق.»',
      'q3.cite': 'أندمار / بيتكو / السلام — مشاريع كبرى (مصر · السعودية · الكويت)',
      'q3.text': '«أكثر من 15 عاماً في تنفيذ مشروعات بلايا الساحل الشمالي، العاصمة الإدارية R7، هايد بارك التجمع الخامس، بالم هيلز أكتوبر، ومستشفى دمنهور.»',
      'team.eyebrow': 'القيادة والاعتماد الرسمي والشهادات',
      'team1.role': 'مشرف كهرباء أول · خبرة +15 سنة',
      'team1.name': 'مهندس أحمد غرابيل',
      'team1.tag': 'اعتماد وزارة الطاقة · 2023',
      'team2.name': 'أنظمة ذكية معتمدة',
      'team2.tag': 'تصميم KNX · Diploma on Electrical Studies',
      'team3.role': 'مصر · السعودية · الكويت',
      'team3.name': '+12 مشروعاً كبرى',
      'team3.tag': 'عرض السيرة والأرشيف الكامل ↗',
      'apps.title': 'امسح كود QR للتحميل من أي مكان',
      'apps.openApps': 'تطبيقاتنا ←',
      'apps.masterQrTitle': 'كود QR المجمع',
      'apps.masterQrDesc': 'امسح لفتح جميع البرامج والمتجر من أي جهاز',
      'apps.saveQr': 'حفظ QR (SVG)',
      'apps.directPage': 'صفحة التحميل المباشر ↗',
      'apps.dlQr': 'تنزيل صورة QR SVG',
      'app1.title': 'Electrical Systems (أندرويد)',
      'app1.desc': 'تطبيق Electrical Systems للأندرويد — يتزامن تلقائياً مع كتالوج المنتجات الذكية (products.json) والخدمات والتسعير.',
      'app1.dl': 'تحميل Android APK',
      'app2.title': 'Electrical Systems (ويندوز)',
      'app2.desc': 'برنامج سطح المكتب لأجهزة Windows 64-bit — إدارة ومتابعة الخدمات والكتالوج الذكي ومتجر Beealy مع التحديث التلقائي عبر السحابة.',
      'app2.dl': 'تحميل Windows EXE',
      'app3.title': 'صلاتك • مقرأة نور القرآن',
      'app3.desc': 'مواقيت الصلاة والأذان، المصحف الشريف، الأذكار، اتجاه القبلة، والسبحة الإلكترونية — مقرأة نور القرآن لتحفيظ القرآن الكريم.',
      'app3.dl': 'تحميل البرنامج (APK)',
      'storeCard.title': 'متجر Electrical Systems',
      'storeCard.desc': 'تسوق أجهزة الأنظمة الذكية والكهربائية أونلاين عبر متجر Beealy، أو تصفّح الكتالوج المحلي المتزامن من أي هاتف (Android / iOS Web).',
      'storeCard.visit': 'زيارة المتجر الآن',
      'storeCard.catalog': 'تصفح الكتالوج الكامل ↗',
      'contact.addressLabel': 'العنوان (مصر):',
      'contact.addressVal': 'مركز فوه، محافظة كفر الشيخ 33623، جمهورية مصر العربية',
      'contact.mapLink': 'الخريطة ↗',
      'contact.eg': 'الهاتف والواتساب:',
      'contact.mail': 'البريد:',
      'contact.outlook': 'أوتلوك:',
      'contact.gmail': 'جيميل:',
      'contact.linkedinLabel': 'لينكدإن:',
      'contact.title': 'أمّن<br>اتصالك',
      'contact.sub': 'اطلب مقايسة أسعار (ساعة/مقايسة) أو احجز إشرافاً هندسياً مباشراً في موقعك اليوم.',
      'form.first': 'الاسم الأول *',
      'form.firstPh': 'أحمد',
      'form.last': 'اسم العائلة *',
      'form.lastPh': 'غرابيل',
      'form.email': 'البريد الإلكتروني أو الهاتف *',
      'form.service': 'الخدمة المطلوبة',
      'form.details': 'تفاصيل المشروع',
      'form.detailsPh': 'صف موقع المشروع، نطاق اللوحات، أو تفاصيل المقايسة...',
      'form.submit': 'إرسال عبر واتساب وتسجيل الطلب',
      'footer.gallery': 'المعرض الذكي',
      'footer.terms': 'الشروط والأحكام',
      'footer.store': 'متجر Beealy',
      'footer.linkedin': 'لينكدإن ↗',
      'footer.waEg': 'واتساب · 00201080074617',
      'footer.mail': 'البريد الرسمي',
      'footer.archive': 'الأرشيف والسيرة الذاتية',
      'footer.copy': 'جميع الحقوق محفوظة للفرع المصري، Electrical System 2016 © مهندس أحمد غرابيل.',
      'footer.regions': 'حالياً فرع مصر فقط · فوه، كفر الشيخ 33623',
      'terms.kicker': 'السياسات والامتثال التجاري · جمهورية مصر العربية',
      'terms.title': 'الشروط والأحكام وسياسة الاسترجاع والخصوصية',
      'terms.s1Title': '1. الهوية التجارية والعنوان الرسمي في مصر',
      'terms.s1Body': 'تُدار منصة ومتجر ELECTRICAL-SYSTEMS (الفرع المصري) تحت إشراف مهندس أحمد غرابيل لتوريد أجهزة الأنظمة الذكية والكهربائية وتنفيذ أعمال المقاولات والأتمتة داخل جمهورية مصر العربية.',
      'terms.s2Title': '2. الأسعار والعملة وسياسة الدفع الإلكتروني',
      'terms.s2Body': 'تُعرض جميع أسعار الأجهزة والمنتجات الذكية بوضوح بالجنيه المصري (EGP) في صفحة المعرض والمتجر الإلكتروني، وتتراوح أسعار المنتجات الحالية بين 780 ج.م و38,500 ج.م شاملةً المواصفات الفنية لكل منتج. تخضع خدمات التركيب والبرمجة والمقايسات للاتفاق المسبق بنظام (ساعة/مقايسة). يتم تحصيل المدفوعات الإلكترونية عبر بوابات الدفع المعتمدة وفق تعليمات البنك المركزي المصري بالجنيه المصري.',
      'terms.s3Title': '3. الشحن والتسليم ومعاينة المواقع',
      'terms.s3Body': 'يتم تجهيز وشحن طلبات الأجهزة الذكية داخل جمهورية مصر العربية خلال 2 إلى 5 أيام عمل حسب المحافظة وتوافر الموديل، مع تزويد العميل ببيانات التأكيد ومتابعة الطلب عبر الهاتف أو واتساب 00201080074617. بالنسبة للمعدات المخصصة أو اللوحات المُجمّعة (BMS / KNX / MDB)، يتم تسليمها وفق الجدول الزمني المحدد في المقايسة وعقد التوريد.',
      'terms.s4Title': '4. سياسة الاسترجاع والاستبدال والضمان (وفق قانون حماية المستهلك المصري)',
      'terms.s4Body': 'يحق للعميل طلب استرجاع أو استبدال الأجهزة غير المستخدمة وفي حالتها وتغليفها الأصلي خلال 14 يوماً من تاريخ الاستلام، وخلال 30 يوماً في حالة وجود عيب صناعة معتمد، وذلك وفق أحكام قانون حماية المستهلك المصري. يُرد المبلغ المدفوع بنفس وسيلة الدفع الأصلية خلال مدة لا تتجاوز 7 إلى 14 يوم عمل بعد فحص المرتجع. لا يشمل الاسترجاع الأجهزة التي تعرضت لسوء توصيل كهربائي بالمخالفة لمواصفات التشغيل أو اللوحات المصنعة خصيصاً بناءً على مخطط العميل بعد اعتمادها.',
      'terms.s5Title': '5. سياسة الخصوصية وحماية البيانات',
      'terms.s5Body': 'نلتزم بالحفاظ على سرية بيانات العملاء (الاسم، رقم الهاتف، العنوان، وتفاصيل المشروع) وعدم مشاركتها مع أي طرف ثالث إلا بالقدر اللازم لتنفيذ الشحن أو إتمام عمليات الدفع الإلكتروني المعتمدة. لا نقوم بتخزين أرقام البطاقات البنكية على خوادم الموقع، وتتم جميع المعاملات المالية عبر بوابات مشفرة ومعتمدة.',
      'terms.s6Title': '6. التواصل وخدمة العملاء والشكاوى',
      'terms.s6Body': 'لأي استفسار فني، طلب استبدال أو استرجاع، أو تقديم شكوى، يرجى التواصل مباشرة عبر القنوات الرسمية: الهاتف/واتساب 00201080074617، البريد الإلكتروني ahmed.mahran@electrical-systems.org أو ahmad.m.gh@outlook.sa أو ahmad.m.ghrabil@gmail.com، أو زيارة المقر في مركز فوه، محافظة كفر الشيخ، مصر.',
      'modal.title': 'جدولة وحجز الخدمة',
      'modal.selected': 'الخدمة المختارة',
      'modal.date': 'التاريخ المفضل *',
      'modal.time': 'الوقت المفضل *',
      'modal.contact': 'رقم الهاتف أو البريد *',
      'modal.confirm': 'تأكيد الحجز عبر واتساب',
      'circuit.kicker': 'دائرة توصيل وتحكم KNX / DALI · عداد الزوار المباشر',
      'circuit.title': 'منظومة القياس الذكي وتوجيه الأحمال على قضيب DIN',
      'circuit.psuTitle': 'مصدر تغذية الناقل (30V DC)',
      'circuit.psuSpec': 'تغذية خط البيانات والتحكم + حماية من القصر',
      'circuit.psuTitleDali': 'مصدر تغذية خط DALI-2 (16V DC)',
      'circuit.psuSpecDali': 'تغذية ناقل الإنارة 250mA حتى 64 وحدة تشغيل',
      'circuit.counterLabel': 'عداد الزوار المباشر',
      'circuit.telegrams': 'نبضات الناقل:',
      'circuit.counterTitle': 'وحدة عدّ الزوار والاستشعار',
      'circuit.loadTitle': 'بوابة التنفيذ وإدارة الأحمال',
      'circuit.loadSpec': 'تشغيل مشاهد الإنارة والتكييف تلقائياً عند كل زيارة',
      'circuit.loadTitleDali': 'درايفر التعتيم DALI-2 ووحدات الإنارة',
      'circuit.loadSpecDali': 'تعتيم فوري 1–100% ومشاهد DT8 حسب عداد الحضور'
    },
    en: {
      docTitle: 'ELECTRICAL-SYSTEMS | Powering Your World — Eng. Ahmed Gharabil',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.products': 'Products',
      'nav.gallery': 'Gallery',
      'nav.credentials': 'Credentials',
      'nav.apps': 'Apps & QR',
      'nav.store': 'Store ↗',
      'nav.contact': 'Contact',
      'nav.book': 'Book With Us',
      'nav.home': 'Home',
      'nav.backHome': '← Back to Home',
      'drawer.catalog': 'Smart Products Catalog',
      'drawer.gallery': 'Full Gallery Page',
      'drawer.store': 'Beealy Store ↗',
      'drawer.archive': 'Full Archive & CV ↗',
      'hero.badge': 'Saudi Ministry of Energy Approved · MEAC-23-045',
      'hero.h1': 'Powering<br>Your World',
      'hero.supervisor': 'Led by <strong>Eng. Ahmed Gharabil</strong> · Senior Electrical Supervisor',
      'hero.desc': 'Expert electrical engineering, KNX/DALI/BMS smart automation, power & control panels, smart hardware catalog, and precision installations across Egypt, Saudi Arabia & Kuwait.',
      'hero.ctaServices': 'Book With Us <span class="arrow">→</span>',
      'hero.ctaGallery': 'Smart Products Gallery ↗',
      'hero.ctaCv': 'Full CV & Certificates ↗',
      'hero.ctaLinkedin': 'LinkedIn ↗',
      'about.kicker': 'Engineered Precision',
      'about.stat1': 'Years Field Experience across Egypt, Saudi Arabia & Kuwait',
      'about.stat2': 'Major Mega-Projects — Playa North Coast, New Capital R7, Jeddah Stadium & Ministry HQ',
      'about.stat3': 'QA/QC & Saudi Ministry of Energy Approved Supervision (Very Good / Suitable)',
      'services.kicker': 'Services & Pricing',
      'services.title': 'Precision Installations (Hour / BOQ)',
      'services.ourServices': 'Our Services →',
      'srv1.title': 'KNX Smart Home & Building Automation (KNX · DALI · BMS)',
      'srv1.desc': 'Installation, wiring, and commissioning of DIN-rail KNX actuators, DALI lighting gateways, smart touch keypads, HVAC/shading scenes, and BMS integration.',
      'srv1.price': '(Hour / BOQ)',
      'srv1.meta': 'Turnkey BOQ Available',
      'srv2.title': 'Power & Control Panels (MDB · SMDB · PLC · VFD)',
      'srv2.desc': 'Assembly, termination, busbar dressing, and commissioning of MDB/SMDB power boards, industrial control cabinets, VFD drives, and 4–20 mA PLC loops.',
      'srv2.price': '(Hour / BOQ)',
      'srv2.meta': 'Specialist Panel Execution',
      'srv3.title': 'Architectural Lighting, First-Fix & Finishing',
      'srv3.desc': 'Precision installation of recessed linear LED profiles, magnetic track spotlights, architectural luminaires, conduit rough-in, and scheduled villa/commercial maintenance.',
      'srv3.price': '(Hour / BOQ)',
      'srv3.meta': 'Installation & Maintenance',
      'srv4.title': 'Earthing & Lightning Protection Systems (Earthing & SPD)',
      'srv4.desc': 'Copper earthing busbars, grounding rods and clamps, braided copper straps, air terminals, surge protection devices (SPD), and earth resistance verification.',
      'srv4.price': '(Hour / BOQ)',
      'srv4.meta': 'Bahra & Code Compliant',
      'srv5.title': 'IT Networks & ELV Structured Cabling',
      'srv5.desc': 'Cat6A copper and fiber-optic cabling, network rack dressing, patch panel termination, PoE switches, CCTV, access control, and ELV integration.',
      'srv5.price': '(Hour / BOQ)',
      'srv5.meta': 'Structured IT & ELV',
      'srv6.title': 'Electrical Inspection, Testing & QA/QC Handover',
      'srv6.desc': 'Insulation resistance (Megger), continuity and load testing, shop drawing verification, BOQ material take-offs, and consultant handover documentation.',
      'srv6.price': '(Hour / BOQ)',
      'srv6.meta': 'QA/QC & Handover',
      'srv7.title': 'EV Charger & Smart Load Management',
      'srv7.desc': 'Dedicated Level 2 & smart load-balanced EV charging stations with dedicated RCD/RCBO protection for private residences and commercial garages.',
      'srv7.price': '(Hour / BOQ)',
      'srv7.meta': 'Home & Commercial EV',
      'btn.bookNow': 'Book Now',
      'cat.kicker': 'Smart Systems Products Catalog',
      'cat.priceSummary': '50 smart products available · EGP pricing from 780 EGP to 38,500 EGP (full specs in the Gallery)',
      'cat.openGallery': 'Open Full Gallery →',
      'cat.storeBtn': 'Beealy Store',
      'cat.searchPlaceholder': 'Search smart products (KNX, DALI, Wi-Fi, BMS, CCTV)...',
      'cat.all': 'All',
      'cat.wifi': 'App / Wi-Fi',
      'cat.curtain': 'Curtain & Shutter',
      'cat.cctv': 'CCTV Cameras',
      'cat.net': 'Wi-Fi Networks',
      'cat.pir': 'Motion Sensors',
      'quotes.eyebrow': 'Verified Approvals & Project Highlights',
      'q1.cite': 'Saudi Ministry of Energy & Consultancy Group (MEAC-23-045 · WAJA Co.)',
      'q1.text': '“Approved Senior Electrical Supervisor for the Ministry of Energy HQ Fit-Out Project in Dhahran — Overall Rating: Very Good / Suitable.”',
      'q2.cite': 'CRCC-SAMA / Al-Mannai Co. — Jeddah Stadium & Villages',
      'q2.text': '“Precision supervision of electrical packages, shop drawings, earthing systems, and Bahra Cables lightning protection compliance.”',
      'q3.cite': 'ANDMAR / PETCO / El Salam — Major Infrastructure (EG / KSA / KW)',
      'q3.text': '“15+ years delivering Playa North Coast, New Capital R7, Hyde Park Fifth Settlement, Palm Hills 6th of October & Damanhour Hospital.”',
      'team.eyebrow': 'Leadership, Official Approval & Credentials',
      'team1.role': 'Senior Electrical Supervisor · 15+ Yrs',
      'team1.name': 'Eng. Ahmed Gharabil',
      'team1.tag': 'Ministry of Energy Approval · 2023',
      'team2.name': 'Certified Automation',
      'team2.tag': 'KNX System Design · Diploma on Electrical Studies',
      'team3.role': 'Egypt · Saudi Arabia · Kuwait',
      'team3.name': '12+ Mega-Projects',
      'team3.tag': 'View Full CV & Archive ↗',
      'apps.title': 'Scan QR to Download Anywhere',
      'apps.openApps': 'Our Apps & QR →',
      'apps.masterQrTitle': 'Master Apps QR',
      'apps.masterQrDesc': 'Scan to open all 3 apps & store from any device',
      'apps.saveQr': 'Save QR (SVG)',
      'apps.directPage': 'Direct QR Page ↗',
      'apps.dlQr': 'Download QR SVG',
      'app1.title': 'Electrical Systems (Android)',
      'app1.desc': 'Electrical Systems Android app — syncs automatically with the Smart Products Catalog (products.json), services, and EGP rates.',
      'app1.dl': 'Download Android APK',
      'app2.title': 'Electrical Systems (Windows)',
      'app2.desc': 'Windows 64-bit desktop suite — manage services, smart catalog, and Beealy storefront with automatic cloud synchronization.',
      'app2.dl': 'Download Windows EXE',
      'app3.title': 'Salatuk • Maqraa Noor Al-Quran',
      'app3.desc': 'Prayer times & Adhan, full Quran, Athkar, Qibla compass, and digital Tasbih — Maqraa Noor Al-Quran Android release.',
      'app3.dl': 'Download APK',
      'storeCard.title': 'Electrical Systems Store',
      'storeCard.desc': 'Shop smart automation & electrical hardware online via Beealy, or browse the synced local catalog from any phone (Android / iOS Web).',
      'storeCard.visit': 'Visit Store Now',
      'storeCard.catalog': 'Browse Full Catalog ↗',
      'contact.addressLabel': 'Egypt Address:',
      'contact.addressVal': 'Fuwah, Kafr El Sheikh Governorate 33623, Egypt',
      'contact.mapLink': 'Map ↗',
      'contact.eg': 'Phone / WhatsApp:',
      'contact.mail': 'Mail:',
      'contact.outlook': 'Outlook:',
      'contact.gmail': 'Gmail:',
      'contact.linkedinLabel': 'LinkedIn:',
      'contact.title': 'Secure Your<br>Connection',
      'contact.sub': 'Request a BOQ quote (Hour / BOQ) or schedule direct site supervision today.',
      'form.first': 'First name *',
      'form.firstPh': 'Ahmed',
      'form.last': 'Last name *',
      'form.lastPh': 'Gharabil',
      'form.email': 'Email or Phone *',
      'form.service': 'Service Needed',
      'form.details': 'Project Details',
      'form.detailsPh': 'Describe your site location, panel scope, or BOQ request...',
      'form.submit': 'Send via WhatsApp & Log Request',
      'footer.gallery': 'Smart Gallery',
      'footer.terms': 'Terms & Conditions',
      'footer.store': 'Beealy Store',
      'footer.linkedin': 'LinkedIn ↗',
      'footer.waEg': 'WhatsApp · 00201080074617',
      'footer.mail': 'Official Mail',
      'footer.archive': 'Full CV & Archive',
      'footer.copy': 'All rights reserved to the Egypt Branch, Electrical System © 2016 — Eng. Ahmed Gharabil.',
      'footer.regions': 'Currently Egypt Branch Only · Fuwah, Kafr El Sheikh 33623',
      'terms.kicker': 'Commercial Compliance & Policies · Arab Republic of Egypt',
      'terms.title': 'Terms & Conditions, Returns & Privacy Policy',
      'terms.s1Title': '1. Business Identity & Official Address in Egypt',
      'terms.s1Body': 'ELECTRICAL-SYSTEMS (Egypt Branch) operates under the supervision of Eng. Ahmed Gharabil for supplying smart electrical & building-automation hardware and executing engineering installations across Egypt.',
      'terms.s2Title': '2. Pricing, Currency & Online Payment Compliance',
      'terms.s2Body': 'All smart product prices are transparently listed in Egyptian Pounds (EGP) across our Gallery and online storefront (currently 780 EGP to 38,500 EGP per unit with full technical specs). Installation, commissioning, and BOQ engineering works follow agreed (Hour / BOQ) quotations. Electronic payments are processed in EGP through authorized Egyptian payment gateways compliant with Central Bank of Egypt regulations.',
      'terms.s3Title': '3. Shipping, Delivery & Site Handover',
      'terms.s3Body': 'In-stock smart devices are dispatched across Egypt within 2–5 business days with order confirmation via phone or WhatsApp (00201080074617). Custom-assembled panels (BMS / KNX / MDB) are delivered according to the approved project schedule.',
      'terms.s4Title': '4. Return, Exchange & Warranty Policy (Egyptian Consumer Protection)',
      'terms.s4Body': 'Customers may request a return or exchange for unused hardware in original sealed packaging within 14 days of delivery, or within 30 days for verified manufacturing defects under the Egyptian Consumer Protection Law. Refunds are issued to the original payment method within 7–14 business days after inspection. Custom-built project panels and devices damaged due to improper electrical wiring are excluded.',
      'terms.s5Title': '5. Privacy & Data Protection',
      'terms.s5Body': 'Customer details (name, phone number, shipping address, and project scope) are kept strictly confidential and used solely for fulfillment, support, and authorized payment processing. Card details are never stored on our servers.',
      'terms.s6Title': '6. Customer Support & Inquiries',
      'terms.s6Body': 'For technical support, return requests, or inquiries, contact Phone/WhatsApp: 00201080074617, Email: ahmed.mahran@electrical-systems.org / ahmad.m.gh@outlook.sa / ahmad.m.ghrabil@gmail.com, or visit Fuwah, Kafr El Sheikh Governorate 33623, Egypt.',
      'modal.title': 'Schedule Service',
      'modal.selected': 'Selected Service',
      'modal.date': 'Preferred Date *',
      'modal.time': 'Preferred Time *',
      'modal.contact': 'Your Phone or Email *',
      'modal.confirm': 'Confirm Booking via WhatsApp',
      'circuit.kicker': 'KNX / DALI Wiring & Control Circuit · Live Visitor Counter',
      'circuit.title': 'Smart DIN-Rail Telemetry & Load Control Schematic',
      'circuit.psuTitle': 'KNX Bus Power Supply (30V DC)',
      'circuit.psuSpec': 'Choke-filtered bus power with overload protection',
      'circuit.psuTitleDali': 'DALI-2 Bus Power Supply (16V DC)',
      'circuit.psuSpecDali': '250mA regulated bus supply for up to 64 ECG loads',
      'circuit.counterLabel': 'Live Site Visitors',
      'circuit.telegrams': 'Bus Telegrams:',
      'circuit.counterTitle': 'Presence & Visitor Counter Module',
      'circuit.loadTitle': 'KNX / DALI Execution Gateway',
      'circuit.loadSpec': 'Triggers lighting & HVAC scenes automatically per visit',
      'circuit.loadTitleDali': 'DALI-2 Dimming Driver & Luminaires',
      'circuit.loadSpecDali': 'Smooth 1–100% DT8 scene dimming driven by visitor count'
    }
  };

  function detectLang() {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    const saved = localStorage.getItem('gallery-language');
    if (saved === 'ar' || saved === 'en') return saved;
    return 'ar';
  }

  let currentLang = detectLang();
  let renderCatalogFn = () => {};

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    try {
      localStorage.setItem('gallery-language', currentLang);
      const u = new URL(window.location.href);
      u.searchParams.set('lang', currentLang);
      window.history.replaceState({}, '', u.toString());
    } catch (_) {}

    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    if (dict.docTitle) document.title = dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });

    const ys = document.getElementById('yearSpan');
    if (ys) ys.textContent = String(new Date().getFullYear());

    document.querySelectorAll('.lang-pill[data-lang]').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Keep gallery, services, and apps links synchronized with current language
    ['navGalleryLink', 'drawerGalleryLink', 'heroGalleryLink', 'catGalleryLink', 'storeCardGalleryLink', 'footerGalleryLink'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('href', `./gallery.html?lang=${currentLang}`);
    });
    document.querySelectorAll('a.js-lang-href').forEach((a) => {
      const raw = a.getAttribute('data-base-href') || a.getAttribute('href') || '';
      if (!a.getAttribute('data-base-href')) a.setAttribute('data-base-href', raw);
      const [base, hash] = raw.split('#');
      const cleanBase = base.split('?')[0];
      a.setAttribute('href', `${cleanBase}?lang=${currentLang}${hash ? '#' + hash : ''}`);
    });

    renderCatalogFn();
  }

  document.querySelectorAll('.lang-pill[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // =========================================================================
  // 1. Mobile Navigation Drawer
  // =========================================================================
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 2. Booking Modal & Direct WhatsApp Handoff
  // =========================================================================
  const modal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const serviceInput = document.getElementById('bookingServiceInput');
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');

  document.querySelectorAll('.js-open-booking').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service') || 'General Engineering Consultation';
      if (serviceInput) serviceInput.value = serviceName;
      if (bookingStatus) bookingStatus.textContent = '';
      if (modal) modal.removeAttribute('hidden');
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.setAttribute('hidden', ''));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('hidden', '');
    });
  }

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const svc = String(data.get('service') || 'Service');
      const date = String(data.get('date') || '');
      const time = String(data.get('time') || '');
      const contact = String(data.get('contact') || '');
      const msg = currentLang === 'ar'
        ? `مرحباً ELECTRICAL-SYSTEMS، أرغب في حجز: ${svc} بتاريخ ${date} الساعة ${time}. بيانات التواصل: ${contact}`
        : `Hello ELECTRICAL-SYSTEMS, I would like to book: ${svc} on ${date} at ${time}. Contact: ${contact}`;
      bookingStatus.innerHTML = currentLang === 'ar'
        ? `تم تأكيد الطلب: ${svc} (${date} · ${time}). <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">فتح واتساب ←</a>`
        : `Confirmed: ${svc} (${date} · ${time}). <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">Open WhatsApp →</a>`;
      window.open(`https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      bookingForm.reset();
      if (serviceInput) serviceInput.value = svc;
    });
  }

  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const firstName = String(data.get('firstName') || 'Client');
      const lastName = String(data.get('lastName') || '');
      const email = String(data.get('email') || '');
      const svc = String(data.get('service') || '');
      const details = String(data.get('details') || '');
      const msg = `ELECTRICAL-SYSTEMS Quote Request from ${firstName} ${lastName} (${email}) | Service: ${svc} | Details: ${details}`;
      contactStatus.innerHTML = currentLang === 'ar'
        ? `تم تجهيز طلبك يا ${firstName}. <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">إرسال عبر واتساب ←</a>`
        : `Request ready for ${firstName}. <a href="https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="text-decoration:underline;">Send directly on WhatsApp →</a>`;
      window.open(`https://wa.me/${WHATSAPP_EG}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      contactForm.reset();
    });
  }

  // =========================================================================
  // 3. Subtle Ambient Thunder Audio Engine (MP3 + Soft WebAudio Rumble)
  // =========================================================================
  const thunderAudio = document.getElementById('thunderAudio');
  const soundBtns = [
    document.getElementById('soundToggleBtn'),
    document.getElementById('soundToggleMobileBtn')
  ].filter(Boolean);

  let soundEnabled = true;
  let audioArmed = false;
  let audioCtx = null;

  function syncSoundUI() {
    soundBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    });
  }

  function startAmbientAudio() {
    if (!soundEnabled || !thunderAudio) return;
    thunderAudio.volume = 0.16;
    const playPromise = thunderAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        audioArmed = true;
      }).catch(() => {});
    }
  }

  function triggerSoftThunderClap() {
    if (!soundEnabled || !audioArmed || document.hidden) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const duration = 2.6;
      const sampleRate = audioCtx.sampleRate;
      const buffer = audioCtx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.03 * white) / 1.03;
        data[i] = lastOut * 2.8;
      }

      const src = audioCtx.createBufferSource();
      src.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(115, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(42, audioCtx.currentTime + duration);

      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(now);
    } catch (_) {}
  }

  function armAudioOnFirstGesture() {
    if (audioArmed || !soundEnabled) return;
    startAmbientAudio();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext && !audioCtx) audioCtx = new AudioContext();
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      audioArmed = true;
    } catch (_) {}
  }

  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((evt) => {
    window.addEventListener(evt, armAudioOnFirstGesture, { once: true, passive: true });
  });

  soundBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      syncSoundUI();
      if (soundEnabled) {
        audioArmed = true;
        startAmbientAudio();
        triggerSoftThunderClap();
      } else if (thunderAudio) {
        thunderAudio.pause();
      }
    });
  });

  syncSoundUI();
  startAmbientAudio();

  // =========================================================================
  // 4. Background Animated High-Voltage Lightning
  // =========================================================================
  function initLightningCanvas() {
    const canvas = document.getElementById('lightningCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const bolts = [];
    let flashAlpha = 0;

    function buildBolt(x1, y1, x2, y2, displace, depth) {
      const pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      let stepDisplace = displace;
      const iterations = depth > 0 ? 4 : 6;
      for (let i = 0; i < iterations; i++) {
        for (let j = pts.length - 1; j > 0; j--) {
          const a = pts[j - 1];
          const b = pts[j];
          const mx = (a.x + b.x) * 0.5 + (Math.random() - 0.5) * stepDisplace;
          const my = (a.y + b.y) * 0.5 + (Math.random() - 0.5) * stepDisplace * 0.38;
          pts.splice(j, 0, { x: mx, y: my });
        }
        stepDisplace *= 0.54;
      }
      return pts;
    }

    function spawnStrike(withThunder) {
      const startX = w * (0.1 + Math.random() * 0.8);
      const endX = startX + (Math.random() - 0.5) * (w * 0.28);
      const endY = h * (0.45 + Math.random() * 0.45);
      const segments = [buildBolt(startX, 0, endX, endY, Math.min(180, w * 0.16), 0)];

      const forkCount = 2 + Math.floor(Math.random() * 2);
      const main = segments[0];
      for (let f = 0; f < forkCount; f++) {
        const origin = main[Math.floor(main.length * (0.22 + Math.random() * 0.48))];
        const fx = origin.x + (Math.random() - 0.5) * 220;
        const fy = origin.y + 80 + Math.random() * 180;
        segments.push(buildBolt(origin.x, origin.y, fx, fy, 75, 1));
      }

      bolts.push({ segments, alpha: 1.0 });
      flashAlpha = 0.09;

      if (withThunder) {
        setTimeout(triggerSoftThunderClap, 260);
      }
    }

    let nextStrikeIn = 900;
    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      nextStrikeIn -= dt;
      if (nextStrikeIn <= 0) {
        spawnStrike(true);
        if (Math.random() < 0.32) {
          setTimeout(() => { if (!document.hidden) spawnStrike(false); }, 110);
        }
        nextStrikeIn = 2000 + Math.random() * 2600;
      }

      if (flashAlpha > 0.002) {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.25, 20, w * 0.5, h * 0.25, Math.max(w, h) * 0.75);
        grad.addColorStop(0, `rgba(232, 93, 26, ${flashAlpha})`);
        grad.addColorStop(1, 'rgba(10, 10, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        flashAlpha *= 0.88;
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        const flicker = Math.random() > 0.25 ? 1 : 0.45;
        const a = b.alpha * flicker;

        b.segments.forEach((pts, sIdx) => {
          const isMain = sIdx === 0;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(232, 93, 26, ${a * (isMain ? 0.52 : 0.32)})`;
          ctx.lineWidth = isMain ? 7 : 4;
          ctx.shadowColor = '#e85d1a';
          ctx.shadowBlur = isMain ? 22 : 12;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(255, 244, 214, ${a * (isMain ? 0.92 : 0.65)})`;
          ctx.lineWidth = isMain ? 1.8 : 1.0;
          ctx.shadowColor = '#f9ab43';
          ctx.shadowBlur = 8;
          ctx.stroke();
        });

        ctx.shadowBlur = 0;
        b.alpha -= dt * 0.0021;
        if (b.alpha <= 0.02) bolts.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    setTimeout(() => { if (!document.hidden) spawnStrike(false); }, 250);
    requestAnimationFrame(frame);
  }

  // =========================================================================
  // 5. Cinematic Scroll Motion (Side-Stagger Stack In + Circular Arc Exit)
  // =========================================================================
  let motionRefreshFn = () => {};
  function initCinematicMotion() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroPhoto = document.querySelector('#heroStage .hero-photo');
    let ticking = false;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeInCubic(t) {
      return t * t * t;
    }

    function updateMotion() {
      ticking = false;
      const vh = window.innerHeight || 800;
      const items = document.querySelectorAll('.motion-item');

      if (heroPhoto) {
        const scrollRatio = clamp(window.scrollY / Math.max(vh, 1), 0, 1.2);
        heroPhoto.style.transform = `scale(${1.03 + scrollRatio * 0.07}) translateY(${scrollRatio * 24}px)`;
      }

      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const dir = Number(el.getAttribute('data-motion-dir') || 1);
        const stagger = Number(el.getAttribute('data-motion-stagger') || 0);
        const isHero = el.hasAttribute('data-motion-hero');
        const noExit = el.hasAttribute('data-motion-no-exit');
        const staggerDelay = (stagger % 4) * 0.055;

        const enterStart = vh * (1.02 - staggerDelay);
        const enterEnd = vh * ((isHero ? 0.88 : 0.70) - staggerDelay);
        const enterRaw = isHero && window.scrollY < 40
          ? 1
          : clamp((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1), 0, 1);
        const enter = easeOutCubic(enterRaw);

        let exit = 0;
        if (!noExit) {
          const exitStartY = isHero ? vh * 0.02 : vh * 0.14;
          const pastTop = exitStartY - rect.top;
          const exitRange = Math.max(rect.height * 0.95, 220);
          const exitRaw = pastTop > 0 ? clamp(pastTop / exitRange, 0, 1) : 0;
          exit = easeInCubic(exitRaw);
        }

        let tx = (1 - enter) * dir * 110;
        let ty = (1 - enter) * 26;
        let rot = (1 - enter) * dir * 4;
        let scale = 0.94 + enter * 0.06;
        let opacity = enter;

        if (exit > 0) {
          const arcAngle = exit * 1.25;
          tx += dir * Math.sin(arcAngle) * 165;
          ty += -(1 - Math.cos(arcAngle)) * 95 - exit * 24;
          rot += dir * exit * 24;
          scale *= 1 - exit * 0.18;
          opacity *= 1 - exit;
        }

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = String(clamp(opacity, 0, 1).toFixed(3));
      });
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateMotion);
      }
    }

    motionRefreshFn = updateMotion;
    window.refreshCinematicMotion = requestUpdate;
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateMotion();
  }

  // =========================================================================
  // 6. Cloud Ecosystem Sync & Scannable QR Code Renderer
  // =========================================================================
  function initCloudAndQR() {
    if (window.ESQR) {
      document.querySelectorAll('.qr-frame[data-qr-url]').forEach((box) => {
        const url = box.getAttribute('data-qr-url');
        if (!url) return;
        try {
          box.innerHTML = window.ESQR.toSvgString(url, { fg: '#0A0A0B', bg: '#FFFFFF', quiet: 2 });
        } catch (err) {
          box.textContent = 'QR';
        }
      });

      document.querySelectorAll('.js-download-qr').forEach((btn) => {
        btn.addEventListener('click', () => {
          const url = btn.getAttribute('data-qr-url');
          const fileName = btn.getAttribute('data-qr-name') || 'qr-code.svg';
          if (!url) return;
          const svg = window.ESQR.toSvgString(url, { fg: '#0A0A0B', bg: '#FFFFFF', quiet: 4 });
          const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
          const objUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = objUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
        });
      });
    }
  }

  // =========================================================================
  // 7. Bilingual Smart Products Catalog (from products.json)
  // =========================================================================
  function initHomeCatalog() {
    const grid = document.getElementById('homeCatalogGrid');
    const filters = document.getElementById('homeCatalogFilters');
    const searchInput = document.getElementById('homeCatalogSearch');
    const statusEl = document.getElementById('homeCatalogStatus');
    if (!grid) return;

    let products = [];
    let activeCat = 'all';

    function esc(str) {
      return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderCatalog() {
      if (!products.length) return;
      const isAr = currentLang === 'ar';
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = products.filter((p) => {
        const catOk = activeCat === 'all' || p.category === activeCat;
        if (!catOk) return false;
        if (!q) return true;
        const hay = `${p.name?.ar || ''} ${p.name?.en || ''} ${p.description?.ar || ''} ${p.description?.en || ''} ${p.system_type?.ar || ''} ${p.system_type?.en || ''} ${p.category || ''}`.toLowerCase();
        return hay.includes(q);
      });

      if (statusEl) {
        statusEl.textContent = isAr
          ? `عرض ${filtered.length} من أصل ${products.length} منتج ذكي بالكتالوج السحابي (الأسعار التقديرية بالجنيه المصري)`
          : `Showing ${filtered.length} of ${products.length} smart catalog products (Indicative EGP prices)`;
      }

      grid.innerHTML = filtered.map((p, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        const stagger = idx % 3;
        const name = isAr ? (p.name?.ar || p.name?.en || '') : (p.name?.en || p.name?.ar || '');
        const desc = isAr ? (p.description?.ar || p.description?.en || '') : (p.description?.en || p.description?.ar || '');
        const badge = isAr ? (p.badge?.ar || '') : (p.badge?.en || '');
        const sys = isAr ? (p.system_type?.ar || '') : (p.system_type?.en || '');
        const priceFormatted = new Intl.NumberFormat(isAr ? 'ar-EG' : 'en-EG').format(p.price || 0);
        const currency = isAr ? 'ج.م' : 'EGP';
        const detailsLabel = isAr ? 'التفاصيل' : 'Details';
        const quoteLabel = isAr ? 'طلب عرض سعر' : 'Quote';
        const waMsg = encodeURIComponent(
          isAr ? `استفسار عن ${name} من موقع Electrical Systems` : `Inquiry about ${name} from Electrical Systems`
        );

        return `
          <article class="cat-card motion-item" data-motion-dir="${dir}" data-motion-stagger="${stagger}">
            <div>
              <div class="cat-card-media">
                <img src="./${esc(p.image)}" alt="${esc(name)}" loading="lazy">
                <span class="cat-card-badge">${esc(badge)}</span>
              </div>
              <div class="cat-card-meta">${esc(sys)}</div>
              <h3>${esc(name)}</h3>
              <p class="cat-card-desc">${esc(desc)}</p>
            </div>
            <div class="cat-card-foot">
              <span class="cat-card-price">${priceFormatted} ${currency}</span>
              <div class="cat-card-actions">
                <a href="./gallery.html?page=product&id=${encodeURIComponent(p.id)}&lang=${currentLang}" class="btn-white" style="padding:0.45rem 0.85rem;font-size:0.78rem;">${detailsLabel}</a>
                <a href="https://wa.me/${WHATSAPP_EG}?text=${waMsg}" target="_blank" rel="noopener" class="btn-orange" style="padding:0.45rem 0.85rem;font-size:0.78rem;">${quoteLabel}</a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      motionRefreshFn();
    }

    renderCatalogFn = renderCatalog;

    if (filters) {
      filters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat') || 'all';
        filters.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCatalog();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderCatalog);
    }

    fetch('./products.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => {
        if (Array.isArray(list)) {
          products = list;
          renderCatalog();
        }
      })
      .catch(() => {
        if (statusEl) statusEl.textContent = currentLang === 'ar' ? 'تعذر تحميل كتالوج المنتجات.' : 'Failed to load smart catalog.';
      });
  }

  // =========================================================================
  // 8. KNX / DALI Wiring Circuit & Live Visitor Counter
  // =========================================================================
  function initVisitorCircuit() {
    const board = document.getElementById('knxDaliCircuitBoard');
    const countEl = document.getElementById('visitorCountValue');
    const txEl = document.getElementById('circuitTelegramCount');
    if (!board || !countEl) return;

    let busMode = 'knx';

    function formatCount(n) {
      return String(Math.max(1, Number(n) || 1)).padStart(6, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function renderBusMode() {
      const dict = I18N[currentLang] || I18N.ar;
      const isDali = busMode === 'dali';
      board.setAttribute('data-bus', busMode);

      const psuImg = document.getElementById('circuitPsuImg');
      const sensorImg = document.getElementById('circuitSensorImg');
      const loadImg = document.getElementById('circuitLoadImg');
      const psuTag = document.getElementById('circuitPsuTag');
      const psuTitle = document.getElementById('circuitPsuTitle');
      const psuSpec = document.getElementById('circuitPsuSpec');
      const busAddr = document.getElementById('circuitBusAddr');
      const protoBadge = document.getElementById('circuitProtocolBadge');
      const counterTag = document.getElementById('circuitCounterTag');
      const outPort = document.getElementById('circuitOutPort');
      const loadTag = document.getElementById('circuitLoadTag');
      const loadTitle = document.getElementById('circuitLoadTitle');
      const loadSpec = document.getElementById('circuitLoadSpec');

      if (psuImg) psuImg.src = isDali ? './assets/products/prod-dali-psu.jpg' : './assets/products/prod-knx-psu.jpg';
      if (sensorImg) sensorImg.src = isDali ? './assets/products/prod-presence-detector.jpg' : './assets/products/prod-knx-presence.jpg';
      if (loadImg) loadImg.src = isDali ? './assets/products/prod-dali-dimmer.jpg' : './assets/products/prod-dali-knx.jpg';

      if (psuTag) psuTag.textContent = isDali ? 'DALI-2 PSU · 250mA' : 'PSU · 640mA KNX CHOKE';
      if (psuTitle) psuTitle.textContent = isDali ? dict['circuit.psuTitleDali'] : dict['circuit.psuTitle'];
      if (psuSpec) psuSpec.textContent = isDali ? dict['circuit.psuSpecDali'] : dict['circuit.psuSpec'];
      if (busAddr) busAddr.textContent = isDali ? 'DALI SHORT: A15 · LIVE' : 'ADDR: 1.1.15 · LIVE';
      if (protoBadge) protoBadge.textContent = isDali ? 'DALI-2 COUNT' : 'KNX-COUNT';
      if (counterTag) counterTag.textContent = isDali ? 'DALI-2 INPUT + COUNTER' : 'PRESENCE + COUNTER ACTUATOR';
      if (outPort) outPort.textContent = isDali ? 'DA+ / DA- · 16.0V OK' : 'OUT: CH1–CH8 · 100%';
      if (loadTag) loadTag.textContent = isDali ? 'DALI-2 DT8 DIMMING LOAD' : 'GATEWAY & DIMMING LOAD';
      if (loadTitle) loadTitle.textContent = isDali ? dict['circuit.loadTitleDali'] : dict['circuit.loadTitle'];
      if (loadSpec) loadSpec.textContent = isDali ? dict['circuit.loadSpecDali'] : dict['circuit.loadSpec'];

      document.querySelectorAll('.circuit-mode-btn[data-bus-mode]').forEach((btn) => {
        const active = btn.getAttribute('data-bus-mode') === busMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    document.querySelectorAll('.circuit-mode-btn[data-bus-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        busMode = btn.getAttribute('data-bus-mode') === 'dali' ? 'dali' : 'knx';
        renderBusMode();
      });
    });

    const storageKey = 'es_visitor_counter_v1';
    let baseCount = parseInt(localStorage.getItem(storageKey) || '1248', 10);
    if (!Number.isFinite(baseCount) || baseCount < 1) baseCount = 1248;

    const sessionFlag = 'es_visitor_counted_session';
    const alreadyCounted = sessionStorage.getItem(sessionFlag) === '1';

    function animateCount(targetVal) {
      const startVal = Math.max(0, targetVal - 25);
      const t0 = performance.now();
      const dur = 650;
      function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const cur = Math.round(startVal + (targetVal - startVal) * p);
        countEl.textContent = formatCount(cur);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const endpoint = alreadyCounted
      ? 'https://countapi.mileshilliard.com/api/v1/get/elect-sys-github-io-visits'
      : 'https://countapi.mileshilliard.com/api/v1/hit/elect-sys-github-io-visits';

    fetch(endpoint, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const val = data && typeof data.value === 'number' ? data.value : null;
        if (val !== null && val > 0) {
          const displayVal = 1240 + val;
          localStorage.setItem(storageKey, String(displayVal));
          sessionStorage.setItem(sessionFlag, '1');
          animateCount(displayVal);
          if (txEl) txEl.textContent = `${val} / RX+TX`;
          return;
        }
        throw new Error('fallback');
      })
      .catch(() => {
        if (!alreadyCounted) {
          baseCount += 1;
          localStorage.setItem(storageKey, String(baseCount));
          sessionStorage.setItem(sessionFlag, '1');
        }
        animateCount(baseCount);
      });

    const origRefresh = renderCatalogFn;
    renderCatalogFn = () => {
      origRefresh();
      renderBusMode();
    };
    renderBusMode();
  }

  initLightningCanvas();
  initCinematicMotion();
  initCloudAndQR();
  initHomeCatalog();
  initVisitorCircuit();
  applyLanguage(currentLang);
});
