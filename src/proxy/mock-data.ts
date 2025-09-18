/**
 * 代理服务模拟数据
 * 
 * 提供完整的测试数据，支持商店展示和价格计算
 * @version 1.0
 * @date 2024-12-17
 */

import { 
  ProxyLocation, 
  ProxyCategory, 
  ProxyType, 
  ProxyPlan,
  ShopDataResponse,
  PriceConfig
} from './types';

// ===================== 模拟数据 =====================

/**
 * 代理位置数据
 */
export const mockProxyLocations: ProxyLocation[] = [
  {
    id: 'us',
    country: '美国',
    countryCode: 'US',
    flag: '🇺🇸',
    popular: true,
    sortOrder: 1,
    cities: [
      { id: 'us-ny', name: '纽约', locationId: 'us', available: 1200, sortOrder: 1, latency: 45 },
      { id: 'us-ca', name: '洛杉矶', locationId: 'us', available: 800, sortOrder: 2, latency: 38 },
      { id: 'us-tx', name: '达拉斯', locationId: 'us', available: 600, sortOrder: 3, latency: 52 },
      { id: 'us-fl', name: '迈阿密', locationId: 'us', available: 400, sortOrder: 4, latency: 48 },
      { id: 'us-wa', name: '西雅图', locationId: 'us', available: 350, sortOrder: 5, latency: 42 }
    ]
  },
  {
    id: 'jp',
    country: '日本',
    countryCode: 'JP',
    flag: '🇯🇵',
    popular: true,
    sortOrder: 2,
    cities: [
      { id: 'jp-tk', name: '东京', locationId: 'jp', available: 900, sortOrder: 1, latency: 25 },
      { id: 'jp-os', name: '大阪', locationId: 'jp', available: 500, sortOrder: 2, latency: 28 },
      { id: 'jp-ng', name: '名古屋', locationId: 'jp', available: 300, sortOrder: 3, latency: 32 }
    ]
  },
  {
    id: 'sg',
    country: '新加坡',
    countryCode: 'SG',
    flag: '🇸🇬',
    popular: true,
    sortOrder: 3,
    cities: [
      { id: 'sg-sg', name: '新加坡', locationId: 'sg', available: 600, sortOrder: 1, latency: 15 }
    ]
  },
  {
    id: 'de',
    country: '德国',
    countryCode: 'DE',
    flag: '🇩🇪',
    sortOrder: 4,
    cities: [
      { id: 'de-fr', name: '法兰克福', locationId: 'de', available: 450, sortOrder: 1, latency: 85 },
      { id: 'de-be', name: '柏林', locationId: 'de', available: 300, sortOrder: 2, latency: 92 }
    ]
  },
  {
    id: 'uk',
    country: '英国',
    countryCode: 'GB',
    flag: '🇬🇧',
    sortOrder: 5,
    cities: [
      { id: 'uk-lo', name: '伦敦', locationId: 'uk', available: 700, sortOrder: 1, latency: 95 },
      { id: 'uk-ma', name: '曼彻斯特', locationId: 'uk', available: 200, sortOrder: 2, latency: 98 }
    ]
  },
  {
    id: 'kr',
    country: '韩国',
    countryCode: 'KR',
    flag: '🇰🇷',
    sortOrder: 6,
    cities: [
      { id: 'kr-se', name: '首尔', locationId: 'kr', available: 550, sortOrder: 1, latency: 35 },
      { id: 'kr-bu', name: '釜山', locationId: 'kr', available: 250, sortOrder: 2, latency: 38 }
    ]
  },
  {
    id: 'hk',
    country: '香港',
    countryCode: 'HK',
    flag: '🇭🇰',
    popular: true,
    sortOrder: 7,
    cities: [
      { id: 'hk-hk', name: '香港', locationId: 'hk', available: 800, sortOrder: 1, latency: 12 }
    ]
  }
];

/**
 * 代理类别数据
 */
export const mockProxyCategories: ProxyCategory[] = [
  {
    id: 'datacenter',
    name: '数据中心',
    description: '高速稳定，适合大规模业务',
    icon: 'server',
    multiplier: 1,
    recommended: true,
    useCases: ['网页爬虫', 'API调用', '批量任务', '数据采集'],
    sortOrder: 1
  },
  {
    id: 'residential',
    name: '家庭网络',
    description: '真实IP，适合社交媒体',
    icon: 'home',
    multiplier: 3,
    useCases: ['社交媒体', '电商账号', '广告验证', '内容解锁'],
    sortOrder: 2
  },
  {
    id: 'mobile',
    name: '移动网络',
    description: '移动IP，最佳匿名性',
    icon: 'smartphone',
    multiplier: 5,
    useCases: ['移动应用', '游戏代理', '高匿需求', '特殊业务'],
    sortOrder: 3
  }
];

/**
 * 代理类型数据
 */
export const mockProxyTypes: ProxyType[] = [
  {
    id: 'http',
    name: 'HTTP/HTTPS',
    description: '适用于网页浏览和API调用',
    basePrice: 5,
    features: ['支持HTTP/HTTPS协议', '高并发支持', '适合爬虫业务', '简单易用'],
    icon: 'globe',
    popular: true,
    protocols: ['HTTP', 'HTTPS'],
    sortOrder: 1
  },
  {
    id: 'socks5',
    name: 'SOCKS5',
    description: '通用代理协议，支持所有应用',
    basePrice: 8,
    features: ['支持所有TCP/UDP流量', '完全透明代理', '游戏和软件支持', '广泛兼容'],
    icon: 'shield',
    protocols: ['SOCKS5', 'TCP', 'UDP'],
    sortOrder: 2
  },
  {
    id: 'vmess',
    name: 'VMess',
    description: '加密传输，更安全的选择',
    basePrice: 12,
    features: ['VMess协议加密', '抗检测能力强', '适合敏感业务', '高级安全'],
    icon: 'zap',
    protocols: ['VMess', 'TCP+TLS', 'WebSocket'],
    sortOrder: 3
  },
  {
    id: 'shadowsocks',
    name: 'Shadowsocks',
    description: '轻量级加密代理，速度快',
    basePrice: 10,
    features: ['轻量级协议', '高性能加密', '移动端友好', '低延迟'],
    icon: 'wifi',
    protocols: ['Shadowsocks', 'AEAD', 'Chacha20-Poly1305'],
    sortOrder: 4
  }
];

