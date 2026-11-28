import { AFFILIATE_LINKS } from '../../src/data/affiliates';

/**
 * /go/[slug]/ 商业推广跳转（Cloudflare Pages Function）
 * - 服务端 HTTP 302，无延迟跳转、无中间页面
 * - 对搜索引擎爬虫与普通访客执行完全相同的规则（不读取 User-Agent、不区别对待）
 * - Location 原样输出配置中的链接字符串，不做任何解析、重编码或参数改写
 * - 响应附带 X-Robots-Tag: noindex, nofollow
 */
interface Ctx {
  request: Request;
  params: Record<string, string | string[] | undefined>;
}

const BASE_HEADERS: Record<string, string> = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
};

export const onRequest = async (context: Ctx): Promise<Response> => {
  const method = context.request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { ...BASE_HEADERS, Allow: 'GET, HEAD' } });
  }

  const rawPath = context.params.path;
  const joined = Array.isArray(rawPath) ? rawPath.join('/') : rawPath ?? '';
  const slug = joined.replace(/^\/+|\/+$/g, '');

  if (!slug || slug.includes('/') || !Object.prototype.hasOwnProperty.call(AFFILIATE_LINKS, slug)) {
    return new Response('Not Found', { status: 404, headers: BASE_HEADERS });
  }

  const item = AFFILIATE_LINKS[slug];
  const target = item.status === 'active' ? item.affUrl || item.officialUrl : null;
  if (!target) {
    return new Response('Not Found', { status: 404, headers: BASE_HEADERS });
  }

  return new Response(null, {
    status: 302,
    headers: { ...BASE_HEADERS, Location: target },
  });
};
