import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PlusCircle, Settings, Trash2, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface CaptchaProvider {
  id: string;
  name: string;
  type: '2captcha' | 'rucaptcha' | 'anticaptcha' | 'deathbycaptcha' | 'other';
  apiKey: string;
  status: 'active' | 'inactive';
  balance: number;
  successRate: number;
  avgResponseTime: number;
  totalSolved: number;
  priority: number;
  isDefault: boolean;
}

interface CaptchaOrder {
  id: string;
  providerId: string;
  providerName: string;
  type: 'recaptcha' | 'hcaptcha' | 'funcaptcha' | 'image' | 'text';
  status: 'pending' | 'solving' | 'solved' | 'failed';
  cost: number;
  createTime: string;
  solveTime?: string;
  result?: string;
}

const mockProviders: CaptchaProvider[] = [
  {
    id: '1',
    name: '2captcha',
    type: '2captcha',
    apiKey: '***************d1a2',
    status: 'active',
    balance: 15.67,
    successRate: 98.5,
    avgResponseTime: 45,
    totalSolved: 2543,
    priority: 1,
    isDefault: true
  },
  {
    id: '2',
    name: 'RuCaptcha',
    type: 'rucaptcha',
    apiKey: '***************b3c4',
    status: 'active',
    balance: 8.23,
    successRate: 97.2,
    avgResponseTime: 52,
    totalSolved: 1876,
    priority: 2,
    isDefault: false
  },
  {
    id: '3',
    name: 'AntiCaptcha',
    type: 'anticaptcha',
    apiKey: '***************e5f6',
    status: 'inactive',
    balance: 0.00,
    successRate: 96.8,
    avgResponseTime: 38,
    totalSolved: 892,
    priority: 3,
    isDefault: false
  }
];

const mockOrders: CaptchaOrder[] = [
  {
    id: '1',
    providerId: '1',
    providerName: '2captcha',
    type: 'recaptcha',
    status: 'solved',
    cost: 0.003,
    createTime: '2024-01-20 14:30:25',
    solveTime: '2024-01-20 14:31:08',
    result: '03AGdBq26...'
  },
  {
    id: '2',
    providerId: '2',
    providerName: 'RuCaptcha',
    type: 'hcaptcha',
    status: 'solving',
    cost: 0.002,
    createTime: '2024-01-20 14:28:15'
  },
  {
    id: '3',
    providerId: '1',
    providerName: '2captcha',
    type: 'image',
    status: 'failed',
    cost: 0.001,
    createTime: '2024-01-20 14:25:42'
  }
];

export function CaptchaManagement() {
  const [providers, setProviders] = useState<CaptchaProvider[]>(mockProviders);
  const [orders, setOrders] = useState<CaptchaOrder[]>(mockOrders);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showApiKey, setShowApiKey] = useState<string | null>(null);
  const [newProvider, setNewProvider] = useState({
    name: '',
    type: '2captcha' as CaptchaProvider['type'],
    apiKey: '',
    priority: 1
  });

  const handleAddProvider = () => {
    if (!newProvider.name || !newProvider.apiKey) {
      toast.error('请填写完整信息');
      return;
    }

    const provider: CaptchaProvider = {
      id: Date.now().toString(),
      name: newProvider.name,
      type: newProvider.type,
      apiKey: newProvider.apiKey,
      status: 'active',
      balance: 0,
      successRate: 0,
      avgResponseTime: 0,
      totalSolved: 0,
      priority: newProvider.priority,
      isDefault: false
    };

    setProviders([...providers, provider]);
    setNewProvider({ name: '', type: '2captcha', apiKey: '', priority: 1 });
    setShowAddDialog(false);
    toast.success('打码服务商添加成功');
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">活跃</Badge>;
      case 'inactive':
        return <Badge variant="secondary">停用</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">待处理</Badge>;
      case 'solving':
        return <Badge className="bg-blue-100 text-blue-800">处理中</Badge>;
      case 'solved':
        return <Badge className="bg-green-100 text-green-800">已完成</Badge>;
      case 'failed':
        return <Badge variant="destructive">失败</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCaptchaTypeName = (type: string) => {
    const types: Record<string, string> = {
      'recaptcha': 'reCAPTCHA',
      'hcaptcha': 'hCaptcha',
      'funcaptcha': 'FunCaptcha',
      'image': '图片验证码',
      'text': '文字验证码'
    };
    return types[type] || type;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>打码管理</h2>
          <p className="text-muted-foreground">管理打码服务商和验证码订单</p>
        </div>
      </div>

      <Tabs defaultValue="providers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="providers">服务商管理</TabsTrigger>
          <TabsTrigger value="orders">订单记录</TabsTrigger>
          <TabsTrigger value="settings">配置设置</TabsTrigger>
        </TabsList>

        <TabsContent value="providers" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>打码服务商</h3>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  添加服务商
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>添加打码服务商</DialogTitle>
                  <DialogDescription>
                    配置新的验证码识别服务商，包括API密钥和相关设置。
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
                    <Select value={newProvider.type} onValueChange={(value: CaptchaProvider['type']) => 
                      setNewProvider({ ...newProvider, type: value })
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2captcha">2captcha</SelectItem>
                        <SelectItem value="rucaptcha">RuCaptcha</SelectItem>
                        <SelectItem value="anticaptcha">AntiCaptcha</SelectItem>
                        <SelectItem value="deathbycaptcha">DeathByCaptcha</SelectItem>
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
                      <Label className="text-sm text-muted-foreground">平均响应时间</Label>
                      <div>{provider.avgResponseTime}秒</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">总解决数</Label>
                      <div>{provider.totalSolved}</div>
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
            <h3>验证码订单</h3>
            <Button variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              刷新
            </Button>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left p-4">订单ID</th>
                      <th className="text-left p-4">服务商</th>
                      <th className="text-left p-4">类型</th>
                      <th className="text-left p-4">状态</th>
                      <th className="text-left p-4">费用</th>
                      <th className="text-left p-4">创建时间</th>
                      <th className="text-left p-4">完成时间</th>
                      <th className="text-left p-4">结果</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b">
                        <td className="p-4 font-mono text-sm">{order.id}</td>
                        <td className="p-4">{order.providerName}</td>
                        <td className="p-4">{getCaptchaTypeName(order.type)}</td>
                        <td className="p-4">{getStatusBadge(order.status)}</td>
                        <td className="p-4">${order.cost.toFixed(3)}</td>
                        <td className="p-4 text-sm">{order.createTime}</td>
                        <td className="p-4 text-sm">{order.solveTime || '-'}</td>
                        <td className="p-4">
                          {order.result ? (
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                              {order.result.slice(0, 10)}...
                            </code>
                          ) : '-'}
                        </td>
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
                  <Label htmlFor="timeout">超时时间（秒）</Label>
                  <Input id="timeout" type="number" defaultValue="120" />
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
                    当前服务商失败时自动切换到下一个可用服务商
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>启用负载均衡</Label>
                <div className="flex items-center space-x-2">
                  <Switch />
                  <span className="text-sm text-muted-foreground">
                    根据服务商性能自动分配订单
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