/**
 * 代理套餐数据
 */
export const mockProxyPlans: ProxyPlan[] = [
  {
    id: 'duration-1d',
    name: '1天套餐',
    description: '短期测试，快速体验',
    type: 'duration',
    duration: 1,
    priceMultiplier: 1,
    sortOrder: 1
  },
  {
    id: 'duration-7d',
    name: '1周套餐',
    description: '短期项目，灵活使用',
    type: 'duration',
    duration: 7,
    priceMultiplier: 6,
    discount: {
      percentage: 14,
      label: '相比按天购买节省14%'
    },
    sortOrder: 2
  },
  {
    id: 'duration-30d',
    name: '1个月套餐',
    description: '长期使用，性价比高',
    type: 'duration',
    duration: 30,
    priceMultiplier: 20,
    recommended: true,
    discount: {
      percentage: 33,
      label: '相比按天购买节省33%'
    },
    sortOrder: 3
  },
  {
    id: 'traffic-1gb',
    name: '1GB流量',
    description: '按需使用，精确计费',
    type: 'traffic',
    trafficLimit: 1,
    priceMultiplier: 2,
    sortOrder: 4
  },
  {
    id: 'traffic-5gb',
    name: '5GB流量',
    description: '中等用量，适中价格',
    type: 'traffic',
    trafficLimit: 5,
    priceMultiplier: 8,
    discount: {
      percentage: 20,
      label: '相比1GB单价节省20%'
    },
    sortOrder: 5
  },
  {
    id: 'traffic-20gb',
    name: '20GB流量',
    description: '大流量需求，超值优惠',
    type: 'traffic',
    trafficLimit: 20,
    priceMultiplier: 25,
    discount: {
      percentage: 38,
      label: '相比1GB单价节省38%'
    },
    sortOrder: 6
  },
  {
    id: 'hybrid-7d-10gb',
    name: '1周+10GB',
    description: '时长+流量双重保障',
    type: 'hybrid',
    duration: 7,
    trafficLimit: 10,
    priceMultiplier: 12,
    recommended: true,
    sortOrder: 7
  },
  {
    id: 'hybrid-30d-50gb',
    name: '1个月+50GB',
    description: '长期大流量，企业首选',
    type: 'hybrid',
    duration: 30,
    trafficLimit: 50,
    priceMultiplier: 35,
    discount: {
      percentage: 30,
      label: '企业用户专享优惠'
    },
    sortOrder: 8
  }
];

/**
 * 默认价格配置
 */
export const mockDefaultConfig: PriceConfig = {
  locationId: 'us',
  cityId: 'us-ny',
  categoryId: 'datacenter',
  typeId: 'http',
  planId: 'duration-30d',
  quantity: 10
};

// ===================== 模拟API响应 =====================

/**
 * 生成完整的商店数据响应
 */
export function generateMockShopData(): ShopDataResponse {
  return {
    locations: mockProxyLocations,
    categories: mockProxyCategories,
    types: mockProxyTypes,
    plans: mockProxyPlans,
    defaultConfig: mockDefaultConfig,
    timestamp: Date.now(),
    version: '1.0.0'
  };
}

/**
 * 模拟网络延迟
 */
export function simulateNetworkDelay(ms: number = 500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 模拟随机错误（用于测试错误处理）
 */
export function simulateRandomError(probability: number = 0.1): void {
  if (Math.random() < probability) {
    throw new Error('模拟网络错误：请求失败');
  }
}

// ===================== 数据查找辅助函数 =====================

/**
 * 根据ID查找位置
 */
export function findLocationById(id: string): ProxyLocation | undefined {
  return mockProxyLocations.find(loc => loc.id === id);
}

/**
 * 根据ID查找城市
 */
export function findCityById(id: string): { location: ProxyLocation; city: any } | undefined {
  for (const location of mockProxyLocations) {
    const city = location.cities.find(city => city.id === id);
    if (city) {
      return { location, city };
    }
  }
  return undefined;
}

/**
 * 根据ID查找类别
 */
export function findCategoryById(id: string): ProxyCategory | undefined {
  return mockProxyCategories.find(cat => cat.id === id);
}

/**
 * 根据ID查找类型
 */
export function findTypeById(id: string): ProxyType | undefined {
  return mockProxyTypes.find(type => type.id === id);
}

/**
 * 根据ID查找套餐
 */
export function findPlanById(id: string): ProxyPlan | undefined {
  return mockProxyPlans.find(plan => plan.id === id);
}

/**
 * 获取热门位置
 */
export function getPopularLocations(): ProxyLocation[] {
  return mockProxyLocations.filter(loc => loc.popular);
}

/**
 * 获取推荐类别
 */
export function getRecommendedCategories(): ProxyCategory[] {
  return mockProxyCategories.filter(cat => cat.recommended);
}

/**
 * 获取热门类型
 */
export function getPopularTypes(): ProxyType[] {
  return mockProxyTypes.filter(type => type.popular);
}

/**
 * 获取推荐套餐
 */
export function getRecommendedPlans(): ProxyPlan[] {
  return mockProxyPlans.filter(plan => plan.recommended);
}
