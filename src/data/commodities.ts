// Культуры — по брифу заказчика (source/brief-aman-2026-11.md, раздел «Продукция»).
// Группы и порядок — как в брифе (нут заказчик относит к зерновым).
// Горох, чечевица, сафлор, рыжик, шрот и твёрдая пшеница — со старого сайта, подтвердил заказчик 03.12.2026.
// Характеристики (влажность, протеин, сорность) не выдумываем: «по запросу».
// Фото — иллюстрации (сток), а не партии компании. Рапс — спелые стручки (кадра семян на стоках нет).
import type { ImageMetadata } from 'astro';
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
  name: { ru: string; en: string };
  note?: { ru: string; en: string };
  photo?: ImageMetadata;
  photoAlt?: { ru: string; en: string };
}

export const groups: { id: Group; ru: string; en: string }[] = [
  { id: 'grain', ru: 'Зерновые и бобовые', en: 'Grains and pulses' },
  { id: 'oil', ru: 'Масличные', en: 'Oilseeds' },
  { id: 'extra', ru: 'Дополнительно', en: 'Also available' },
];

export const commodities: Commodity[] = [
  {
    id: 'wheat',
    group: 'grain',
    name: { ru: 'Пшеница', en: 'Wheat' },
    note: { ru: 'продовольственная 3, 4 и 5 класса, твёрдая, фуражная', en: 'milling grades 3, 4 and 5; durum; feed' },
    photo: wheat,
    photoAlt: { ru: 'Зерно пшеницы крупным планом', en: 'Wheat grain, close-up' },
  },
  {
    id: 'barley',
    group: 'grain',
    name: { ru: 'Ячмень', en: 'Barley' },
    note: { ru: 'продовольственный, фуражный, пивоваренный', en: 'food, feed and malting' },
    photo: barley,
    photoAlt: { ru: 'Колос и зерно ячменя', en: 'Barley ear and grain' },
  },
  {
    id: 'corn',
    group: 'grain',
    name: { ru: 'Кукуруза', en: 'Corn' },
    photo: corn,
    photoAlt: { ru: 'Зерно кукурузы', en: 'Corn kernels' },
  },
  {
    id: 'chickpea',
    group: 'grain',
    name: { ru: 'Нут', en: 'Chickpeas' },
    photo: chickpea,
    photoAlt: { ru: 'Сухой нут', en: 'Dry chickpeas' },
  },
  {
    id: 'pea',
    group: 'grain',
    name: { ru: 'Горох', en: 'Peas' },
    photo: pea,
    photoAlt: { ru: 'Сухой горох', en: 'Dry peas' },
  },
  {
    id: 'lentil',
    group: 'grain',
    name: { ru: 'Чечевица', en: 'Lentils' },
    photo: lentil,
    photoAlt: { ru: 'Зёрна чечевицы', en: 'Lentils, close-up' },
  },
  {
    id: 'rye',
    group: 'grain',
    name: { ru: 'Рожь', en: 'Rye' },
    photo: rye,
    photoAlt: { ru: 'Зерно ржи', en: 'Rye grain' },
  },
  {
    id: 'oats',
    group: 'grain',
    name: { ru: 'Овёс', en: 'Oats' },
    photo: oats,
    photoAlt: { ru: 'Зерно овса', en: 'Oat grain' },
  },
  {
    id: 'sunflower',
    group: 'oil',
    name: { ru: 'Подсолнечник', en: 'Sunflower seeds' },
    photo: sunflower,
    photoAlt: { ru: 'Семена подсолнечника', en: 'Sunflower seeds' },
  },
  {
    id: 'rapeseed',
    group: 'oil',
    name: { ru: 'Рапс', en: 'Rapeseed' },
    photo: rapeseed,
    photoAlt: { ru: 'Спелые стручки рапса перед уборкой', en: 'Ripe rapeseed pods before harvest' },
  },
  {
    id: 'flax',
    group: 'oil',
    name: { ru: 'Лён масличный', en: 'Oilseed flax' },
    photo: flax,
    photoAlt: { ru: 'Семена льна', en: 'Flaxseed' },
  },
  {
    id: 'safflower',
    group: 'oil',
    name: { ru: 'Сафлор', en: 'Safflower' },
    photo: safflower,
    photoAlt: { ru: 'Цветок сафлора', en: 'Safflower bloom' },
  },
  {
    id: 'camelina',
    group: 'oil',
    name: { ru: 'Рыжик', en: 'Camelina' },
    photo: camelina,
    photoAlt: { ru: 'Спелые стручки рыжика', en: 'Ripe camelina pods' },
  },
  {
    id: 'meal',
    group: 'extra',
    name: { ru: 'Шрот', en: 'Oilseed meal' },
    photo: meal,
    photoAlt: { ru: 'Светлая кормовая крупка', en: 'Light feed granules' },
  },
  {
    id: 'feed-mix',
    group: 'extra',
    name: { ru: 'Кормовые зерновые смеси', en: 'Feed grain mixes' },
    photo: feedmix,
    photoAlt: { ru: 'Смесь зерна и семян', en: 'Mixed grains and seeds' },
  },
  {
    id: 'processed',
    group: 'extra',
    name: { ru: 'Продукты переработки', en: 'Processed products' },
    note: { ru: 'сельскохозяйственных культур — по согласованию', en: 'from agricultural crops, by agreement' },
    photo: processed,
    photoAlt: { ru: 'Гранулы кормового продукта в ладонях', en: 'Feed pellets in cupped hands' },
  },
];
