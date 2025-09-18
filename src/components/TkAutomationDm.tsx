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
import { Search, Plus, Play, Pause, Square, Settings, RefreshCw, MessageCircle, Send, Reply, Users, TrendingUp } from 'lucide-react';

interface DmTask {
  id: string;
  name: string;
  account: string;
  status: 'running' | 'paused' | 'completed' | 'error';
  targetType: 'followers' | 'following' | 'hashtag_users' | 'competitor_followers';
  messageTemplates: string[];
  sentCount: number;
  replyCount: number;
  targetLimit: number;
  startTime: string;
  lastActivity: string;
  settings: {
    dailyLimit: number;
    intervalMinutes: number;
    sendToNewFollowers: boolean;
    sendToActiveUsers: boolean;
    minAccountAge: number;
    excludeVerified: boolean;
  };
  results: {
    openRate: number;
    replyRate: number;
    conversionRate: number;
    avgResponseTime: number; // minutes
  };
  targetKeywords?: string[];
}

const mockDmTasks: DmTask[] = [
  {
    id: '1',
    name: '新粉丝欢迎私信',
    account: 'tiktok_user_01',
    status: 'running',
    targetType: 'followers',
    messageTemplates: [
      '感谢关注！欢迎来到我的频道，这里有最新的美食制作教程 😊',
      '嗨！很高兴你关注了我，记得打开消息通知不要错过精彩内容哦~',
      '欢迎新朋友！如果你对美食制作有任何问题，随时可以私信我'
    ],
    sentCount: 342,
    replyCount: 89,
    targetLimit: 1000,
    startTime: '2024-12-01 09:00:00',
    lastActivity: '2024-12-10 16:30:00',
    settings: {
      dailyLimit: 30,
      intervalMinutes: 20,
      sendToNewFollowers: true,
      sendToActiveUsers: false,
      minAccountAge: 30,
      excludeVerified: false
    },
    results: {
      openRate: 87.3,
      replyRate: 26.0,
      conversionRate: 12.5,
      avgResponseTime: 45
    }
  },
  {
    id: '2',
    name: '竞争对手粉丝转化',
    account: 'tk_automation_02',
    status: 'running',
    targetType: 'competitor_followers',
    messageTemplates: [
      '你好！看到你对美食很感兴趣，我这里有一些独家食谱想分享给你',
      '嗨！我是专业的烘焙师，如果你想学习更多烘焙技巧，可以关注我的频道',
      '发现你是美食爱好者！我刚发布了新的料理教程，欢迎来看看'
    ],
    sentCount: 156,
    replyCount: 34,
    targetLimit: 500,
    startTime: '2024-12-05 10:30:00',
    lastActivity: '2024-12-10 15:45:00',
    targetKeywords: ['@competitor_food_blogger'],
    settings: {
      dailyLimit: 20,
      intervalMinutes: 30,
      sendToNewFollowers: false,
      sendToActiveUsers: true,
      minAccountAge: 60,
      excludeVerified: true
    },
    results: {
      openRate: 72.4,
      replyRate: 21.8,
      conversionRate: 8.9,
      avgResponseTime: 67
    }
  },
  {
    id: '3',
    name: '标签用户互动',
    account: 'new_account_03',
    status: 'paused',
    targetType: 'hashtag_users',
    messageTemplates: [
      '看到你在#美食 标签下很活跃，我们有共同的爱好呢！',
      '你的美食内容很棒！我也是美食博主，我们可以互相学习',
      '发现同道中人！你对哪种料理最感兴趣？'
    ],
    sentCount: 67,
    replyCount: 12,
    targetLimit: 300,
    startTime: '2024-12-08 14:00:00',
    lastActivity: '2024-12-09 17:20:00',
    targetKeywords: ['美食', '料理', '烘焙'],
    settings: {
      dailyLimit: 15,
      intervalMinutes: 40,
      sendToNewFollowers: false,
      sendToActiveUsers: true,
      minAccountAge: 90,
      excludeVerified: false
    },
    results: {
      openRate: 64.2,
      replyRate: 17.9,
      conversionRate: 6.3,
      avgResponseTime: 89
    }
  }
];

