/**
 * 代理服务核心数据模型定义
 * 
 * 根据设计文档定义的数据结构，用于代理商店的类型安全
 * @version 1.0
 * @date 2024-12-17
 */

// ===================== 基础数据模型 =====================

/**
 * 代理位置（国家/地区）
 */
export interface ProxyLocation {
  /** 位置唯一标识 */
  id: string;
  /** 国家名称 */
  country: string;
  /** 国家代码 (ISO 3166-1 alpha-2) */
  countryCode: string;
  /** 国旗 emoji 或图标URL */
  flag: string;
  /** 该位置下的城市列表 */
  cities: ProxyCity[];
  /** 是否热门地区 */
  popular?: boolean;
  /** 地区排序权重 */
  sortOrder?: number;
}

/**
 * 代理城市
 */
export interface ProxyCity {
  /** 城市唯一标识 */
  id: string;
  /** 城市名称 */
  name: string;
  /** 所属位置ID */
  locationId: string;
  /** 可用代理数量 */
  available: number;
  /** 城市排序权重 */
  sortOrder?: number;
  /** 延迟信息 (ms) */
  latency?: number;
}

/**
 * 代理类别（网络类型）
 */
export interface ProxyCategory {
  /** 类别唯一标识 */
  id: string;
  /** 类别名称 */
  name: string;
  /** 类别描述 */
  description: string;
  /** 类别图标 */
  icon: string;
  /** 价格倍数 */
  multiplier: number;
  /** 是否推荐 */
  recommended?: boolean;
  /** 适用场景标签 */
  useCases?: string[];
  /** 排序权重 */
  sortOrder?: number;
}

/**
 * 代理协议类型
 */
export interface ProxyType {
  /** 类型唯一标识 */
  id: string;
  /** 类型名称 */
  name: string;
  /** 类型描述 */
  description: string;
  /** 基础价格（每个代理的基础价格） */
  basePrice: number;
  /** 特性列表 */
  features: string[];
  /** 类型图标 */
  icon: string;
  /** 是否热门 */
  popular?: boolean;
  /** 支持的协议 */
  protocols?: string[];
  /** 排序权重 */
  sortOrder?: number;
}

/**
 * 代理套餐（时长/流量）
 */
export interface ProxyPlan {
  /** 套餐唯一标识 */
  id: string;
  /** 套餐名称 */
  name: string;
  /** 套餐描述 */
  description: string;
  /** 套餐类型 */
  type: 'duration' | 'traffic' | 'hybrid';
  /** 时长（天数，-1表示无限制） */
  duration?: number;
  /** 流量限制（GB，-1表示无限制） */
  trafficLimit?: number;
  /** 价格倍数 */
  priceMultiplier: number;
  /** 是否推荐 */
  recommended?: boolean;
  /** 折扣信息 */
  discount?: {
    percentage: number;
    label: string;
  };
  /** 排序权重 */
  sortOrder?: number;
}

// ===================== 配置和计算模型 =====================

/**
 * 价格配置
 */
export interface PriceConfig {
  /** 选中的位置 */
  locationId?: string;
  /** 选中的城市 */
  cityId?: string;
  /** 选中的类别 */
  categoryId: string;
  /** 选中的类型 */
  typeId: string;
  /** 选中的套餐 */
  planId: string;
  /** 购买数量 */
  quantity: number;
}

/**
 * 价格计算结果
 */
export interface PriceResult {
  /** 基础单价 */
  basePrice: number;
  /** 类别倍数 */
  categoryMultiplier: number;
  /** 套餐倍数 */
  planMultiplier: number;
  /** 计算后单价 */
  unitPrice: number;
  /** 小计（数量 × 单价） */
  subtotal: number;
  /** 折扣金额 */
  discount: number;
  /** 最终总价 */
  finalPrice: number;
  /** 价格明细 */
  breakdown: {
    label: string;
    value: number;
    type: 'base' | 'multiplier' | 'discount' | 'total';
  }[];
}

/**
 * 智能推荐配置
 */
export interface RecommendationConfig {
  /** 用户画像 */
  userProfile?: {
    usage: 'light' | 'medium' | 'heavy';
    purpose: 'browsing' | 'business' | 'development' | 'gaming';
    budget: 'low' | 'medium' | 'high';
  };
  /** 历史偏好 */
  preferences?: {
    preferredLocations?: string[];
    preferredCategories?: string[];
    preferredTypes?: string[];
  };
}

