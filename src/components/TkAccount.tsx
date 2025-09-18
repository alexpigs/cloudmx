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
import { PaginationWrapper } from './PaginationWrapper';
import { Search, Plus, Edit, Trash2, Eye, RefreshCw, UserCheck, AlertCircle, CheckCircle, Cloud, Server } from 'lucide-react';

interface TkAccount {
  id: string;
  username: string;
  email: string;
  phone: string;
  status: 'active' | 'suspended' | 'banned' | 'pending';
  followers: number;
  following: number;
  posts: number;
  lastLogin: string;
  registrationDate: string;
  proxy: string;
  tags: string[];
  notes: string;
  cloudEnvironment?: {
    id: string;
    name: string;
    status: 'running' | 'stopped' | 'pending' | 'error';
    cardName: string;
  };
}

const mockAccounts: TkAccount[] = [
  {
    id: '1',
    username: 'tiktok_user_01',
    email: 'user01@example.com',
    phone: '+1234567890',
    status: 'active',
    followers: 15420,
    following: 892,
    posts: 156,
    lastLogin: '2024-12-10 16:30:00',
    registrationDate: '2024-01-15',
    proxy: '192.168.1.100:8080',
    tags: ['主账号', '优质内容'],
    notes: '主要用于发布优质内容的账号',
    cloudEnvironment: {
      id: 'env-001',
      name: '环境-001',
      status: 'running',
      cardName: '高端云卡-A1'
    }
  },
  {
    id: '2',
    username: 'tk_automation_02',
    email: 'auto02@example.com',
    phone: '+1234567891',
    status: 'active',
    followers: 8920,
    following: 1245,
    posts: 89,
    lastLogin: '2024-12-10 15:45:00',
    registrationDate: '2024-02-20',
    proxy: '192.168.1.101:8080',
    tags: ['自动化', '测试'],
    notes: '用于自动化测试的账号',
    cloudEnvironment: {
      id: 'env-002',
      name: '环境-002',
      status: 'running',
      cardName: '标准云卡-B2'
    }
  },
  {
    id: '3',
    username: 'suspended_user',
    email: 'suspended@example.com',
    phone: '+1234567892',
    status: 'suspended',
    followers: 3245,
    following: 567,
    posts: 34,
    lastLogin: '2024-12-08 10:20:00',
    registrationDate: '2024-03-10',
    proxy: '192.168.1.102:8080',
    tags: ['风险', '暂停'],
    notes: '因违规操作被暂停的账号'
    // 没有分配云环境
  }
];

