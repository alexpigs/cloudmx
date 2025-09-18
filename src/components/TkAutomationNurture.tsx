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
import { Search, Plus, Play, Pause, Square, Settings, RefreshCw, UserPlus2, Clock, Target, TrendingUp } from 'lucide-react';

interface NurtureTask {
  id: string;
  name: string;
  account: string;
  status: 'running' | 'paused' | 'completed' | 'error';
  taskType: 'daily_activity' | 'content_interaction' | 'profile_optimization' | 'engagement_boost';
  progress: number;
  startTime: string;
  endTime?: string;
  duration: number; // 持续时间（天）
  actions: {
    posts: number;
    likes: number;
    comments: number;
    shares: number;
    follows: number;
  };
  settings: {
    dailyLimit: number;
    intervalMinutes: number;
    randomDelay: boolean;
    workingHours: string;
  };
  lastActivity: string;
  results: {
    followersGained: number;
    engagementRate: number;
    avgLikes: number;
    avgComments: number;
  };
}

const mockNurtureTasks: NurtureTask[] = [
  {
    id: '1',
    name: '账号养成计划-001',
    account: 'tiktok_user_01',
    status: 'running',
    taskType: 'daily_activity',
    progress: 65,
    startTime: '2024-12-01 09:00:00',
    duration: 30,
    actions: {
      posts: 2,
      likes: 45,
      comments: 12,
      shares: 8,
      follows: 15
    },
    settings: {
      dailyLimit: 100,
      intervalMinutes: 15,
      randomDelay: true,
      workingHours: '09:00-21:00'
    },
    lastActivity: '2024-12-10 16:30:00',
    results: {
      followersGained: 245,
      engagementRate: 4.8,
      avgLikes: 156,
      avgComments: 23
    }
  },
  {
    id: '2',
    name: '内容互动提升',
    account: 'tk_automation_02',
    status: 'running',
    taskType: 'content_interaction',
    progress: 32,
    startTime: '2024-12-05 10:30:00',
    duration: 21,
    actions: {
      posts: 1,
      likes: 80,
      comments: 25,
      shares: 12,
      follows: 20
    },
    settings: {
      dailyLimit: 150,
      intervalMinutes: 20,
      randomDelay: true,
      workingHours: '08:00-22:00'
    },
    lastActivity: '2024-12-10 15:45:00',
    results: {
      followersGained: 89,
      engagementRate: 3.2,
      avgLikes: 78,
      avgComments: 15
    }
  },
  {
    id: '3',
    name: '个人资料优化',
    account: 'new_account_03',
    status: 'paused',
    taskType: 'profile_optimization',
    progress: 15,
    startTime: '2024-12-08 14:00:00',
    duration: 14,
    actions: {
      posts: 3,
      likes: 25,
      comments: 8,
      shares: 3,
      follows: 10
    },
    settings: {
      dailyLimit: 80,
      intervalMinutes: 30,
      randomDelay: false,
      workingHours: '10:00-18:00'
    },
    lastActivity: '2024-12-09 17:20:00',
    results: {
      followersGained: 12,
      engagementRate: 2.1,
      avgLikes: 34,
      avgComments: 6
    }
  }
];

