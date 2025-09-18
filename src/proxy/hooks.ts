/**
 * 代理服务React Hooks
 * 
 * 提供数据获取、状态管理和用户交互的React Hooks
 * @version 1.0
 * @date 2024-12-17
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ShopDataResponse,
  PriceConfig,
  PriceCalculationResponse,
  UseProxyShopDataState,
  UsePriceCalculationState,
  ProxyLocation,
  ProxyCity,
  ProxyCategory,
  ProxyType,
  ProxyPlan,
  RecommendationResult
} from './types';
import { ProxyShopAPI } from './api';

// ===================== 商店数据Hook =====================

/**
 * 获取代理商店数据的Hook
 */
export function useProxyShopData(): UseProxyShopDataState {
  const [data, setData] = useState<ShopDataResponse>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number>();
  const [isFirstLoad, setIsFirstLoad] = useState(true);
  
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const shopData = await ProxyShopAPI.getShopData({
        includeAvailability: true,
        cache: 'default'
      });
      
      setData(shopData);
      setLastUpdated(Date.now());
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '获取商店数据失败';
      setError(errorMessage);
      console.error('Failed to fetch shop data:', err);
      
    } finally {
      setLoading(false);
      setIsFirstLoad(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  // 初始化加载
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refetch,
    isFirstLoad
  };
}

// ===================== 价格计算Hook =====================

/**
 * 价格计算Hook
 */
export function usePriceCalculation(): UsePriceCalculationState {
  const [data, setData] = useState<PriceCalculationResponse>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number>();
  
  // 防抖定时器
  const debounceTimerRef = useRef<NodeJS.Timeout>();
  const lastConfigRef = useRef<string>('');

  const calculate = useCallback(async (config: PriceConfig, includeRecommendations = true) => {
    // 防止重复计算相同配置
    const configKey = JSON.stringify(config);
    if (configKey === lastConfigRef.current && data) {
      return;
    }
    
    // 清除之前的防抖定时器
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // 防抖处理（300ms）
    debounceTimerRef.current = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);
        
        const result = await ProxyShopAPI.calculatePrice(config, includeRecommendations);
        
        setData(result);
        setLastUpdated(Date.now());
        lastConfigRef.current = configKey;
        
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '价格计算失败';
        setError(errorMessage);
        console.error('Failed to calculate price:', err);
        
      } finally {
        setLoading(false);
      }
    }, 300);
  }, [data]);

  const clear = useCallback(() => {
    setData(undefined);
    setError(null);
    setLastUpdated(undefined);
    lastConfigRef.current = '';
    
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  // 清理定时器
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return {
    data,
    loading,
    error,
    lastUpdated,
    calculate,
    clear
  };
}

// ===================== 数据筛选Hook =====================

/**
 * 筛选和搜索Hook
 */
export function useProxyDataFilter(shopData?: ShopDataResponse) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocationIds, setSelectedLocationIds] = useState<string[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [selectedTypeIds, setSelectedTypeIds] = useState<string[]>([]);
  
  // 筛选位置
  const filteredLocations = useCallback(() => {
    if (!shopData?.locations) return [];
    
    let locations = shopData.locations;
    
    // 搜索筛选
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      locations = locations.filter(location =>
        location.country.toLowerCase().includes(term) ||
        location.cities.some(city => city.name.toLowerCase().includes(term))
      );
    }
    
    return locations;
  }, [shopData?.locations, searchTerm]);

  // 筛选类别
  const filteredCategories = useCallback(() => {
    if (!shopData?.categories) return [];
    
    let categories = shopData.categories;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      categories = categories.filter(category =>
        category.name.toLowerCase().includes(term) ||
        category.description.toLowerCase().includes(term)
      );
    }
    
    return categories;
  }, [shopData?.categories, searchTerm]);

  // 筛选类型
  const filteredTypes = useCallback(() => {
    if (!shopData?.types) return [];
    
    let types = shopData.types;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      types = types.filter(type =>
        type.name.toLowerCase().includes(term) ||
        type.description.toLowerCase().includes(term)
      );
    }
    
    return types;
  }, [shopData?.types, searchTerm]);

  return {
    searchTerm,
    setSearchTerm,
    selectedLocationIds,
    setSelectedLocationIds,
    selectedCategoryIds,
    setSelectedCategoryIds,
    selectedTypeIds,
    setSelectedTypeIds,
    filteredLocations: filteredLocations(),
    filteredCategories: filteredCategories(),
    filteredTypes: filteredTypes()
  };
}

// ===================== 推荐系统Hook =====================

/**
 * 智能推荐Hook
 */
