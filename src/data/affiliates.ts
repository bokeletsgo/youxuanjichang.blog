/**
 * 统一商业推广（AFF）链接配置文件（第四阶段已接入）
 *
 * - affUrl 为用户提供的各品牌注册推广链接，必须逐字符保持原样，禁止修改参数、邀请码、编码格式。
 * - officialUrl：用户本轮仅提供推广链接，未提供独立官网链接，故保持 null，不得擅自填写。
 * - 全站所有推广按钮统一指向 /go/[slug]/，由 Cloudflare Pages Function（functions/go/[[path]].ts）
 *   读取本文件并返回服务端 HTTP 302 跳转；搜索引擎与普通访客规则完全一致。
 */
export interface AffiliateConfig {
  slug: string;
  officialUrl: string | null;
  affUrl: string | null;
  status: 'pending' | 'active';
}

export const AFFILIATE_LINKS: Record<string, AffiliateConfig> = {
  'flyv': {
    slug: 'flyv',
    // 1。飞V (FlyV)
    officialUrl: null,
    affUrl: 'https://cola.flyvaff.com/#/register/?code=ZUwI0gXX',
    status: 'active',
  },
  'twilight-network': {
    slug: 'twilight-network',
    // 2。暮光网络  (TwiLightNetwork)
    officialUrl: null,
    affUrl: 'https://varnexa.twilightaff.com/#/register/?code=1eGqV85O',
    status: 'active',
  },
  'flycat': {
    slug: 'flycat',
    // 3。飞猫云 (FlyCat)
    officialUrl: null,
    affUrl: 'https://flycat1.flycatvipaff.cc/#/register/?code=UUcH5yh9',
    status: 'active',
  },
  'breezenet': {
    slug: 'breezenet',
    // 4。微风网络 (BreezenetNetwork)
    officialUrl: null,
    affUrl: 'https://edp01.breezenetaff.com/#/register/?code=bSnymFll',
    status: 'active',
  },
  'dalaoyun': {
    slug: 'dalaoyun',
    // 5。大佬云 (DalaoYun)
    officialUrl: null,
    affUrl: 'https://a01vipaff.dalaoyunaff.com/#/register/?code=4hRU02Tt',
    status: 'active',
  },
  'wavenet': {
    slug: 'wavenet',
    // 6。浪网 (WaveNet)
    officialUrl: null,
    affUrl: 'https://varnexa.wavenetaff.com/#/register/?code=pcFhy7Lb',
    status: 'active',
  },
  'invisible': {
    slug: 'invisible',
    // 7。隐形人 (Invisible)
    officialUrl: null,
    affUrl: 'https://varnexa.invisibleaff.com/#/register/?code=8jyAXfu3',
    status: 'active',
  },
  'lingdongyun': {
    slug: 'lingdongyun',
    // 8。灵动云 (LingdongYun)
    officialUrl: null,
    affUrl: 'https://varnexa.lingdongaff.com/#/register/?code=TIMwZeIR',
    status: 'active',
  },
  'laddercloud': {
    slug: 'laddercloud',
    // 9。梯子云 (LadderCloud)
    officialUrl: null,
    affUrl: 'https://varnexa.ladderaff.com/#/register/?code=3vf6NG2u',
    status: 'active',
  },
  'firefly': {
    slug: 'firefly',
    // 10。萤火虫（Firefly）
    officialUrl: null,
    affUrl: 'https://vip02.fireflyaff.com/#/register/?code=mcYQUZxG',
    status: 'active',
  },
  'worryfree': {
    slug: 'worryfree',
    // 11。无忧链接 (WorryFree)
    officialUrl: null,
    affUrl: 'https://wep01.worryfreeaff.com/#/register/?code=ydtFVWqU',
    status: 'active',
  },
  'civetcat': {
    slug: 'civetcat',
    // 12。灵猫 (CivetCat)
    officialUrl: null,
    affUrl: 'https://vip02.civetaff.com/#/register/?code=2Ai6V6Ub',
    status: 'active',
  },
  'kuajie': {
    slug: 'kuajie',
    // 13。跨界 (Kuajie)
    officialUrl: null,
    affUrl: 'https://vip02.kuajieaff.com/#/register/?code=HRzqSLrR',
    status: 'active',
  },
  'flashleap': {
    slug: 'flashleap',
    // 14。闪跃 (FlashLeap)
    officialUrl: null,
    affUrl: 'https://vip02.flashleapaff.com/#/register/?code=hCwClNUi',
    status: 'active',
  },
  'sogocloud': {
    slug: 'sogocloud',
    // 15。Sogo云 (SogoCloud)
    officialUrl: null,
    affUrl: 'https://wzjc.sogoyunaff.cc/#/register/?code=JvxcPy2A',
    status: 'active',
  },
  'u1s1': {
    slug: 'u1s1',
    // 16。U1S1（有一说一）
    officialUrl: null,
    affUrl: 'https://pkdj7.vipaff.cc/#/register/?code=T1UVuVDP',
    status: 'active',
  },
  'v2cloud': {
    slug: 'v2cloud',
    // 17。唯兔云（V2Cloud）
    officialUrl: null,
    affUrl: 'https://fast.v2yunvipaff.com/#/register/?code=bGS5G7xn',
    status: 'active',
  },
  'globalcloud': {
    slug: 'globalcloud',
    // 18。全球云 (GlobalCloud)
    officialUrl: null,
    affUrl: 'https://sswdh.gcvipaff.com/#/register/?code=iZl9XAe2',
    status: 'active',
  },
  'shenxing': {
    slug: 'shenxing',
    // 19。神行加速 (ShenXing)
    officialUrl: null,
    affUrl: 'https://colasaiko15.shenxingaff.com/#/register/?code=Puzfv3vX',
    status: 'active',
  },
  'kuaili': {
    slug: 'kuaili',
    // 20。快狸 (KuaiLi)
    officialUrl: null,
    affUrl: 'https://work.kuailicloud.cc/#/register/?code=9RhZkrkV',
    status: 'active',
  },
  'stardream': {
    slug: 'stardream',
    // 21。星岛梦 (StarDream)
    officialUrl: null,
    affUrl: 'https://vip05.xdmaffvip.com/#/register/?code=1qBePxW1',
    status: 'active',
  },
  'lightspeed': {
    slug: 'lightspeed',
    // 22。光速云 (LightSpeed)
    officialUrl: null,
    affUrl: 'https://mdlky.gsyaff.com/#/register/?code=GKfXFvJh',
    status: 'active',
  },
  'jiliancloud': {
    slug: 'jiliancloud',
    // 23。极连云 (JilianCloud)
    officialUrl: null,
    affUrl: 'https://kdjhao.jlyvipaff.com/#/register/?code=KJVwuEi4',
    status: 'active',
  },
  'guangnian': {
    slug: 'guangnian',
    // 24。光年梯 (GuangNian)
    officialUrl: null,
    affUrl: 'https://ggmq.gntaff.com/#/register/?code=k0rrn5UQ',
    status: 'active',
  },
  'yuzhou': {
    slug: 'yuzhou',
    // 25。宇宙云 (YuZhou)
    officialUrl: null,
    affUrl: 'https://wzjc.yuzoucloud.cc/#/register/?code=204ZUc9t',
    status: 'active',
  },
  '2mao': {
    slug: '2mao',
    // 26。二猫云 (2Mao)
    officialUrl: null,
    affUrl: 'https://waaa.2maoyunaff.cc/#/register/?code=c842udvC',
    status: 'active',
  },
  '1fly': {
    slug: '1fly',
    // 27。一翻云 (1Fly)
    officialUrl: null,
    affUrl: 'https://wzjc.1flyunaff.cc/#/register/?code=e61goYLt',
    status: 'active',
  },
  'edgenova': {
    slug: 'edgenova',
    // 28。边缘节点 （EdgeNova)
    officialUrl: null,
    affUrl: 'https://work.edgenovaaff.cc/#/register/?code=etUBOp4S',
    status: 'active',
  },
  'kosing': {
    slug: 'kosing',
    // 29。可信云 （KoSing）
    officialUrl: null,
    affUrl: 'https://work.kosingaff.com/#/register/?code=PY3isazT',
    status: 'active',
  },
  'sujie': {
    slug: 'sujie',
    // 30。速界 （SuJie）
    officialUrl: null,
    affUrl: 'https://work.speedworldaff.cc/#/register/?code=q1enwrOd',
    status: 'active',
  },
};

export function getAffiliateTarget(slug: string): string | null {
  if (!Object.prototype.hasOwnProperty.call(AFFILIATE_LINKS, slug)) return null;
  const item = AFFILIATE_LINKS[slug];
  if (!item || item.status !== 'active') return null;
  return item.affUrl || item.officialUrl || null;
}
