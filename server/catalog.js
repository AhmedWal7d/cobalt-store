// 90-product catalogue. Names, taglines and copy exist in Arabic and English.
// Row: [slug, nameEn, nameAr, brand, category, price, compareAt, rating, reviews, stock, badge, taglineEn, taglineAr]
const ROWS = [
  ['aurel-studio-anc','Aurel Studio ANC','أوريل ستوديو ANC','Aurel','audio',6499,7999,4.8,214,32,'best','Over-ear noise cancelling with 40h battery','سماعة فوق الأذن بعزل ضوضاء وبطارية ٤٠ ساعة'],
  ['aurel-buds-air','Aurel Buds Air','أوريل بادز إير','Aurel','audio',2199,2599,4.6,488,120,'','Lightweight earbuds with adaptive EQ','إيربودز خفيفة بمعادل صوت ذكي'],
  ['aurel-buds-pro','Aurel Buds Pro','أوريل بادز برو','Aurel','audio',3790,4290,4.7,265,64,'new','Earbuds with spatial audio and ANC','إيربودز بصوت محيطي وعزل ضوضاء'],
  ['kestrel-boom-2','Kestrel Boom 2','كيستريل بوم ٢','Kestrel','audio',3150,3499,4.5,176,58,'new','Portable speaker that punches above its size','سبيكر محمول بصوت أكبر من حجمه'],
  ['kestrel-boom-mini','Kestrel Boom Mini','كيستريل بوم ميني','Kestrel','audio',1490,1790,4.4,342,96,'','Pocket speaker for the kitchen and balcony','سبيكر صغير للمطبخ والبلكونة'],
  ['kestrel-desk-mic','Kestrel Desk Mic','مايك كيستريل المكتبي','Kestrel','audio',2890,null,4.4,92,41,'','USB-C condenser mic for calls and recording','مايك USB-C للمكالمات والتسجيل'],
  ['aurel-open-run','Aurel Open Run','أوريل أوبن ران','Aurel','audio',3490,3890,4.5,128,44,'','Open-ear sport headphones that stay put','سماعة رياضية مفتوحة الأذن ثابتة'],
  ['aurel-studio-wired','Aurel Studio Wired','أوريل ستوديو سلكي','Aurel','audio',2790,null,4.6,74,38,'','Wired studio headphones, flat response','سماعة استوديو سلكية باستجابة مسطحة'],
  ['kestrel-soundbar-5','Kestrel Soundbar 5','ساوند بار كيستريل ٥','Kestrel','audio',5290,5990,4.4,96,26,'deal','5.1 soundbar with a wireless subwoofer','ساوند بار 5.1 مع صب ووفر لاسلكي'],
  ['kestrel-turntable','Kestrel Turntable','جرامافون كيستريل','Kestrel','audio',4890,null,4.3,51,19,'','Belt-drive turntable with a built-in preamp','جرامافون بحزام ومضخم مدمج'],
  ['aurel-sleep-buds','Aurel Sleep Buds','أوريل سليب بادز','Aurel','audio',1890,2190,4.2,203,71,'','Tiny buds built for sleeping and side sleepers','إيربودز صغيرة مخصصة للنوم'],
  ['kestrel-party-12','Kestrel Party 12','كيستريل بارتي ١٢','Kestrel','audio',7990,null,4.5,64,15,'','120W party speaker with lights and mic input','سبيكر حفلات ١٢٠ وات بإضاءة ومدخل مايك'],
  ['aurel-call-headset','Aurel Call Headset','هيدست أوريل للمكالمات','Aurel','audio',1390,1590,4.3,389,140,'','Mono headset that clears up long calls','هيدست أحادي يوضّح المكالمات الطويلة'],
  ['kestrel-studio-monitors','Kestrel Studio Monitors','سماعات استوديو كيستريل','Kestrel','audio',6450,null,4.7,58,22,'','Pair of 5-inch powered studio monitors','زوج مونيتور استوديو ٥ بوصة'],
  ['aurel-dac-amp','Aurel DAC Amp','مضخم أوريل DAC','Aurel','audio',3290,3690,4.5,47,24,'','Pocket DAC and headphone amp, USB-C','مضخم صوت وDAC صغير بمنفذ USB-C'],

  ['vanti-chrono-s2','Vanti Chrono S2','فانتي كرونو S2','Vanti','wearables',4999,5999,4.7,318,44,'best','AMOLED smartwatch with a 12-day battery','ساعة ذكية AMOLED ببطارية ١٢ يوم'],
  ['vanti-chrono-lite','Vanti Chrono Lite','فانتي كرونو لايت','Vanti','wearables',2690,2990,4.4,241,77,'','Everyday smartwatch, calls and steps','ساعة ذكية يومية للمكالمات والخطوات'],
  ['vanti-band-lite','Vanti Band Lite','فانتي باند لايت','Vanti','wearables',1290,1590,4.3,742,180,'deal','Minimal tracker for steps, sleep and heart rate','سوار بسيط للخطوات والنوم ونبض القلب'],
  ['vanti-band-active','Vanti Band Active','فانتي باند أكتيف','Vanti','wearables',1690,1990,4.5,412,130,'','Sport band with GPS and SpO2','سوار رياضي بـGPS وقياس أكسجين'],
  ['orbis-ring-one','Orbis Ring One','أوربيس رينج ون','Orbis','wearables',7400,null,4.5,64,18,'new','Titanium sleep and recovery ring','خاتم تيتانيوم للنوم والاستشفاء'],
  ['orbis-ring-air','Orbis Ring Air','أوربيس رينج إير','Orbis','wearables',5900,6400,4.3,39,21,'','Lighter recovery ring for daily wear','خاتم استشفاء أخف للاستخدام اليومي'],
  ['vanti-kids-watch','Vanti Kids Watch','ساعة فانتي للأطفال','Vanti','wearables',1490,null,4.2,187,64,'','Kids GPS watch with two-way calling','ساعة أطفال بـGPS ومكالمات ثنائية'],
  ['vanti-gps-run','Vanti GPS Run','فانتي GPS ران','Vanti','wearables',3890,4290,4.6,156,48,'','Running watch with dual-band GPS','ساعة جري بـGPS ثنائي التردد'],
  ['vanti-hybrid-classic','Vanti Hybrid Classic','فانتي هايبرد كلاسيك','Vanti','wearables',3290,null,4.4,98,37,'','Hybrid watch with hands and a hidden screen','ساعة هايبرد بعقارب وشاشة مخفية'],
  ['vanti-strap-nylon','Vanti Nylon Strap','سوار فانتي نايلون','Vanti','wearables',290,390,4.3,524,220,'','Woven nylon strap, quick release','سوار نايلون منسوج بفك سريع'],
  ['vanti-charger-dock','Vanti Charger Dock','شاحن فانتي دوك','Vanti','wearables',590,690,4.1,143,88,'','Magnetic charging dock for Chrono','قاعدة شحن مغناطيسية لكرونو'],
  ['orbis-ring-charger','Orbis Ring Charger','شاحن أوربيس رينج','Orbis','wearables',690,null,4.2,71,52,'','Travel charging case for the ring','علبة شحن للسفر للخاتم'],
  ['vanti-sleep-band','Vanti Sleep Band','فانتي سليب باند','Vanti','wearables',990,1190,4.0,268,110,'','Headband that tracks sleep stages','عصابة رأس تتبع مراحل النوم'],
  ['vanti-clip-tracker','Vanti Clip Tracker','فانتي كليب تراكر','Vanti','wearables',790,null,4.1,196,95,'','Clip-on tracker for kids and bags','متعقب صغير للأطفال والشنط'],
  ['vanti-watch-steel','Vanti Steel Bracelet','سوار فانتي ستيل','Vanti','wearables',890,990,4.4,64,40,'','Stainless bracelet for Chrono S2','سوار ستانلس لكرونو S2'],
  ['vanti-ecg-band','Vanti ECG Band','فانتي ECG باند','Vanti','wearables',2190,null,4.3,88,33,'new','Band with single-lead ECG recording','سوار بتسجيل تخطيط قلب أحادي'],

  ['nord-lumen-14','Nord Lumen 14','نورد لومن ١٤','Nord','computing',32900,36900,4.6,87,12,'best','14" laptop, 2.8K OLED, 18-hour battery','لابتوب ١٤ بوصة OLED 2.8K ببطارية ١٨ ساعة'],
  ['nord-lumen-16','Nord Lumen 16','نورد لومن ١٦','Nord','computing',38900,null,4.5,54,9,'','16" creator laptop with a 120Hz panel','لابتوب للمصممين ١٦ بوصة ١٢٠ هرتز'],
  ['nord-lumen-pro','Nord Lumen Pro','نورد لومن برو','Nord','computing',52900,57900,4.7,31,6,'deal','Workstation laptop with 32GB memory','لابتوب احترافي بذاكرة ٣٢ جيجا'],
  ['nord-view-27','Nord View 27','نورد فيو ٢٧','Nord','computing',11800,13400,4.5,143,26,'','27" QHD IPS monitor with USB-C power','شاشة ٢٧ بوصة QHD بمنفذ USB-C'],
  ['nord-view-32-4k','Nord View 32 4K','نورد فيو ٣٢ 4K','Nord','computing',17900,null,4.6,62,17,'new','32" 4K monitor for design work','شاشة ٣٢ بوصة 4K للتصميم'],
  ['nord-view-24','Nord View 24','نورد فيو ٢٤','Nord','computing',6900,7600,4.3,208,44,'','24" FHD monitor with a height stand','شاشة ٢٤ بوصة FHD بحامل متحرك'],
  ['nord-slate-75','Nord Slate 75','نورد سليت ٧٥','Nord','computing',3450,3899,4.7,231,63,'new','75% mechanical keyboard, hot-swap, wireless','كيبورد ميكانيكي ٧٥٪ قابل للتبديل ولاسلكي'],
  ['nord-slate-tkl','Nord Slate TKL','نورد سليت TKL','Nord','computing',2990,null,4.5,164,58,'','Tenkeyless mechanical keyboard','كيبورد ميكانيكي بدون لوحة أرقام'],
  ['nord-glide-mouse','Nord Glide Mouse','ماوس نورد جلايد','Nord','computing',1590,null,4.4,309,95,'','Silent wireless mouse with a 4000 dpi sensor','ماوس لاسلكي صامت بحساس ٤٠٠٠ dpi'],
  ['nord-vertical-mouse','Nord Vertical Mouse','ماوس نورد العمودي','Nord','computing',1890,2190,4.3,118,52,'','Ergonomic vertical mouse for long days','ماوس عمودي مريح لساعات طويلة'],
  ['nord-hub-9','Nord Hub 9','نورد هاب ٩','Nord','computing',1890,2190,4.2,121,74,'','9-in-1 USB-C hub with 4K HDMI and ethernet','هاب USB-C بتسع منافذ وHDMI 4K'],
  ['nord-dock-12','Nord Dock 12','نورد دوك ١٢','Nord','computing',3490,null,4.4,66,29,'','12-port dock with dual display output','دوك ١٢ منفذ بمخرجين شاشة'],
  ['nord-webcam-4k','Nord Webcam 4K','كاميرا نورد 4K','Nord','computing',2290,2590,4.3,94,47,'','4K webcam with a privacy shutter','كاميرا 4K بغطاء خصوصية'],
  ['nord-stand-riser','Nord Stand Riser','حامل نورد للشاشة','Nord','computing',1190,null,4.2,137,61,'','Walnut monitor riser with a drawer','حامل شاشة خشب بدرج'],
  ['nord-laptop-sleeve','Nord Laptop Sleeve','جراب نورد للابتوب','Nord','computing',590,690,4.1,182,120,'','Felt sleeve for 14-inch laptops','جراب جوخ للابتوب ١٤ بوصة'],

  ['sena-phone-x','Sena Phone X','سينا فون X','Sena','mobile',24900,27900,4.6,412,22,'best','6.7" 120Hz phone with a two-day battery','موبايل ٦.٧ بوصة ١٢٠ هرتز ببطارية يومين'],
  ['sena-phone-mini','Sena Phone Mini','سينا فون ميني','Sena','mobile',18900,null,4.4,203,30,'','5.8" compact phone that lasts the day','موبايل صغير ٥.٨ بوصة يكفي اليوم'],
  ['sena-phone-plus','Sena Phone Plus','سينا فون بلس','Sena','mobile',29900,31900,4.5,167,18,'deal','6.9" phone with a 100W charger in the box','موبايل ٦.٩ بوصة بشاحن ١٠٠ وات'],
  ['sena-gan-65','Sena GaN 65','شاحن سينا ٦٥ وات','Sena','mobile',990,1290,4.7,651,210,'deal','65W GaN charger with three ports','شاحن ٦٥ وات بتلات منافذ'],
  ['sena-gan-100','Sena GaN 100','شاحن سينا ١٠٠ وات','Sena','mobile',1690,null,4.6,284,96,'','100W charger for laptop and phone together','شاحن ١٠٠ وات للابتوب والموبايل معًا'],
  ['sena-magshell','Sena MagShell Case','جراب سينا ماج شيل','Sena','mobile',450,590,4.3,884,340,'','Slim magnetic case with a raised camera lip','جراب مغناطيسي رفيع بحماية للكاميرا'],
  ['sena-power-20k','Sena Power 20K','باور بانك سينا ٢٠ ألف','Sena','mobile',1490,1790,4.5,376,140,'','20,000mAh power bank with 30W output','باور بانك ٢٠٠٠٠ مللي بقدرة ٣٠ وات'],
  ['sena-power-slim','Sena Power Slim','باور بانك سينا سليم','Sena','mobile',890,null,4.2,241,165,'','5,000mAh card-sized power bank','باور بانك ٥٠٠٠ مللي بحجم الكارت'],
  ['sena-cable-braid','Sena Braided Cable','كابل سينا مجدول','Sena','mobile',290,390,4.4,913,400,'','Braided USB-C cable, 100W, 2 metres','كابل USB-C مجدول ١٠٠ وات بطول مترين'],
  ['sena-car-mount','Sena Car Mount','حامل سينا للسيارة','Sena','mobile',390,null,4.1,268,180,'','Magnetic vent mount with a firm grip','حامل مغناطيسي للسيارة بثبات قوي'],
  ['sena-screen-guard','Sena Screen Guard','حماية شاشة سينا','Sena','mobile',190,250,4.0,745,300,'','Tempered glass, two in the box','حماية شاشة زجاج، قطعتين في العلبة'],
  ['sena-wallet-card','Sena Wallet Card','كارت سينا واليت','Sena','mobile',490,null,4.2,132,88,'','Magnetic wallet card that holds three cards','كارت محفظة مغناطيسي لثلاث كروت'],
  ['sena-tripod-selfie','Sena Tripod Stick','ترايبود سينا','Sena','mobile',590,690,4.1,164,74,'','Tripod and selfie stick with a remote','ترايبود وعصا سيلفي بريموت'],
  ['sena-wireless-pad','Sena Wireless Pad','شاحن سينا اللاسلكي','Sena','mobile',690,null,4.3,208,110,'','15W magnetic wireless charging pad','شاحن لاسلكي مغناطيسي ١٥ وات'],
  ['sena-usb-c-dock','Sena USB-C Dock','دوك سينا USB-C','Sena','mobile',1290,1490,4.2,97,58,'','Pocket dock: HDMI, USB, card reader','دوك صغير HDMI ومنافذ USB وقارئ كروت'],

  ['rift-pad-pro','Rift Pad Pro','ريفت باد برو','Rift','gaming',2350,2699,4.6,377,88,'best','Hall-effect controller with back paddles','دراع هول إفكت بزرارين خلفيين'],
  ['rift-pad-lite','Rift Pad Lite','ريفت باد لايت','Rift','gaming',1290,1490,4.3,412,130,'','Wired controller with a comfortable grip','دراع سلكي بقبضة مريحة'],
  ['rift-nova-headset','Rift Nova Headset','هيدست ريفت نوفا','Rift','gaming',3290,null,4.5,214,47,'new','Wireless gaming headset with a boom mic','هيدست جيمنج لاسلكي بمايك'],
  ['rift-nova-wireless','Rift Nova Wireless','ريفت نوفا لاسلكي','Rift','gaming',2790,3090,4.4,168,55,'deal','Low-latency wireless for PC and console','لاسلكي بزمن استجابة منخفض للكمبيوتر والكونسول'],
  ['rift-mech-tkl','Rift Mech TKL','ريفت ميك TKL','Rift','gaming',2790,3190,4.4,158,52,'','TKL mechanical keyboard with per-key RGB','كيبورد ميكانيكي TKL بإضاءة لكل زر'],
  ['rift-mech-60','Rift Mech 60','ريفت ميك ٦٠','Rift','gaming',2290,null,4.3,122,66,'','Compact 60% board for small desks','كيبورد ٦٠٪ صغير للمكاتب الضيقة'],
  ['rift-desk-mat','Rift Desk Mat XL','مات ريفت XL','Rift','gaming',690,null,4.7,522,160,'','900x400mm stitched cloth desk mat','مات مكتب ٩٠٠×٤٠٠ مم بحواف مخيطة'],
  ['rift-mouse-light','Rift Light Mouse','ماوس ريفت لايت','Rift','gaming',1590,1790,4.5,286,94,'','58g honeycomb mouse with a flexible cable','ماوس ٥٨ جرام بكابل مرن'],
  ['rift-monitor-arm','Rift Monitor Arm','ذراع شاشة ريفت','Rift','gaming',1890,null,4.4,142,58,'','Gas-spring arm for 17-32 inch screens','ذراع شاشة بمساعد غاز حتى ٣٢ بوصة'],
  ['rift-stream-mic','Rift Stream Mic','مايك ريفت ستريم','Rift','gaming',2490,2790,4.3,97,41,'new','USB streaming mic with a mute pad','مايك بث USB بلمسة كتم'],
  ['rift-cooling-pad','Rift Cooling Pad','قاعدة تبريد ريفت','Rift','gaming',790,null,4.2,188,84,'','Six-fan cooling pad for laptops','قاعدة تبريد بست مراوح للابتوب'],
  ['rift-chair-ergo','Rift Ergo Chair','كرسي ريفت إرغو','Rift','gaming',8990,9990,4.5,73,14,'deal','Mesh ergonomic chair with a headrest','كرسي شبكي مريح بمسند رأس'],
  ['rift-headset-stand','Rift Headset Stand','ستاند هيدست ريفت','Rift','gaming',490,590,4.1,264,110,'','Aluminium stand with a cable hook','ستاند ألومنيوم بخطاف للكابل'],
  ['rift-fight-stick','Rift Fight Stick','ريفت فايت ستيك','Rift','gaming',3490,null,4.4,48,20,'','Arcade stick with swappable buttons','ستيك أركيد بأزرار قابلة للتبديل'],
  ['rift-gamepad-charger','Rift Pad Charger','شاحن دراعات ريفت','Rift','gaming',590,690,4.2,132,90,'','Dual charging dock for two controllers','قاعدة شحن لدراعين'],

  ['halo-bulb-4','Halo Bulb 4-pack','لمبات هالو ٤ قطع','Halo','smart-home',1150,1390,4.4,296,130,'deal','Colour smart bulbs, no hub needed','لمبات ذكية ملونة بدون هَب'],
  ['halo-bulb-strip','Halo Light Strip','شريط إضاءة هالو','Halo','smart-home',890,null,4.3,241,118,'new','5m RGB strip with music sync','شريط إضاءة ٥ متر بتزامن مع الموسيقى'],
  ['halo-plug-mini','Halo Plug Mini','مقبس هالو ميني','Halo','smart-home',420,null,4.5,613,240,'','Energy-monitoring smart plug','مقبس ذكي يقيس الاستهلاك'],
  ['halo-plug-duo','Halo Plug Duo','مقبس هالو دبل','Halo','smart-home',790,890,4.4,318,140,'','Two smart plugs with scheduling','مقبسان ذكيان بجدولة'],
  ['halo-sensor-kit','Halo Sensor Kit','طقم حساسات هالو','Halo','smart-home',1450,1690,4.3,142,68,'','Door, motion and temperature sensors in one box','حساسات باب وحركة وحرارة في علبة'],
  ['halo-cam-indoor','Halo Cam Indoor','كاميرا هالو الداخلية','Halo','smart-home',1990,2290,4.2,188,54,'','2K indoor camera with local storage','كاميرا داخلية 2K بتخزين محلي'],
  ['halo-cam-outdoor','Halo Cam Outdoor','كاميرا هالو الخارجية','Halo','smart-home',2890,null,4.4,124,36,'new','Weatherproof 2K camera with a spotlight','كاميرا خارجية 2K بكشاف'],
  ['halo-doorbell','Halo Doorbell','جرس باب هالو','Halo','smart-home',2490,2790,4.3,167,42,'','Video doorbell with two-way talk','جرس باب بفيديو وصوت ثنائي'],
  ['halo-lock-keypad','Halo Smart Lock','قفل هالو الذكي','Halo','smart-home',4290,4790,4.2,86,24,'deal','Keypad lock with fingerprint and app access','قفل بكود وبصمة وتطبيق'],
  ['halo-hub-mini','Halo Hub Mini','هَب هالو ميني','Halo','smart-home',1290,null,4.4,203,78,'','Zigbee and Wi-Fi hub that keeps running offline','هَب Zigbee وواي فاي يعمل بدون إنترنت'],
  ['halo-thermostat','Halo Thermostat','ثرموستات هالو','Halo','smart-home',3490,3890,4.3,64,28,'','Smart thermostat with room sensors','ثرموستات ذكي بحساسات غرف'],
  ['halo-vacuum-s1','Halo Vacuum S1','مكنسة هالو S1','Halo','smart-home',7990,8990,4.5,112,16,'best','Robot vacuum with a self-emptying base','مكنسة روبوت بقاعدة تفريغ ذاتي'],
  ['halo-air-purifier','Halo Air Purifier','منقي هواء هالو','Halo','smart-home',5490,null,4.4,93,26,'','HEPA purifier for rooms up to 45m²','منقي هواء HEPA لغرف حتى ٤٥ متر'],
  ['halo-scale-body','Halo Body Scale','ميزان هالو الذكي','Halo','smart-home',990,1190,4.1,278,96,'','Body composition scale that syncs to the app','ميزان يقيس مكونات الجسم ويزامن التطبيق'],
  ['halo-socket-slim','Halo Socket Slim','مقبس هالو سليم','Halo','smart-home',350,null,4.2,192,150,'','Slim smart socket with a child lock','مقبس ذكي رفيع بقفل أطفال']
];