export function TkAccount() {
  const [accounts, setAccounts] = useState<TkAccount[]>(mockAccounts);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<TkAccount | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredAccounts = accounts.filter(account => {
    const matchesSearch = searchTerm === '' || 
      account.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || account.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAccounts = filteredAccounts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'suspended': return 'bg-yellow-100 text-yellow-800';
      case 'banned': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '正常';
      case 'suspended': return '暂停';
      case 'banned': return '封禁';
      case 'pending': return '待审核';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'suspended': return <AlertCircle className="h-4 w-4" />;
      case 'banned': return <AlertCircle className="h-4 w-4" />;
      case 'pending': return <RefreshCw className="h-4 w-4" />;
      default: return null;
    }
  };

  const getCloudEnvStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'stopped': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCloudEnvStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'stopped': return '已停止';
      case 'pending': return '启动中';
      case 'error': return '错误';
      default: return status;
    }
  };

  const getCloudEnvStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <CheckCircle className="h-3 w-3" />;
      case 'stopped': return <Server className="h-3 w-3" />;
      case 'pending': return <RefreshCw className="h-3 w-3" />;
      case 'error': return <AlertCircle className="h-3 w-3" />;
      default: return <Cloud className="h-3 w-3" />;
    }
  };

  const handleEditAccount = (account: TkAccount) => {
    setEditingAccount(account);
    setIsDialogOpen(true);
  };

  const handleDeleteAccount = (accountId: string) => {
    setAccounts(accounts.filter(account => account.id !== accountId));
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>TK账号管理</h2>
        <div className="flex space-x-2">
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                添加账号
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingAccount ? '编辑账号' : '添加账号'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>用户名</Label>
                    <Input placeholder="请输入用户名" defaultValue={editingAccount?.username} />
                  </div>
                  <div>
                    <Label>邮箱</Label>
                    <Input placeholder="请输入邮箱" defaultValue={editingAccount?.email} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>手机号</Label>
                    <Input placeholder="请输入手机号" defaultValue={editingAccount?.phone} />
                  </div>
                  <div>
                    <Label>状态</Label>
                    <Select defaultValue={editingAccount?.status}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">正常</SelectItem>
                        <SelectItem value="suspended">暂停</SelectItem>
                        <SelectItem value="banned">封禁</SelectItem>
                        <SelectItem value="pending">待审核</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>代理地址</Label>
                  <Input placeholder="请输入代理地址" defaultValue={editingAccount?.proxy} />
                </div>
                <div>
                  <Label>分配云环境</Label>
                  <Select defaultValue={editingAccount?.cloudEnvironment?.id}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择云环境" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">不分配</SelectItem>
                      <SelectItem value="env-001">环境-001 (高端云卡-A1)</SelectItem>
                      <SelectItem value="env-002">环境-002 (标准云卡-B2)</SelectItem>
                      <SelectItem value="env-003">环境-003 (基础云卡-C1)</SelectItem>
                      <SelectItem value="env-004">环境-004 (高端云卡-A2)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>标签（用逗号分隔）</Label>
                  <Input 
                    placeholder="主账号,优质内容" 
                    defaultValue={editingAccount?.tags.join(',')}
                  />
                </div>
                <div>
                  <Label>备注</Label>
                  <Textarea placeholder="请输入备注信息" defaultValue={editingAccount?.notes} />
                </div>
                <Button className="w-full">
                  {editingAccount ? '更新账号' : '添加账号'}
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
            <div className="text-2xl font-bold text-blue-600">{accounts.length}</div>
            <div className="text-sm text-gray-600">总账号数</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {accounts.filter(a => a.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600">正常账号</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {accounts.filter(a => a.status === 'suspended').length}
            </div>
            <div className="text-sm text-gray-600">暂停账号</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {accounts.reduce((sum, a) => sum + a.followers, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">总粉丝数</div>
          </CardContent>
        </Card>
      </div>

      {/* 账号列表 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>账号列表</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="active">正常</SelectItem>
                  <SelectItem value="suspended">暂停</SelectItem>
                  <SelectItem value="banned">封禁</SelectItem>
                  <SelectItem value="pending">待审核</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="搜索用户名、邮箱或标签..."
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
                <TableHead>账号信息</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>粉丝/关注</TableHead>
                <TableHead>发布内容</TableHead>
                <TableHead>代理</TableHead>
                <TableHead>分配到的云环境</TableHead>
                <TableHead>标签</TableHead>
                <TableHead>最后登录</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentAccounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">@{account.username}</div>
                      <div className="text-sm text-gray-500">{account.email}</div>
                      <div className="text-sm text-gray-500">{account.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(account.status)}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(account.status)}
                        <span>{getStatusText(account.status)}</span>
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>粉丝: {formatNumber(account.followers)}</div>
                      <div>关注: {formatNumber(account.following)}</div>
                    </div>
                  </TableCell>
                  <TableCell>{account.posts} 个</TableCell>
                  <TableCell>
                    <div className="text-sm font-mono">{account.proxy}</div>
                  </TableCell>
                  <TableCell>
                    {account.cloudEnvironment ? (
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Cloud className="h-4 w-4 text-blue-500" />
                          <div>
                            <div className="font-medium text-sm">{account.cloudEnvironment.name}</div>
                            <div className="text-xs text-gray-500">{account.cloudEnvironment.cardName}</div>
                          </div>
                        </div>
                        <Badge className={getCloudEnvStatusColor(account.cloudEnvironment.status)}>
                          <div className="flex items-center space-x-1">
                            {getCloudEnvStatusIcon(account.cloudEnvironment.status)}
                            <span>{getCloudEnvStatusText(account.cloudEnvironment.status)}</span>
                          </div>
                        </Badge>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-sm text-gray-400 mb-1">未分配</div>
                        <Button size="sm" variant="outline" className="h-7 px-2 text-xs">
                          <Plus className="h-3 w-3 mr-1" />
                          分配环境
                        </Button>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {account.tags.slice(0, 2).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {account.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{account.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {account.lastLogin.split(' ')[0]}
                      <div className="text-xs text-gray-500">
                        {account.lastLogin.split(' ')[1]}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditAccount(account)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteAccount(account.id)}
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
    </div>
  );
}