/**
 * 推荐结果
 */
export interface RecommendationResult {
  /** 推荐的配置 */
  config: PriceConfig;
  /** 推荐分数 (0-100) */
  score: number;
  /** 推荐理由 */
  reason: string;
  /** 适合的标签 */
  tags: string[];
}

// ===================== API 响应模型 =====================

/**
 * 商店数据聚合响应
 */
export interface ShopDataResponse {
  /** 所有位置数据 */
  locations: ProxyLocation[];
  /** 所有类别数据 */
  categories: ProxyCategory[];
  /** 所有类型数据 */
  types: ProxyType[];
  /** 所有套餐数据 */
  plans: ProxyPlan[];
  /** 默认推荐配置 */
  defaultConfig?: PriceConfig;
  /** 数据时间戳 */
  timestamp: number;
  /** 数据版本 */
  version: string;
}

/**
 * 价格计算请求
 */
export interface PriceCalculationRequest {
  config: PriceConfig;
  /** 是否包含推荐 */
  includeRecommendations?: boolean;
  /** 推荐配置 */
  recommendationConfig?: RecommendationConfig;
}

/**
 * 价格计算响应
 */
export interface PriceCalculationResponse {
  /** 价格结果 */
  result: PriceResult;
  /** 推荐的替代方案 */
  recommendations?: RecommendationResult[];
  /** 计算时间戳 */
  timestamp: number;
}

// ===================== 状态管理模型 =====================

/**
 * 代理购买状态
 */
export interface ProxyPurchaseState {
  /** 选中的位置 */
  selectedLocation?: ProxyLocation;
  /** 选中的城市 */
  selectedCity?: ProxyCity;
  /** 选中的类别 */
  selectedCategory?: ProxyCategory;
  /** 选中的类型 */
  selectedType?: ProxyType;
  /** 选中的套餐 */
  selectedPlan?: ProxyPlan;
  /** 购买数量 */
  quantity: number;
  /** 当前价格结果 */
  priceResult?: PriceResult;
  /** 推荐列表 */
  recommendations?: RecommendationResult[];
  
  // Actions
  setLocation: (location: ProxyLocation) => void;
  setCity: (city: ProxyCity) => void;
  setCategory: (category: ProxyCategory) => void;
  setType: (type: ProxyType) => void;
  setPlan: (plan: ProxyPlan) => void;
  setQuantity: (quantity: number) => void;
  setPriceResult: (result: PriceResult) => void;
  setRecommendations: (recommendations: RecommendationResult[]) => void;
  resetSelection: () => void;
}

// ===================== Hook 状态模型 =====================

/**
 * 异步操作状态
 */
export interface AsyncState<T> {
  /** 数据 */
  data?: T;
  /** 加载状态 */
  loading: boolean;
  /** 错误信息 */
  error?: string | null;
  /** 最后更新时间 */
  lastUpdated?: number;
}

/**
 * 商店数据 Hook 状态
 */
export interface UseProxyShopDataState extends AsyncState<ShopDataResponse> {
  /** 重新获取数据 */
  refetch: () => Promise<void>;
  /** 是否首次加载 */
  isFirstLoad: boolean;
}

/**
 * 价格计算 Hook 状态
 */
export interface UsePriceCalculationState extends AsyncState<PriceCalculationResponse> {
  /** 计算价格 */
  calculate: (config: PriceConfig) => Promise<void>;
  /** 清除结果 */
  clear: () => void;
}

// ===================== 工具类型 =====================

/**
 * 部分价格配置（用于逐步构建）
 */
export type PartialPriceConfig = Partial<PriceConfig>;

/**
 * 商店数据查询参数
 */
export interface ShopDataQueryParams {
  /** 是否包含可用性数据 */
  includeAvailability?: boolean;
  /** 地区过滤 */
  locationFilter?: string[];
  /** 缓存控制 */
  cache?: 'force-cache' | 'no-cache' | 'default';
}

/**
 * API 错误响应
 */
export interface ApiError {
  /** 错误代码 */
  code: string;
  /** 错误消息 */
  message: string;
  /** 详细信息 */
  details?: any;
  /** 时间戳 */
  timestamp: number;
}

/**
 * API 通用响应包装
 */
export interface ApiResponse<T> {
  /** 是否成功 */
  success: boolean;
  /** 响应数据 */
  data?: T;
  /** 错误信息 */
  error?: ApiError;
  /** 元数据 */
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
  };
}
