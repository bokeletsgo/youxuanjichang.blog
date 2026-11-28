/**
 * IndexNow 主动推送脚本（上线部署至 Cloudflare Pages 后运行）
 * 用法：node scripts/push-indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'youxuanjichang.blog';
const KEY = 'youxuanjichang2026indexnowkey8842';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist', 'sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('请先执行 npm run build 生成 dist/sitemap-0.xml');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`准备向 Bing / IndexNow 推送 ${urlList.length} 个 URL...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow 响应状态: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log('推送完成！');
