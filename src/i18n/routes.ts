// Языки и адреса страниц. Новый язык: код в `langs`, адреса в `paths`, словарь в content.ts,
// обёртки в src/pages/<код>/ и локаль в astro.config.mjs. Виды (src/views) не меняются.
export type Lang = 'ru' | 'en' | 'uz' | 'kk' | 'zh';
export const langs: Lang[] = ['ru', 'en', 'uz', 'kk', 'zh'];

/** Подпись в переключателе: код на кнопке, самоназвание в списке, код для hreflang. */
export const langMeta: Record<Lang, { code: string; name: string; hreflang: string }> = {
  ru: { code: 'RU', name: 'Русский', hreflang: 'ru' },
  en: { code: 'EN', name: 'English', hreflang: 'en' },
  uz: { code: 'UZ', name: 'Oʻzbekcha', hreflang: 'uz' },
  kk: { code: 'KZ', name: 'Қазақша', hreflang: 'kk' },
  zh: { code: 'ZH', name: '中文', hreflang: 'zh-Hans' },
};

export type PageKey =
  | 'home'
  | 'commodities'
  | 'buy'
  | 'sell'
  | 'markets'
  | 'logistics'
  | 'about'
  | 'contact'
  | 'privacy';

const paths: Record<Lang, Record<PageKey, string>> = {
  ru: {
    home: '/',
    commodities: '/produkciya/',
    buy: '/zakupaem/',
    sell: '/prodaem/',
    markets: '/rynki/',
    logistics: '/logistika/',
    about: '/o-kompanii/',
    contact: '/kontakty/',
    privacy: '/politika-konfidencialnosti/',
  },
  en: {
    home: '/en/',
    commodities: '/en/commodities/',
    buy: '/en/we-buy/',
    sell: '/en/we-sell/',
    markets: '/en/markets/',
    logistics: '/en/logistics/',
    about: '/en/about/',
    contact: '/en/contact/',
    privacy: '/en/privacy/',
  },
  // узбекский — латиница (официальная графика), адреса латиницей
  uz: {
    home: '/uz/',
    commodities: '/uz/mahsulotlar/',
    buy: '/uz/sotib-olamiz/',
    sell: '/uz/sotamiz/',
    markets: '/uz/bozorlar/',
    logistics: '/uz/logistika/',
    about: '/uz/kompaniya-haqida/',
    contact: '/uz/aloqa/',
    privacy: '/uz/maxfiylik-siyosati/',
  },
  // казахский — кириллица (в деловой переписке пока основная), адреса транслитом
  kk: {
    home: '/kk/',
    commodities: '/kk/onimder/',
    buy: '/kk/satyp-alamyz/',
    sell: '/kk/satamyz/',
    markets: '/kk/naryqtar/',
    logistics: '/kk/logistika/',
    about: '/kk/kompaniya-turaly/',
    contact: '/kk/bailanys/',
    privacy: '/kk/qupiyalylyq-sayasaty/',
  },
  // китайский — упрощённые иероглифы, адреса пиньинем
  zh: {
    home: '/zh/',
    commodities: '/zh/chanpin/',
    buy: '/zh/caigou/',
    sell: '/zh/xiaoshou/',
    markets: '/zh/shichang/',
    logistics: '/zh/wuliu/',
    about: '/zh/guanyu/',
    contact: '/zh/lianxi/',
    privacy: '/zh/yinsi/',
  },
};

// На GitHub Pages сайт лежит в подпапке (/<репозиторий>/) — приставляем base ко всем адресам.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (lang: Lang, page: PageKey) => BASE + paths[lang][page];
/** Путь к файлу из public/ с учётом base. */
export const asset = (file: string) => `${BASE}/${file}`;

/** Страницы в навигации. «Закупаем» и «Продаём» — сразу после продукции: две аудитории сайта. */
export const navPages: PageKey[] = ['commodities', 'buy', 'sell', 'markets', 'logistics', 'about', 'contact'];