const CATEGORIES = [
  ['audio', 'Audio', 'صوتيات', 'Headphones, earbuds and speakers tuned for long sessions.', 'سماعات وإيربودز وسبيكرات مضبوطة للاستخدام الطويل', 'headphones', 18],
  ['wearables', 'Wearables', 'أجهزة قابلة للارتداء', 'Watches and bands that track the day without shouting about it.', 'ساعات وأساور تتابع يومك بهدوء', 'watch', 172],
  ['computing', 'Computing', 'كمبيوتر', 'Laptops, monitors and desks that keep up with real work.', 'لابتوبات وشاشات ومكاتب على قدر الشغل الحقيقي', 'laptop', 32],
  ['mobile', 'Mobile', 'موبايل', 'Phones, chargers and cases for life on the move.', 'موبايلات وشواحن وجرابات للحياة المتحركة', 'phone', 205],
  ['gaming', 'Gaming', 'ألعاب', 'Controllers, headsets and gear built for long matches.', 'دراعات وهيدستات وتجهيزات للماتشات الطويلة', 'gamepad', 268],
  ['smart-home', 'Smart Home', 'المنزل الذكي', 'Lights, sensors and plugs that answer to one app.', 'إضاءة وحساسات ومقابس في تطبيق واحد', 'home', 142]
];

