// Факты о компании — из брифа заказчика (source/brief-aman-2026-11.md).
// Реквизиты, юр. адрес и почта — из карты предприятия (source/company-card-2026-12.md, 02.12.2026).
// Телефон и адрес офиса — из ответов заказчика 03.12.2026 (source/answers-aman-2026-12.md). Метрика пока со старого сайта atg56.ru.
// Банковские реквизиты и телефон бухгалтера из карты на сайт не выводим.
export interface Messenger {
  name: string;
  href: string;
}

export const company = {
  legal: {
    ru: 'ООО «Оренбург АгроАльянс»',
    en: 'Orenburg AgroAlliance LLC',
    uz: '«Orenburg AgroAlliance» MChJ',
    kk: '«Оренбург АгроАльянс» ЖШС',
    zh: '奥伦堡农业联盟有限责任公司（Orenburg AgroAlliance LLC）',
  },
  brandRu: 'Оренбург АгроАльянс',
  brandEn: 'Orenburg AgroAlliance',
  founded: 2026,
  inn: '5610259451',
  kpp: '561001001',
  ogrn: '1265600001732',
  email: 'zerno06032026@yandex.ru',
  postalCode: '460058',
  legalAddress: {
    ru: '460058, Оренбургская область, г. Оренбург, ул. Красная Площадь, зд. 3/8',
    en: '3/8 Krasnaya Ploshchad St., Orenburg, Orenburg Region, 460058, Russia',
    uz: '460058, Rossiya, Orenburg viloyati, Orenburg shahri, Krasnaya Ploshchad koʻchasi, 3/8-bino',
    kk: '460058, Ресей, Орынбор облысы, Орынбор қаласы, Красная Площадь көшесі, 3/8 ғимарат',
    zh: '460058，俄罗斯奥伦堡州奥伦堡市红场街3/8号楼',
  },
  phone: '+7 922 887-06-33',
  phoneDisplay: '+7 (922) 887-06-33',
  phoneHref: 'tel:+79228870633',
  // Мессенджеров на номере пока нет (заказчик, 07.12.2026) — список пуст, ссылки нигде не выводятся, форма уходит письмом.
  // Появятся — добавить сюда: { name: 'WhatsApp', href: 'https://wa.me/79228870633' }, { name: 'Viber', href: 'viber://chat?number=%2B79228870633' }
  messengers: [] as Messenger[],
  street: { ru: 'Красная площадь, 3/8', en: '3/8 Krasnaya Ploshchad', uz: 'Krasnaya Ploshchad, 3/8', kk: 'Красная площадь, 3/8', zh: '红场街3/8号' },
  address: {
    ru: 'Оренбург, Красная площадь, 3/8',
    en: '3/8 Krasnaya Ploshchad, Orenburg, Russia',
    uz: 'Orenburg, Krasnaya Ploshchad, 3/8, Rossiya',
    kk: 'Орынбор, Красная площадь, 3/8, Ресей',
    zh: '俄罗斯奥伦堡市红场街3/8号',
  },
  city: { ru: 'Оренбург', en: 'Orenburg', uz: 'Orenburg', kk: 'Орынбор', zh: '奥伦堡' },
  // координаты города (для подписей на горизонте и карте), не точка офиса
  coords: { lat: 51.7682, lon: 55.0969, label: '51.77° N · 55.10° E' },
  mapLink: `https://yandex.ru/maps/?text=${encodeURIComponent('Оренбург, Красная площадь, 3/8')}`,
  metrika: 54298371,
} as const;