export function TkAutomationDm() {
  const [dmTasks, setDmTasks] = useState<DmTask[]>(mockDmTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [targetTypeFilter, setTargetTypeFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<DmTask | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTasks = dmTasks.filter(task => {
    const matchesSearch = searchTerm === '' || 
      task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.targetKeywords && task.targetKeywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())));
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesTargetType = targetTypeFilter === 'all' || task.targetType === targetTypeFilter;
    
    return matchesSearch && matchesStatus && matchesTargetType;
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

  const getTargetTypeText = (type: string) => {
    switch (type) {
      case 'followers': return '粉丝';
      case 'following': return '关注的人';
      case 'hashtag_users': return '标签用户';
      case 'competitor_followers': return '竞争对手粉丝';
      default: return type;
    }
  };

  const getTargetTypeColor = (type: string) => {
    switch (type) {
      case 'followers': return 'bg-blue-100 text-blue-800';
      case 'following': return 'bg-purple-100 text-purple-800';
      case 'hashtag_users': return 'bg-orange-100 text-orange-800';
      case 'competitor_followers': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartTask = (taskId: string) => {
    setDmTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'running' as const } : task
    ));
  };

  const handlePauseTask = (taskId: string) => {
    setDmTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'paused' as const } : task
    ));
  };

  const handleStopTask = (taskId: string) => {
    setDmTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'completed' as const } : task
    ));
  };

  const getProgressPercentage = (sent: number, limit: number) => {
    return Math.min(100, (sent / limit) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-6 w-6 text-blue-600" />
          <h2>TK私信管理</h2>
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
                创建私信任务
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>{editingTask ? '编辑私信任务' : '创建私信任务'}</DialogTitle>
                <DialogDescription>
                  配置自动化私信策略，系统将自动向目标用户发送私信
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
                        <SelectValue placeholder="选择发送账号" />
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
                    <Label>目标用户类型</Label>
                    <Select defaultValue={editingTask?.targetType}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择目标用户" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="followers">我的粉丝</SelectItem>
                        <SelectItem value="following">我关注的人</SelectItem>
                        <SelectItem value="hashtag_users">标签用户</SelectItem>
                        <SelectItem value="competitor_followers">竞争对手粉丝</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>发送上限</Label>
                    <Input type="number" placeholder="1000" defaultValue={editingTask?.targetLimit} />
                  </div>
                </div>

                <div>
                  <Label>目标关键词/账号（每行一个，用于标签或竞争对手定向）</Label>
                  <Textarea 
                    placeholder="美食&#10;料理&#10;@competitor_account" 
                    defaultValue={editingTask?.targetKeywords?.join('\n')}
                    rows={3}
                  />
                </div>

                <div>
                  <Label>私信模板（系统将随机选择发送，每行一个）</Label>
                  <Textarea 
                    placeholder="模板1：感谢关注！欢迎来到我的频道...&#10;模板2：嗨！很高兴你关注了我...&#10;模板3：欢迎新朋友！如果你有任何问题..." 
                    defaultValue={editingTask?.messageTemplates.join('\n')}
                    rows={5}
                  />
                </div>

                <div className="space-y-3">
                  <Label>发送设置</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-sm">每日发送限制</Label>
                      <Input type="number" placeholder="30" />
                    </div>
                    <div>
                      <Label className="text-sm">发送间隔（分钟）</Label>
                      <Input type="number" placeholder="20" />
                    </div>
                    <div>
                      <Label className="text-sm">最少账号年龄（天）</Label>
                      <Input type="number" placeholder="30" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label>自动发送给新粉丝</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label>只发送给活跃用户</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label>排除认证账号</Label>
                  </div>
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
              <Send className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-blue-600">{dmTasks.length}</div>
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
                  {dmTasks.filter(t => t.status === 'running').length}
                </div>
                <div className="text-sm text-gray-600">运行中</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5 text-purple-500" />
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {dmTasks.reduce((sum, t) => sum + t.sentCount, 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">总发送数</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Reply className="h-5 w-5 text-orange-500" />
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {(dmTasks.reduce((sum, t) => sum + t.results.replyRate, 0) / dmTasks.length).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">平均回复率</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 任务列表 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>私信任务列表</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={targetTypeFilter} onValueChange={setTargetTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="followers">粉丝</SelectItem>
                  <SelectItem value="following">关注的人</SelectItem>
                  <SelectItem value="hashtag_users">标签用户</SelectItem>
                  <SelectItem value="competitor_followers">竞争对手粉丝</SelectItem>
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
                  placeholder="搜索任务名称..."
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
                <TableHead>目标类型</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>发送进度</TableHead>
                <TableHead>发送/回复</TableHead>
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
                    <Badge className={getTargetTypeColor(task.targetType)}>
                      {getTargetTypeText(task.targetType)}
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
                            style={{width: `${getProgressPercentage(task.sentCount, task.targetLimit)}%`}}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {task.sentCount} / {task.targetLimit}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center space-x-1">
                        <Send className="h-3 w-3 text-blue-500" />
                        <span>{task.sentCount}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Reply className="h-3 w-3 text-green-500" />
                        <span>{task.replyCount}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div>打开率: {task.results.openRate}%</div>
                      <div>回复率: {task.results.replyRate}%</div>
                      <div>转化率: {task.results.conversionRate}%</div>
                      <div>响应时间: {task.results.avgResponseTime}分钟</div>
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