const SPECS = {
  audio: [['Driver','المشغّل'],['Connection','الاتصال'],['Battery','البطارية'],['Weight','الوزن'],['Warranty','الضمان']],
  wearables: [['Display','الشاشة'],['Battery','البطارية'],['Water rating','مقاومة الماء'],['Sensors','الحساسات'],['Warranty','الضمان']],
  computing: [['Panel / Size','الشاشة / المقاس'],['Memory','الذاكرة'],['Ports','المنافذ'],['Weight','الوزن'],['Warranty','الضمان']],
  mobile: [['Compatibility','التوافق'],['Output','القدرة'],['Material','الخامة'],['In the box','محتويات العلبة'],['Warranty','الضمان']],
  gaming: [['Connection','الاتصال'],['Compatibility','التوافق'],['Battery','البطارية'],['Weight','الوزن'],['Warranty','الضمان']],
  'smart-home': [['Protocol','البروتوكول'],['Power','الطاقة'],['Works with','يعمل مع'],['In the box','محتويات العلبة'],['Warranty','الضمان']]
};

const VALUES = {
  audio: [['40 mm dynamic','40 مم ديناميك'],['Bluetooth 5.3 / USB-C','بلوتوث ٥.٣ / USB-C'],['Up to 40 h','حتى ٤٠ ساعة'],['268 g','٢٦٨ جرام'],['2 years','سنتان']],
  wearables: [['AMOLED','AMOLED'],['Up to 14 days','حتى ١٤ يوم'],['5 ATM','٥ ATM'],['HR, SpO2, accelerometer','نبض وأكسجين ومقياس تسارع'],['2 years','سنتان']],
  computing: [['27" IPS QHD','٢٧ بوصة IPS QHD'],['16 GB','١٦ جيجا'],['USB-C, HDMI, DP','USB-C وHDMI وDP'],['1.29 kg','١.٢٩ كجم'],['2 years','سنتان']],
  mobile: [['All USB-C devices','كل أجهزة USB-C'],['65 W','٦٥ وات'],['Aluminium and PC','ألومنيوم وبولي كربونات'],['Cable and manual','كابل ودليل'],['1 year','سنة']],
  gaming: [['2.4 GHz / USB-C','٢.٤ جيجاهرتز / USB-C'],['PC, Android, Switch','كمبيوتر وأندرويد وسويتش'],['Up to 30 h','حتى ٣٠ ساعة'],['240 g','٢٤٠ جرام'],['1 year','سنة']],
  'smart-home': [['Wi-Fi 2.4 GHz','واي فاي ٢.٤ جيجاهرتز'],['110-240 V','١١٠-٢٤٠ فولت'],['Alexa, Google, Siri','أليكسا وجوجل وسيري'],['Device and manual','الجهاز والدليل'],['2 years','سنتان']]
};

