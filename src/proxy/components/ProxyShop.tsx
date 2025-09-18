/**
 * 重构后的代理购买组件
 * 
 * 使用新的API和Hook系统，支持完整的购买流程
 * @version 2.0
 * @date 2024-12-17
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Separator } from '../../components/ui/separator';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Skeleton } from '../../components/ui/skeleton';
import { 
  ShoppingCart, 
  Globe, 
  Wifi, 
  Shield, 
  Smartphone, 
  Server, 
  Home,
  CheckCircle,
  MapPin,
  Network,
  Zap,
  Loader2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  TrendingUp
} from 'lucide-react';

import {
  useProxyShopData,
  usePriceCalculation,
  useProxyPurchaseFlow,
  useProxyRecommendations,
  ProxyLocation,
  ProxyCity,
  ProxyCategory,
  ProxyType,
  ProxyPlan,
  PriceResult,
  RecommendationResult
} from '../index';

import { RecommendationCard } from './RecommendationCard';

// ===================== 子组件 =====================

/**
 * 加载状态组件
 */
function LoadingState() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <Skeleton className="h-8 w-64 mx-auto mb-2" />
          <Skeleton className="h-4 w-96 mx-auto" />
        </div>
        
        <div className="flex gap-6">
          <div className="flex-1 space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="w-80">
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-24" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex justify-between">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  ))}
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 错误状态组件
 */
