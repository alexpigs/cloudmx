import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PaginationWrapper } from './PaginationWrapper';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, Plus, Edit, Trash2, Tag, Link, Unlink, Palette, Type, Hash, Archive, Copy, Eye, Smartphone, Play, Pause, RotateCcw, Settings } from 'lucide-react';

interface Tag {
  id: string;
  name: string;
  description: string;
  color: string;
  category: 'feature' | 'user-type' | 'level' | 'custom';
  usageCount: number;
  createdDate: string;
  createdBy: string;
  // 自定义格式属性
  format: {
    usePrefix: boolean;
    prefix: string;
    useSuffix: boolean;
    suffix: string;
    useIcon: boolean;
    icon: string;
    fontSize: 'small' | 'medium' | 'large';
    fontWeight: 'normal' | 'medium' | 'bold';
    borderStyle: 'none' | 'solid' | 'dashed' | 'dotted';
    borderRadius: 'none' | 'small' | 'medium' | 'large' | 'full';
  };
  isTemplate: boolean;
}

interface CloudCard {
  id: string;
  name: string;
  type: string;
  tags: string[];
}

interface PhoneEnvironment {
  id: string;
  name: string;
  status: 'not_created' | 'stopped' | 'running' | 'error';
  tagId: string;
  cloudCardId: string;
  createdAt: string;
  lastStarted?: string;
  proxyId?: string;
  systemVersion: string;
  screenResolution: string;
  memory: string;
  storage: string;
}

const mockTags: Tag[] = [
  {
    id: '1',
    name: '个人',
    description: '适合个人用户使用',
    color: 'blue',
    category: 'user-type',
    usageCount: 5,
    createdDate: '2024-01-15',
    createdBy: '管理员',
    format: {
      usePrefix: false,
      prefix: '',
      useSuffix: false,
      suffix: '',
      useIcon: true,
      icon: '👤',
      fontSize: 'medium',
      fontWeight: 'medium',
      borderStyle: 'solid',
      borderRadius: 'medium'
    },
    isTemplate: false
  },
  {
    id: '2',
    name: '企业',
    description: '面向企业用户',
    color: 'purple',
    category: 'user-type',
    usageCount: 3,
    createdDate: '2024-01-16',
    createdBy: '管理员',
    format: {
      usePrefix: true,
      prefix: '[商业]',
      useSuffix: false,
      suffix: '',
      useIcon: false,
      icon: '',
      fontSize: 'medium',
      fontWeight: 'bold',
      borderStyle: 'solid',
      borderRadius: 'small'
    },
    isTemplate: false
  },
];

const mockCloudCards: CloudCard[] = [
  {
    id: '1',
    name: '基础云卡',
    type: 'basic',
    tags: ['个人', '基础']
  },
  {
    id: '2',
    name: '专业云卡',
    type: 'premium',
    tags: ['企业', '高级']
  },
  {
    id: '3',
    name: '企业云卡',
    type: 'enterprise',
    tags: ['企业', '高级']
  }
];