const DESCRIPTIONS = {
  audio: ['Built for open-plan offices and long flights: the cups stay comfortable past hour six and a single charge covers a working week.','مصممة للمكاتب المفتوحة والرحلات الطويلة: الوسائد مريحة لساعات والبطارية تكفي أسبوع شغل.'],
  wearables: ['Reads heart rate, sleep and movement all day, and the strap swaps without tools.','تقرأ النبض والنوم والحركة طول اليوم، والسوار يتغير بدون أدوات.'],
  computing: ['Made for real work: a bright, colour-accurate panel, ports that do not need an adapter, and a stand you can adjust.','مصنوعة للشغل الحقيقي: شاشة ساطعة بألوان دقيقة ومنافذ بدون محولات وحامل قابل للتعديل.'],
  mobile: ['Small enough to carry, sturdy enough to live in a pocket, and it charges fast.','صغير للتنقل ومتين للجيب ويشحن بسرعة.'],
  gaming: ['Low latency, comfortable for long sessions, and it works on the platforms you actually play on.','زمن استجابة منخفض ومريح للجلسات الطويلة ويعمل على المنصات اللي بتلعب عليها.'],
  'smart-home': ['Sets up in the app in a couple of minutes and keeps working when the internet does not.','يتظبط في التطبيق في دقيقتين ويكمل شغل لو النت قطع.']
};

