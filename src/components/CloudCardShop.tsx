import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { 
  ShoppingCart, 
  Server,
  HardDrive,
  Cpu,
  MemoryStick,
  CheckCircle
} from 'lucide-react';

interface CloudCard {
  id: string;
  name: string;
  description: string;
  cpu: string;
  memory: string;
  storage: string;
  bandwidth: string;
  monthlyPrice: number;
  recommended?: boolean;
  stock: number;
}

interface PricePlan {
  id: string;
  name: string;
  duration: string;
  discountPercent: number;
  recommended?: boolean;
}

const cloudCards: CloudCard[] = [
  {
    id: 'basic',
    name: '基础版云卡',
    description: '适合个人用户的简单应用',
    cpu: '2核 CPU',
    memory: '4GB 内存',
    storage: '50GB SSD存储',
    bandwidth: '2 兆带宽',
    monthlyPrice: 99,
    stock: 156,
    recommended: true
  },
  {
    id: 'professional',
    name: '专业版云卡',
    description: '适合中小企业开发测试',
    cpu: '4核 CPU',
    memory: '8GB 内存',
    storage: '100GB SSD存储',
    bandwidth: '3 兆带宽',
    monthlyPrice: 199,
    stock: 89
  },
  {
    id: 'enterprise',
    name: '企业版云卡',
    description: '适合大型企业生产环境',
    cpu: '8核 CPU',
    memory: '16GB 内存',
    storage: '200GB SSD存储',
    bandwidth: '4 兆带宽',
    monthlyPrice: 399,
    stock: 21
  },
  {
    id: 'mirror',
    name: '镜像版云卡',
    description: '适合分布式部署',
    cpu: '16核 CPU',
    memory: '32GB 内存',
    storage: '500GB SSD存储',
    bandwidth: '5 兆带宽',
    monthlyPrice: 799,
    stock: 13
  }
];

const pricePlans: PricePlan[] = [
  {
    id: 'monthly',
    name: '包月套餐',
    duration: '每月付费',
    discountPercent: 15
  },
  {
    id: 'yearly',
    name: '包年套餐',
    duration: '12个月打包',
    discountPercent: 30,
    recommended: true
  },
  {
    id: 'hourly',
    name: '按时计费',
    duration: '灵活计费不停机',
    discountPercent: 20
  }
];

export function CloudCardShop() {
  const [selectedCard, setSelectedCard] = useState<CloudCard>(cloudCards[0]);
  const [selectedPlan, setSelectedPlan] = useState<PricePlan>(pricePlans[0]);
  const [quantity, setQuantity] = useState(1);

  const originalPrice = selectedCard.monthlyPrice * quantity;
  const discountAmount = (originalPrice * selectedPlan.discountPercent) / 100;
  const finalPrice = originalPrice - discountAmount;

  const handleCardSelect = (card: CloudCard) => {
    setSelectedCard(card);
  };

  const handlePlanSelect = (planId: string) => {
    const plan = pricePlans.find(p => p.id === planId);
    if (plan) setSelectedPlan(plan);
  };

  const handlePurchase = () => {
    console.log('购买信息:', {
      card: selectedCard,
      plan: selectedPlan,
      quantity,
      finalPrice
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Server className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">云卡购买中心</h1>
          </div>
          <p className="text-gray-600">选择适合您的云卡配置，享受高性能云服务体验，单击即可购买云卡产品</p>
        </div>

        <div className="flex gap-6">
          {/* 左侧 - 云卡配置选择 */}
          <div className="flex-1 space-y-6">
            {/* 云卡配置 */}
            <div>
              <h2 className="text-xl font-medium mb-4 flex items-center space-x-2">
                <Server className="h-5 w-5" />
                <span>选择云卡配置</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                {cloudCards.map((card) => (
                  <Card 
                    key={card.id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedCard.id === card.id 
                        ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => handleCardSelect(card)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-800">{card.name}</h3>
                        {card.recommended && (
                          <Badge className="bg-orange-100 text-orange-700 text-xs">
                            推荐
                          </Badge>
                        )}
                        {selectedCard.id === card.id && (
                          <CheckCircle className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">{card.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <Cpu className="h-4 w-4 text-gray-500" />
                          <span>{card.cpu}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <MemoryStick className="h-4 w-4 text-gray-500" />
                          <span>{card.memory}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <HardDrive className="h-4 w-4 text-gray-500" />
                          <span>{card.storage}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>+ {card.bandwidth}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-gray-800">
                          ¥{card.monthlyPrice} 
                          <span className="text-sm font-normal text-gray-500">/月</span>
                        </div>
                        {selectedCard.id === card.id ? (
                          <Button size="sm" variant="default">已选择</Button>
                        ) : (
                          <Button size="sm" variant="outline">选择</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* 套餐类型选择 */}
            <div>
              <h2 className="text-xl font-medium mb-4 flex items-center space-x-2">
                <Server className="h-5 w-5" />
                <span>选择套餐类型</span>
              </h2>
              
              <div className="space-y-3">
                {pricePlans.map((plan) => (
                  <Card 
                    key={plan.id}
                    className={`cursor-pointer transition-all hover:shadow-sm ${
                      selectedPlan.id === plan.id 
                        ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => handlePlanSelect(plan.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className={`h-5 w-5 ${selectedPlan.id === plan.id ? 'text-blue-500' : 'text-gray-300'}`} />
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{plan.name}</span>
                                {plan.recommended && (
                                  <Badge className="bg-blue-100 text-blue-700 text-xs">推荐</Badge>
                                )}
                              </div>
                              <div className="text-sm text-gray-600">{plan.duration}</div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-orange-600">
                            {plan.discountPercent}% OFF
                          </div>
                          <div className="text-sm text-gray-600">
                            每月可节省{plan.discountPercent}%
                          </div>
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
                <h3 className="font-medium mb-4">数量</h3>
                <Select value={quantity.toString()} onValueChange={(value) => setQuantity(Number(value))}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} 台</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </div>

          {/* 右侧 - 订单摘要 */}
          <div className="w-80">
            <Card>
              <CardHeader>
                <CardTitle>订单摘要</CardTitle>
                <p className="text-sm text-gray-600">请确认你订购的云卡</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">产品</span>
                    <span className="font-medium">{selectedCard.name}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">套餐</span>
                    <span className="font-medium">{selectedPlan.name}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">数量</span>
                    <span className="font-medium">{quantity}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">单价</span>
                    <span className="font-medium">¥{selectedCard.monthlyPrice.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">优惠</span>
                    <span className="font-medium text-green-600">-¥{discountAmount.toFixed(2)}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between">
                  <span className="font-medium">总计</span>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">¥{finalPrice.toFixed(2)}</div>
                    <div className="text-sm text-gray-500">含优惠 ¥{discountAmount.toFixed(2)}</div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white" 
                  onClick={handlePurchase}
                  disabled={selectedCard.stock === 0}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {selectedCard.stock > 0 ? `立即购买 ¥${finalPrice.toFixed(2)}` : '库存不足'}
                </Button>
                
                <div className="text-xs text-gray-500 space-y-1">
                  <div>• 本产品符合工信部正常</div>
                  <div>• 99.9%服务级别承诺</div>
                  <div>• 24小时技术支持</div>
                  <div>• 你可单独购买不绑定用户</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}