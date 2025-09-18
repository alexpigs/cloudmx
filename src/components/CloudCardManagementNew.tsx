import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PaginationWrapper } from './PaginationWrapper';
import { 
  Smartphone, 
  Plus, 
  Play, 
  Pause, 
  Square, 
  Clock,
  RefreshCw,
  Settings,
  Eye,
  Search,
  Tag,
  Edit,
  X,
  Filter,
  Check,
  UserCheck
} from 'lucide-react';

interface CloudCard {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'inactive' | 'expired';
  expireDate: string;
  environments: CloudEnvironment[];
  maxEnvironments: number;
  maxRunningInstances: number;
}

interface CloudEnvironment {
  id: string;
  name: string;
  androidVersion: string;
  status: 'running' | 'stopped' | 'creating' | 'error';
  createTime: string;
  lastActiveTime: string;
  runningTime: number; // 运行时间（分钟）
  tags: string[];
  agent: {
    name: string;
    status: 'online' | 'offline' | 'busy';
    version: string;
  } | null;
}

const mockCloudCards: CloudCard[] = [
  {
    id: '1',
    name: '专业版云卡 #001',
    type: '专业版',
    status: 'active',
    expireDate: '2025-06-15',
    maxEnvironments: 50,
    maxRunningInstances: 4,
    environments: [
      {
        id: 'env-1',
        name: '测试环境-1',
        androidVersion: 'Android 12',
        status: 'running',
        createTime: '2024-12-01 10:30:00',
        lastActiveTime: '2024-12-10 16:45:00',
        runningTime: 1280,
        tags: ['测试', '自动化', '稳定'],
        agent: {
          name: 'TestAgent-001',
          status: 'online',
          version: 'v2.1.0'
        }
      },
      {
        id: 'env-2',
        name: '开发环境-A',
        androidVersion: 'Android 13',
        status: 'running',
        createTime: '2024-12-02 14:20:00',
        lastActiveTime: '2024-12-10 16:42:00',
        runningTime: 856,
        tags: ['开发', '调试'],
        agent: {
          name: 'DevAgent-002',
          status: 'busy',
          version: 'v2.0.5'
        }
      },
      {
        id: 'env-3',
        name: '生产环境-1',
        androidVersion: 'Android 11',
        status: 'stopped',
        createTime: '2024-12-03 09:15:00',
        lastActiveTime: '2024-12-09 18:30:00',
        runningTime: 0,
        tags: ['生产', '正式', '重要'],
        agent: null
      },
      {
        id: 'env-4',
        name: '测试环境-2',
        androidVersion: 'Android 12',
        status: 'running',
        createTime: '2024-12-04 11:45:00',
        lastActiveTime: '2024-12-10 16:40:00',
        runningTime: 425,
        tags: ['测试', '临时'],
        agent: {
          name: 'TestAgent-003',
          status: 'online',
          version: 'v2.1.0'
        }
      },
      {
        id: 'env-5',
        name: '演示环境',
        androidVersion: 'Android 13',
        status: 'stopped',
        createTime: '2024-12-05 15:30:00',
        lastActiveTime: '2024-12-08 14:20:00',
        runningTime: 0,
        tags: ['演示', 'demo'],
        agent: {
          name: 'DemoAgent-001',
          status: 'offline',
          version: 'v1.9.8'
        }
      }
    ]
  },
  {
    id: '2',
    name: '基础版云卡 #002',
    type: '基础版',
    status: 'active',
    expireDate: '2025-03-20',
    maxEnvironments: 50,
    maxRunningInstances: 4,
    environments: [
      {
        id: 'env-6',
        name: '基础测试环境',
        androidVersion: 'Android 11',
        status: 'running',
        createTime: '2024-12-06 13:20:00',
        lastActiveTime: '2024-12-10 16:38:00',
        runningTime: 320,
        tags: ['基础', '测试'],
        agent: {
          name: 'BasicAgent-001',
          status: 'online',
          version: 'v2.0.2'
        }
      }
    ]
  }
];

