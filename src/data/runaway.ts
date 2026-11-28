export interface RunawayItem {
  name: string;
  date?: string;
  status: 'confirmed' | 'warning' | 'high_warning';
  statusLabel: string;
  note?: string;
}

export interface RunawayGroup {
  id: string;
  title: string;
  subtitle: string;
  items: RunawayItem[];
}

export const RUNAWAY_GROUPS: RunawayGroup[] = [
  {
    id: 'oct-2026-new',
    title: '10 月新标记高风险预警',
    subtitle: '近期社区集中反馈异常并被标记为高跑路预警的机场名单',
    items: [
      { name: '飞云（不是飞V）', status: 'high_warning', statusLabel: '⚠️ 高跑路预警', note: '注意区分名称，非本站推荐的飞V（FlyV）' },
      { name: '蜜雪冰城', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: '滕王阁机场', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: '上帝世界机场', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
    ],
  },
  {
    id: '2026-confirmed',
    title: '2026 年已确认跑路名单',
    subtitle: '已确认停止运营、失联或跑路的机场记录',
    items: [
      { name: 'Viking Links', date: '11.11', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'EZYUN', date: '10.31', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Element 元素', date: '07.08', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'MilkCat 奶猫', date: '04.13', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: '万城网络 V-City', date: '04.11', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Netsyo', date: '04.05', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: '流量光机场', date: '03.23', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'DlerCloud 墙洞', date: '02.05', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
    ],
  },
  {
    id: '2026-warning',
    title: '2026 年高跑路预警名单',
    subtitle: '存在失联、维护停滞或较高风险信号，建议谨慎续费或做好备用切换',
    items: [
      { name: 'SakuraCat 樱花猫', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: 'RenzheCloud 忍者云', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: 'KyCloud', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: 'CATNET', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: 'oixCloud（新墙洞）', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: 'XFLTD 养鸡场', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
      { name: '泡芙云', status: 'high_warning', statusLabel: '⚠️ 高跑路预警' },
    ],
  },
  {
    id: '2025-confirmed',
    title: '2025 年已确认跑路名单',
    subtitle: '2025 年期间已确认停止运营或跑路的机场归档记录',
    items: [
      { name: 'Linkeless', date: '12.12', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: '600ML矿泉水', date: '11.07', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'NiceCloud 耐思云', date: '11.07', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'SAC Cloud', date: '10.23', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'JumpLink', date: '10.02', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: '忽悠云', date: '08.17', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: '倾城极速', date: '08.04', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'AiFun 爱翻机场', date: '07.17', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Moku 木酷云', date: '06.26', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'NUTS', date: '05.27', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Swift Network', date: '03.24', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Udo 优度机场', date: '02.04', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'Academic City Airport', date: '01.14', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
      { name: 'EFCloud', date: '01.09', status: 'confirmed', statusLabel: '❌ 已确认跑路' },
    ],
  },
  {
    id: '2025-warning',
    title: '2025 年跑路预警名单',
    subtitle: '2025 年期间被标记为跑路预警的机场记录',
    items: [
      { name: '快帆云', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: 'FCCloud', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: 'spcloud', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: 'ACA', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: '苏打云', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: '良心机场', status: 'warning', statusLabel: '⚠️ 跑路预警' },
      { name: 'ViRay', status: 'warning', statusLabel: '⚠️ 跑路预警' },
    ],
  },
];
