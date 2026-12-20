import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const DICT = {
  ar: {
    'nav.home': 'الرئيسية', 'nav.shop': 'كل المنتجات', 'nav.deals': 'العروض', 'nav.new': 'وصل حديثًا',
    'announce': 'شحن مجاني للطلبات فوق ١٥٠٠ ج.م · إرجاع خلال ١٤ يوم · توصيل ٢-٥ أيام',
    'search.ph': 'دوّر على منتج، ماركة، أو قسم…', 'header.signIn': 'تسجيل الدخول', 'header.cart': 'السلة',
    'header.wishlist': 'المفضلة', 'header.account': 'حسابي', 'header.admin': 'الأدمن', 'header.signOut': 'خروج',
    'hero.eyebrow': 'مجموعة الشتاء الجديدة', 'hero.title': 'تجهيزات تستاهل،', 'hero.title2': 'بتدوم سنين.',
    'hero.sub': 'كتالوج مختار بعناية: صوتيات، ساعات، لابتوبات وإضاءة ذكية. منتجات قليلة لكن كل واحدة مدروسة.',
    'hero.cta': 'اتفرج على الكتالوج', 'hero.cta2': 'شوف العروض',
    'hero.stat1': 'منتج', 'hero.stat2': 'قسم', 'hero.stat3': 'أيام توصيل',
    'hero.tab1': 'صوت نقي', 'hero.tab2': 'شغل أسرع', 'hero.tab3': 'بيت أذكى',
    'home.categories': 'اتفرج بالقسم', 'home.allProducts': 'كل المنتجات',
    'home.deals': 'عروض الأسبوع', 'home.dealsSub': 'خصومات حقيقية على منتجات مختارة',
    'home.editorial': 'بنختار القليل', 'home.editorialTitle': 'ليه كتالوج كوبالت قصير؟',
    'home.editorialBody': 'بنختبر كل منتج قبل ما يدخل الكتالوج: البطارية، الخامة، والضمان. الأقسام عندنا ستة بس، وكل قسم فيه اللي يستاهل. لو منتج مش هنقدر ندعمه، مش بنبيعه.',
    'home.editorialStat1': 'منتج مختار', 'home.editorialStat2': 'أقسام', 'home.editorialStat3': 'يوم إرجاع',
    'home.banner1': 'تجهيز مكتب كامل', 'home.banner1Sub': 'شاشة، كيبورد وماوس — بخصم حتى ٢٠٪',
    'home.banner2': 'بيت أذكى', 'home.banner2Sub': 'لمبات ومقابس تتحكم فيها من الموبايل',
    'home.bannerCta': 'اتفرج',
    'home.bestIn': 'الأفضل في', 'home.new': 'وصل حديثًا', 'home.newSub': 'آخر اللي دخل الكتالوج',
    'trust.1': 'شحن مجاني', 'trust.1s': 'للطلبات فوق ١٥٠٠ ج.م', 'trust.2': 'إرجاع ١٤ يوم',
    'trust.2s': 'بدون أسئلة', 'trust.3': 'دفع عند الاستلام', 'trust.3s': 'أو بالكارت عند الدفع',
    'trust.4': 'دعم حقيقي', 'trust.4s': 'حد بيرد عليك في يوم',
    'product.add': 'أضف للسلة', 'product.soldOut': 'خلص', 'product.save': 'احفظ', 'product.saved': 'محفوظ',
    'product.inStock': 'متوفر', 'product.only': 'فاضل', 'product.out': 'غير متوفر', 'product.buyNow': 'اشتري الآن',
    'product.specs': 'المواصفات', 'product.moreIn': 'المزيد في', 'product.reviews': 'تقييم', 'product.save_pct': 'وفّر',
    'product.qty': 'الكمية', 'product.desc': 'الوصف',
    'shop.title': 'الكتالوج', 'shop.all': 'كل المنتجات', 'shop.sort': 'ترتيب', 'shop.relevant': 'الأكثر ملاءمة',
    'shop.newest': 'الأحدث', 'shop.priceAsc': 'السعر: من الأقل', 'shop.priceDesc': 'السعر: من الأعلى',
    'shop.rating': 'الأعلى تقييمًا', 'shop.reviews': 'الأكثر تقييمًا', 'shop.search': 'بحث', 'shop.price': 'السعر (ج.م)',
    'shop.min': 'من', 'shop.max': 'إلى', 'shop.apply': 'تطبيق', 'shop.clear': 'مسح الفلاتر', 'shop.cats': 'الأقسام',
    'shop.count': 'منتج', 'shop.matching': 'مطابق لـ', 'shop.empty': 'مفيش نتائج بالفلاتر دي',
    'shop.emptyHint': 'جرّب مدى سعر أوسع أو قسم تاني.', 'shop.prev': 'السابق', 'shop.next': 'التالي', 'shop.page': 'صفحة',
    'cart.title': 'سلة الشراء', 'cart.lines': 'منتج', 'cart.subtotal': 'الإجمالي الفرعي', 'cart.shipping': 'الشحن',
    'cart.free': 'مجاني', 'cart.total': 'الإجمالي', 'cart.checkout': 'إتمام الشراء', 'cart.signToCheckout': 'سجّل دخول لإتمام الشراء',
    'cart.remove': 'إزالة', 'cart.empty': 'السلة فاضية', 'cart.emptyHint': 'اختار حاجة من الكتالوج وهتلاقيها هنا.',
    'cart.browse': 'اتفرج على المنتجات', 'cart.continue': 'كمّل تسوق', 'cart.freeHint': 'ضيف',
    'cart.freeHint2': 'علشان الشحن يبقى مجاني.',
    'co.title': 'إتمام الشراء', 'co.delivery': 'بيانات التوصيل', 'co.name': 'الاسم', 'co.email': 'الإيميل',
    'co.phone': 'الموبايل', 'co.city': 'المدينة', 'co.address': 'العنوان', 'co.notes': 'ملاحظات للكورير',
    'co.payment': 'الدفع', 'co.card': 'كارت', 'co.cardNote': 'دفع تجريبي: مفيش كارت بيتحسب ومفيش بيانات كارت بتتسجل.',
    'co.cod': 'دفع عند الاستلام', 'co.codNote': 'تدفع للكورير لما الطلب يوصل.', 'co.place': 'تأكيد الطلب',
    'co.placing': 'بيتم تأكيد الطلب…', 'co.done': 'تم تسجيل طلبك', 'co.number': 'رقم الطلب',
    'co.sentTo': 'أرسلنا التأكيد على', 'co.seeOrders': 'طلباتي', 'co.keep': 'كمّل تسوق', 'co.summary': 'ملخص الطلب',
    'co.items': 'منتج',
    'acc.title': 'حسابي', 'acc.orders': 'طلباتي', 'acc.noOrders': 'مفيش طلبات لسه',
    'acc.noOrdersHint': 'أول ما تشتري هتلاقي طلباتك هنا.', 'acc.start': 'ابدأ التسوق', 'acc.signOut': 'خروج',
    'acc.status.pending': 'تم استلام الطلب', 'acc.status.processing': 'بيتجهز', 'acc.status.shipped': 'في الطريق',
    'acc.status.delivered': 'اتسلّم', 'acc.status.cancelled': 'ملغي', 'acc.items': 'قطعة',
    'auth.signIn': 'تسجيل الدخول', 'auth.signInSub': 'تابع طلباتك واشترى أسرع.', 'auth.email': 'الإيميل',
    'auth.password': 'كلمة السر', 'auth.noAccount': 'معندكش حساب؟', 'auth.create': 'إنشاء حساب',
    'auth.createSub': 'خطوة واحدة وطلباتك تبقى في مكان واحد.', 'auth.name': 'الاسم', 'auth.haveAccount': 'عندك حساب؟',
    'auth.signingIn': 'بيتم الدخول…', 'auth.creating': 'بيتم الإنشاء…', 'auth.adminHint': 'حساب الأدمن؟ استخدم بيانات الأدمن من الREADME.',
    'wish.title': 'المفضلة', 'wish.sub': 'منتجات محفوظة للرجوع لها بعدين', 'wish.empty': 'المفضلة فاضية',
    'wish.emptyHint': 'اضغط القلب على أي منتج تحبه وهتلاقيه هنا.', 'wish.move': 'انقل للسلة', 'wish.remove': 'إزالة',
    'wish.keep': 'كمّل تسوق', 'wish.saved': 'محفوظ',
    'footer.about': 'كوبالت متجر إلكتروني صغير مبني كامل بـ Express وReact: كتالوج حقيقي، طلبات، ولوحة أدمن.',
    'footer.shop': 'التسوق', 'footer.account': 'الحساب', 'footer.help': 'مساعدة', 'footer.orders': 'طلباتي',
    'footer.wishlist': 'المفضلة', 'footer.admin': 'لوحة الأدمن', 'footer.delivery': 'توصيل ٢-٥ أيام عمل',
    'footer.credits': 'حقوق الصور', 'footer.returns': 'إرجاع خلال ١٤ يوم', 'footer.rights': 'متجر تجريبي، مفيش مدفوعات حقيقية.',
    'misc.loading': 'بيتم التحميل…', 'misc.notFound': 'الصفحة غير موجودة', 'misc.home': 'الرئيسية',
    'misc.error': 'حصل خطأ', 'misc.lang': 'English', 'misc.currency': 'ج.م'
  },
  en: {
    'nav.home': 'Home', 'nav.shop': 'Shop all', 'nav.deals': 'Deals', 'nav.new': 'New in',
    'announce': 'Free delivery over EGP 1,500 · 14-day returns · 2-5 day delivery',
    'search.ph': 'Search products, brands, categories…', 'header.signIn': 'Sign in', 'header.cart': 'Cart',
    'header.wishlist': 'Wishlist', 'header.account': 'Account', 'header.admin': 'Admin', 'header.signOut': 'Sign out',
    'hero.eyebrow': 'The new season edit', 'hero.title': 'Gear worth keeping,', 'hero.title2': 'for years.',
    'hero.sub': 'A short, careful catalogue: audio, wearables, computing and smart home. Fewer products, each one chosen.',
    'hero.cta': 'Browse the catalogue', 'hero.cta2': 'See the deals',
    'hero.stat1': 'products', 'hero.stat2': 'categories', 'hero.stat3': 'day delivery',
    'hero.tab1': 'Clean sound', 'hero.tab2': 'Faster work', 'hero.tab3': 'A smarter home',
    'home.categories': 'Shop by category', 'home.allProducts': 'All products',
    'home.deals': 'This week’s deals', 'home.dealsSub': 'Real discounts on selected products',
    'home.editorial': 'We choose little', 'home.editorialTitle': 'Why is the Cobalt catalogue short?',
    'home.editorialBody': 'Every product is tested before it earns a place: battery, materials, warranty. Six categories only, each with the pieces worth owning. If we cannot support it, we do not sell it.',
    'home.editorialStat1': 'chosen products', 'home.editorialStat2': 'categories', 'home.editorialStat3': 'day returns',
    'home.banner1': 'A whole desk setup', 'home.banner1Sub': 'Monitor, keyboard and mouse, up to 20% off',
    'home.banner2': 'A smarter home', 'home.banner2Sub': 'Bulbs and plugs you control from your phone',
    'home.bannerCta': 'Explore',
    'home.bestIn': 'Best in', 'home.new': 'Just arrived', 'home.newSub': 'The newest in the catalogue',
    'trust.1': 'Free delivery', 'trust.1s': 'On orders over EGP 1,500', 'trust.2': '14-day returns',
    'trust.2s': 'No questions asked', 'trust.3': 'Cash on delivery', 'trust.3s': 'Or pay by card',
    'trust.4': 'Real support', 'trust.4s': 'A person answers within a day',
    'product.add': 'Add to cart', 'product.soldOut': 'Sold out', 'product.save': 'Save', 'product.saved': 'Saved',
    'product.inStock': 'in stock', 'product.only': 'Only', 'product.out': 'Out of stock', 'product.buyNow': 'Buy now',
    'product.specs': 'Specifications', 'product.moreIn': 'More in', 'product.reviews': 'reviews', 'product.save_pct': 'Save',
    'product.qty': 'Quantity', 'product.desc': 'Description',
    'shop.title': 'Catalogue', 'shop.all': 'All products', 'shop.sort': 'Sort', 'shop.relevant': 'Most relevant',
    'shop.newest': 'Newest', 'shop.priceAsc': 'Price: low to high', 'shop.priceDesc': 'Price: high to low',
    'shop.rating': 'Best rated', 'shop.reviews': 'Most reviewed', 'shop.search': 'Search', 'shop.price': 'Price (EGP)',
    'shop.min': 'Min', 'shop.max': 'Max', 'shop.apply': 'Apply', 'shop.clear': 'Clear filters', 'shop.cats': 'Categories',
    'shop.count': 'products', 'shop.matching': 'matching', 'shop.empty': 'Nothing matches those filters',
    'shop.emptyHint': 'Try a wider price range or another category.', 'shop.prev': 'Previous', 'shop.next': 'Next', 'shop.page': 'Page',
    'cart.title': 'Your cart', 'cart.lines': 'line', 'cart.subtotal': 'Subtotal', 'cart.shipping': 'Shipping',
    'cart.free': 'Free', 'cart.total': 'Total', 'cart.checkout': 'Go to checkout', 'cart.signToCheckout': 'Sign in to checkout',
    'cart.remove': 'Remove', 'cart.empty': 'Your cart is empty', 'cart.emptyHint': 'Add something from the catalogue and it shows up here.',
    'cart.browse': 'Browse products', 'cart.continue': 'Continue shopping', 'cart.freeHint': 'Add',
    'cart.freeHint2': 'more for free delivery.',
    'co.title': 'Checkout', 'co.delivery': 'Delivery details', 'co.name': 'Full name', 'co.email': 'Email',
    'co.phone': 'Phone', 'co.city': 'City', 'co.address': 'Address', 'co.notes': 'Notes for the courier',
    'co.payment': 'Payment', 'co.card': 'Card', 'co.cardNote': 'Demo checkout: no card is charged and no card details are collected.',
    'co.cod': 'Cash on delivery', 'co.codNote': 'Pay the courier when the parcel arrives.', 'co.place': 'Place order',
    'co.placing': 'Placing order…', 'co.done': 'Order placed', 'co.number': 'Order number',
    'co.sentTo': 'A confirmation was sent to', 'co.seeOrders': 'See my orders', 'co.keep': 'Keep shopping', 'co.summary': 'Order summary',
    'co.items': 'item',
    'acc.title': 'Account', 'acc.orders': 'My orders', 'acc.noOrders': 'No orders yet',
    'acc.noOrdersHint': 'Once you check out, your orders show up here.', 'acc.start': 'Start shopping', 'acc.signOut': 'Sign out',
    'acc.status.pending': 'Order received', 'acc.status.processing': 'Being packed', 'acc.status.shipped': 'On the way',
    'acc.status.delivered': 'Delivered', 'acc.status.cancelled': 'Cancelled', 'acc.items': 'items',
    'auth.signIn': 'Sign in', 'auth.signInSub': 'Track your orders and check out faster.', 'auth.email': 'Email',
    'auth.password': 'Password', 'auth.noAccount': 'New here?', 'auth.create': 'Create an account',
    'auth.createSub': 'One step, and your orders stay in one place.', 'auth.name': 'Name', 'auth.haveAccount': 'Already have one?',
    'auth.signingIn': 'Signing in…', 'auth.creating': 'Creating…', 'auth.adminHint': 'Store admin? Use the admin email and password from the README.',
    'wish.title': 'Your wishlist', 'wish.sub': 'Saved to come back to', 'wish.empty': 'Your wishlist is empty',
    'wish.emptyHint': 'Tap the heart on anything you like and it shows up here.', 'wish.move': 'Move to cart', 'wish.remove': 'Remove',
    'wish.keep': 'Keep browsing', 'wish.saved': 'Saved',
    'footer.about': 'Cobalt is a small storefront built end to end with Express and React: a real catalogue, orders, and an admin desk.',
    'footer.shop': 'Shop', 'footer.account': 'Account', 'footer.help': 'Help', 'footer.orders': 'My orders',
    'footer.wishlist': 'Wishlist', 'footer.admin': 'Admin desk', 'footer.delivery': 'Delivery in 2-5 working days',
    'footer.credits': 'Image credits', 'footer.returns': 'Returns within 14 days', 'footer.rights': 'Demo store, no real payments are taken.',
    'misc.loading': 'Loading…', 'misc.notFound': 'Page not found', 'misc.home': 'Home',
    'misc.error': 'Something went wrong', 'misc.lang': 'العربية', 'misc.currency': 'EGP'
  }
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('cobalt.lang') : null;
    return saved === 'en' || saved === 'ar' ? saved : 'ar';
  });

  useEffect(() => {
    localStorage.setItem('cobalt.lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo(() => {
    const t = (key) => DICT[lang][key] ?? DICT.en[key] ?? key;
    return {
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      setLang,
      toggle: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      t
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

export const money = (n, lang = 'ar') => {
  const value = Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  return lang === 'ar' ? `${value} ج.م` : `EGP ${value}`;
};

export const nameOf = (item, lang) => (lang === 'ar' ? item.nameAr || item.name : item.nameEn || item.name);
export const taglineOf = (item, lang) => (lang === 'ar' ? item.taglineAr || item.tagline : item.taglineEn || item.tagline);
export const descOf = (item, lang) => (lang === 'ar' ? item.descriptionAr || item.description : item.descriptionEn || item.description);
export const catName = (cat, lang) => (lang === 'ar' ? cat.nameAr || cat.name : cat.name);
export const catBlurb = (cat, lang) => (lang === 'ar' ? cat.blurbAr || cat.blurb : cat.blurb);
