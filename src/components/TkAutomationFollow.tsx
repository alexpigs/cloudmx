import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { PaginationWrapper } from './PaginationWrapper';
import { Search, Plus, Play, Pause, Square, Settings, RefreshCw, Heart, UserPlus, Users, TrendingUp } from 'lucide-react';

interface FollowTask {
  id: string;
  name: string;
  account: string;
  status: 'running' | 'paused' | 'completed' | 'error';
  strategy: 'hashtag' | 'competitor' | 'location' | 'similar_accounts';
  targetKeywords: string[];
  followLimit: number;
  followedCount: number;
  unfollowedCount: number;
  startTime: string;
  lastActivity: string;
  settings: {
    dailyFollowLimit: number;
    unfollowAfterDays: number;
    followBackOnly: boolean;
    minFollowers: number;
    maxFollowers: number;
    intervalMinutes: number;
  };
  results: {
    followBackRate: number;
    retentionRate: number;
    qualityScore: number;
    avgEngagement: number;
  };
}

const mockFollowTasks: FollowTask[] = [
  {
    id: '1',
    name: '美食博主关注计划',
    account: 'tiktok_user_01',
    status: 'running',
    strategy: 'hashtag',
    targetKeywords: ['美食', '料理', '烘焙', '美食教学'],
    followLimit: 1000,
    followedCount: 567,
    unfollowedCount: 123,
    startTime: '2024-12-01 09:00:00',
    lastActivity: '2024-12-10 16:30:00',
    settings: {
      dailyFollowLimit: 50,
      unfollowAfterDays: 7,
      followBackOnly: false,
      minFollowers: 100,
      maxFollowers: 10000,
      intervalMinutes: 15
    },
    results: {
      followBackRate: 23.5,
      retentionRate: 78.2,
      qualityScore: 8.2,
      avgEngagement: 4.5
    }
  },
  {
    id: '2',
    name: '竞争对手粉丝获取',
    account: 'tk_automation_02',
    status: 'running',
    strategy: 'competitor',
    targetKeywords: ['@competitor_account_1', '@competitor_account_2'],
    followLimit: 800,
    followedCount: 245,
    unfollowedCount: 89,
    startTime: '2024-12-05 10:30:00',
    lastActivity: '2024-12-10 15:45:00',
    settings: {
      dailyFollowLimit: 40,
      unfollowAfterDays: 10,
      followBackOnly: true,
      minFollowers: 50,
      maxFollowers: 5000,
      intervalMinutes: 20
    },
    results: {
      followBackRate: 31.8,
      retentionRate: 85.4,
      qualityScore: 9.1,
      avgEngagement: 5.2
    }
  },
  {
    id: '3',
    name: '地理位置定向关注',
    account: 'new_account_03',
    status: 'paused',
    strategy: 'location',
    targetKeywords: ['北京', '上海', '深圳'],
    followLimit: 500,
    followedCount: 78,
    unfollowedCount: 12,
    startTime: '2024-12-08 14:00:00',
    lastActivity: '2024-12-09 17:20:00',
    settings: {
      dailyFollowLimit: 30,
      unfollowAfterDays: 14,
      followBackOnly: false,
      minFollowers: 200,
      maxFollowers: 20000,
      intervalMinutes: 25
    },
    results: {
      followBackRate: 18.9,
      retentionRate: 72.1,
      qualityScore: 7.8,
      avgEngagement: 3.9
    }
  }
];

