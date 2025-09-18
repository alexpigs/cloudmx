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
import { Search, Plus, TrendingUp, TrendingDown, Coins, Gift, CreditCard } from 'lucide-react';

interface PointsTransaction {
  id: string;
  userId: string;
  userName: string;
  type: 'earn' | 'spend' | 'admin_add' | 'admin_deduct' | 'refund' | 'purchase';
  amount: number;
  balance: number;
  description: string;
  source: string;
  date: string;
  adminId?: string;
  adminName?: string;
}

interface PointsRule {
  id: string;
  name: string;
  type: 'signup' | 'login' | 'purchase' | 'referral' | 'review';
  points: number;
  conditions: string;
  active: boolean;
}

const mockTransactions: PointsTransaction[] = [
  {
    id: '1',
    userId: '1',
    userName: '张三',
    type: 'purchase',
    amount: -18,
    balance: 1562,
    description: '购买基础云卡时使用积分抵扣',
    source: '订单 ORD-2024-001',
    date: '2024-12-08 14:30:00'
  },
  {
    id: '2',
    userId: '2',
    userName: '李四',
    type: 'earn',
    amount: 100,
    balance: 2440,
    description: '购买专业云卡获得积分奖励',
    source: '订单 ORD-2024-002',
    date: '2024-12-09 10:15:00'
  },
  {
    id: '3',
    userId: '3',
    userName: '王五',
    type: 'admin_add',
    amount: 200,
    balance: 320,
    description: '管理员手动充值积分',
    source: '管理员操作',
    date: '2024-12-10 09:20:00',
    adminId: '1',
    adminName: '管理员'
  }
];

const mockRules: PointsRule[] = [
  {
    id: '1',
    name: '新用户注册',
    type: 'signup',
    points: 100,
    conditions: '完成注册即可获得',
    active: true
  },
  {
    id: '2',
    name: '每日签到',
    type: 'login',
    points: 10,
    conditions: '每天首次登录',
    active: true
  },
  {
    id: '3',
    name: '购买奖励',
    type: 'purchase',
    points: 10,
    conditions: '每消费100元获得10积分',
    active: true
  },
  {
    id: '4',
    name: '邀请好友',
    type: 'referral',
    points: 50,
    conditions: '成功邀请一位好友注册',
    active: true
  }
];

export function PointsManagement() {
  const [transactions, setTransactions] = useState<PointsTransaction[]>(mockTransactions);
  const [rules, setRules] = useState<PointsRule[]>(mockRules);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isRuleDialogOpen, setIsRuleDialogOpen] = useState(false);

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'earn': return 'bg-green-100 text-green-800';
      case 'spend': return 'bg-red-100 text-red-800';
      case 'purchase': return 'bg-red-100 text-red-800';
      case 'admin_add': return 'bg-blue-100 text-blue-800';
      case 'admin_deduct': return 'bg-orange-100 text-orange-800';
      case 'refund': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'earn': return '获得';
      case 'spend': return '消费';
      case 'purchase': return '购买';
      case 'admin_add': return '管理员充值';
      case 'admin_deduct': return '管理员扣除';
      case 'refund': return '退款';
      default: return type;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'earn':
      case 'admin_add':
      case 'refund':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'spend':
      case 'purchase':
      case 'admin_deduct':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Coins className="h-4 w-4 text-gray-500" />;
    }
  };

  const totalPoints = transactions.reduce((sum, t) => sum + t.amount, 0);
  const earnedPoints = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const spentPoints = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">积分管理</h2>
        <div className="flex space-x-2">
          <Dialog open={isRuleDialogOpen} onOpenChange={setIsRuleDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Gift className="mr-2 h-4 w-4" />
                积分规则
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>积分规则管理</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <div></div>
                  <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    添加规则
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>规则名称</TableHead>
                      <TableHead>类型</TableHead>
                      <TableHead>积分数</TableHead>
                      <TableHead>获得条件</TableHead>
                      <TableHead>状态</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rules.map((rule) => (
                      <TableRow key={rule.id}>
                        <TableCell>{rule.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {rule.type === 'signup' ? '注册' : 
                             rule.type === 'login' ? '登录' :
                             rule.type === 'purchase' ? '购买' :
                             rule.type === 'referral' ? '推荐' : '评价'}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium text-green-600">+{rule.points}</TableCell>
                        <TableCell>{rule.conditions}</TableCell>
                        <TableCell>
                          <Badge className={rule.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {rule.active ? '启用' : '禁用'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">编辑</Button>
                            <Button variant="outline" size="sm">
                              {rule.active ? '禁用' : '启用'}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                手动调整积分
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>手动调整用户积分</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>选择用户</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择用户" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">张三 (当前积分: 1,562)</SelectItem>
                      <SelectItem value="2">李四 (当前积分: 2,440)</SelectItem>
                      <SelectItem value="3">王五 (当前积分: 320)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>操作类型</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择操作" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="add">增加积分</SelectItem>
                      <SelectItem value="deduct">扣除积分</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>积分数量</Label>
                  <Input type="number" placeholder="100" />
                </div>
                <div>
                  <Label>操作原因</Label>
                  <Textarea placeholder="请输入积分调整的原因..." />
                </div>
                <Button className="w-full">确认操作</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>积分统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <Coins className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{totalPoints.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">净积分流动</div>
                </div>
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{earnedPoints.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">累计发放</div>
                </div>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <TrendingDown className="h-6 w-6 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">{spentPoints.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">累计消费</div>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-6 w-6 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{transactions.length}</div>
                  <div className="text-sm text-gray-600">交易笔数</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>积分变动记录</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="earn">获得</SelectItem>
                  <SelectItem value="spend">消费</SelectItem>
                  <SelectItem value="purchase">购买</SelectItem>
                  <SelectItem value="admin_add">管理员充值</SelectItem>
                  <SelectItem value="admin_deduct">管理员扣除</SelectItem>
                  <SelectItem value="refund">退款</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="搜索记录..."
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
                <TableHead>类型</TableHead>
                <TableHead>积分变动</TableHead>
                <TableHead>余额</TableHead>
                <TableHead>描述</TableHead>
                <TableHead>来源</TableHead>
                <TableHead>操作人</TableHead>
                <TableHead>时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>{transaction.userName}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(transaction.type)}
                      <Badge className={getTypeColor(transaction.type)}>
                        {getTypeText(transaction.type)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                    </span>
                  </TableCell>
                  <TableCell>{transaction.balance.toLocaleString()}</TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell>{transaction.source}</TableCell>
                  <TableCell>{transaction.adminName || '-'}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}