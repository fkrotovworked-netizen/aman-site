// Факты о компании — из брифа заказчика (source/brief-aman-2026-11.md).
// Реквизиты, юр. адрес и почта — из карты предприятия (source/company-card-2026-12.md, 02.12.2026).
// Телефон и адрес офиса — из ответов заказчика 03.12.2026 (source/answers-aman-2026-12.md). Метрика пока со старого сайта atg56.ru.
// Банковские реквизиты и телефон бухгалтера из карты на сайт не выводим.
export interface Messenger {
  name: string;
  href: string;
}

export const company = {
  legalRu: 'ООО «Оренбург АгроАльянс»',
  legalEn: 'Orenburg AgroAlliance LLC',
  brandRu: 'Оренбург АгроАльянс',
  brandEn: 'Orenburg AgroAlliance',
  founded: 2026,
  inn: '5610259451',
  kpp: '561001001',
  ogrn: '1265600001732',
  email: 'zerno06032026@yandex.ru',
  postalCode: '460058',
  legalAddressRu: '460058, Оренбургская область, г. Оренбург, ул. Красная Площадь, зд. 3/8',
  legalAddressEn: '3/8 Krasnaya Ploshchad St., Orenburg, Orenburg Region, 460058, Russia',
  phone: '+7 922 887-06-33',
  phoneDisplay: '+7 (922) 887-06-33',
  phoneHref: 'tel:+79228870633',
  // Мессенджеров на номере пока нет (заказчик, 07.12.2026) — список пуст, ссылки нигде не выводятся, форма уходит письмом.
  // Появятся — добавить сюда: { name: 'WhatsApp', href: 'https://wa.me/79228870633' }, { name: 'Viber', href: 'viber://chat?number=%2B79228870633' }
  messengers: [] as Messenger[],
  streetRu: 'Красная площадь, 3/8',
  streetEn: '3/8 Krasnaya Ploshchad',
  addressRu: 'Оренбург, Красная площадь, 3/8',
  addressEn: '3/8 Krasnaya Ploshchad, Orenburg, Russia',
  city: { ru: 'Оренбург', en: 'Orenburg' },
  // координаты города (для подписей на горизонте и карте), не точка офиса
  coords: { lat: 51.7682, lon: 55.0969, label: '51.77° N · 55.10° E' },
  mapLink: `https://yandex.ru/maps/?text=${encodeURIComponent('Оренбург, Красная площадь, 3/8')}`,
  metrika: 54298371,
} as const;
