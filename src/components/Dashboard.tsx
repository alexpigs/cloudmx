import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  CreditCard, 
  Coins, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp,
  Calendar,
  Star,
  Gift
} from 'lucide-react';

interface UserCloudCard {
  id: string;
  name: string;
  type: 'basic' | 'premium' | 'enterprise';
  status: 'active' | 'expired' | 'expiring';
  expiryDate: string;
  usageCount: number;
  maxUsage: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  progress: number;
  reward: number;
}

const mockUserInfo = {
  name: '张三',
  level: 'VIP',
  totalPoints: 2580,
  monthlyPoints: 320,
  joinDate: '2024-01-15'
};

const mockUserCards: UserCloudCard[] = [
  {
    id: '1',
    name: '基础云卡',
    type: 'basic',
    status: 'active',
    expiryDate: '2025-06-15',
    usageCount: 45,
    maxUsage: 100
  },
  {
    id: '2',
    name: '专业云卡',
    type: 'premium',
    status: 'active',
    expiryDate: '2025-12-08',
    usageCount: 12,
    maxUsage: 500
  },
  {
    id: '3',
    name: '企业云卡',
    type: 'enterprise',
    status: 'expiring',
    expiryDate: '2024-12-25',
    usageCount: 78,
    maxUsage: 1000
  }
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: '完成每日签到',
    description: '连续签到7天获得额外奖励',
    status: 'completed',
    priority: 'low',
    dueDate: '2024-12-17',
    progress: 100,
    reward: 10
  },
  {
    id: '2',
    title: '购买云卡产品',
    description: '购买任意云卡产品获得积分奖励',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2024-12-20',
    progress: 60,
    reward: 100
  },
  {
    id: '3',
    title: '邀请好友注册',
    description: '成功邀请3位好友注册并激活',
    status: 'pending',
    priority: 'high',
    dueDate: '2024-12-25',
    progress: 33,
    reward: 150
  },
  {
    id: '4',
    title: '云卡使用体验',
    description: '使用云卡功能并提交体验报告',
    status: 'failed',
    priority: 'medium',
    dueDate: '2024-12-15',
    progress: 0,
    reward: 50
  }
];

export function Dashboard() {
  const getCardTypeColor = (type: string) => {
    switch (type) {
      case 'basic': return 'bg-blue-100 text-blue-800';
      case 'premium': return 'bg-purple-100 text-purple-800';
      case 'enterprise': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCardTypeText = (type: string) => {
    switch (type) {
      case 'basic': return '基础版';
      case 'premium': return '专业版';
      case 'enterprise': return '企业版';
      default: return type;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'expiring': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '正常';
      case 'expired': return '已过期';
      case 'expiring': return '即将过期';
      default: return status;
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'in-progress': return '进行中';
      case 'pending': return '待开始';
      case 'failed': return '已失败';
      default: return status;
    }
  };

  const getTaskStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'in-progress': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'failed': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const activeCards = mockUserCards.filter(card => card.status === 'active');
  const expiringCards = mockUserCards.filter(card => card.status === 'expiring');
  const completedTasks = mockTasks.filter(task => task.status === 'completed');
  const pendingTasks = mockTasks.filter(task => task.status !== 'completed');

  return (
    <div className="space-y-6">
      {/* 欢迎信息 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">欢迎回来，{mockUserInfo.name}！</h1>
          <p className="text-muted-foreground mt-1">
            今天是 {new Date().toLocaleDateString('zh-CN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-yellow-100 text-yellow-800">
            <Star className="mr-1 h-3 w-3" />
            {mockUserInfo.level}
          </Badge>
        </div>
      </div>

      {/* 核心统计 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">我的云卡</p>
                <p className="text-2xl font-bold">{mockUserCards.length}</p>
                <p className="text-xs text-green-600">
                  {activeCards.length} 张正常使用
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <Coins className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">积分余额</p>
                <p className="text-2xl font-bold">{mockUserInfo.totalPoints.toLocaleString()}</p>
                <p className="text-xs text-green-600">
                  本月已获得 {mockUserInfo.monthlyPoints} 积分
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">完成任务</p>
                <p className="text-2xl font-bold">{completedTasks.length}</p>
                <p className="text-xs text-purple-600">
                  {pendingTasks.length} 个待完成
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">本月活跃度</p>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-xs text-orange-600">
                  比上月提升 12%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 我的云卡 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>我的云卡</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {expiringCards.length > 0 && (
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">即将过期提醒</span>
                </div>
                <p className="text-sm text-yellow-700">
                  您有 {expiringCards.length} 张云卡即将过期，请及时续费
                </p>
              </div>
            )}
            
            <div className="space-y-3">
              {mockUserCards.map((card) => (
                <div key={card.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium">{card.name}</h4>
                      <Badge className={getCardTypeColor(card.type)}>
                        {getCardTypeText(card.type)}
                      </Badge>
                      <Badge className={getStatusColor(card.status)}>
                        {getStatusText(card.status)}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>到期: {card.expiryDate}</span>
                      <span>使用: {card.usageCount}/{card.maxUsage}</span>
                    </div>
                    <div className="mt-2">
                      <Progress 
                        value={(card.usageCount / card.maxUsage) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    查看详情
                  </Button>
                </div>
              ))}
            </div>
            
            <Button className="w-full" variant="outline">
              <CreditCard className="mr-2 h-4 w-4" />
              购买更多云卡
            </Button>
          </CardContent>
        </Card>

        {/* 最近任务 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>最近任务</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {mockTasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`p-4 border rounded-lg border-l-4 ${getPriorityColor(task.priority)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        {getTaskStatusIcon(task.status)}
                        <h4 className="font-medium">{task.title}</h4>
                        <Badge className={getTaskStatusColor(task.status)}>
                          {getTaskStatusText(task.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {task.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>截止: {task.dueDate}</span>
                        <span className="flex items-center space-x-1">
                          <Gift className="h-3 w-3" />
                          <span>{task.reward} 积分</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  {task.status === 'in-progress' && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>进度</span>
                        <span>{task.progress}%</span>
                      </div>
                      <Progress value={task.progress} className="h-2" />
                    </div>
                  )}
                  {task.status === 'pending' && (
                    <Button size="sm" className="mt-2">
                      开始任务
                    </Button>
                  )}
                </div>
              ))}
            </div>
            
            <Button className="w-full" variant="outline">
              查看全部任务
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 积分详情 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Coins className="h-5 w-5" />
            <span>积分概览</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">当前余额</p>
              <p className="text-3xl font-bold text-blue-600">{mockUserInfo.totalPoints.toLocaleString()}</p>
              <p className="text-sm text-green-600">+{mockUserInfo.monthlyPoints} 本月获得</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">本月支出</p>
              <p className="text-3xl font-bold text-red-600">-180</p>
              <p className="text-sm text-muted-foreground">主要用于云卡购买</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">预计收入</p>
              <p className="text-3xl font-bold text-green-600">+420</p>
              <p className="text-sm text-muted-foreground">完成待办任务可获得</p>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-4">
            <Button>
              <Coins className="mr-2 h-4 w-4" />
              充值积分
            </Button>
            <Button variant="outline">
              查看积分记录
            </Button>
            <Button variant="outline">
              积分商城
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}