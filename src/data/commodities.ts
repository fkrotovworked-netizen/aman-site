// Культуры — по брифу заказчика (source/brief-aman-2026-11.md, раздел «Продукция»).
// Группы и порядок — как в брифе (нут заказчик относит к зерновым).
// Горох, чечевица, сафлор, рыжик, шрот и твёрдая пшеница — со старого сайта, подтвердил заказчик 03.12.2026.
// Характеристики (влажность, протеин, сорность) не выдумываем: «по запросу».
// Фото — иллюстрации (сток), а не партии компании. Рапс — спелые стручки (кадра семян на стоках нет).
import type { ImageMetadata } from 'astro';
import type { Lang } from '@/i18n/routes';
import wheat from '@/assets/graded/crop-wheat.jpg';
import barley from '@/assets/graded/crop-barley.jpg';
import rye from '@/assets/graded/crop-rye.jpg';
import corn from '@/assets/graded/crop-corn.jpg';
import chickpea from '@/assets/graded/crop-chickpea.jpg';
import sunflower from '@/assets/graded/crop-sunflower.jpg';
import flax from '@/assets/graded/crop-flax.jpg';
import oats from '@/assets/graded/crop-oats.jpg';
import rapeseed from '@/assets/graded/crop-rapeseed.jpg';
import pea from '@/assets/graded/crop-pea.jpg';
import lentil from '@/assets/graded/crop-lentil.jpg';
import safflower from '@/assets/graded/crop-safflower.jpg';
import camelina from '@/assets/graded/crop-camelina.jpg';
import meal from '@/assets/graded/crop-meal.jpg';
import feedmix from '@/assets/graded/crop-feedmix.jpg';
import processed from '@/assets/graded/crop-processed.jpg';

export type Group = 'grain' | 'oil' | 'extra';

export interface Commodity {
  id: string;
  group: Group;
  name: Record<Lang, string>;
  note?: Record<Lang, string>;
  photo?: ImageMetadata;
  photoAlt?: Record<Lang, string>;
}

export const groups: ({ id: Group } & Record<Lang, string>)[] = [
  { id: 'grain', ru: 'Зерновые и бобовые', en: 'Grains and pulses', uz: 'Donli va dukkakli ekinlar', kk: 'Дәнді және бұршақ дақылдары', zh: '谷物和豆类' },
  { id: 'oil', ru: 'Масличные', en: 'Oilseeds', uz: 'Moyli ekinlar', kk: 'Майлы дақылдар', zh: '油料作物' },
  { id: 'extra', ru: 'Дополнительно', en: 'Also available', uz: 'Qoʻshimcha', kk: 'Қосымша', zh: '其他产品' },
];