export function TkAutomationFollow() {
  const [followTasks, setFollowTasks] = useState<FollowTask[]>(mockFollowTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [strategyFilter, setStrategyFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<FollowTask | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTasks = followTasks.filter(task => {
    const matchesSearch = searchTerm === '' || 
      task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.targetKeywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesStrategy = strategyFilter === 'all' || task.strategy === strategyFilter;
    
    return matchesSearch && matchesStatus && matchesStrategy;
  });

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTasks = filteredTasks.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'paused': return '已暂停';
      case 'completed': return '已完成';
      case 'error': return '错误';
      default: return status;
    }
  };

  const getStrategyText = (strategy: string) => {
    switch (strategy) {
      case 'hashtag': return '标签定向';
      case 'competitor': return '竞争对手';
      case 'location': return '地理位置';
      case 'similar_accounts': return '相似账号';
      default: return strategy;
    }
  };

  const getStrategyColor = (strategy: string) => {
    switch (strategy) {
      case 'hashtag': return 'bg-blue-100 text-blue-800';
      case 'competitor': return 'bg-purple-100 text-purple-800';
      case 'location': return 'bg-orange-100 text-orange-800';
      case 'similar_accounts': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartTask = (taskId: string) => {
    setFollowTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'running' as const } : task
    ));
  };

  const handlePauseTask = (taskId: string) => {
    setFollowTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'paused' as const } : task
    ));
  };

  const handleStopTask = (taskId: string) => {
    setFollowTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'completed' as const } : task
    ));
  };

  const getProgressPercentage = (followed: number, limit: number) => {
    return Math.min(100, (followed / limit) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Heart className="h-6 w-6 text-red-600" />
          <h2>TK关注管理</h2>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                创建关注任务
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{editingTask ? '编辑关注任务' : '创建关注任务'}</DialogTitle>
                <DialogDescription>
                  配置自动化关注策略，系统将根据设置的条件自动关注和取关用户
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>任务名称</Label>
                    <Input placeholder="请输入任务名称" defaultValue={editingTask?.name} />
                  </div>
                  <div>
                    <Label>选择账号</Label>
                    <Select defaultValue={editingTask?.account}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择执行账号" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tiktok_user_01">@tiktok_user_01</SelectItem>
                        <SelectItem value="tk_automation_02">@tk_automation_02</SelectItem>
                        <SelectItem value="new_account_03">@new_account_03</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>关注策略</Label>
                    <Select defaultValue={editingTask?.strategy}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择关注策略" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hashtag">标签定向</SelectItem>
                        <SelectItem value="competitor">竞争对手</SelectItem>
                        <SelectItem value="location">地理位置</SelectItem>
                        <SelectItem value="similar_accounts">相似账号</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>关注上限</Label>
                    <Input type="number" placeholder="1000" defaultValue={editingTask?.followLimit} />
                  </div>
                </div>

                <div>
                  <Label>目标关键词/账号（每行一个）</Label>
                  <Textarea 
                    placeholder="美食&#10;料理&#10;烘焙&#10;@competitor_account" 
                    defaultValue={editingTask?.targetKeywords.join('\n')}
                    rows={4}
                  />
                </div>

                <div className="space-y-3">
                  <Label>关注设置</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm">每日关注限制</Label>
                      <Input type="number" placeholder="50" />
                    </div>
                    <div>
                      <Label className="text-sm">N天后自动取关</Label>
                      <Input type="number" placeholder="7" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm">最少粉丝数</Label>
                      <Input type="number" placeholder="100" />
                    </div>
                    <div>
                      <Label className="text-sm">最多粉丝数</Label>
                      <Input type="number" placeholder="10000" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm">操作间隔（分钟）</Label>
                    <Input type="number" placeholder="15" />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>只关注回关用户</Label>
                </div>

                <Button className="w-full">
                  {editingTask ? '更新任务' : '创建任务'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <UserPlus className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-blue-600">{followTasks.length}</div>
                <div className="text-sm text-gray-600">总任务数</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Play className="h-5 w-5 text-green-500" />
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {followTasks.filter(t => t.status === 'running').length}
                </div>
                <div className="text-sm text-gray-600">运行中</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-500" />
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {followTasks.reduce((sum, t) => sum + t.followedCount, 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">总关注数</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {(followTasks.reduce((sum, t) => sum + t.results.followBackRate, 0) / followTasks.length).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">平均回关率</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 任务列表 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>关注任务列表</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={strategyFilter} onValueChange={setStrategyFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部策略</SelectItem>
                  <SelectItem value="hashtag">标签定向</SelectItem>
                  <SelectItem value="competitor">竞争对手</SelectItem>
                  <SelectItem value="location">地理位置</SelectItem>
                  <SelectItem value="similar_accounts">相似账号</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="running">运行中</SelectItem>
                  <SelectItem value="paused">已暂停</SelectItem>
                  <SelectItem value="completed">已完成</SelectItem>
                  <SelectItem value="error">错误</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="搜索任务名称或关键词..."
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
                <TableHead>任务信息</TableHead>
                <TableHead>账号</TableHead>
                <TableHead>策略</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>进度</TableHead>
                <TableHead>关注/取关</TableHead>
                <TableHead>效果数据</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentTasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{task.name}</div>
                      <div className="text-sm text-gray-500">
                        开始: {task.startTime.split(' ')[0]}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-mono">@{task.account}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStrategyColor(task.strategy)}>
                      {getStrategyText(task.strategy)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(task.status)}>
                      {getStatusText(task.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{width: `${getProgressPercentage(task.followedCount, task.followLimit)}%`}}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {task.followedCount} / {task.followLimit}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-1">
                        <UserPlus className="h-3 w-3 text-green-500" />
                        <span>{task.followedCount}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-red-500" />
                        <span>{task.unfollowedCount}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div>回关率: {task.results.followBackRate}%</div>
                      <div>留存率: {task.results.retentionRate}%</div>
                      <div>质量分: {task.results.qualityScore}/10</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      {task.status === 'paused' ? (
                        <Button 
                          size="sm" 
                          onClick={() => handleStartTask(task.id)}
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      ) : task.status === 'running' ? (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handlePauseTask(task.id)}
                        >
                          <Pause className="h-4 w-4" />
                        </Button>
                      ) : null}
                      
                      {task.status !== 'completed' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStopTask(task.id)}
                        >
                          <Square className="h-4 w-4" />
                        </Button>
                      )}
                      
                      <Button size="sm" variant="outline">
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
  );
}