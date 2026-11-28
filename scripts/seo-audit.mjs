import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://youxuanjichang.blog';

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

function fileToRoute(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

const htmlFiles = walkHtml(DIST_DIR);
const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml');
const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const sitemapSet = new Set(sitemapUrls);

const routeSet = new Set(htmlFiles.map(fileToRoute));
const titles = new Map();
const descriptions = new Map();
const inboundCounts = new Map();
for (const r of routeSet) inboundCounts.set(r, 0);

const errors = [];
const warnings = [];
const pageReports = [];
let goLinkCount = 0;

// 读取 AFF 配置（Node 24 原生支持直接导入 .ts）
const { AFFILIATE_LINKS: affiliates } = await import(pathToFileURL(path.resolve('src/data/affiliates.ts')).href);
for (const [slug, a] of Object.entries(affiliates)) {
  if (a.slug !== slug) errors.push(`affiliates.ts slug 键值不一致: ${slug}`);
  if (a.status !== 'active' || !/^https:\/\/[^\s]+#\/register\/\?code=[A-Za-z0-9]+$/.test(a.affUrl || '')) {
    errors.push(`affiliates.ts 条目异常: ${slug}`);
  }
}
if (Object.keys(affiliates).length !== 30) errors.push(`affiliates.ts 条目数异常: ${Object.keys(affiliates).length}`);
if (!fs.existsSync(path.resolve('functions', 'go', '[[path]].ts'))) errors.push('缺少 functions/go/[[path]].ts（/go/ 302 跳转函数）');
if (fs.existsSync(path.join(DIST_DIR, 'go'))) errors.push('dist/go 静态目录不应存在（跳转由 Function 提供，避免静态页覆盖 302）');

const FORBIDDEN_PUBLIC_LABELS = ['资料不足', '待补充', '数据冲突', '现价待核实'];
const PLACEHOLDER_PATTERNS = [/\{\{[^}]+\}\}/, /\bTODO\b/, /\bTBD\b/, />undefined</, />NaN</, /&amp;amp;/, /&amp;lt;/];

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  const html = fs.readFileSync(file, 'utf8');
  const isGo = route.startsWith('/go/');
  const is404 = route === '/404.html' || route === '/404/';
  const isIndexable = !isGo && !is404;

  // 1. UTF-8, mojibake, entity leaks, placeholders
  if (!/<meta\s+charset=["']utf-8["']/i.test(html)) {
    errors.push(`[${route}] 缺少 UTF-8 charset 声明`);
  }
  if (html.includes('\uFFFD')) {
    errors.push(`[${route}] 检测到乱码字符 (U+FFFD)`);
  }
  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.test(html)) {
      errors.push(`[${route}] 检测到模板占位符或 HTML 实体泄漏: ${pat}`);
    }
  }

  // 2. Title & Description & OG/Twitter sync
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i);
  const ogTitleMatch = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i);
  const twTitleMatch = html.match(/<meta\s+name=["']twitter:title["']\s+content=["'](.*?)["']/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  const desc = descMatch ? descMatch[1].trim() : '';
  const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : '';
  const twTitle = twTitleMatch ? twTitleMatch[1].trim() : '';

  if (!title) errors.push(`[${route}] 缺少 <title>`);
  if (!desc) errors.push(`[${route}] 缺少 meta description`);
  if (title !== ogTitle || title !== twTitle) {
    errors.push(`[${route}] og:title 或 twitter:title 与 <title> 不一致`);
  }

  if (isIndexable) {
    if (titles.has(title)) errors.push(`[${route}] Title 与 ${titles.get(title)} 重复: ${title}`);
    else titles.set(title, route);

    if (descriptions.has(desc)) errors.push(`[${route}] Description 与 ${descriptions.get(desc)} 重复`);
    else descriptions.set(desc, route);
  }

  // 3. H1 count
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (isIndexable && h1Matches.length !== 1) {
    errors.push(`[${route}] H1 数量异常: ${h1Matches.length}`);
  }

  // 4. Canonical & Robots & Sitemap
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["'](.*?)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : '';
  const expectedCanonical = `${SITE_ORIGIN}${route}`;
  if (isIndexable && canonical !== expectedCanonical) {
    errors.push(`[${route}] Canonical 不一致: 实际=${canonical}, 期望=${expectedCanonical}`);
  }

  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["'](.*?)["']/i);
  const robots = robotsMatch ? robotsMatch[1] : '';
  if (isGo && !robots.includes('noindex')) {
    errors.push(`[${route}] /go/ 跳转页未设置 noindex`);
  }
  if (isGo && sitemapSet.has(expectedCanonical)) {
    errors.push(`[${route}] /go/ 跳转页被错误纳入 Sitemap`);
  }
  if (isIndexable && !sitemapSet.has(expectedCanonical)) {
    errors.push(`[${route}] 可索引页面未出现在 Sitemap 中`);
  }

  // 5. Forbidden public labels check
  if (isIndexable) {
    for (const label of FORBIDDEN_PUBLIC_LABELS) {
      if (html.includes(label)) {
        errors.push(`[${route}] 公开页面包含禁止出现的标签文案: "${label}"`);
      }
    }
  }

  // 6. Internal links & local #anchor check
  const idSet = new Set([...html.matchAll(/\sid=["']([^"']+)["']/gi)].map((m) => m[1]));
  const hashLinks = [...html.matchAll(/href=["']#([^"']+)["']/gi)].map((m) => m[1]);
  for (const h of hashLinks) {
    if (!idSet.has(h)) {
      errors.push(`[${route}] 无效页内锚点: #${h}`);
    }
  }

  const hrefMatches = [...html.matchAll(/href=["'](\/[^"'#?]*)["']/g)].map((m) => m[1]);
  for (const href of hrefMatches) {
    if (href === '/favicon.svg' || href === '/rss.xml' || href === '/og-default.svg' || href.startsWith('/_astro/')) continue;
    if (href.startsWith('/go/')) continue; // /go/ 由 Cloudflare Pages Function 处理，下方单独校验
    const normalized = href.endsWith('/') ? href : `${href}/`;
    if (!routeSet.has(normalized) && !routeSet.has(href)) {
      errors.push(`[${route}] 死链检测: ${href}`);
    } else if (isIndexable && inboundCounts.has(normalized)) {
      inboundCounts.set(normalized, (inboundCounts.get(normalized) || 0) + 1);
    }
  }

  // 6b. 推广按钮校验：/go/[slug]/ 链接必须带 target=_blank 与完整 rel，且 slug 必须存在于 affiliates.ts
  for (const m of html.matchAll(/<a\s[^>]*href=["'](\/go\/[^"']*)["'][^>]*>/g)) {
    const tag = m[0];
    const goHref = m[1];
    const slugMatch = goHref.match(/^\/go\/([^/]+)\/$/);
    goLinkCount++;
    if (!slugMatch || !affiliates[slugMatch[1]]) errors.push(`[${route}] 推广链接 slug 无效: ${goHref}`);
    if (!/target=["']_blank["']/.test(tag)) errors.push(`[${route}] 推广按钮缺少 target="_blank": ${goHref}`);
    const rel = (tag.match(/rel=["']([^"']*)["']/) || [])[1] || '';
    for (const token of ['nofollow', 'sponsored', 'noopener', 'noreferrer']) {
      if (!rel.split(/\s+/).includes(token)) errors.push(`[${route}] 推广按钮 rel 缺少 ${token}: ${goHref}`);
    }
  }
  // 6c. 隐藏推广：HTML 源码中不得直接暴露任何 AFF 原始链接
  for (const a of Object.values(affiliates)) {
    if (a.affUrl && html.includes(a.affUrl.split('/#/')[0].replace(/^https:\/\//, ''))) {
      errors.push(`[${route}] HTML 源码泄漏 AFF 原始域名: ${a.slug}`);
    }
  }

  if (isIndexable) {
    pageReports.push({ route, titleLen: title.length, descLen: desc.length, h1Count: h1Matches.length, canonical });
  }
}

// 7. Orphan page check
for (const p of pageReports) {
  if (p.route !== '/' && (inboundCounts.get(p.route) || 0) === 0) {
    warnings.push(`[${p.route}] 疑似孤立页面（站内入链为 0）`);
  }
}

// 8. Check essential static files
for (const reqFile of ['robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'rss.xml', '_redirects', '_headers', 'youxuanjichang2026indexnowkey8842.txt']) {
  if (!fs.existsSync(path.join(DIST_DIR, reqFile))) {
    errors.push(`缺少关键上线文件: dist/${reqFile}`);
  }
}

// 9. /go/ 不得进入 Sitemap / RSS，robots 与 _headers 必须屏蔽
const rssXml = fs.existsSync(path.join(DIST_DIR, 'rss.xml')) ? fs.readFileSync(path.join(DIST_DIR, 'rss.xml'), 'utf8') : '';
if (sitemapXml.includes('/go/') || sitemapXml.includes('/404')) errors.push('Sitemap 含 /go/ 或 404');
if (rssXml.includes('/go/')) errors.push('RSS 含 /go/');
const robotsTxt = fs.existsSync(path.join(DIST_DIR, 'robots.txt')) ? fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8') : '';
if (!/Disallow:\s*\/go\//.test(robotsTxt)) errors.push('robots.txt 未屏蔽 /go/');
const headersTxt = fs.existsSync(path.join(DIST_DIR, '_headers')) ? fs.readFileSync(path.join(DIST_DIR, '_headers'), 'utf8') : '';
if (!/\/go\/\*[\s\S]*X-Robots-Tag:\s*noindex, nofollow/.test(headersTxt)) errors.push('_headers 缺少 /go/* X-Robots-Tag');
console.log(`推广按钮 /go/ 链接总数: ${goLinkCount}`);

console.log('=== 优选机场（youxuanjichang.blog）生产构建 HTML SEO 审计结果 ===');
console.log(`总 HTML 文件数: ${htmlFiles.length}`);
console.log(`可索引内容页数: ${pageReports.length}`);
console.log(`Sitemap 收录 URL 数: ${sitemapUrls.length}`);
console.log(`错误数: ${errors.length}`);
console.log(`警告数: ${warnings.length}`);

if (errors.length > 0) {
  console.error('\n[ERRORS]');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}
if (warnings.length > 0) {
  console.warn('\n[WARNINGS]');
  for (const w of warnings) console.warn('  -', w);
}
console.log('\n所有技术 SEO、Canonical、Sitemap 排除规则、UTF-8、实体/占位符、锚点、死链与公开文案检查全部通过！');