export const commodities: Commodity[] = [
  {
    id: 'wheat',
    group: 'grain',
    name: { ru: 'Пшеница', en: 'Wheat', uz: 'Bugʻdoy', kk: 'Бидай', zh: '小麦' },
    note: { ru: 'продовольственная 3, 4 и 5 класса, твёрдая, фуражная', en: 'milling grades 3, 4 and 5; durum; feed', uz: 'oziq-ovqatbop 3, 4 va 5-sinf, qattiq, yemlik', kk: 'азықтық 3, 4 және 5-сынып, қатты, жемдік', zh: '食用 3、4、5 级，硬质，饲料用' },
    photo: wheat,
    photoAlt: { ru: 'Зерно пшеницы крупным планом', en: 'Wheat grain, close-up', uz: 'Bugʻdoy doni yaqindan', kk: 'Бидай дәні жақыннан', zh: '小麦籽粒特写' },
  },
  {
    id: 'barley',
    group: 'grain',
    name: { ru: 'Ячмень', en: 'Barley', uz: 'Arpa', kk: 'Арпа', zh: '大麦' },
    note: { ru: 'продовольственный, фуражный, пивоваренный', en: 'food, feed and malting', uz: 'oziq-ovqatbop, yemlik, pivobop', kk: 'азықтық, жемдік, сыраға арналған', zh: '食用、饲料用、啤酒用' },
    photo: barley,
    photoAlt: { ru: 'Колос и зерно ячменя', en: 'Barley ear and grain', uz: 'Arpa boshogʻi va doni', kk: 'Арпа масағы мен дәні', zh: '大麦穗和籽粒' },
  },
  {
    id: 'corn',
    group: 'grain',
    name: { ru: 'Кукуруза', en: 'Corn', uz: 'Makkajoʻxori', kk: 'Жүгері', zh: '玉米' },
    photo: corn,
    photoAlt: { ru: 'Зерно кукурузы', en: 'Corn kernels', uz: 'Makkajoʻxori doni', kk: 'Жүгері дәні', zh: '玉米粒' },
  },
  {
    id: 'chickpea',
    group: 'grain',
    name: { ru: 'Нут', en: 'Chickpeas', uz: 'Noʻxat', kk: 'Ноқат', zh: '鹰嘴豆' },
    photo: chickpea,
    photoAlt: { ru: 'Сухой нут', en: 'Dry chickpeas', uz: 'Quruq noʻxat', kk: 'Құрғақ ноқат', zh: '干鹰嘴豆' },
  },
  {
    id: 'pea',
    group: 'grain',
    name: { ru: 'Горох', en: 'Peas', uz: 'Burchoq', kk: 'Бұршақ', zh: '豌豆' },
    photo: pea,
    photoAlt: { ru: 'Сухой горох', en: 'Dry peas', uz: 'Quruq burchoq', kk: 'Құрғақ бұршақ', zh: '干豌豆' },
  },
  {
    id: 'lentil',
    group: 'grain',
    name: { ru: 'Чечевица', en: 'Lentils', uz: 'Yasmiq', kk: 'Жасымық', zh: '小扁豆' },
    photo: lentil,
    photoAlt: { ru: 'Зёрна чечевицы', en: 'Lentils, close-up', uz: 'Yasmiq donlari', kk: 'Жасымық дәндері', zh: '小扁豆籽粒' },
  },
  {
    id: 'rye',
    group: 'grain',
    name: { ru: 'Рожь', en: 'Rye', uz: 'Javdar', kk: 'Қара бидай', zh: '黑麦' },
    photo: rye,
    photoAlt: { ru: 'Зерно ржи', en: 'Rye grain', uz: 'Javdar doni', kk: 'Қара бидай дәні', zh: '黑麦籽粒' },
  },
  {
    id: 'oats',
    group: 'grain',
    name: { ru: 'Овёс', en: 'Oats', uz: 'Suli', kk: 'Сұлы', zh: '燕麦' },
    photo: oats,
    photoAlt: { ru: 'Зерно овса', en: 'Oat grain', uz: 'Suli doni', kk: 'Сұлы дәні', zh: '燕麦籽粒' },
  },
  {
    id: 'sunflower',
    group: 'oil',
    name: { ru: 'Подсолнечник', en: 'Sunflower seeds', uz: 'Kungaboqar', kk: 'Күнбағыс', zh: '葵花籽' },
    photo: sunflower,
    photoAlt: { ru: 'Семена подсолнечника', en: 'Sunflower seeds', uz: 'Kungaboqar urugʻi', kk: 'Күнбағыс тұқымы', zh: '葵花籽' },
  },
  {
    id: 'rapeseed',
    group: 'oil',
    name: { ru: 'Рапс', en: 'Rapeseed', uz: 'Raps', kk: 'Рапс', zh: '油菜籽' },
    photo: rapeseed,
    photoAlt: { ru: 'Спелые стручки рапса перед уборкой', en: 'Ripe rapeseed pods before harvest', uz: 'Oʻrimdan oldin pishgan raps qoʻzoqlari', kk: 'Жинау алдында піскен рапс бұршаққындары', zh: '收获前成熟的油菜荚' },
  },
  {
    id: 'flax',
    group: 'oil',
    name: { ru: 'Лён масличный', en: 'Oilseed flax', uz: 'Moyli zigʻir', kk: 'Майлы зығыр', zh: '油用亚麻籽' },
    photo: flax,
    photoAlt: { ru: 'Семена льна', en: 'Flaxseed', uz: 'Zigʻir urugʻi', kk: 'Зығыр тұқымы', zh: '亚麻籽' },
  },
  {
    id: 'safflower',
    group: 'oil',
    name: { ru: 'Сафлор', en: 'Safflower', uz: 'Maxsar', kk: 'Мақсары', zh: '红花籽' },
    photo: safflower,
    photoAlt: { ru: 'Цветок сафлора', en: 'Safflower bloom', uz: 'Maxsar guli', kk: 'Мақсары гүлі', zh: '红花' },
  },
  {
    id: 'camelina',
    group: 'oil',
    name: { ru: 'Рыжик', en: 'Camelina', uz: 'Kamelina (ryjik)', kk: 'Рыжик (камелина)', zh: '亚麻荠' },
    photo: camelina,
    photoAlt: { ru: 'Спелые стручки рыжика', en: 'Ripe camelina pods', uz: 'Pishgan kamelina qoʻzoqlari', kk: 'Піскен рыжик бұршаққындары', zh: '成熟的亚麻荠荚果' },
  },
  {
    id: 'meal',
    group: 'extra',
    name: { ru: 'Шрот', en: 'Oilseed meal', uz: 'Shrot', kk: 'Шрот', zh: '油籽粕' },
    photo: meal,
    photoAlt: { ru: 'Светлая кормовая крупка', en: 'Light feed granules', uz: 'Och rangli yem yormasi', kk: 'Ашық түсті жем ұнтағы', zh: '浅色饲料颗粒' },
  },
  {
    id: 'feed-mix',
    group: 'extra',
    name: { ru: 'Кормовые зерновые смеси', en: 'Feed grain mixes', uz: 'Yemlik don aralashmalari', kk: 'Жемдік астық қоспалары', zh: '饲料谷物混合料' },
    photo: feedmix,
    photoAlt: { ru: 'Смесь зерна и семян', en: 'Mixed grains and seeds', uz: 'Don va urugʻlar aralashmasi', kk: 'Дән мен тұқым қоспасы', zh: '谷物与种子混合' },
  },
  {
    id: 'processed',
    group: 'extra',
    name: { ru: 'Продукты переработки', en: 'Processed products', uz: 'Qayta ishlangan mahsulotlar', kk: 'Өңделген өнімдер', zh: '农产品加工品' },
    note: { ru: 'сельскохозяйственных культур — по согласованию', en: 'from agricultural crops, by agreement', uz: 'qishloq xoʻjaligi ekinlaridan — kelishuv boʻyicha', kk: 'ауыл шаруашылығы дақылдарынан — келісім бойынша', zh: '农作物加工产品——可协商' },
    photo: processed,
    photoAlt: { ru: 'Гранулы кормового продукта в ладонях', en: 'Feed pellets in cupped hands', uz: 'Kaftdagi yem granulalari', kk: 'Алақандағы жем түйіршіктері', zh: '掌中的饲料颗粒' },
  },
];
