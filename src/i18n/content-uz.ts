// Узбекский словарь (латиница). Перевод с русского по тем же фактам брифа — новых утверждений нет.
// Перед запуском — вычитать носителю языка (см. CONTENT_GAPS.md).
import type { Dict } from './content';

export const uz: Dict = {
  lang: 'uz',
  htmlLang: 'uz',
  locale: 'uz_UZ',
  brand: 'Orenburg AgroAlliance',
  logo: { name: 'AgroAlliance', sub: 'Orenburg' },
  slogan: 'Daladan jahon qishloq xoʻjaligi bozorlarigacha',
  skip: 'Asosiy qismga oʻtish',
  nav: {
    commodities: 'Mahsulotlar',
    buy: 'Sotib olamiz',
    sell: 'Sotamiz',
    markets: 'Bozorlar',
    logistics: 'Logistika',
    about: 'Kompaniya haqida',
    contact: 'Aloqa',
    home: 'Bosh sahifa',
    privacy: 'Maxfiylik siyosati',
  },
  menu: 'Menyu',
  close: 'Yopish',
  langSwitch: { label: 'Til' },
  ui: {
    navAria: 'Asosiy navigatsiya',
    coords: 'Koordinatalar',
    phone: 'Telefon',
    inn: 'INN',
    ogrn: 'OGRN',
    nojs: 'Shakl JavaScript yoqilganda ishlaydi. Bizga qoʻngʻiroq qiling:',
    items: (n: number) => `${n} ta mahsulot`,
    alt: {
      hero: 'Quyoshli oqshomda tepaliklar tomon oltin bugʻdoy dalasi ustidan parvoz',
      steppe: 'Bulutli osmon ostidagi dasht',
      ears: 'Bugʻdoy boshoqlari',
      grain: 'Bugʻdoy doni yaqindan',
      silos: 'Quyosh botayotganda don omborlari',
      elevator: 'Temir yoʻl yonidagi elevator',
      trailer: 'Don tirkamaga toʻkilmoqda',
      wagonsSteppe: 'Dashtdagi don tashuvchi vagonlar tarkibi',
      wagonsField: 'Bugʻdoy dalasi yonidagi don tashuvchi vagonlar tarkibi',
      truck: 'Oʻrim paytida dala yonidagi don tashuvchi mashina',
      hoppers: 'Temir yoʻldagi xopper vagonlar',
      combine: 'Oqshom paytida oʻrimdagi kombayn',
      sacks: 'Don va dukkakli ekinlar solingan qoplar',
    },
  },
  cta: {
    quote: 'Narx soʻrash',
    quoteLong: 'Taklif olish',
    call: 'Qoʻngʻiroq qilish',
    whatsapp: 'WhatsApp',
    viber: 'Viber',
    commodities: 'Barcha mahsulotlar',
    contact: 'Biz bilan bogʻlanish',
    sell: 'Hosilni sotish',
    logistics: 'Qanday ishlaymiz',
    markets: 'Yetkazib berish geografiyasi',
  },
  reply: 'Narx, yetkazib berish shartlari va logistikani hisoblab beramiz',
  footer: {
    tagline: 'Donli va moyli ekinlarni xarid qilish, ulgurji sotish va eksport qilish. Rossiya, Qozogʻiston, Oʻzbekiston.',
    sitemap: 'Boʻlimlar',
    contacts: 'Aloqa',
    rights: 'Barcha huquqlar himoyalangan',
    credits: 'Saytdagi suratlar — illyustratsiyalar (Unsplash, Pexels, Pixabay); kamelina — Robert Flogaus-Faust, CC BY 4.0',
  },

  quote: {
    title: 'Taklif soʻrovi',
    crop: 'Ekin',
    cropAny: 'Ekinni tanlang',
    dest: 'Manzil',
    destAny: 'Qayerga yetkazish',
    submit: 'Taklif olish',
  },

  regions: {
    ru: 'Rossiya',
    kz: 'Qozogʻiston',
    uz: 'Oʻzbekiston',
    tj: 'Tojikiston',
    af: 'Afgʻoniston',
    ir: 'Eron',
    cn: 'Xitoy',
    other: 'Boshqa davlat',
  },

  home: {
    title: 'Orenburg AgroAlliance — donli va moyli ekinlarni xarid qilish, sotish va eksport qilish',
    description:
      'Orenburgdagi savdo-eksport kompaniyasi. Donli va moyli ekinlarni qishloq xoʻjaligi ishlab chiqaruvchilaridan xarid qilamiz, Rossiya boʻylab ulgurji sotamiz va Qozogʻiston hamda Oʻzbekistonga eksport qilamiz.',
    heroTitle: ['Daladan —', 'jahon agrar', 'bozorlarigacha'],
    heroText:
      '«Orenburg AgroAlliance» — savdo-eksport kompaniyasi. Donli va moyli ekinlarni ishlab chiqaruvchilardan xarid qilamiz, ulgurji sotamiz va yakuniy xaridorgacha yetkazib berishni tashkil qilamiz.',
    heroSecondary: 'Mahsulotlarni koʻrish',
    heroCaption: 'Orenburg',

    ledgerTitle: 'Hosilni ishlab chiqaruvchilardan xarid qilamiz, partiyalarni shakllantiramiz va xaridorga yetkazamiz — Rossiyada va xorijda.',
    ledgerParts: ['Hosilni', 0, 'ishlab chiqaruvchilardan xarid qilamiz, partiyalarni shakllantiramiz', 1, 'va xaridorga yetkazamiz —', 2, 'Rossiyada va xorijda.'] as (string | number)[],
    ledger: [
      { k: 'Mahsulot', v: 'Donli va moyli ekinlar, yem aralashmalari, qayta ishlangan mahsulotlar' },
      { k: 'Xarid', v: 'Bevosita qishloq xoʻjaligi ishlab chiqaruvchilaridan — xaridor ehtiyojiga koʻra partiyalar' },
      { k: 'Logistika', v: 'Avtomobil va temir yoʻl tashuvlari, elevatorlar va yuklash punktlari' },
      { k: 'Sifat', v: 'Sifat koʻrsatkichlarini tekshirish va hujjatlarni rasmiylashtirish' },
      { k: 'Eksport', v: 'Xalqaro shartnomalar, transport va kuzatuv hujjatlari' },
      { k: 'Shartlar', v: 'Turli hajmlar, yetkazib berish bazislari va toʻlov shartlari' },
      { k: 'Geografiya', v: 'Rossiya, Qozogʻiston, Oʻzbekiston' },
    ],

    cropsTitle: 'Donli va moyli ekinlar',
    cropsText: 'Partiyalarni xaridor ehtiyojiga koʻra shakllantiramiz. Sinf, sifat koʻrsatkichlari va hajm — soʻrov boʻyicha.',

    marketsTitle: 'Orenburgdan — Rossiya boʻylab va eksportga',
    marketsText:
      'Rossiya hududlari bilan ishlaymiz hamda Qozogʻiston va Oʻzbekistonga eksport qilamiz. Tojikiston, Afgʻoniston, Eron va Xitoy — keyingi yoʻnalishlar.',

    logisticsTitle: 'Tashuvlarni tashkil qilamiz — avtomobil va temir yoʻlda',
    logisticsText:
      'Avtomobil va temir yoʻl tashuvlari, elevatorlar va yuklash punktlari bilan ishlash, tashqi savdo shartnomalarini kuzatib borish — ishlab chiqaruvchidan yakuniy xaridorgacha.',
    logisticsPoints: ['Avtomobil tashuvlari', 'Temir yoʻl joʻnatmalari', 'Elevatorlar va yuklash punktlari', 'Shartnomalarni kuzatib borish'],

    sidesTitle: 'Bitta bitimning ikki tomoni',
    buyers: {
      title: 'Xaridorlarga',
      text: 'Rossiya boʻylab va eksportga ulgurji yetkazib berish. Ekin, hajm va bazisni tanlaymiz, transport va hujjatlarni tashkil qilamiz.',
      cta: 'Nima sotamiz',
    },
    farmers: {
      title: 'Qishloq xoʻjaligi ishlab chiqaruvchilariga',
      text: 'Donni bevosita xoʻjaliklardan xarid qilamiz va uni parrandachilik fabrikalari, spirt zavodlari, tegirmonlar, omuxta yem zavodlari va eksportchilarga sotamiz. Olib ketishni oʻzimiz tashkil qilamiz.',
      cta: 'Nima sotib olamiz',
    },

    finalTitle: 'Yetkazib berishni muhokama qilamiz',
    finalText: 'Qaysi ekin, hajm va manzilni yozing — narx, yetkazib berish shartlari va logistikani hisoblab beramiz.',
  },

  commodities: {
    title: 'Mahsulotlar — donli va moyli ekinlar',
    description:
      'Oziq-ovqatbop 3–5-sinf va yemlik bugʻdoy, oziq-ovqatbop, yemlik va pivobop arpa, makkajoʻxori, noʻxat, javdar, suli, kungaboqar, raps, moyli zigʻir, burchoq, yasmiq, maxsar, kamelina, shrot, yemlik don aralashmalari. Ulgurji va eksport.',
    h1: 'Mahsulotlar',
    intro:
      'Donli va moyli ekinlar, yem aralashmalari va qayta ishlangan mahsulotlar. Sinf, sifat koʻrsatkichlari, hajm va yetkazib berish bazisi har bir partiya uchun kelishiladi.',
    specs: 'Tavsiflar — soʻrov boʻyicha',
    request: 'Soʻrash',
    noPhoto: 'Surat — soʻrov boʻyicha',
    bottomTitle: 'Roʻyxatda yoʻq ekin kerakmi?',
    bottomText: 'Yozing — uni xarid qilib yetkazib bera olishimizni aniqlaymiz.',
  },

  buy: {
    title: 'Donli va moyli ekinlarni qishloq xoʻjaligi ishlab chiqaruvchilaridan xarid qilamiz',
    description:
      'Orenburg viloyati, Boshqirdiston, Samara viloyati, Tatariston va Rossiyaning boshqa hududlaridagi ishlab chiqaruvchilardan bugʻdoy, arpa, makkajoʻxori, noʻxat, javdar, suli, kungaboqar, raps va zigʻirni bevosita xarid qilish.',
    h1: 'Sotib olamiz',
    intro: 'Donli va moyli ekinlarni bevosita qishloq xoʻjaligi ishlab chiqaruvchilaridan sotib olamiz va olib ketishni oʻzimiz tashkil qilamiz. Don qayta ishlovchilarga va eksportga ketadi.',
    demandTitle: 'Doningizni allaqachon kutishmoqda',
    demandLead: 'Xaridorlarimizning talabiga koʻra xarid qilamiz. Shuning uchun oziq-ovqatbop va yemlik partiyalarni ham olamiz.',
    demand: [
      { t: 'Tegirmonlar', d: 'Oziq-ovqatbop don — un uchun' },
      { t: 'Omuxta yem zavodlari', d: 'Yemlik don — omuxta yem uchun' },
      { t: 'Parrandachilik fabrikalari', d: 'Yemlik don va yem aralashmalari' },
      { t: 'Spirt zavodlari', d: 'Qayta ishlash uchun don' },
      { t: 'Eksportchilar', d: 'Tashqi bozorlar uchun partiyalar' },
    ],
    demandCta: 'Partiya taklif qilish',
    argTitle: 'Bevosita xoʻjalikdan, olib ketish — bizdan',
    pair: [
      { t: 'Bevosita xarid', d: 'Qishloq xoʻjaligi ishlab chiqaruvchilari bilan ishlaymiz va partiyalarni xaridorlar ehtiyojiga koʻra shakllantiramiz.' },
      { t: 'Transport va yuklash', d: 'Avtomobil va temir yoʻl tashuvlarini tashkil qilamiz, elevatorlar va yuklash punktlari bilan ishlaymiz.' },
    ],
    sheetTitle: 'Xarid shartlari',
    rows: [
      { t: 'Hududlar', d: 'Orenburg viloyati, Boshqirdiston Respublikasi, Samara viloyati, Tatariston Respublikasi va Rossiyaning boshqa hududlari.' },
      { t: 'Hajmlar', d: 'Alohida avtomobil partiyalaridan yirik temir yoʻl joʻnatmalarigacha.' },
      { t: 'Sifat', d: 'Sifat koʻrsatkichlarini tekshirish va kerakli hujjatlarni rasmiylashtirishni tashkil qilamiz.' },
      { t: 'Hisob-kitob', d: 'Xoʻjaliklarga 100% oldindan toʻlaymiz. Shaffof shartlar va raqobatbardosh narxlar.' },
    ],
    listTitle: 'Nima sotib olamiz',
    cta: 'Hosilni sotish',
  },

  sell: {
    title: 'Donli va moyli ekinlarni sotamiz — ulgurji va eksport',
    description:
      'Bugʻdoy, arpa, makkajoʻxori, noʻxat, javdar, suli, kungaboqar, raps va zigʻirni Rossiya boʻylab ulgurji yetkazib berish hamda Qozogʻiston va Oʻzbekistonga eksport. Avtomobil va temir yoʻl transporti.',
    h1: 'Sotamiz',
    intro: 'Donli va moyli ekinlarni Rossiya boʻylab va eksportga ulgurji yetkazib berish — ishlab chiqaruvchidan yakuniy xaridorgacha.',
    argTitle: 'Hajm, sifat va muddatingizga mos partiya',
    pair: [
      { t: 'Moslashuvchan shartlar', d: 'Turli hajmlar, yetkazib berish bazislari va toʻlov shartlarini koʻrib chiqamiz.' },
      { t: 'Eksport tajribasi', d: 'Xalqaro shartnomalar, transport va kuzatuv hujjatlari bilan ishlaymiz.' },
    ],
    sheetTitle: 'Yetkazib berish shartlari',
    rows: [
      { t: 'Hajmlar', d: 'Alohida avtomobil partiyalari va yirik temir yoʻl joʻnatmalari. Bir necha yuz tonnadan bir necha ming tonnagacha boʻlgan shartnomalar tajribasi.' },
      { t: 'Yoʻnalishlar', d: 'Rossiya, Qozogʻiston, Oʻzbekiston. Tojikiston, Afgʻoniston, Eron va Xitoy — rivojlantirilmoqda.' },
      { t: 'Sifat', d: 'Mahsulot sifat koʻrsatkichlarini tekshirish va kerakli hujjatlarni rasmiylashtirish.' },
      { t: 'Yondashuv', d: 'Hajm, muddat, sifat va yetkazib berish geografiyasini hisobga olgan holda yechim tanlaymiz.' },
    ],
    listTitle: 'Nima sotamiz',
    cta: 'Narx soʻrash',
  },

  markets: {
    title: 'Bozorlar — Rossiya, Qozogʻiston, Oʻzbekiston',
    description:
      '«Orenburg AgroAlliance» kompaniyasi geografiyasi: Rossiya hududlari hamda Qozogʻiston va Oʻzbekistonga eksport. Tojikiston, Afgʻoniston, Eron va Xitoy — rivojlantirilayotgan yoʻnalishlar.',
    h1: 'Bozorlar',
    intro: 'Orenburgdan ishlaymiz: eksport qilamiz va avtomobil hamda temir yoʻl transporti orqali logistikani tashkil qilamiz.',
    hub: 'Orenburg — kompaniya ofisi',
    mapAria: 'Xarita: Rossiya, Qozogʻiston, Oʻzbekiston, Tojikiston, Afgʻoniston, Eron va Xitoy; markazda — Orenburg',
    list: [
      { id: 'ru', name: 'Rossiya', text: 'Orenburg viloyati, Boshqirdiston Respublikasi, Samara viloyati, Tatariston Respublikasi va boshqa hududlar.' },
      { id: 'kz', name: 'Qozogʻiston' },
      { id: 'uz', name: 'Oʻzbekiston' },
      { id: 'tj', name: 'Tojikiston', status: 'rivojlantirilayotgan yoʻnalish' },
      { id: 'af', name: 'Afgʻoniston', status: 'rivojlantirilayotgan yoʻnalish' },
      { id: 'ir', name: 'Eron', status: 'istiqbolli yoʻnalish' },
      { id: 'cn', name: 'Xitoy', status: 'rivojlantirilayotgan yoʻnalish' },
    ],
    note: 'Geografiya xaridorlar ehtiyoji va yetkazib beruvchilar imkoniyatlariga qarab kengayadi. Bazis va yoʻnalish har bir bitim uchun muhokama qilinadi.',
  },

  logistics: {
    title: 'Logistika va hamkorlik tartibi — soʻrovdan hisob-kitobgacha',
    description:
      '«Orenburg AgroAlliance» qanday ishlaydi: soʻrov, tijorat taklifi, kelishuv, shartnoma, avtomobil va temir yoʻl orqali yetkazib berishni tashkil qilish, majburiyatlarni bajarish.',
    h1: 'Logistika va yetkazib berish',
    intro: 'Ishlab chiqaruvchidan yakuniy xaridorgacha yetkazib berishni tashkil qilamiz: transport, yuklash, hujjatlar va hisob-kitob.',
    stepsTitle: 'Hamkorlik tartibi',
    steps: [
      { t: 'Murojaat', d: 'Siz soʻrov yuborasiz: mahsulot, hajm, sifat va manzil.' },
      { t: 'Tijorat taklifi', d: 'Mahsulot narxi, yetkazib berish shartlari va logistikani hisoblaymiz.' },
      { t: 'Kelishuv', d: 'Sifat, narx, hajm, muddat va toʻlov tartibini kelishamiz.' },
      { t: 'Shartnoma', d: 'Shartnoma va kerakli spetsifikatsiyalarni imzolaymiz.' },
      { t: 'Yetkazib berishni tashkil qilish', d: 'Partiyani shakllantiramiz, transport, yuklash va hujjatlarni tashkil qilamiz.' },
      { t: 'Bajarish', d: 'Joʻnatishni nazorat qilamiz, yetkazib berishni kuzatib boramiz va yakuniy hisob-kitobni amalga oshiramiz.' },
    ],
    modesTitle: 'Ikki turdagi transport',
    road: { t: 'Avtomobil', d: 'Alohida avtomobil partiyalari — muddat va hajm boʻyicha moslashuvchan.' },
    rail: { t: 'Temir yoʻl', d: 'Yirik temir yoʻl joʻnatmalari — katta hajmlar va uzoq yoʻnalishlar uchun.' },
    sheetTitle: 'Har bir partiya boʻyicha',
    sheet: [
      { k: 'Sifat', v: 'Mahsulot sifat koʻrsatkichlarini tekshirish' },
      { k: 'Yuklash', v: 'Elevatorlar va yuklash punktlari bilan ishlash' },
      { k: 'Hujjatlar', v: 'Transport, kuzatuv va boshqa kerakli hujjatlar' },
      { k: 'Hisob-kitob', v: 'Yetkazib berish bajarilgandan soʻng yakuniy hisob-kitob' },
    ],
  },

  about: {
    title: 'Kompaniya haqida — «Orenburg AgroAlliance», Orenburg',
    description:
      '«Orenburg AgroAlliance» MChJ — Orenburgdagi savdo-eksport kompaniyasi: donli va moyli ekinlarni xarid qilish, ulgurji sotish va eksport qilish, tashuvlarni tashkil qilish, tashqi savdo shartnomalarini kuzatib borish.',
    h1: 'Kompaniya haqida',
    lead: 'Qishloq xoʻjaligi ishlab chiqaruvchilari, qayta ishlovchilar va xaridorlarni birlashtiramiz',
    text: [
      '«Orenburg AgroAlliance» — Rossiya savdo-eksport kompaniyasi. Donli va moyli ekinlarni ulgurji xarid qilish, sotish va yetkazib berishni tashkil qilish bilan shugʻullanamiz.',
      'Vazifamiz — shaffof hamkorlik shartlari, raqobatbardosh narxlar va shartnoma majburiyatlarini oʻz vaqtida bajarish.',
    ],
    principlesTitle: 'Nima bilan shugʻullanamiz',
    principles: [
      { t: 'Xarid', d: 'Donli va moyli ekinlar — bevosita qishloq xoʻjaligi ishlab chiqaruvchilaridan.' },
      { t: 'Ulgurji savdo', d: 'Qishloq xoʻjaligi mahsulotlarini ulgurji sotish.' },
      { t: 'Eksport', d: 'Donli va moyli ekinlarni eksport qilish.' },
      { t: 'Tashuvlar', d: 'Avtomobil va temir yoʻl tashuvlarini tashkil qilish.' },
      { t: 'Shartnomalar', d: 'Tashqi savdo shartnomalarini kuzatib borish.' },
      { t: 'Yetkazib berish', d: 'Ishlab chiqaruvchidan yakuniy xaridorgacha yetkazib berishni tashkil qilish.' },
    ],
    scaleTitle: 'Koʻlam',
    scale: [
      { k: 'Tashkil etilgan', v: '2026', d: 'kompaniya tashkil etilgan yil' },
      { k: 'Partiyalar', v: 'Avto va t/y', d: 'alohida mashinalardan yirik temir yoʻl joʻnatmalarigacha' },
      { k: 'Shartnomalar', v: 'Yuzlab — minglab tonna', d: 'don partiyalari boʻyicha shartnomalarni tashkil qilish tajribasi' },
      { k: 'Maqsad', v: '100 000 t', d: 'yiliga — savdo aylanmasi boʻyicha strategik maqsad' },
    ],
    officeTitle: 'Ofis',
    mapLink: 'Xaritada ochish',
  },

  contact: {
    title: 'Aloqa — «Orenburg AgroAlliance», Orenburg',
    description:
      '«Orenburg AgroAlliance» kompaniyasining telefoni va elektron pochtasi. Ofis: Orenburg, Krasnaya Ploshchad, 3/8. Donli va moyli ekinlarni sotib olish yoki sotish boʻyicha soʻrov.',
    h1: 'Aloqa',
    lead: 'Yetkazib berish haqida yozing: mahsulot, hajm, sifat va manzil',
    phoneLabel: 'Telefon',
    messengersLabel: 'Messenjerlar',
    emailLabel: 'Pochta',
    addressLabel: 'Ofis',
    form: {
      title: 'Taklif soʻrovi',
      role: 'Siz',
      roleBuyer: 'Xaridor',
      roleSupplier: 'Ishlab chiqaruvchi',
      name: 'Ism va familiya',
      email: 'Ish pochtasi',
      phone: 'Telefon',
      contactHint: 'Pochta yoki telefonni koʻrsating — kamida bittasini',
      crop: 'Ekin',
      cropAny: 'Ekinni tanlang',
      message: 'Xabar',
      messagePh: 'Sifat, bazis, muddat, manzil',
      consent: 'Shaxsiy maʼlumotlarimni qayta ishlashga roziman',
      consentLink: 'siyosat',
      submit: 'Soʻrov yuborish',
      sending: 'Yuborilmoqda…',
      required: 'Maydonni toʻldiring',
      invalidEmail: 'Pochta manzilini tekshiring',
      invalidPhone: 'Raqamni tekshiring',
      needContact: 'Pochta yoki telefon kerak',
      needConsent: 'Roziliksiz yuborib boʻlmaydi',
      sentTitle: 'Soʻrov yuborildi',
      sentText: 'Siz bilan bogʻlanamiz, narx va yetkazib berish shartlarini hisoblab beramiz.',
      errorText: 'Yuborib boʻlmadi. Bizga qoʻngʻiroq qiling — soʻrov yoʻqolmaydi.',
      offlineTitle: 'Onlayn yuborish hali ulanmagan',
      offlineText: 'Soʻrov matni tayyor — uni xat orqali yuboring yoki nusxa oling.',
      offlineMail: 'Xat orqali yuborish',
      offlineCopy: 'Matnni nusxalash',
      copied: 'Nusxa olindi',
      back: 'Soʻrovni oʻzgartirish',
      waIntro: '«Orenburg AgroAlliance» saytidan soʻrov',
      destLabel: 'Yoʻnalish',
    },
  },

  privacy: {
    title: 'Maxfiylik siyosati',
    description: '«Orenburg AgroAlliance» MChJ shaxsiy maʼlumotlarni qayta ishlash siyosati.',
    h1: 'Maxfiylik siyosati',
  },

  notFound: {
    title: 'Sahifa topilmadi',
    h1: 'Bunday sahifa yoʻq',
    text: 'Sayt yangilangandan keyin manzil oʻzgargan boʻlishi mumkin. Bosh sahifadan boshlang yoki mahsulotlarni koʻring.',
  },
};
