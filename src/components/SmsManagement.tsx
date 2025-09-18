import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PlusCircle, MessageSquare, Trash2, Eye, EyeOff, RotateCcw, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface SmsProvider {
  id: string;
  name: string;
  type: 'sms-activate' | '5sim' | 'smshub' | 'tiger-sms' | 'other';
  apiKey: string;
  status: 'active' | 'inactive';
  balance: number;
  successRate: number;
  avgDeliveryTime: number;
  totalNumbers: number;
  priority: number;
  isDefault: boolean;
  supportedCountries: string[];
}

interface SmsOrder {
  id: string;
  providerId: string;
  providerName: string;
  phoneNumber: string;
  country: string;
  service: string;
  status: 'waiting' | 'received' | 'expired' | 'cancelled';
  cost: number;
  smsCode?: string;
  createTime: string;
  receiveTime?: string;
  expiryTime: string;
}

const mockProviders: SmsProvider[] = [
  {
    id: '1',
    name: 'SMS-Activate',
    type: 'sms-activate',
    apiKey: '***************a1b2',
    status: 'active',
    balance: 25.43,
    successRate: 96.8,
    avgDeliveryTime: 45,
    totalNumbers: 1256,
    priority: 1,
    isDefault: true,
    supportedCountries: ['US', 'UK', 'CN', 'RU', 'IN']
  },
  {
    id: '2',
    name: '5SIM',
    type: '5sim',
    apiKey: '***************c3d4',
    status: 'active',
    balance: 18.67,
    successRate: 94.2,
    avgDeliveryTime: 52,
    totalNumbers: 892,
    priority: 2,
    isDefault: false,
    supportedCountries: ['US', 'UK', 'DE', 'FR']
  },
  {
    id: '3',
    name: 'SMSHub',
    type: 'smshub',
    apiKey: '***************e5f6',
    status: 'inactive',
    balance: 2.15,
    successRate: 91.5,
    avgDeliveryTime: 38,
    totalNumbers: 456,
    priority: 3,
    isDefault: false,
    supportedCountries: ['RU', 'UA', 'BY']
  }
];

const mockOrders: SmsOrder[] = [
  {
    id: '1',
    providerId: '1',
    providerName: 'SMS-Activate',
    phoneNumber: '+1234567890',
    country: 'US',
    service: 'WhatsApp',
    status: 'received',
    cost: 0.15,
    smsCode: '123456',
    createTime: '2024-01-20 14:30:25',
    receiveTime: '2024-01-20 14:31:08',
    expiryTime: '2024-01-20 14:50:25'
  },
  {
    id: '2',
    providerId: '2',
    providerName: '5SIM',
    phoneNumber: '+9876543210',
    country: 'UK',
    service: 'Telegram',
    status: 'waiting',
    cost: 0.12,
    createTime: '2024-01-20 14:28:15',
    expiryTime: '2024-01-20 14:48:15'
  },
  {
    id: '3',
    providerId: '1',
    providerName: 'SMS-Activate',
    phoneNumber: '+5555555555',
    country: 'US',
    service: 'Discord',
    status: 'expired',
    cost: 0.18,
    createTime: '2024-01-20 14:25:42',
    expiryTime: '2024-01-20 14:45:42'
  }
];

const serviceList = [
  'WhatsApp', 'Telegram', 'Discord', 'Twitter', 'Instagram', 
  'Facebook', 'TikTok', 'Google', 'Microsoft', 'Apple',
  'Amazon', 'PayPal', 'Other'
];

const countryList = [
  { code: 'US', name: '美国', flag: '🇺🇸' },
  { code: 'UK', name: '英国', flag: '🇬🇧' },
  { code: 'CN', name: '中国', flag: '🇨🇳' },
  { code: 'RU', name: '俄罗斯', flag: '🇷🇺' },
  { code: 'IN', name: '印度', flag: '🇮🇳' },
  { code: 'DE', name: '德国', flag: '🇩🇪' },
  { code: 'FR', name: '法国', flag: '🇫🇷' }
];

