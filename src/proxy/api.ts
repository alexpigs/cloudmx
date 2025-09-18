/**
 * 代理服务API接口
 * 
 * 提供商店数据获取和价格计算的API服务
 * @version 1.0
 * @date 2024-12-17
 */

import {
  ShopDataResponse,
  PriceConfig,
  PriceResult,
  PriceCalculationRequest,
  PriceCalculationResponse,
  RecommendationResult,
  ApiResponse,
  ApiError,
  ShopDataQueryParams
} from './types';

import {
  generateMockShopData,
  simulateNetworkDelay,
  simulateRandomError,
  findLocationById,
  findCityById,
  findCategoryById,
  findTypeById,
  findPlanById
} from './mock-data';

// ===================== API配置 =====================

const API_CONFIG = {
  baseUrl: '/api/proxy',
  timeout: 10000,
  retryAttempts: 3,
  enableMockMode: true, // 开发环境使用模拟数据
  simulateDelay: 300,   // 模拟网络延迟(ms)
  errorRate: 0.02       // 模拟错误率(2%)
};

// ===================== 工具函数 =====================

/**
 * 创建API错误对象
 */
function createApiError(code: string, message: string, details?: any): ApiError {
  return {
    code,
    message,
    details,
    timestamp: Date.now()
  };
}

/**
 * 包装API响应
 */
function createApiResponse<T>(data?: T, error?: ApiError): ApiResponse<T> {
  return {
    success: !error,
    data,
    error,
    meta: data ? {} : undefined
  };
}

/**
 * 验证价格配置
 */
function validatePriceConfig(config: PriceConfig): string | null {
  if (!config.categoryId) return '请选择代理类别';
  if (!config.typeId) return '请选择代理类型';
  if (!config.planId) return '请选择套餐';
  if (!config.quantity || config.quantity < 1) return '数量必须大于0';
  if (config.quantity > 10000) return '数量不能超过10000';
  
  // 验证ID是否存在
  if (!findCategoryById(config.categoryId)) return '代理类别不存在';
  if (!findTypeById(config.typeId)) return '代理类型不存在';  
  if (!findPlanById(config.planId)) return '套餐不存在';
  
  // 如果指定了位置，验证位置和城市
  if (config.locationId && !findLocationById(config.locationId)) {
    return '位置不存在';
  }
  if (config.cityId && !findCityById(config.cityId)) {
    return '城市不存在';
  }
  
  return null;
}

// ===================== 价格计算逻辑 =====================

/**
 * 计算代理价格
 */
export function calculateProxyPrice(config: PriceConfig): PriceResult {
  // 验证配置
  const validationError = validatePriceConfig(config);
  if (validationError) {
    throw new Error(validationError);
  }

  // 获取基础数据
  const category = findCategoryById(config.categoryId)!;
  const type = findTypeById(config.typeId)!;
  const plan = findPlanById(config.planId)!;

  // 基础价格计算
  const basePrice = type.basePrice;
  const categoryMultiplier = category.multiplier;
  const planMultiplier = plan.priceMultiplier;
  
  // 计算单价
  const unitPrice = basePrice * categoryMultiplier;
  
  // 计算小计（套餐价格）
  const subtotal = unitPrice * planMultiplier * config.quantity;
  
  // 计算折扣
  let discount = 0;
  if (plan.discount) {
    discount = subtotal * (plan.discount.percentage / 100);
  }
  
  // 位置加成（某些位置可能有价格调整）
  let locationMultiplier = 1;
  if (config.locationId) {
    const location = findLocationById(config.locationId);
    // 热门地区可能有价格加成
    if (location?.popular) {
      locationMultiplier = 1.1; // 热门地区加价10%
    }
  }
  
  // 最终价格
  const finalPrice = Math.max(0, (subtotal - discount) * locationMultiplier);
  
  // 构建价格明细
  const breakdown: Array<{
    label: string;
    value: number;
    type: 'base' | 'multiplier' | 'discount' | 'total';
  }> = [
    {
      label: `${type.name} 基础价格`,
      value: basePrice,
      type: 'base' as const
    },
    {
      label: `${category.name} 倍数 (×${categoryMultiplier})`,
      value: categoryMultiplier,
      type: 'multiplier' as const
    },
    {
      label: `${plan.name} 倍数 (×${planMultiplier})`,
      value: planMultiplier,
      type: 'multiplier' as const
    }
  ];
  
  if (locationMultiplier > 1) {
    breakdown.push({
      label: '热门地区加成',
      value: locationMultiplier,
      type: 'multiplier' as const
    });
  }
  
  if (discount > 0) {
    breakdown.push({
      label: plan.discount!.label,
      value: -discount,
      type: 'discount' as 'discount'
    });
  }
  
  breakdown.push({
    label: '最终总价',
    value: finalPrice,
    type: 'total' as 'total'
  });

  return {
    basePrice,
    categoryMultiplier,
    planMultiplier: planMultiplier * locationMultiplier,
    unitPrice,
    subtotal,
    discount,
    finalPrice: Math.round(finalPrice * 100) / 100, // 保留2位小数
    breakdown
  };
}

/**
 * 生成智能推荐
 */