const mockPhoneEnvironments: PhoneEnvironment[] = [
  {
    id: 'env-1',
    name: '个人环境-001',
    status: 'running',
    tagId: '1',
    cloudCardId: '1',
    createdAt: '2024-01-15 10:30:00',
    lastStarted: '2024-01-20 09:15:00',
    proxyId: 'proxy-us-001',
    systemVersion: 'Android 12',
    screenResolution: '1080x1920',
    memory: '4GB',
    storage: '64GB'
  },
  {
    id: 'env-2',
    name: '个人环境-002',
    status: 'stopped',
    tagId: '1',
    cloudCardId: '1',
    createdAt: '2024-01-15 11:00:00',
    lastStarted: '2024-01-19 14:30:00',
    proxyId: 'proxy-uk-002',
    systemVersion: 'Android 12',
    screenResolution: '1080x1920',
    memory: '4GB',
    storage: '64GB'
  },
  {
    id: 'env-3',
    name: '个人环境-003',
    status: 'not_created',
    tagId: '1',
    cloudCardId: '1',
    createdAt: '2024-01-16 08:00:00',
    systemVersion: 'Android 12',
    screenResolution: '1080x1920',
    memory: '4GB',
    storage: '64GB'
  },
  {
    id: 'env-4',
    name: '企业环境-001',
    status: 'running',
    tagId: '2',
    cloudCardId: '2',
    createdAt: '2024-01-16 14:20:00',
    lastStarted: '2024-01-20 08:00:00',
    proxyId: 'proxy-de-003',
    systemVersion: 'Android 13',
    screenResolution: '1440x2560',
    memory: '8GB',
    storage: '128GB'
  },
  {
    id: 'env-5',
    name: '企业环境-002',
    status: 'running',
    tagId: '2',
    cloudCardId: '2',
    createdAt: '2024-01-16 15:00:00',
    lastStarted: '2024-01-20 08:30:00',
    proxyId: 'proxy-jp-004',
    systemVersion: 'Android 13',
    screenResolution: '1440x2560',
    memory: '8GB',
    storage: '128GB'
  },
  {
    id: 'env-6',
    name: '企业环境-003',
    status: 'error',
    tagId: '2',
    cloudCardId: '2',
    createdAt: '2024-01-17 09:00:00',
    lastStarted: '2024-01-19 16:00:00',
    proxyId: 'proxy-ca-005',
    systemVersion: 'Android 13',
    screenResolution: '1440x2560',
    memory: '8GB',
    storage: '128GB'
  }
];

