import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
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
  Zap
} from 'lucide-react';

interface ProxyLocation {
  id: string;
  country: string;
  countryCode: string;
  cities: { id: string; name: string; available: number; }[];
  flag: string;
}

interface ProxyType {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
}

interface ProxyCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  multiplier: number; // 价格倍数
}

const proxyLocations: ProxyLocation[] = [
  {
    id: 'us',
    country: '美国',
    countryCode: 'US',
    flag: '🇺🇸',
    cities: [
      { id: 'us-ny', name: '纽约', available: 1200 },
      { id: 'us-ca', name: '洛杉矶', available: 800 },
      { id: 'us-tx', name: '达拉斯', available: 600 },
      { id: 'us-fl', name: '迈阿密', available: 400 }
    ]
  },
  {
    id: 'jp',
    country: '日本',
    countryCode: 'JP',
    flag: '🇯🇵',
    cities: [
      { id: 'jp-tk', name: '东京', available: 900 },
      { id: 'jp-os', name: '大阪', available: 500 },
      { id: 'jp-ng', name: '名古屋', available: 300 }
    ]
  },
  {
    id: 'sg',
    country: '新加坡',
    countryCode: 'SG',
    flag: '🇸🇬',
    cities: [
      { id: 'sg-sg', name: '新加坡', available: 600 }
    ]
  },
  {
    id: 'de',
    country: '德国',
    countryCode: 'DE',
    flag: '🇩🇪',
    cities: [
      { id: 'de-fr', name: '法兰克福', available: 450 },
      { id: 'de-be', name: '柏林', available: 300 }
    ]
  },
  {
    id: 'uk',
    country: '英国',
    countryCode: 'GB',
    flag: '🇬🇧',
    cities: [
      { id: 'uk-lo', name: '伦敦', available: 700 },
      { id: 'uk-ma', name: '曼彻斯特', available: 200 }
    ]
  }
];

const proxyCategories: ProxyCategory[] = [
  {
    id: 'datacenter',
    name: '数据中心',
    description: '高速稳定，适合大规模业务',
    icon: <Server className="h-5 w-5" />,
    multiplier: 1
  },
  {
    id: 'residential',
    name: '家庭网络',
    description: '真实IP，适合社交媒体',
    icon: <Home className="h-5 w-5" />,
    multiplier: 3
  },
  {
    id: 'mobile',
    name: '移动网络',
    description: '移动IP，最佳匿名性',
    icon: <Smartphone className="h-5 w-5" />,
    multiplier: 5
  }
];

const proxyTypes: ProxyType[] = [
  {
    id: 'http',
    name: 'HTTP/HTTPS',
    description: '适用于网页浏览和API调用',
    price: 5,
    features: ['支持HTTP/HTTPS协议', '高并发支持', '适合爬虫业务'],
    icon: <Globe className="h-5 w-5 text-blue-500" />,
    popular: true
  },
  {
    id: 'socks5',
    name: 'SOCKS5',
    description: '通用代理协议，支持所有应用',
    price: 8,
    features: ['支持所有TCP/UDP流量', '完全透明代理', '游戏和软件支持'],
    icon: <Shield className="h-5 w-5 text-green-500" />
  },
  {
    id: 'vmess',
    name: 'VMess',
    description: '加密传输，更安全的选择',
    price: 12,
    features: ['VMess协议加密', '抗检测能力强', '适合敏感业务'],
    icon: <Zap className="h-5 w-5 text-purple-500" />
  }
];