const ICON_RULES = {
  audio: [[/buds|earbud|sleep/i, 'earbuds'], [/speaker|boom|party|soundbar|sub/i, 'speaker'], [/mic|dac|amp|turntable|monitor/i, 'mic']],
  wearables: [[/ring/i, 'ring'], [/band|strap|bracelet|clip|charger|dock|sleep/i, 'band']],
  computing: [[/view|monitor|screen/i, 'monitor'], [/keyboard|mouse|dock|hub|drive|stand/i, 'keyboard']],
  mobile: [[/tab|pad|tablet/i, 'tablet']],
  gaming: [[/mech|keyboard|mouse|mat|stand|arm|chair/i, 'keyboard'], [/headset|nova/i, 'headphones'], [/stick/i, 'handheld']],
  'smart-home': [[/bulb|light|lamp|strip/i, 'bulb'], [/cam|camera|doorbell/i, 'camera']]
};

function iconFor(category, nameEn) {
  const list = ICON_RULES[category] || [];
  for (const [re, icon] of list) if (re.test(nameEn)) return icon;
  return null;
}

export function buildCatalogue() {
  const categories = CATEGORIES.map(([slug, name, nameAr, blurb, blurbAr, icon, hue]) => ({
    slug, name, nameAr, blurb, blurbAr, icon, hue
  }));
  const products = ROWS.map((r, i) => {
    const [slug, nameEn, nameAr, brand, category, price, compareAt, rating, reviews, stock, badge, taglineEn, taglineAr] = r;
    const cat = CATEGORIES.find((c) => c[0] === category);
    return {
      id: i + 1,
      slug,
      name: nameAr,
      nameEn,
      nameAr,
      brand,
      category,
      price,
      compareAt: compareAt || null,
      rating,
      reviews,
      stock,
      badge,
      tagline: taglineAr,
      taglineEn,
      taglineAr,
      description: DESCRIPTIONS[category][1],
      descriptionEn: DESCRIPTIONS[category][0],
      specs: SPECS[category].map(([k, kAr], idx) => ({ k, kAr, v: VALUES[category][idx][0], vAr: VALUES[category][idx][1] })),
      hue: cat[6],
      icon: iconFor(category, nameEn) || cat[5],
      createdAt: new Date(Date.now() - (ROWS.length - i) * 36e5).toISOString()
    };
  });
  return { categories, products };
}
