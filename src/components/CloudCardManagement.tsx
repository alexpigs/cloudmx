import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Search, Plus, Edit, Trash2, Eye, Tag, Users, Download } from 'lucide-react';

interface CloudCard {
  id: string;
  name: string;
  description: string;
  type: 'basic' | 'premium' | 'enterprise';
  status: 'active' | 'inactive' | 'draft';
  price: number;
  originalPrice?: number;
  features: string[];
  tags: string[];
  salesCount: number;
  stockCount: number;
  rating: number;
  createdDate: string;
  updatedDate: string;
  createdBy: string;
}

interface UserCloudCard {
  id: string;
  userId: string;
  userName: string;
  cardId: string;
  cardName: string;
  activationCode: string;
  status: 'active' | 'expired' | 'revoked';
  purchaseDate: string;
  expiryDate: string;
  usageCount: number;
  lastUsed?: string;
}

const mockCloudCards: CloudCard[] = [
  {
    id: '1',
    name: '基础云卡',
    description: '适合个人用户的基础功能云卡',
    type: 'basic',
    status: 'active',
    price: 99,
    originalPrice: 129,
    features: ['云存储 10GB', '基础API调用', '标准技术支持'],
    tags: ['个人', '基础', '入门'],
    salesCount: 1250,
    stockCount: 500,
    rating: 4.2,
    createdDate: '2024-01-15',
    updatedDate: '2024-12-01',
    createdBy: '管理员'
  },
  {
    id: '2',
    name: '专业云卡',
    description: '为专业开发者设计的高性能云卡',
    type: 'premium',
    status: 'active',
    price: 299,
    originalPrice: 399,
    features: ['云存储 100GB', '高级API调用', '优先技术支持'],
    tags: ['专业', '开发者', '高级'],
    salesCount: 890,
    stockCount: 200,
    rating: 4.7,
    createdDate: '2024-02-01',
    updatedDate: '2024-11-28',
    createdBy: '管理员'
  }
];

const mockUserCards: UserCloudCard[] = [
  {
    id: '1',
    userId: '1',
    userName: '张三',
    cardId: '1',
    cardName: '基础云卡',
    activationCode: 'BC-2024-001-ABC123',
    status: 'active',
    purchaseDate: '2024-12-08',
    expiryDate: '2025-12-08',
    usageCount: 45,
    lastUsed: '2024-12-10'
  },
  {
    id: '2',
    userId: '2',
    userName: '李四',
    cardId: '2',
    cardName: '专业云卡',
    activationCode: 'PC-2024-002-XYZ789',
    status: 'active',
    purchaseDate: '2024-12-09',
    expiryDate: '2025-12-09',
    usageCount: 12,
    lastUsed: '2024-12-10'
  }
];