export function SmsManagement() {
  const [providers, setProviders] = useState<SmsProvider[]>(mockProviders);
  const [orders, setOrders] = useState<SmsOrder[]>(mockOrders);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showOrderDialog, setShowOrderDialog] = useState(false);
  const [showApiKey, setShowApiKey] = useState<string | null>(null);
  const [newProvider, setNewProvider] = useState({
    name: '',
    type: 'sms-activate' as SmsProvider['type'],
    apiKey: '',
    priority: 1
  });
  const [newOrder, setNewOrder] = useState({
    service: 'WhatsApp',
    country: 'US',
    quantity: 1
  });

  const handleAddProvider = () => {
    if (!newProvider.name || !newProvider.apiKey) {
      toast.error('请填写完整信息');
      return;
    }

    const provider: SmsProvider = {
      id: Date.now().toString(),
      name: newProvider.name,
      type: newProvider.type,
      apiKey: newProvider.apiKey,
      status: 'active',
      balance: 0,
      successRate: 0,
      avgDeliveryTime: 0,
      totalNumbers: 0,
      priority: newProvider.priority,
      isDefault: false,
      supportedCountries: []
    };

    setProviders([...providers, provider]);
    setNewProvider({ name: '', type: 'sms-activate', apiKey: '', priority: 1 });
    setShowAddDialog(false);
    toast.success('短信服务商添加成功');
  };

  const handleToggleStatus = (id: string) => {
    setProviders(providers.map(p => 
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
    toast.success('状态更新成功');
  };

  const handleSetDefault = (id: string) => {
    setProviders(providers.map(p => ({
      ...p,
      isDefault: p.id === id
    })));
    toast.success('默认服务商设置成功');
  };

  const handleDeleteProvider = (id: string) => {
    setProviders(providers.filter(p => p.id !== id));
    toast.success('服务商删除成功');
  };

  const handleCreateOrder = () => {
    const newSmsOrder: SmsOrder = {
      id: Date.now().toString(),
      providerId: providers.find(p => p.isDefault)?.id || providers[0].id,
      providerName: providers.find(p => p.isDefault)?.name || providers[0].name,
      phoneNumber: `+${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      country: newOrder.country,
      service: newOrder.service,
      status: 'waiting',
      cost: 0.15,
      createTime: new Date().toLocaleString('zh-CN'),
      expiryTime: new Date(Date.now() + 20 * 60 * 1000).toLocaleString('zh-CN')
    };

    setOrders([newSmsOrder, ...orders]);
    setShowOrderDialog(false);
    toast.success('号码订购成功');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">活跃</Badge>;
      case 'inactive':
        return <Badge variant="secondary">停用</Badge>;
      case 'waiting':
        return <Badge className="bg-yellow-100 text-yellow-800">等待短信</Badge>;
      case 'received':
        return <Badge className="bg-green-100 text-green-800">已接收</Badge>;
      case 'expired':
        return <Badge variant="destructive">已过期</Badge>;
      case 'cancelled':
        return <Badge variant="secondary">已取消</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCountryFlag = (code: string) => {
    const country = countryList.find(c => c.code === code);
    return country ? `${country.flag} ${country.name}` : code;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>短信管理</h2>
          <p className="text-muted-foreground">管理短信接码服务商和号码订单</p>
        </div>
      </div>

      <Tabs defaultValue="providers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="providers">服务商管理</TabsTrigger>
          <TabsTrigger value="orders">号码订单</TabsTrigger>
          <TabsTrigger value="settings">配置设置</TabsTrigger>
        </TabsList>

        <TabsContent value="providers" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>短信服务商</h3>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  添加服务商
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>添加短信服务商</DialogTitle>
                  <DialogDescription>
                    配置新的短信接码服务商，包括API密钥和相关设置。
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">服务商名称</Label>
                    <Input
                      id="name"
                      value={newProvider.name}
                      onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
                      placeholder="输入服务商名称"
                    />
                  </div>
                  <div>
                    <Label htmlFor="type">服务商类型</Label>
                    <Select value={newProvider.type} onValueChange={(value: SmsProvider['type']) => 
                      setNewProvider({ ...newProvider, type: value })
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sms-activate">SMS-Activate</SelectItem>
                        <SelectItem value="5sim">5SIM</SelectItem>
                        <SelectItem value="smshub">SMSHub</SelectItem>
                        <SelectItem value="tiger-sms">Tiger SMS</SelectItem>
                        <SelectItem value="other">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="apiKey">API Key</Label>
                    <Input
                      id="apiKey"
                      type="password"
                      value={newProvider.apiKey}
                      onChange={(e) => setNewProvider({ ...newProvider, apiKey: e.target.value })}
                      placeholder="输入API密钥"
                    />
                  </div>
                  <div>
                    <Label htmlFor="priority">优先级</Label>
                    <Input
                      id="priority"
                      type="number"
                      min="1"
                      value={newProvider.priority}
                      onChange={(e) => setNewProvider({ ...newProvider, priority: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                      取消
                    </Button>
                    <Button onClick={handleAddProvider}>
                      添加
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {providers.map((provider) => (
              <Card key={provider.id}>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CardTitle className="text-lg">{provider.name}</CardTitle>
                      {provider.isDefault && (
                        <Badge variant="default">默认</Badge>
                      )}
                      {getStatusBadge(provider.status)}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch 
                        checked={provider.status === 'active'}
                        onCheckedChange={() => handleToggleStatus(provider.id)}
                      />
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleSetDefault(provider.id)}
                        disabled={provider.isDefault}
                      >
                        设为默认
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteProvider(provider.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">余额</Label>
                      <div>${provider.balance.toFixed(2)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">成功率</Label>
                      <div>{provider.successRate}%</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">平均接收时间</Label>
                      <div>{provider.avgDeliveryTime}秒</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">总接收数</Label>
                      <div>{provider.totalNumbers}</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Label className="text-sm text-muted-foreground">支持国家</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {provider.supportedCountries.map((country) => (
                        <Badge key={country} variant="outline" className="text-xs">
                          {getCountryFlag(country)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center space-x-2">
                    <Label className="text-sm text-muted-foreground">API Key:</Label>
                    <div className="flex items-center space-x-2">
                      <code className="text-sm bg-muted px-2 py-1 rounded">
                        {showApiKey === provider.id ? provider.apiKey : provider.apiKey.replace(/./g, '*').slice(0, -4) + provider.apiKey.slice(-4)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowApiKey(showApiKey === provider.id ? null : provider.id)}
                      >
                        {showApiKey === provider.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>号码订单</h3>
            <div className="flex space-x-2">
              <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Phone className="h-4 w-4 mr-2" />
                    订购号码
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>订购接码号码</DialogTitle>
                    <DialogDescription>
                      选择国家和服务类型来订购短信接码号码。
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="service">服务类型</Label>
                      <Select value={newOrder.service} onValueChange={(value) => 
                        setNewOrder({ ...newOrder, service: value })
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceList.map((service) => (
                            <SelectItem key={service} value={service}>{service}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="country">国家</Label>
                      <Select value={newOrder.country} onValueChange={(value) => 
                        setNewOrder({ ...newOrder, country: value })
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {countryList.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.flag} {country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="quantity">数量</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        max="10"
                        value={newOrder.quantity}
                        onChange={(e) => setNewOrder({ ...newOrder, quantity: parseInt(e.target.value) || 1 })}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setShowOrderDialog(false)}>
                        取消
                      </Button>
                      <Button onClick={handleCreateOrder}>
                        订购 ($0.15)
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                刷新
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">订单ID</th>
                      <th className="text-left p-4">服务商</th>
                      <th className="text-left p-4">号码</th>
                      <th className="text-left p-4">国家</th>
                      <th className="text-left p-4">服务</th>
                      <th className="text-left p-4">状态</th>
                      <th className="text-left p-4">验证码</th>
                      <th className="text-left p-4">费用</th>
                      <th className="text-left p-4">创建时间</th>
                      <th className="text-left p-4">过期时间</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b">
                        <td className="p-4 font-mono text-sm">{order.id}</td>
                        <td className="p-4">{order.providerName}</td>
                        <td className="p-4 font-mono">{order.phoneNumber}</td>
                        <td className="p-4">{getCountryFlag(order.country)}</td>
                        <td className="p-4">{order.service}</td>
                        <td className="p-4">{getStatusBadge(order.status)}</td>
                        <td className="p-4">
                          {order.smsCode ? (
                            <code className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                              {order.smsCode}
                            </code>
                          ) : '-'}
                        </td>
                        <td className="p-4">${order.cost.toFixed(2)}</td>
                        <td className="p-4 text-sm">{order.createTime}</td>
                        <td className="p-4 text-sm">{order.expiryTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>全局配置</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="timeout">号码有效期（分钟）</Label>
                  <Input id="timeout" type="number" defaultValue="20" />
                </div>
                <div>
                  <Label htmlFor="retry">重试次数</Label>
                  <Input id="retry" type="number" defaultValue="3" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>自动切换服务商</Label>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <span className="text-sm text-muted-foreground">
                    当前服务商无可用号码时自动切换到下一个服务商
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>启用短信重复检查</Label>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <span className="text-sm text-muted-foreground">
                    检查重复的短信验证码，避免使用已用过的号码
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>自动取消过期订单</Label>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <span className="text-sm text-muted-foreground">
                    自动取消超时未接收到短信的订单并申请退款
                  </span>
                </div>
              </div>

              <Button>保存配置</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}