export function TkAutomationNurture() {
  const [nurtureTasks, setNurtureTasks] = useState<NurtureTask[]>(mockNurtureTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [taskTypeFilter, setTaskTypeFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<NurtureTask | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTasks = nurtureTasks.filter(task => {
    const matchesSearch = searchTerm === '' || 
      task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.account.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesType = taskTypeFilter === 'all' || task.taskType === taskTypeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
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

  const getTaskTypeText = (type: string) => {
    switch (type) {
      case 'daily_activity': return '日常活动';
      case 'content_interaction': return '内容互动';
      case 'profile_optimization': return '资料优化';
      case 'engagement_boost': return '互动提升';
      default: return type;
    }
  };

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'daily_activity': return 'bg-blue-100 text-blue-800';
      case 'content_interaction': return 'bg-purple-100 text-purple-800';
      case 'profile_optimization': return 'bg-orange-100 text-orange-800';
      case 'engagement_boost': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartTask = (taskId: string) => {
    setNurtureTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'running' as const } : task
    ));
  };

  const handlePauseTask = (taskId: string) => {
    setNurtureTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'paused' as const } : task
    ));
  };

  const handleStopTask = (taskId: string) => {
    setNurtureTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'completed' as const } : task
    ));
  };

  const getRemainingDays = (startTime: string, duration: number) => {
    const start = new Date(startTime);
    const now = new Date();
    const elapsed = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, duration - elapsed);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <UserPlus2 className="h-6 w-6 text-blue-600" />
          <h2>TK养号管理</h2>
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
                创建养号任务
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{editingTask ? '编辑养号任务' : '创建养号任务'}</DialogTitle>
                <DialogDescription>
                  配置自动化养号参数，系统将按照设置的规则自动执行养号操作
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
                        <SelectValue placeholder="选择要养号的账号" />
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
                    <Label>任务类型</Label>
                    <Select defaultValue={editingTask?.taskType}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择任务类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily_activity">日常活动</SelectItem>
                        <SelectItem value="content_interaction">内容互动</SelectItem>
                        <SelectItem value="profile_optimization">资料优化</SelectItem>
                        <SelectItem value="engagement_boost">互动提升</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>持续时间（天）</Label>
                    <Input type="number" placeholder="30" defaultValue={editingTask?.duration} />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>每日操作限制</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">点赞数量</Label>
                      <Input type="number" placeholder="50" />
                    </div>
                    <div>
                      <Label className="text-sm">评论数量</Label>
                      <Input type="number" placeholder="10" />
                    </div>
                    <div>
                      <Label className="text-sm">关注数量</Label>
                      <Input type="number" placeholder="20" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>操作间隔（分钟）</Label>
                    <Input type="number" placeholder="15" />
                  </div>
                  <div>
                    <Label>工作时间</Label>
                    <Input placeholder="09:00-21:00" />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>启用随机延迟</Label>
                </div>

                <div>
                  <Label>任务描述</Label>
                  <Textarea placeholder="描述这个养号任务的具体目标和策略..." />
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
              <Target className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-blue-600">{nurtureTasks.length}</div>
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
                  {nurtureTasks.filter(t => t.status === 'running').length}
                </div>
                <div className="text-sm text-gray-600">运行中</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {nurtureTasks.reduce((sum, t) => sum + t.results.followersGained, 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">总新增粉丝</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-500" />
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {(nurtureTasks.reduce((sum, t) => sum + t.results.engagementRate, 0) / nurtureTasks.length).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">平均互动率</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 任务列表 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>养号任务列表</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={taskTypeFilter} onValueChange={setTaskTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="daily_activity">日常活动</SelectItem>
                  <SelectItem value="content_interaction">内容互动</SelectItem>
                  <SelectItem value="profile_optimization">资料优化</SelectItem>
                  <SelectItem value="engagement_boost">互动提升</SelectItem>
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
                  placeholder="搜索任务名称或账号..."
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
                <TableHead>类型</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>进度</TableHead>
                <TableHead>数据统计</TableHead>
                <TableHead>剩余天数</TableHead>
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
                        创建: {task.startTime.split(' ')[0]}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-mono">@{task.account}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTaskTypeColor(task.taskType)}>
                      {getTaskTypeText(task.taskType)}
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
                            style={{width: `${task.progress}%`}}
                          ></div>
                        </div>
                        <span className="text-sm">{task.progress}%</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div>粉丝: +{task.results.followersGained}</div>
                      <div>互动率: {task.results.engagementRate}%</div>
                      <div>平均赞: {task.results.avgLikes}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {getRemainingDays(task.startTime, task.duration)} / {task.duration} 天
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