export function TagManagementNew() {
  const [activeTab, setActiveTab] = useState<'tags' | 'templates' | 'associations'>('tags');
  const [tags, setTags] = useState<Tag[]>(mockTags);
  const [cloudCards, setCloudCards] = useState<CloudCard[]>(mockCloudCards);
  const [phoneEnvironments, setPhoneEnvironments] = useState<PhoneEnvironment[]>(mockPhoneEnvironments);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEnvDialogOpen, setIsEnvDialogOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [selectedTagForEnv, setSelectedTagForEnv] = useState<Tag | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTags = tags.filter(tag => {
    const matchesSearch = tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tag.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || tag.category === categoryFilter;
    const matchesTemplate = activeTab === 'templates' ? tag.isTemplate : !tag.isTemplate;
    return matchesSearch && matchesCategory && matchesTemplate;
  });

  const totalPages = Math.ceil(filteredTags.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTags = filteredTags.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'feature': return 'bg-blue-100 text-blue-800';
      case 'user-type': return 'bg-green-100 text-green-800';
      case 'level': return 'bg-purple-100 text-purple-800';
      case 'custom': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'feature': return '功能';
      case 'user-type': return '用户类型';
      case 'level': return '等级';
      case 'custom': return '自定义';
      default: return category;
    }
  };

  const getTagColor = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-800',
      green: 'bg-green-100 text-green-800',
      purple: 'bg-purple-100 text-purple-800',
      orange: 'bg-orange-100 text-orange-800',
      cyan: 'bg-cyan-100 text-cyan-800',
      red: 'bg-red-100 text-red-800',
      yellow: 'bg-yellow-100 text-yellow-800'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-800';
  };

  const renderFormattedTag = (tag: Tag) => {
    const { format } = tag;
    const displayText = `${format.usePrefix ? format.prefix : ''}${format.useIcon ? format.icon : ''}${tag.name}${format.useSuffix ? format.suffix : ''}`;
    
    const fontSize = format.fontSize === 'small' ? 'text-xs' : 
                    format.fontSize === 'large' ? 'text-base' : 'text-sm';
    
    const fontWeight = format.fontWeight === 'normal' ? 'font-normal' : 
                      format.fontWeight === 'bold' ? 'font-bold' : 'font-medium';
    
    const borderStyle = format.borderStyle === 'none' ? 'border-none' :
                       format.borderStyle === 'dashed' ? 'border-dashed' :
                       format.borderStyle === 'dotted' ? 'border-dotted' : 'border-solid';
    
    const borderRadius = format.borderRadius === 'none' ? 'rounded-none' :
                        format.borderRadius === 'small' ? 'rounded-sm' :
                        format.borderRadius === 'large' ? 'rounded-lg' :
                        format.borderRadius === 'full' ? 'rounded-full' : 'rounded-md';
    
    return (
      <Badge 
        className={`${getTagColor(tag.color)} ${fontSize} ${fontWeight} ${borderStyle} ${borderRadius} border`}
      >
        {displayText}
      </Badge>
    );
  };

  const handleEditTag = (tag: Tag) => {
    setEditingTag(tag);
    setIsDialogOpen(true);
  };

  const handleDeleteTag = (tagId: string) => {
    const tag = tags.find(t => t.id === tagId);
    if (tag && tag.usageCount > 0 && !tag.isTemplate) {
      alert('该标签正在使用中，无法删除');
      return;
    }
    setTags(tags.filter(tag => tag.id !== tagId));
  };

  const handleViewEnvironments = (tag: Tag) => {
    setSelectedTagForEnv(tag);
    setIsEnvDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'stopped': return 'bg-gray-100 text-gray-800';
      case 'not_created': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'stopped': return '已停止';
      case 'not_created': return '未创建';
      case 'error': return '错误';
      default: return status;
    }
  };

  const handleEnvironmentAction = (envId: string, action: 'start' | 'stop' | 'delete' | 'restart') => {
    const runningCount = phoneEnvironments.filter(env => 
      env.tagId === selectedTagForEnv?.id && env.status === 'running'
    ).length;

    if (action === 'start' && runningCount >= 4) {
      alert('最多只能同时运行4个环境实例');
      return;
    }

    setPhoneEnvironments(prevEnvs => 
      prevEnvs.map(env => {
        if (env.id === envId) {
          switch (action) {
            case 'start':
              return { ...env, status: 'running' as const, lastStarted: new Date().toLocaleString() };
            case 'stop':
              return { ...env, status: 'stopped' as const };
            case 'restart':
              return { ...env, status: 'running' as const, lastStarted: new Date().toLocaleString() };
            case 'delete':
              return { ...env, status: 'not_created' as const };
            default:
              return env;
          }
        }
        return env;
      })
    );
  };

  const handleCreateEnvironment = (tagId: string) => {
    const envCount = phoneEnvironments.filter(env => env.tagId === tagId).length;
    if (envCount >= 50) {
      alert('该标签下的环境数量已达到上限（50个）');
      return;
    }

    const newEnv: PhoneEnvironment = {
      id: `env-${Date.now()}`,
      name: `环境-${String(envCount + 1).padStart(3, '0')}`,
      status: 'stopped',
      tagId: tagId,
      cloudCardId: '1',
      createdAt: new Date().toLocaleString(),
      systemVersion: 'Android 12',
      screenResolution: '1080x1920',
      memory: '4GB',
      storage: '64GB'
    };

    setPhoneEnvironments(prev => [...prev, newEnv]);
  };

  const getTagEnvironments = (tagId: string) => {
    return phoneEnvironments.filter(env => env.tagId === tagId);
  };

  const getRunningEnvironmentCount = (tagId: string) => {
    return phoneEnvironments.filter(env => env.tagId === tagId && env.status === 'running').length;
  };

  const tagEnvironments = selectedTagForEnv ? getTagEnvironments(selectedTagForEnv.id) : [];
  const runningCount = selectedTagForEnv ? getRunningEnvironmentCount(selectedTagForEnv.id) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Tag className="h-6 w-6 text-blue-600" />
          <h2>标签管理</h2>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {activeTab === 'templates' ? '添加模板' : '添加标签'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>{editingTag ? '编辑标签' : '添加标签'}</DialogTitle>
              <DialogDescription>
                {editingTag ? '修改标签信息和格式设置' : '创建新的标签并设置自定义格式'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>标签名称</Label>
                <Input placeholder="请输入标签名称" defaultValue={editingTag?.name} />
              </div>
              <Button className="w-full">
                {editingTag ? '更新标签' : '创建标签'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 手机环境管理Dialog */}
      <Dialog open={isEnvDialogOpen} onOpenChange={setIsEnvDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Smartphone className="h-5 w-5" />
              <span>手机环境管理 - {selectedTagForEnv?.name}</span>
            </DialogTitle>
            <DialogDescription>
              管理该标签下的所有手机环境，支持创建、启动、停止和删除操作。最多可创建50个环境，同时运行4个实例。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  环境总数: {tagEnvironments.length}/50
                </div>
                <div className="text-sm text-gray-600">
                  运行中: {runningCount}/4
                </div>
              </div>
              <Button 
                onClick={() => selectedTagForEnv && handleCreateEnvironment(selectedTagForEnv.id)}
                disabled={tagEnvironments.length >= 50}
              >
                <Plus className="mr-2 h-4 w-4" />
                创建环境
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tagEnvironments.map((env) => (
                <Card key={env.id} className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Smartphone className="h-4 w-4" />
                        <span className="font-medium">{env.name}</span>
                      </div>
                      <Badge className={getStatusColor(env.status)}>
                        {getStatusText(env.status)}
                      </Badge>
                    </div>
                    
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>系统: {env.systemVersion}</div>
                      <div>分辨率: {env.screenResolution}</div>
                      <div>内存: {env.memory}</div>
                      <div>存储: {env.storage}</div>
                      {env.proxyId && <div>代理: {env.proxyId}</div>}
                      {env.lastStarted && <div>最后启动: {env.lastStarted}</div>}
                    </div>

                    <div className="flex space-x-1">
                      {env.status === 'stopped' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleEnvironmentAction(env.id, 'start')}
                          disabled={runningCount >= 4}
                        >
                          <Play className="h-3 w-3" />
                        </Button>
                      )}
                      {env.status === 'running' && (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEnvironmentAction(env.id, 'stop')}
                          >
                            <Pause className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEnvironmentAction(env.id, 'restart')}
                          >
                            <RotateCcw className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                      {env.status === 'not_created' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleEnvironmentAction(env.id, 'start')}
                          disabled={runningCount >= 4}
                        >
                          <Play className="h-3 w-3" />
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEnvironmentAction(env.id, 'delete')}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList>
          <TabsTrigger value="tags">标签管理</TabsTrigger>
          <TabsTrigger value="templates">模板管理</TabsTrigger>
          <TabsTrigger value="associations">关联管理</TabsTrigger>
        </TabsList>

        <TabsContent value="tags" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>标签列表</CardTitle>
                <div className="flex items-center space-x-4">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部分类</SelectItem>
                      <SelectItem value="feature">功能</SelectItem>
                      <SelectItem value="user-type">用户类型</SelectItem>
                      <SelectItem value="level">等级</SelectItem>
                      <SelectItem value="custom">自定义</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="搜索标签..."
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
                    <TableHead>标签预览</TableHead>
                    <TableHead>描述</TableHead>
                    <TableHead>分类</TableHead>
                    <TableHead>使用次数</TableHead>
                    <TableHead>创建者</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentTags.map((tag) => (
                    <TableRow key={tag.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Tag className="h-4 w-4" />
                          {renderFormattedTag(tag)}
                        </div>
                      </TableCell>
                      <TableCell>{tag.description}</TableCell>
                      <TableCell>
                        <Badge className={getCategoryColor(tag.category)}>
                          {getCategoryText(tag.category)}
                        </Badge>
                      </TableCell>
                      <TableCell>{tag.usageCount}</TableCell>
                      <TableCell>{tag.createdBy}</TableCell>
                      <TableCell>{tag.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewEnvironments(tag)}
                            title="查看手机环境"
                          >
                            <Smartphone className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditTag(tag)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteTag(tag.id)}
                            disabled={tag.usageCount > 0}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <PaginationWrapper 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>标签模板</CardTitle>
              <div className="text-sm text-gray-500">
                创建可重复使用的标签模板，快速生成具有相同格式的标签
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>模板预览</TableHead>
                    <TableHead>描述</TableHead>
                    <TableHead>分类</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentTags.map((tag) => (
                    <TableRow key={tag.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Archive className="h-4 w-4 text-gray-400" />
                          {renderFormattedTag(tag)}
                        </div>
                      </TableCell>
                      <TableCell>{tag.description}</TableCell>
                      <TableCell>
                        <Badge className={getCategoryColor(tag.category)}>
                          {getCategoryText(tag.category)}
                        </Badge>
                      </TableCell>
                      <TableCell>{tag.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <PaginationWrapper 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="associations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>云卡标签关联</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cloudCards.map((card) => (
                  <div key={card.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{card.name}</h3>
                        <div className="flex gap-2 mt-2">
                          {card.tags.map((tag, index) => (
                            <Badge key={index} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Link className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}