export function AgentShop() {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>(''); 
  const [selectedCategory, setSelectedCategory] = useState<ProxyCategory>(proxyCategories[0]);
  const [selectedType, setSelectedType] = useState<ProxyType>(proxyTypes[0]);
  const [quantity, setQuantity] = useState<number>(10);

  const selectedLocation = proxyLocations.find(loc => loc.id === selectedCountry);
  const selectedCityData = selectedLocation?.cities.find(city => city.id === selectedCity);
  
  const basePrice = selectedType.price;
  const categoryMultiplier = selectedCategory.multiplier;
  const unitPrice = basePrice * categoryMultiplier;
  const totalPrice = unitPrice * quantity;

  const handleCountryChange = (countryId: string) => {
    setSelectedCountry(countryId);
    setSelectedCity(''); // 重置城市选择
  };

  const handleCategorySelect = (category: ProxyCategory) => {
    setSelectedCategory(category);
  };

  const handleTypeSelect = (type: ProxyType) => {
    setSelectedType(type);
  };

  const handlePurchase = () => {
    if (!selectedCountry || !selectedCity) {
      alert('请选择完整的地区信息');
      return;
    }
    
    console.log('购买代理:', {
      location: { country: selectedCountry, city: selectedCity },
      category: selectedCategory,
      type: selectedType,
      quantity,
      totalPrice
    });
  };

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
            <div>
              <h2 className="text-xl font-medium mb-4 flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>选择地区</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="mb-2 block">国家/地区</Label>
                  <Select value={selectedCountry} onValueChange={handleCountryChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择国家" />
                    </SelectTrigger>
                    <SelectContent>
                      {proxyLocations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          <div className="flex items-center space-x-2">
                            <span>{location.flag}</span>
                            <span>{location.country}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="mb-2 block">城市</Label>
                  <Select 
                    value={selectedCity} 
                    onValueChange={setSelectedCity}
                    disabled={!selectedCountry}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择城市" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedLocation?.cities.map((city) => (
                        <SelectItem key={city.id} value={city.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{city.name}</span>
                            <span className="text-xs text-gray-500 ml-2">可用: {city.available}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {selectedCityData && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>已选择: {selectedLocation?.flag} {selectedLocation?.country} - {selectedCityData.name}</span>
                    <Badge variant="outline">{selectedCityData.available} 个可用</Badge>
                  </div>
                </div>
              )}
            </div>

            {/* 代理种类选择 */}
            <div>
              <h2 className="text-xl font-medium mb-4 flex items-center space-x-2">
                <Network className="h-5 w-5" />
                <span>选择代理种类</span>
              </h2>
              
              <div className="space-y-3">
                {proxyCategories.map((category) => (
                  <Card 
                    key={category.id}
                    className={`cursor-pointer transition-all hover:shadow-sm ${
                      selectedCategory.id === category.id 
                        ? 'ring-2 ring-purple-500 border-purple-200 bg-purple-50' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => handleCategorySelect(category)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className={`h-5 w-5 ${selectedCategory.id === category.id ? 'text-purple-500' : 'text-gray-300'}`} />
                            {category.icon}
                            <div>
                              <div className="font-medium">{category.name}</div>
                              <div className="text-sm text-gray-600">{category.description}</div>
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
            </div>

            {/* 代理类型选择 */}
            <div>
              <h2 className="text-xl font-medium mb-4 flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>选择代理类型</span>
              </h2>
              
              <div className="grid grid-cols-1 gap-4">
                {proxyTypes.map((type) => (
                  <Card 
                    key={type.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedType.id === type.id 
                        ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => handleTypeSelect(type)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className={`h-5 w-5 ${selectedType.id === type.id ? 'text-blue-500' : 'text-gray-300'}`} />
                            {type.icon}
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{type.name}</span>
                                {type.popular && (
                                  <Badge className="bg-orange-100 text-orange-700 text-xs">热门</Badge>
                                )}
                              </div>
                              <div className="text-sm text-gray-600 mb-2">{type.description}</div>
                              <div className="flex flex-wrap gap-1">
                                {type.features.map((feature, index) => (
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
                            ¥{type.price}
                            <span className="text-sm font-normal text-gray-500">/个</span>
                          </div>
                          <div className="text-xs text-gray-500">基础价格</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* 数量选择 */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-medium mb-4">购买数量</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <div className="w-20 text-center font-medium">{quantity}</div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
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
                        onClick={() => setQuantity(num)}
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧 - 订单摘要 */}
          <div className="w-80">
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
                      {selectedLocation && selectedCityData ? 
                        `${selectedLocation.flag} ${selectedCityData.name}` : 
                        '未选择'
                      }
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">代理种类</span>
                    <span className="font-medium">{selectedCategory.name}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">代理类型</span>
                    <span className="font-medium">{selectedType.name}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">数量</span>
                    <span className="font-medium">{quantity} 个</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">单价</span>
                    <span className="font-medium">¥{unitPrice.toFixed(2)}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between">
                  <span className="font-medium">总计</span>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">¥{totalPrice.toFixed(2)}</div>
                    <div className="text-sm text-gray-500">
                      ¥{basePrice} × {categoryMultiplier} × {quantity}
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white" 
                  onClick={handlePurchase}
                  disabled={!selectedCountry || !selectedCity}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  立即购买 ¥{totalPrice.toFixed(2)}
                </Button>
                
                <div className="text-xs text-gray-500 space-y-1">
                  <div>• 代理有效期30天</div>
                  <div>• 支持24小时技术支持</div>
                  <div>• 99.9%服务可用性保证</div>
                  <div>• 不满意7天无理由退款</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}