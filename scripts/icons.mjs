// PNG-иконки сайта из public/favicon.svg. Запуск: node scripts/icons.mjs
import sharp from 'sharp';
const svg = 'public/favicon.svg';
await sharp(svg, { density: 600 }).resize(32, 32).png().toFile('public/favicon-32.png');
// apple-touch-icon — без скругления: iOS скругляет сам
const flat = Buffer.from((await import('node:fs')).readFileSync(svg, 'utf8').replace('rx="10"', 'rx="0"'));
await sharp(flat, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('ok icons');