function generateRecommendations(config: PriceConfig): RecommendationResult[] {
  const recommendations: RecommendationResult[] = [];
  
  // 推荐1: 性价比套餐
  const monthlyPlan = findPlanById('duration-30d');
  if (monthlyPlan && config.planId !== 'duration-30d') {
    const altConfig = { ...config, planId: 'duration-30d' };
    recommendations.push({
      config: altConfig,
      score: 90,
      reason: '月套餐性价比更高，比当前选择节省33%',
      tags: ['性价比', '推荐', '节省']
    });
  }
  
  // 推荐2: 数据中心类别（如果当前不是）
  if (config.categoryId !== 'datacenter') {
    const altConfig = { ...config, categoryId: 'datacenter' };
    recommendations.push({
      config: altConfig,
      score: 85,
      reason: '数据中心代理速度更快，价格更实惠',
      tags: ['高速', '稳定', '经济']
    });
  }
  
  // 推荐3: HTTP类型（如果当前不是）
  if (config.typeId !== 'http') {
    const altConfig = { ...config, typeId: 'http' };
    recommendations.push({
      config: altConfig,
      score: 80,
      reason: 'HTTP代理适用于大多数场景，价格更优惠',
      tags: ['通用', '经济', '易用']
    });
  }
  
  return recommendations.slice(0, 3); // 最多返回3个推荐
}

// ===================== API接口实现 =====================

/**
 * 获取商店数据
 */
export async function getProxyShopData(params?: ShopDataQueryParams): Promise<ApiResponse<ShopDataResponse>> {
  try {
    // 模拟网络延迟
    if (API_CONFIG.enableMockMode) {
      await simulateNetworkDelay(API_CONFIG.simulateDelay);
      simulateRandomError(API_CONFIG.errorRate);
    }

    // 生成商店数据
    const shopData = generateMockShopData();
    
    // 如果指定了位置过滤
    if (params?.locationFilter && params.locationFilter.length > 0) {
      shopData.locations = shopData.locations.filter(loc => 
        params.locationFilter!.includes(loc.id)
      );
    }
    
    // 如果不需要可用性数据，移除可用性信息
    if (params?.includeAvailability === false) {
      shopData.locations.forEach(location => {
        location.cities.forEach(city => {
          delete (city as any).available;
        });
      });
    }

    return createApiResponse(shopData);
    
  } catch (error) {
    const apiError = createApiError(
      'SHOP_DATA_ERROR',
      error instanceof Error ? error.message : '获取商店数据失败'
    );
    return createApiResponse<ShopDataResponse>(undefined, apiError);
  }
}

/**
 * 计算价格
 */
export async function calculatePrice(request: PriceCalculationRequest): Promise<ApiResponse<PriceCalculationResponse>> {
  try {
    // 模拟网络延迟
    if (API_CONFIG.enableMockMode) {
      await simulateNetworkDelay(Math.random() * 200 + 100); // 100-300ms随机延迟
      simulateRandomError(API_CONFIG.errorRate);
    }

    // 验证请求
    const validationError = validatePriceConfig(request.config);
    if (validationError) {
      throw new Error(validationError);
    }

    // 计算价格
    const result = calculateProxyPrice(request.config);
    
    // 生成推荐（如果需要）
    let recommendations: RecommendationResult[] = [];
    if (request.includeRecommendations) {
      recommendations = generateRecommendations(request.config);
    }

    const response: PriceCalculationResponse = {
      result,
      recommendations: recommendations.length > 0 ? recommendations : undefined,
      timestamp: Date.now()
    };

    return createApiResponse(response);
    
  } catch (error) {
    const apiError = createApiError(
      'PRICE_CALCULATION_ERROR',
      error instanceof Error ? error.message : '价格计算失败'
    );
    return createApiResponse<PriceCalculationResponse>(undefined, apiError);
  }
}

// ===================== RESTful API 模拟端点 =====================

/**
 * 模拟 GET /api/proxy/shop-data 端点
 */
export class ProxyShopAPI {
  /**
   * 获取完整商店数据
   */
  static async getShopData(params?: ShopDataQueryParams): Promise<ShopDataResponse> {
    const response = await getProxyShopData(params);
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || '获取商店数据失败');
    }
    return response.data;
  }

  /**
   * 计算价格
   */
  static async calculatePrice(config: PriceConfig, includeRecommendations = false): Promise<PriceCalculationResponse> {
    const request: PriceCalculationRequest = {
      config,
      includeRecommendations
    };
    
    const response = await calculatePrice(request);
    if (!response.success || !response.data) {
      throw new Error(response.error?.message || '价格计算失败');
    }
    return response.data;
  }

  /**
   * 获取位置列表
   */
  static async getLocations(): Promise<any[]> {
    const shopData = await this.getShopData();
    return shopData.locations;
  }

  /**
   * 获取指定位置的城市列表
   */
  static async getCities(locationId: string): Promise<any[]> {
    const shopData = await this.getShopData();
    const location = shopData.locations.find(loc => loc.id === locationId);
    return location?.cities || [];
  }

  /**
   * 获取代理类别列表
   */
  static async getCategories(): Promise<any[]> {
    const shopData = await this.getShopData();
    return shopData.categories;
  }

  /**
   * 获取代理类型列表
   */
  static async getTypes(): Promise<any[]> {
    const shopData = await this.getShopData();
    return shopData.types;
  }

  /**
   * 获取套餐列表
   */
  static async getPlans(): Promise<any[]> {
    const shopData = await this.getShopData();
    return shopData.plans;
  }
}

// ===================== 导出 =====================

export default ProxyShopAPI;

// 便捷导出
export {
  validatePriceConfig,
  createApiError,
  createApiResponse
};
