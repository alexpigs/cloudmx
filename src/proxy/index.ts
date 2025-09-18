/**
 * 代理服务模块入口
 * 
 * 统一导出代理服务相关的类型、API、Hooks等
 * @version 1.0
 * @date 2024-12-17
 */

// ===================== 类型定义 =====================
export type {
  // 基础数据模型
  ProxyLocation,
  ProxyCity,
  ProxyCategory,
  ProxyType,
  ProxyPlan,
  
  // 配置和计算模型
  PriceConfig,
  PriceResult,
  RecommendationConfig,
  RecommendationResult,
  
  // API响应模型
  ShopDataResponse,
  PriceCalculationRequest,
  PriceCalculationResponse,
  ApiResponse,
  ApiError,
  ShopDataQueryParams,
  
  // 状态管理模型
  ProxyPurchaseState,
  AsyncState,
  UseProxyShopDataState,
  UsePriceCalculationState,
  
  // 工具类型
  PartialPriceConfig
} from './types';

// ===================== API接口 =====================
export {
  ProxyShopAPI,
  getProxyShopData,
  calculatePrice,
  calculateProxyPrice,
  validatePriceConfig,
  createApiError,
  createApiResponse
} from './api';

// ===================== React Hooks =====================
export {
  useProxyShopData,
  usePriceCalculation,
  useProxyDataFilter,
  useProxyRecommendations,
  useProxyPurchaseFlow,
  useLocalStorage,
  useDebounce
} from './hooks';

// ===================== 模拟数据 =====================
export {
  mockProxyLocations,
  mockProxyCategories,
  mockProxyTypes,
  mockProxyPlans,
  mockDefaultConfig,
  generateMockShopData,
  findLocationById,
  findCityById,
  findCategoryById,
  findTypeById,
  findPlanById,
  getPopularLocations,
  getRecommendedCategories,
  getPopularTypes,
  getRecommendedPlans
} from './mock-data';

// ===================== 默认导出 =====================
// 注意：避免在默认导出中直接引用命名导出的对象，以防止循环引用问题
// 使用时请直接导入命名导出：import { ProxyShopAPI } from './proxy'
export default {
  api: {
    // ProxyShopAPI - 请使用命名导出：import { ProxyShopAPI } from './proxy'
    // getProxyShopData - 请使用命名导出：import { getProxyShopData } from './proxy'
    // calculatePrice - 请使用命名导出：import { calculatePrice } from './proxy'
  },
  hooks: {
    // useProxyShopData - 请使用命名导出：import { useProxyShopData } from './proxy'
    // usePriceCalculation - 请使用命名导出：import { usePriceCalculation } from './proxy'
    // useProxyDataFilter - 请使用命名导出：import { useProxyDataFilter } from './proxy'
    // useProxyRecommendations - 请使用命名导出：import { useProxyRecommendations } from './proxy'
    // useProxyPurchaseFlow - 请使用命名导出：import { useProxyPurchaseFlow } from './proxy'
  },
  utils: {
    // useLocalStorage - 请使用命名导出：import { useLocalStorage } from './proxy'
    // useDebounce - 请使用命名导出：import { useDebounce } from './proxy'
    // validatePriceConfig - 请使用命名导出：import { validatePriceConfig } from './proxy'
  }
};