export function useProxyRecommendations(currentConfig?: PriceConfig) {
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [loading, setLoading] = useState(false);
  
  const generateRecommendations = useCallback(async (config: PriceConfig) => {
    if (!config.categoryId || !config.typeId || !config.planId) {
      setRecommendations([]);
      return;
    }
    
    try {
      setLoading(true);
      
      const result = await ProxyShopAPI.calculatePrice(config, true);
      setRecommendations(result.recommendations || []);
      
    } catch (err) {
      console.error('Failed to generate recommendations:', err);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 当配置变化时自动生成推荐
  useEffect(() => {
    if (currentConfig) {
      generateRecommendations(currentConfig);
    }
  }, [currentConfig, generateRecommendations]);

  return {
    recommendations,
    loading,
    generateRecommendations
  };
}

// ===================== 购买流程Hook =====================

/**
 * 购买流程状态管理Hook
 */
export function useProxyPurchaseFlow() {
  const [step, setStep] = useState<'selection' | 'configuration' | 'confirmation' | 'payment'>('selection');
  const [selectedLocation, setSelectedLocation] = useState<ProxyLocation>();
  const [selectedCity, setSelectedCity] = useState<ProxyCity>();
  const [selectedCategory, setSelectedCategory] = useState<ProxyCategory>();
  const [selectedType, setSelectedType] = useState<ProxyType>();
  const [selectedPlan, setSelectedPlan] = useState<ProxyPlan>();
  const [quantity, setQuantity] = useState(10);
  
  // 构建当前配置
  const currentConfig: PriceConfig | undefined = selectedCategory && selectedType && selectedPlan ? {
    locationId: selectedLocation?.id,
    cityId: selectedCity?.id,
    categoryId: selectedCategory.id,
    typeId: selectedType.id,
    planId: selectedPlan.id,
    quantity
  } : undefined;

  // 验证当前步骤是否可以继续
  const canProceed = useCallback(() => {
    switch (step) {
      case 'selection':
        return !!selectedCategory && !!selectedType && !!selectedPlan;
      case 'configuration':
        return !!currentConfig && quantity > 0;
      case 'confirmation':
        return !!currentConfig;
      case 'payment':
        return false; // 支付步骤不能继续
      default:
        return false;
    }
  }, [step, selectedCategory, selectedType, selectedPlan, currentConfig, quantity]);

  // 下一步
  const nextStep = useCallback(() => {
    if (!canProceed()) return;
    
    const steps: Array<typeof step> = ['selection', 'configuration', 'confirmation', 'payment'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  }, [step, canProceed]);

  // 上一步
  const prevStep = useCallback(() => {
    const steps: Array<typeof step> = ['selection', 'configuration', 'confirmation', 'payment'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  }, [step]);

  // 重置流程
  const resetFlow = useCallback(() => {
    setStep('selection');
    setSelectedLocation(undefined);
    setSelectedCity(undefined);
    setSelectedCategory(undefined);
    setSelectedType(undefined);
    setSelectedPlan(undefined);
    setQuantity(10);
  }, []);

  // 设置默认配置
  const setDefaultConfig = useCallback((shopData: ShopDataResponse) => {
    if (shopData.defaultConfig) {
      const { locationId, cityId, categoryId, typeId, planId, quantity: defaultQuantity } = shopData.defaultConfig;
      
      const location = shopData.locations.find(loc => loc.id === locationId);
      const city = location?.cities.find(c => c.id === cityId);
      const category = shopData.categories.find(cat => cat.id === categoryId);
      const type = shopData.types.find(t => t.id === typeId);
      const plan = shopData.plans.find(p => p.id === planId);
      
      if (location) setSelectedLocation(location);
      if (city) setSelectedCity(city);
      if (category) setSelectedCategory(category);
      if (type) setSelectedType(type);
      if (plan) setSelectedPlan(plan);
      if (defaultQuantity) setQuantity(defaultQuantity);
    }
  }, []);

  return {
    // 状态
    step,
    selectedLocation,
    selectedCity,
    selectedCategory,
    selectedType,
    selectedPlan,
    quantity,
    currentConfig,
    
    // 操作
    setStep,
    setSelectedLocation,
    setSelectedCity,
    setSelectedCategory,
    setSelectedType,
    setSelectedPlan,
    setQuantity,
    
    // 流程控制
    canProceed: canProceed(),
    nextStep,
    prevStep,
    resetFlow,
    setDefaultConfig
  };
}

// ===================== 工具Hook =====================

/**
 * 本地存储Hook
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue] as const;
}

/**
 * 防抖Hook
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// ===================== 导出 =====================

export default {
  useProxyShopData,
  usePriceCalculation,
  useProxyDataFilter,
  useProxyRecommendations,
  useProxyPurchaseFlow,
  useLocalStorage,
  useDebounce
};