export function CloudCardManagementNew() {
  const [cloudCards, setCloudCards] = useState<CloudCard[]>(mockCloudCards);
  const [selectedCard, setSelectedCard] = useState<CloudCard>(cloudCards[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedEnvironment, setSelectedEnvironment] = useState<CloudEnvironment | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isEditTagsDialogOpen, setIsEditTagsDialogOpen] = useState(false);
  const [editingEnvironment, setEditingEnvironment] = useState<CloudEnvironment | null>(null);
  const [newTag, setNewTag] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'stopped': return 'bg-gray-100 text-gray-800';
      case 'creating': return 'bg-blue-100 text-blue-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'stopped': return '已停止';
      case 'creating': return '创建中';
      case 'error': return '错误';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Play className="h-4 w-4" />;
      case 'stopped': return <Pause className="h-4 w-4" />;
      case 'creating': return <RefreshCw className="h-4 w-4 animate-spin" />;
      case 'error': return <Square className="h-4 w-4" />;
      default: return null;
    }
  };

  const getAgentStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      case 'busy': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAgentStatusText = (status: string) => {
    switch (status) {
      case 'online': return '在线';
      case 'offline': return '离线';
      case 'busy': return '���碌';
      default: return status;
    }
  };

  const runningInstances = selectedCard.environments.filter(env => env.status === 'running').length;
  
  // 获取所有标签
  const allTags = Array.from(new Set(selectedCard.environments.flatMap(env => env.tags)));
  
  const filteredEnvironments = selectedCard.environments.filter(env => {
    const matchesSearch = searchTerm === '' || 
      env.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      env.androidVersion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      env.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || env.status === statusFilter;
    const matchesTag = tagFilter.length === 0 || tagFilter.some(filterTag => env.tags.includes(filterTag));
    
    return matchesSearch && matchesStatus && matchesTag;
  });

  const totalPages = Math.ceil(filteredEnvironments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEnvironments = filteredEnvironments.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleStartEnvironment = (envId: string) => {
    if (runningInstances >= selectedCard.maxRunningInstances) {
      alert(`最多只能同时运行 ${selectedCard.maxRunningInstances} 个实例`);
      return;
    }
    
    setCloudCards(prev => prev.map(card => 
      card.id === selectedCard.id 
        ? {
            ...card,
            environments: card.environments.map(env =>
              env.id === envId ? { ...env, status: 'running' as const } : env
            )
          }
        : card
    ));
  };

  const handleStopEnvironment = (envId: string) => {
    setCloudCards(prev => prev.map(card => 
      card.id === selectedCard.id 
        ? {
            ...card,
            environments: card.environments.map(env =>
              env.id === envId ? { ...env, status: 'stopped' as const } : env
            )
          }
        : card
    ));
  };

  const handleCreateEnvironment = () => {
    if (selectedCard.environments.length >= selectedCard.maxEnvironments) {
      alert(`每个云卡最多只能创建 ${selectedCard.maxEnvironments} 个环境`);
      return;
    }
    setIsCreateDialogOpen(true);
  };

  const handleViewDetail = (env: CloudEnvironment) => {
    setSelectedEnvironment(env);
    setIsDetailDialogOpen(true);
  };

  const handleEditTags = (env: CloudEnvironment) => {
    setEditingEnvironment(env);
    setIsEditTagsDialogOpen(true);
  };

  const handleAddTag = () => {
    if (newTag.trim() && editingEnvironment && !editingEnvironment.tags.includes(newTag.trim())) {
      const updatedCard = {
        ...selectedCard,
        environments: selectedCard.environments.map(env => 
          env.id === editingEnvironment.id 
            ? { ...env, tags: [...env.tags, newTag.trim()] }
            : env
        )
      };
      
      setCloudCards(prev => prev.map(card => 
        card.id === selectedCard.id ? updatedCard : card
      ));
      
      setSelectedCard(updatedCard);
      setEditingEnvironment({ ...editingEnvironment, tags: [...editingEnvironment.tags, newTag.trim()] });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    if (editingEnvironment) {
      const updatedCard = {
        ...selectedCard,
        environments: selectedCard.environments.map(env => 
          env.id === editingEnvironment.id 
            ? { ...env, tags: env.tags.filter(tag => tag !== tagToRemove) }
            : env
        )
      };
      
      setCloudCards(prev => prev.map(card => 
        card.id === selectedCard.id ? updatedCard : card
      ));
      
      setSelectedCard(updatedCard);
      setEditingEnvironment({ ...editingEnvironment, tags: editingEnvironment.tags.filter(tag => tag !== tagToRemove) });
    }
  };

  const formatRunningTime = (minutes: number) => {
    if (minutes === 0) return '未运行';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}小时${mins}分钟`;
  };

  const handleTagFilterChange = (tag: string, checked: boolean) => {
    if (checked) {
      setTagFilter(prev => [...prev, tag]);
    } else {
      setTagFilter(prev => prev.filter(t => t !== tag));
    }
  };

  const clearTagFilters = () => {
    setTagFilter([]);
  };

  const handleCardSelect = (card: CloudCard) => {
    setSelectedCard(card);
    setCurrentPage(1); // 切换云卡时重置分页
    setSearchTerm(''); // 清除搜索
    setStatusFilter('all'); // 重置状态过滤
    setTagFilter([]); // 清除标签过滤
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Smartphone className="h-6 w-6 text-blue-600" />
          <h2>云卡管理</h2>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新
          </Button>
          <Button onClick={handleCreateEnvironment}>
            <Plus className="mr-2 h-4 w-4" />
            创建环境
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧：云卡列表 */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>我的云卡</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {cloudCards.map((card) => (
                <div
                  key={card.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedCard.id === card.id 
                      ? 'bg-blue-50 border-blue-200 border' 
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => handleCardSelect(card)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{card.name}</h4>
                    <Badge variant="outline">{card.type}</Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>环境: {card.environments.length}/{card.maxEnvironments}</div>
                    <div>运行: {card.environments.filter(e => e.status === 'running').length}/{card.maxRunningInstances}</div>
                    <div>到期: {card.expireDate}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* 右侧：环境管理 */}
        <div className="lg:col-span-3">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3>环境管理</h3>
              
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-800">
                  运行中: {runningInstances}/{selectedCard.maxRunningInstances}
                </Badge>
                <Badge variant="outline">
                  总环境: {selectedCard.environments.length}/{selectedCard.maxEnvironments}
                </Badge>
              </div>
            </div>

            {/* 当前过滤状态 */}
            {(tagFilter.length > 0 || statusFilter !== 'all' || searchTerm) && (
              <Card>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>当前过滤:</span>
                      {searchTerm && (
                        <Badge variant="secondary" className="text-xs">
                          搜索: {searchTerm}
                        </Badge>
                      )}
                      {statusFilter !== 'all' && (
                        <Badge variant="secondary" className="text-xs">
                          状态: {getStatusText(statusFilter)}
                        </Badge>
                      )}
                      {tagFilter.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          标签: {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setSearchTerm('');
                        setStatusFilter('all');
                        setTagFilter([]);
                      }}
                      className="h-6 px-2 text-xs"
                    >
                      清除所有过滤
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

              {/* 搜索和过滤 */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="搜索环境名称、Android版本或标签..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="running">运行中</SelectItem>
                        <SelectItem value="stopped">已停止</SelectItem>
                        <SelectItem value="creating">创建中</SelectItem>
                        <SelectItem value="error">错误</SelectItem>
                      </SelectContent>
                    </Select>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-32 justify-between">
                          <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4" />
                            <span>
                              {tagFilter.length === 0 
                                ? '全部标签' 
                                : tagFilter.length === 1 
                                  ? tagFilter[0]
                                  : `${tagFilter.length}个标签`
                              }
                            </span>
                          </div>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-48" align="end">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">标签过滤</h4>
                            {tagFilter.length > 0 && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={clearTagFilters}
                                className="h-6 px-2 text-xs"
                              >
                                清除
                              </Button>
                            )}
                          </div>
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {allTags.map((tag) => (
                              <div key={tag} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`tag-${tag}`}
                                  checked={tagFilter.includes(tag)}
                                  onCheckedChange={(checked) => handleTagFilterChange(tag, checked as boolean)}
                                />
                                <Label htmlFor={`tag-${tag}`} className="text-sm cursor-pointer">
                                  {tag}
                                </Label>
                              </div>
                            ))}
                            {allTags.length === 0 && (
                              <div className="text-sm text-gray-500">暂无标签</div>
                            )}
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </CardContent>
              </Card>

              {/* 环境列表 */}
              <Card>
                <CardHeader>
                  <CardTitle>环境列表</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>环境名称</TableHead>
                        <TableHead>Android版本</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead>标签</TableHead>
                        <TableHead>代理</TableHead>
                        <TableHead>运行时间</TableHead>
                        <TableHead>操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentEnvironments.map((env) => (
                        <TableRow key={env.id}>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Smartphone className="h-4 w-4 text-blue-500" />
                              <span className="font-medium">{env.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>{env.androidVersion}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(env.status)}>
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(env.status)}
                                <span>{getStatusText(env.status)}</span>
                              </div>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1 items-center">
                              {env.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0"
                                onClick={() => handleEditTags(env)}
                              >
                                <Edit className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>
                            {env.agent ? (
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <UserCheck className="h-4 w-4 text-blue-500" />
                                  <span className="font-medium text-sm">{env.agent.name}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge className={getAgentStatusColor(env.agent.status)} variant="outline">
                                    {getAgentStatusText(env.agent.status)}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {env.agent.version}
                                  </Badge>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-2 text-gray-400">
                                <UserCheck className="h-4 w-4" />
                                <span className="text-sm">未分配代理</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>{formatRunningTime(env.runningTime)}</div>
                              <div className="text-xs text-gray-500">
                                {env.status === 'running' ? '运行中' : `最后活跃: ${env.lastActiveTime.split(' ')[1]}`}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              {env.status === 'stopped' ? (
                                <Button 
                                  size="sm" 
                                  onClick={() => handleStartEnvironment(env.id)}
                                  disabled={runningInstances >= selectedCard.maxRunningInstances}
                                >
                                  <Play className="h-4 w-4" />
                                </Button>
                              ) : env.status === 'running' ? (
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleStopEnvironment(env.id)}
                                >
                                  <Pause className="h-4 w-4" />
                                </Button>
                              ) : (
                                <Button size="sm" disabled>
                                  <RefreshCw className="h-4 w-4 animate-spin" />
                                </Button>
                              )}
                              
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleViewDetail(env)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              
                              <Button 
                                size="sm" 
                                variant="outline"
                              >
                                <Settings className="h-4 w-4" />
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
          </div>
        </div>
      </div>

      {/* 创建环境对话框 */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>创建新环境</DialogTitle>
            <DialogDescription>
              创建一个新的云手机环境，选择合适的配置参数
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>环境名称</Label>
              <Input placeholder="请输入环境名称" />
            </div>
            <div>
              <Label>Android版本</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择Android版本" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="android-11">Android 11</SelectItem>
                  <SelectItem value="android-12">Android 12</SelectItem>
                  <SelectItem value="android-13">Android 13</SelectItem>
                  <SelectItem value="android-14">Android 14</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>描述</Label>
              <Textarea placeholder="请输入环境描述（可选）" />
            </div>
            <div className="bg-blue-50 p-3 rounded-lg text-sm">
              <div className="text-blue-800">提示：</div>
              <ul className="text-blue-700 space-y-1 mt-1">
                <li>• 每个云卡最多可创建 {selectedCard.maxEnvironments} 个环境</li>
                <li>• 最多同时运行 {selectedCard.maxRunningInstances} 个实例</li>
                <li>• 当前已创建 {selectedCard.environments.length} 个环境</li>
              </ul>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" className="flex-1" onClick={() => setIsCreateDialogOpen(false)}>
                取消
              </Button>
              <Button className="flex-1">
                创建环境
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 环境详情对话框 */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>环境详情</DialogTitle>
          </DialogHeader>
          {selectedEnvironment && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">基本信息</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">环境名称:</span>
                      <span>{selectedEnvironment.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Android版本:</span>
                      <span>{selectedEnvironment.androidVersion}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">状态:</span>
                      <Badge className={getStatusColor(selectedEnvironment.status)}>
                        {getStatusText(selectedEnvironment.status)}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">时间信息</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">创建时间:</span>
                      <span>{selectedEnvironment.createTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">最后活跃:</span>
                      <span>{selectedEnvironment.lastActiveTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">运行时间:</span>
                      <span>{formatRunningTime(selectedEnvironment.runningTime)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 代理信息 */}
              <div>
                <h4 className="font-medium mb-4">代理信息</h4>
                {selectedEnvironment.agent ? (
                  <div className="space-y-3 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <UserCheck className="h-5 w-5 text-blue-500" />
                        <span className="font-medium">{selectedEnvironment.agent.name}</span>
                      </div>
                      <Badge className={getAgentStatusColor(selectedEnvironment.agent.status)}>
                        {getAgentStatusText(selectedEnvironment.agent.status)}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">版本:</span>
                        <span>{selectedEnvironment.agent.version}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">状态:</span>
                        <span>{getAgentStatusText(selectedEnvironment.agent.status)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                    <div className="text-center">
                      <UserCheck className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">未分配代理</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        分���代理
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-medium mb-2">标签</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedEnvironment.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 标签编辑对话框 */}
      <Dialog open={isEditTagsDialogOpen} onOpenChange={setIsEditTagsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑标签</DialogTitle>
          </DialogHeader>
          {editingEnvironment && (
            <div className="space-y-4">
              <div>
                <Label>环境名称</Label>
                <div className="text-sm text-gray-600 mt-1">{editingEnvironment.name}</div>
              </div>
              
              <div>
                <Label>当前标签</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {editingEnvironment.tags.map((tag, index) => (
                    <div key={index} className="flex items-center">
                      <Badge variant="outline" className="mr-1">
                        {tag}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => handleRemoveTag(tag)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>添加新标签</Label>
                <div className="flex space-x-2 mt-2">
                  <Input
                    placeholder="输入标签名称"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  />
                  <Button onClick={handleAddTag}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button variant="outline" className="flex-1" onClick={() => setIsEditTagsDialogOpen(false)}>
                  取消
                </Button>
                <Button className="flex-1" onClick={() => setIsEditTagsDialogOpen(false)}>
                  完成
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}