export function CloudCardManagement() {
  const [activeTab, setActiveTab] = useState<'cards' | 'user-cards'>('cards');
  const [cloudCards, setCloudCards] = useState<CloudCard[]>(mockCloudCards);
  const [userCards, setUserCards] = useState<UserCloudCard[]>(mockUserCards);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUserCardDialogOpen, setIsUserCardDialogOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<CloudCard | null>(null);

  const filteredCards = cloudCards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || card.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredUserCards = userCards.filter(card => {
    const matchesSearch = card.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.cardName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.activationCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || card.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'revoked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'basic': return 'bg-blue-100 text-blue-800';
      case 'premium': return 'bg-purple-100 text-purple-800';
      case 'enterprise': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '激活';
      case 'inactive': return '停用';
      case 'draft': return '草稿';
      case 'expired': return '已过期';
      case 'revoked': return '已撤销';
      default: return status;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'basic': return '基础版';
      case 'premium': return '专业版';
      case 'enterprise': return '企业版';
      default: return type;
    }
  };

  const handleEditCard = (card: CloudCard) => {
    setEditingCard(card);
    setIsDialogOpen(true);
  };

  const handleDeleteCard = (cardId: string) => {
    setCloudCards(cloudCards.filter(card => card.id !== cardId));
  };

  const handleRevokeUserCard = (cardId: string) => {
    setUserCards(userCards.map(card => 
      card.id === cardId ? { ...card, status: 'revoked' as const } : card
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">云卡管理</h2>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            导出数据
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {activeTab === 'cards' ? '添加云卡' : '发放云卡'}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingCard ? '编辑云卡' : '添加云卡'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>云卡名称</Label>
                    <Input placeholder="请输入云卡名称" defaultValue={editingCard?.name} />
                  </div>
                  <div>
                    <Label>类型</Label>
                    <Select defaultValue={editingCard?.type}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">基础版</SelectItem>
                        <SelectItem value="premium">专业版</SelectItem>
                        <SelectItem value="enterprise">企业版</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>描述</Label>
                  <Textarea placeholder="请输入云卡描述" defaultValue={editingCard?.description} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>价格</Label>
                    <Input type="number" placeholder="99" defaultValue={editingCard?.price} />
                  </div>
                  <div>
                    <Label>原价</Label>
                    <Input type="number" placeholder="129" defaultValue={editingCard?.originalPrice} />
                  </div>
                  <div>
                    <Label>库存</Label>
                    <Input type="number" placeholder="500" defaultValue={editingCard?.stockCount} />
                  </div>
                </div>
                <div>
                  <Label>功能特性（每行一个）</Label>
                  <Textarea 
                    placeholder="云存储 10GB&#10;基础API调用&#10;标准技术支持" 
                    defaultValue={editingCard?.features.join('\n')}
                  />
                </div>
                <div>
                  <Label>标签（用逗号分隔）</Label>
                  <Input 
                    placeholder="个人,基础,入门" 
                    defaultValue={editingCard?.tags.join(',')}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked={editingCard?.status === 'active'} />
                  <Label>立即激活</Label>
                </div>
                <Button className="w-full">
                  {editingCard ? '更新云卡' : '创建云卡'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 标签页 */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === 'cards' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('cards')}
          className="rounded-md"
        >
          云卡产品
        </Button>
        <Button
          variant={activeTab === 'user-cards' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('user-cards')}
          className="rounded-md"
        >
          用户云卡
        </Button>
      </div>

      {activeTab === 'cards' && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>云卡统计</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{cloudCards.length}</div>
                  <div className="text-sm text-gray-600">总云卡数</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {cloudCards.filter(c => c.status === 'active').length}
                  </div>
                  <div className="text-sm text-gray-600">激活云卡</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {cloudCards.reduce((sum, c) => sum + c.salesCount, 0).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">总销量</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {cloudCards.reduce((sum, c) => sum + c.stockCount, 0).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">总库存</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>云卡列表</CardTitle>
                <div className="flex items-center space-x-4">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部状态</SelectItem>
                      <SelectItem value="active">激活</SelectItem>
                      <SelectItem value="inactive">停用</SelectItem>
                      <SelectItem value="draft">草稿</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="搜索云卡..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>云卡名称</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>价格</TableHead>
                    <TableHead>销量</TableHead>
                    <TableHead>库存</TableHead>
                    <TableHead>评分</TableHead>
                    <TableHead>标签</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCards.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{card.name}</div>
                          <div className="text-sm text-gray-500">{card.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getTypeColor(card.type)}>
                          {getTypeText(card.type)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(card.status)}>
                          {getStatusText(card.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">¥{card.price}</span>
                          {card.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">¥{card.originalPrice}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{card.salesCount.toLocaleString()}</TableCell>
                      <TableCell>{card.stockCount.toLocaleString()}</TableCell>
                      <TableCell>{card.rating}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {card.tags.slice(0, 2).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {card.tags.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{card.tags.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{card.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditCard(card)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteCard(card.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === 'user-cards' && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>用户云卡统计</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{userCards.length}</div>
                  <div className="text-sm text-gray-600">总发放数</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {userCards.filter(c => c.status === 'active').length}
                  </div>
                  <div className="text-sm text-gray-600">激活中</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {userCards.filter(c => c.status === 'expired').length}
                  </div>
                  <div className="text-sm text-gray-600">已过期</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-600">
                    {userCards.filter(c => c.status === 'revoked').length}
                  </div>
                  <div className="text-sm text-gray-600">已撤销</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>用户云卡列表</CardTitle>
                <div className="flex items-center space-x-4">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部状态</SelectItem>
                      <SelectItem value="active">激活</SelectItem>
                      <SelectItem value="expired">已过期</SelectItem>
                      <SelectItem value="revoked">已撤销</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="搜索用户云卡..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>用户</TableHead>
                    <TableHead>云卡</TableHead>
                    <TableHead>激活码</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>购买时间</TableHead>
                    <TableHead>到期时间</TableHead>
                    <TableHead>使用次数</TableHead>
                    <TableHead>最后使用</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUserCards.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell>{card.userName}</TableCell>
                      <TableCell>{card.cardName}</TableCell>
                      <TableCell className="font-mono text-sm">{card.activationCode}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(card.status)}>
                          {getStatusText(card.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>{card.purchaseDate}</TableCell>
                      <TableCell>{card.expiryDate}</TableCell>
                      <TableCell>{card.usageCount}</TableCell>
                      <TableCell>{card.lastUsed || '-'}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {card.status === 'active' && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRevokeUserCard(card.id)}
                            >
                              撤销
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}