function ErrorState({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-2xl mx-auto mt-20">
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <div className="mb-4">
              <h3 className="font-medium mb-2">加载失败</h3>
              <p>{error}</p>
            </div>
            <Button 
              onClick={onRetry}
              variant="outline" 
              size="sm"
              className="border-red-300 text-red-700 hover:bg-red-100"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              重试
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}

/**
 * 地区选择组件
 */
function LocationSelector({ 
  locations, 
  selectedLocation, 
  selectedCity, 
  onLocationChange, 
  onCityChange 
}: {
  locations: ProxyLocation[];
  selectedLocation?: ProxyLocation;
  selectedCity?: ProxyCity;
  onLocationChange: (location: ProxyLocation) => void;
  onCityChange: (city: ProxyCity) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5" />
          <span>选择地区</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <Label className="mb-2 block">国家/地区</Label>
            <Select 
              value={selectedLocation?.id || ''} 
              onValueChange={(value) => {
                const location = locations.find(loc => loc.id === value);
                if (location) onLocationChange(location);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择国家" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    <div className="flex items-center space-x-2">
                      <span>{location.flag}</span>
                      <span>{location.country}</span>
                      {location.popular && (
                        <Badge variant="secondary" className="text-xs">热门</Badge>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="mb-2 block">城市</Label>
            <Select 
              value={selectedCity?.id || ''} 
              onValueChange={(value) => {
                const city = selectedLocation?.cities.find(city => city.id === value);
                if (city) onCityChange(city);
              }}
              disabled={!selectedLocation}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择城市" />
              </SelectTrigger>
              <SelectContent>
                {selectedLocation?.cities.map((city) => (
                  <SelectItem key={city.id} value={city.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{city.name}</span>
                      <div className="flex items-center space-x-2 ml-2">
                        <span className="text-xs text-gray-500">可用: {city.available}</span>
                        {city.latency && (
                          <Badge variant="outline" className="text-xs">
                            {city.latency}ms
                          </Badge>
                        )}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {selectedLocation && selectedCity && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center space-x-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>已选择: {selectedLocation.flag} {selectedLocation.country} - {selectedCity.name}</span>
              <Badge variant="outline">{selectedCity.available} 个可用</Badge>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * 代理类别选择组件
 */
function CategorySelector({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}: {
  categories: ProxyCategory[];
  selectedCategory?: ProxyCategory;
  onCategoryChange: (category: ProxyCategory) => void;
}) {
  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      server: <Server className="h-5 w-5" />,
      home: <Home className="h-5 w-5" />,
      smartphone: <Smartphone className="h-5 w-5" />
    };
    return icons[iconName] || <Server className="h-5 w-5" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Network className="h-5 w-5" />
          <span>选择代理种类</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {categories.map((category) => (
            <Card 
              key={category.id}
              className={`cursor-pointer transition-all hover:shadow-sm ${
                selectedCategory?.id === category.id 
                  ? 'ring-2 ring-purple-500 border-purple-200 bg-purple-50' 
                  : 'hover:border-gray-300'
              }`}
              onClick={() => onCategoryChange(category)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className={`h-5 w-5 ${selectedCategory?.id === category.id ? 'text-purple-500' : 'text-gray-300'}`} />
                      {getIcon(category.icon)}
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{category.name}</span>
                          {category.recommended && (
                            <Badge className="bg-green-100 text-green-700 text-xs">推荐</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600">{category.description}</div>
                        {category.useCases && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {category.useCases.slice(0, 3).map((useCase, index) => (
                              <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                {useCase}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-purple-600">
                      {category.multiplier}x 价格
                    </div>
                    <div className="text-xs text-gray-500">基础价格倍数</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 代理类型选择组件
 */
function TypeSelector({ 
  types, 
  selectedType, 
  onTypeChange 
}: {
  types: ProxyType[];
  selectedType?: ProxyType;
  onTypeChange: (type: ProxyType) => void;
}) {
  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      globe: <Globe className="h-5 w-5 text-blue-500" />,
      shield: <Shield className="h-5 w-5 text-green-500" />,
      zap: <Zap className="h-5 w-5 text-purple-500" />,
      wifi: <Wifi className="h-5 w-5 text-orange-500" />
    };
    return icons[iconName] || <Globe className="h-5 w-5" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5" />
          <span>选择代理类型</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          {types.map((type) => (
            <Card 
              key={type.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedType?.id === type.id 
                  ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                  : 'hover:border-gray-300'
              }`}
              onClick={() => onTypeChange(type)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className={`h-5 w-5 ${selectedType?.id === type.id ? 'text-blue-500' : 'text-gray-300'}`} />
                      {getIcon(type.icon)}
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{type.name}</span>
                          {type.popular && (
                            <Badge className="bg-orange-100 text-orange-700 text-xs">热门</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{type.description}</div>
                        <div className="flex flex-wrap gap-1">
                          {type.features.slice(0, 3).map((feature, index) => (
                            <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">
                      ¥{type.basePrice}
                      <span className="text-sm font-normal text-gray-500">/个</span>
                    </div>
                    <div className="text-xs text-gray-500">基础价格</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 套餐选择组件
 */
function PlanSelector({ 
  plans, 
  selectedPlan, 
  onPlanChange 
}: {
  plans: ProxyPlan[];
  selectedPlan?: ProxyPlan;
  onPlanChange: (plan: ProxyPlan) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5" />
          <span>选择套餐</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {plans.map((plan) => (
            <Card 
              key={plan.id}
              className={`cursor-pointer transition-all hover:shadow-sm ${
                selectedPlan?.id === plan.id 
                  ? 'ring-2 ring-green-500 border-green-200 bg-green-50' 
                  : 'hover:border-gray-300'
              }`}
              onClick={() => onPlanChange(plan)}
            >
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <CheckCircle className={`h-4 w-4 ${selectedPlan?.id === plan.id ? 'text-green-500' : 'text-gray-300'}`} />
                    <span className="font-medium text-sm">{plan.name}</span>
                    {plan.recommended && (
                      <Badge className="bg-yellow-100 text-yellow-700 text-xs">推荐</Badge>
                    )}
                  </div>
                  <div className="text-xs text-gray-600 mb-2">{plan.description}</div>
                  
                  {plan.discount && (
                    <div className="text-xs text-green-600 font-medium">
                      节省 {plan.discount.percentage}%
                    </div>
                  )}
                  
                  <div className="text-xs text-gray-500 mt-1">
                    {plan.type === 'duration' && `${plan.duration}天有效期`}
                    {plan.type === 'traffic' && `${plan.trafficLimit}GB流量`}
                    {plan.type === 'hybrid' && `${plan.duration}天 + ${plan.trafficLimit}GB`}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 数量选择组件
 */
function QuantitySelector({ 
  quantity, 
  onQuantityChange 
}: {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="font-medium mb-4">购买数量</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              -
            </Button>
            <div className="w-20 text-center font-medium">{quantity}</div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onQuantityChange(quantity + 1)}
            >
              +
            </Button>
          </div>
          <div className="flex space-x-2">
            {[10, 50, 100, 500].map(num => (
              <Button 
                key={num}
                variant={quantity === num ? "default" : "outline"} 
                size="sm"
                onClick={() => onQuantityChange(num)}
              >
                {num}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * 订单摘要组件
 */
function OrderSummary({ 
  selectedLocation,
  selectedCity,
  selectedCategory,
  selectedType,
  selectedPlan,
  quantity,
  priceResult,
  priceLoading,
  onPurchase
}: {
  selectedLocation?: ProxyLocation;
  selectedCity?: ProxyCity;
  selectedCategory?: ProxyCategory;
  selectedType?: ProxyType;
  selectedPlan?: ProxyPlan;
  quantity: number;
  priceResult?: PriceResult;
  priceLoading: boolean;
  onPurchase: () => void;
}) {
  const canPurchase = selectedCategory && selectedType && selectedPlan && quantity > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>订单摘要</CardTitle>
        <p className="text-sm text-gray-600">请确认您的代理配置</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">地区</span>
            <span className="font-medium">
              {selectedLocation && selectedCity ? 
                `${selectedLocation.flag} ${selectedCity.name}` : 
                '未选择'
              }
            </span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">代理种类</span>
            <span className="font-medium">{selectedCategory?.name || '未选择'}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">代理类型</span>
            <span className="font-medium">{selectedType?.name || '未选择'}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600">套餐</span>
            <span className="font-medium">{selectedPlan?.name || '未选择'}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">数量</span>
            <span className="font-medium">{quantity} 个</span>
          </div>
        </div>
        
        <Separator />
        
        {priceLoading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            <span className="text-sm text-gray-600">计算价格中...</span>
          </div>
        ) : priceResult ? (
          <>
            <div className="space-y-2">
              {priceResult.breakdown.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className={item.type === 'total' ? 'font-medium' : 'text-gray-600'}>
                    {item.label}
                  </span>
                  <span className={`${item.type === 'total' ? 'font-bold text-lg' : 'font-medium'} ${
                    item.type === 'discount' ? 'text-green-600' : 
                    item.type === 'total' ? 'text-gray-800' : ''
                  }`}>
                    {item.type === 'multiplier' ? 
                      `×${item.value}` : 
                      `¥${Math.abs(item.value).toFixed(2)}${item.type === 'discount' ? ' 折扣' : ''}`
                    }
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : canPurchase ? (
          <div className="text-center text-sm text-gray-500 py-4">
            选择完成后显示价格
          </div>
        ) : null}
        
        <Button 
          className="w-full bg-purple-600 hover:bg-purple-700 text-white" 
          onClick={onPurchase}
          disabled={!canPurchase || priceLoading}
        >
          {priceLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <ShoppingCart className="mr-2 h-4 w-4" />
          )}
          {priceResult ? 
            `立即购买 ¥${priceResult.finalPrice.toFixed(2)}` : 
            '立即购买'
          }
        </Button>
        
        <div className="text-xs text-gray-500 space-y-1">
          <div>• 代理有效期根据套餐确定</div>
          <div>• 支持24小时技术支持</div>
          <div>• 99.9%服务可用性保证</div>
          <div>• 不满意7天无理由退款</div>
        </div>
      </CardContent>
    </Card>
  );
}

// ===================== 主组件 =====================

/**
 * 重构后的代理购买组件
 */
export function ProxyShop() {
  // 使用新的Hooks
  const { data: shopData, loading, error, refetch } = useProxyShopData();
  const { data: priceData, loading: priceLoading, calculate } = usePriceCalculation();
  const {
    selectedLocation,
    selectedCity,
    selectedCategory,
    selectedType,
    selectedPlan,
    quantity,
    currentConfig,
    setSelectedLocation,
    setSelectedCity,
    setSelectedCategory,
    setSelectedType,
    setSelectedPlan,
    setQuantity,
    setDefaultConfig
  } = useProxyPurchaseFlow();
  
  const { recommendations, loading: recommendationLoading } = useProxyRecommendations(
    currentConfig
  );

  // 设置默认配置
  useEffect(() => {
    if (shopData) {
      setDefaultConfig(shopData);
    }
  }, [shopData, setDefaultConfig]);

  // 自动计算价格
  useEffect(() => {
    if (currentConfig) {
      calculate(currentConfig, true);
    }
  }, [currentConfig, calculate]);

  // 处理购买
  const handlePurchase = () => {
    if (!currentConfig || !priceData) {
      alert('请完成配置选择');
      return;
    }
    
    console.log('购买代理:', {
      config: currentConfig,
      price: priceData.result,
      recommendations: priceData.recommendations
    });
    alert('购买功能暂未实现，请查看控制台输出');
  };

  // 应用推荐配置
  const handleApplyRecommendation = (recommendation: RecommendationResult) => {
    const config = recommendation.config;
    
    // 根据推荐配置更新选择
    if (config.locationId) {
      const location = shopData?.locations.find(loc => loc.id === config.locationId);
      if (location) {
        setSelectedLocation(location);
        if (config.cityId) {
          const city = location.cities.find(c => c.id === config.cityId);
          if (city) setSelectedCity(city);
        }
      }
    }
    
    if (config.categoryId) {
      const category = shopData?.categories.find(cat => cat.id === config.categoryId);
      if (category) setSelectedCategory(category);
    }
    
    if (config.typeId) {
      const type = shopData?.types.find(t => t.id === config.typeId);
      if (type) setSelectedType(type);
    }
    
    if (config.planId) {
      const plan = shopData?.plans.find(p => p.id === config.planId);
      if (plan) setSelectedPlan(plan);
    }
    
    if (config.quantity) {
      setQuantity(config.quantity);
    }
  };

  // 渲染状态
  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;
  if (!shopData) return <ErrorState error="无法加载商店数据" onRetry={refetch} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Network className="h-8 w-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-800">代理购买中心</h1>
          </div>
          <p className="text-gray-600">选择适合您的代理服务，全球节点覆盖，高速稳定连接</p>
        </div>

        <div className="flex gap-6">
          {/* 左侧 - 配置选择 */}
          <div className="flex-1 space-y-6">
            
            {/* 地区选择 */}
            <LocationSelector
              locations={shopData.locations}
              selectedLocation={selectedLocation}
              selectedCity={selectedCity}
              onLocationChange={setSelectedLocation}
              onCityChange={setSelectedCity}
            />

            {/* 代理种类选择 */}
            <CategorySelector
              categories={shopData.categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            {/* 代理类型选择 */}
            <TypeSelector
              types={shopData.types}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
            />

            {/* 套餐选择 */}
            <PlanSelector
              plans={shopData.plans}
              selectedPlan={selectedPlan}
              onPlanChange={setSelectedPlan}
            />

            {/* 数量选择 */}
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={setQuantity}
            />
          </div>

          {/* 右侧 - 订单摘要和推荐 */}
          <div className="w-80 space-y-6">
            <OrderSummary
              selectedLocation={selectedLocation}
              selectedCity={selectedCity}
              selectedCategory={selectedCategory}
              selectedType={selectedType}
              selectedPlan={selectedPlan}
              quantity={quantity}
              priceResult={priceData?.result}
              priceLoading={priceLoading}
              onPurchase={handlePurchase}
            />
            
            {/* 智能推荐 */}
            {(recommendations.length > 0 || recommendationLoading) && (
              <RecommendationCard
                recommendations={recommendations}
                onApplyRecommendation={handleApplyRecommendation}
                loading={recommendationLoading}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProxyShop;
