import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { PlusCircle, Edit, Trash2, Users, Tag, UserPlus, UserMinus, Search, Filter } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface TkTag {
  id: string;
  name: string;
  color: string;
  description: string;
  accountCount: number;
  createdAt: string;
}

interface TkAccount {
  id: string;
  username: string;
  email: string;
  status: 'active' | 'inactive' | 'banned';
  followers: number;
  following: number;
  posts: number;
  tags: string[];
  lastActive: string;
  createdAt: string;
}

const tagColors = [
  { name: '蓝色', value: 'blue', class: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: '绿色', value: 'green', class: 'bg-green-100 text-green-800 border-green-200' },
  { name: '红色', value: 'red', class: 'bg-red-100 text-red-800 border-red-200' },
  { name: '黄色', value: 'yellow', class: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  { name: '紫色', value: 'purple', class: 'bg-purple-100 text-purple-800 border-purple-200' },
  { name: '橙色', value: 'orange', class: 'bg-orange-100 text-orange-800 border-orange-200' },
  { name: '粉色', value: 'pink', class: 'bg-pink-100 text-pink-800 border-pink-200' },
  { name: '灰色', value: 'gray', class: 'bg-gray-100 text-gray-800 border-gray-200' }
];

const mockTags: TkTag[] = [
  {
    id: '1',
    name: '高质量账号',
    color: 'green',
    description: '粉丝数量多，互动率高的优质账号',
    accountCount: 15,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: '新建账号',
    color: 'blue',
    description: '新注册的账号，需要养号',
    accountCount: 8,
    createdAt: '2024-01-16'
  },
  {
    id: '3',
    name: '营销账号',
    color: 'orange',
    description: '专门用于营销推广的账号',
    accountCount: 12,
    createdAt: '2024-01-17'
  },
  {
    id: '4',
    name: '测试账号',
    color: 'gray',
    description: '用于测试功能的账号',
    accountCount: 5,
    createdAt: '2024-01-18'
  }
];

const mockAccounts: TkAccount[] = [
  {
    id: '1',
    username: '@user123',
    email: 'user123@example.com',
    status: 'active',
    followers: 15420,
    following: 892,
    posts: 156,
    tags: ['1', '3'],
    lastActive: '2024-01-20 14:30',
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    username: '@newuser456',
    email: 'newuser456@example.com',
    status: 'active',
    followers: 45,
    following: 123,
    posts: 8,
    tags: ['2'],
    lastActive: '2024-01-20 13:15',
    createdAt: '2024-01-16'
  },
  {
    id: '3',
    username: '@marketer789',
    email: 'marketer789@example.com',
    status: 'active',
    followers: 8960,
    following: 456,
    posts: 234,
    tags: ['1', '3'],
    lastActive: '2024-01-20 12:45',
    createdAt: '2024-01-05'
  },
  {
    id: '4',
    username: '@testuser',
    email: 'test@example.com',
    status: 'inactive',
    followers: 12,
    following: 34,
    posts: 3,
    tags: ['4'],
    lastActive: '2024-01-19 16:20',
    createdAt: '2024-01-18'
  },
  {
    id: '5',
    username: '@socialinfluencer',
    email: 'influencer@example.com',
    status: 'active',
    followers: 25680,
    following: 678,
    posts: 445,
    tags: ['1'],
    lastActive: '2024-01-20 15:10',
    createdAt: '2023-12-20'
  }
];

export function TkTagManagement() {
  const [tags, setTags] = useState<TkTag[]>(mockTags);
  const [accounts, setAccounts] = useState<TkAccount[]>(mockAccounts);
  const [selectedTag, setSelectedTag] = useState<TkTag | null>(null);
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [showAddTagDialog, setShowAddTagDialog] = useState(false);
  const [showEditTagDialog, setShowEditTagDialog] = useState(false);
  const [showAddAccountDialog, setShowAddAccountDialog] = useState(false);
  const [editingTag, setEditingTag] = useState<TkTag | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [newTag, setNewTag] = useState({
    name: '',
    color: 'blue',
    description: ''
  });

  const getTagColorClass = (color: string) => {
    return tagColors.find(tc => tc.value === color)?.class || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getTagByIds = (ids: string[]) => {
    return tags.filter(tag => ids.includes(tag.id));
  };

  const getAccountsWithTag = (tagId: string) => {
    return accounts.filter(account => account.tags.includes(tagId));
  };

  const getAccountsWithoutTag = (tagId: string) => {
    return accounts.filter(account => !account.tags.includes(tagId));
  };

  const filteredAccounts = accounts.filter(account => {
    const matchesSearch = account.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         account.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || account.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddTag = () => {
    if (!newTag.name.trim()) {
      toast.error('请输入标签名称');
      return;
    }

    const tag: TkTag = {
      id: Date.now().toString(),
      name: newTag.name,
      color: newTag.color,
      description: newTag.description,
      accountCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTags([...tags, tag]);
    setNewTag({ name: '', color: 'blue', description: '' });
    setShowAddTagDialog(false);
    toast.success('标签创建成功');
  };

  const handleEditTag = () => {
    if (!editingTag || !editingTag.name.trim()) {
      toast.error('请输入标签名称');
      return;
    }

    setTags(tags.map(tag => 
      tag.id === editingTag.id ? editingTag : tag
    ));
    setEditingTag(null);
    setShowEditTagDialog(false);
    toast.success('标签更新成功');
  };

  const handleDeleteTag = (tagId: string) => {
    // 从所有账号中移除这个标签
    setAccounts(accounts.map(account => ({
      ...account,
      tags: account.tags.filter(t => t !== tagId)
    })));
    
    setTags(tags.filter(tag => tag.id !== tagId));
    
    if (selectedTag?.id === tagId) {
      setSelectedTag(null);
    }
    
    toast.success('标签删除成功');
  };

  const handleAddAccountsToTag = (accountIds: string[]) => {
    if (!selectedTag) return;

    setAccounts(accounts.map(account => {
      if (accountIds.includes(account.id) && !account.tags.includes(selectedTag.id)) {
        return { ...account, tags: [...account.tags, selectedTag.id] };
      }
      return account;
    }));

    // 更新标签的账号数量
    setTags(tags.map(tag => 
      tag.id === selectedTag.id 
        ? { ...tag, accountCount: getAccountsWithTag(selectedTag.id).length + accountIds.length }
        : tag
    ));

    setSelectedAccounts([]);
    setShowAddAccountDialog(false);
    toast.success(`已将 ${accountIds.length} 个账号添加到标签`);
  };

  const handleRemoveAccountFromTag = (accountId: string) => {
    if (!selectedTag) return;

    setAccounts(accounts.map(account => 
      account.id === accountId 
        ? { ...account, tags: account.tags.filter(t => t !== selectedTag.id) }
        : account
    ));

    // 更新标签的账号数量
    setTags(tags.map(tag => 
      tag.id === selectedTag.id 
        ? { ...tag, accountCount: Math.max(0, tag.accountCount - 1) }
        : tag
    ));

    toast.success('账号已从标签中移除');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">活跃</Badge>;
      case 'inactive':
        return <Badge variant="secondary">停用</Badge>;
      case 'banned':
        return <Badge variant="destructive">封禁</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>TK账号标签管理</h2>
          <p className="text-muted-foreground">管理TK账号的标签分类和账号分组</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* 左侧标签列表 */}
        <div className="col-span-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">标签管理</CardTitle>
                <Dialog open={showAddTagDialog} onOpenChange={setShowAddTagDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <PlusCircle className="h-4 w-4 mr-2" />
                      新建标签
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>创建新标签</DialogTitle>
                      <DialogDescription>
                        为TK账号创建一个新的分类标签，方便管理和组织账号。
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="tagName">标签名称</Label>
                        <Input
                          id="tagName"
                          value={newTag.name}
                          onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                          placeholder="输入标签名称"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tagColor">标签颜色</Label>
                        <Select value={newTag.color} onValueChange={(value) => 
                          setNewTag({ ...newTag, color: value })
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {tagColors.map((color) => (
                              <SelectItem key={color.value} value={color.value}>
                                <div className="flex items-center space-x-2">
                                  <div className={`w-3 h-3 rounded-full ${color.class.split(' ')[0]}`}></div>
                                  <span>{color.name}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="tagDescription">描述</Label>
                        <Input
                          id="tagDescription"
                          value={newTag.description}
                          onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                          placeholder="输入标签描述（可选）"
                        />
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowAddTagDialog(false)}>
                          取消
                        </Button>
                        <Button onClick={handleAddTag}>
                          创建
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tags.map((tag) => (
                  <div
                    key={tag.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedTag?.id === tag.id ? 'bg-primary/5 border-primary' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedTag(tag)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge className={getTagColorClass(tag.color)}>
                          {tag.name}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {tag.accountCount} 个账号
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingTag(tag);
                            setShowEditTagDialog(true);
                          }}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTag(tag.id);
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    {tag.description && (
                      <p className="text-xs text-muted-foreground mt-1">{tag.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 右侧账号管理 */}
        <div className="col-span-8">
          {selectedTag ? (
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CardTitle className="text-lg">
                      <Badge className={getTagColorClass(selectedTag.color)}>
                        {selectedTag.name}
                      </Badge>
                      标签下的账号
                    </CardTitle>
                    <span className="text-muted-foreground">
                      {getAccountsWithTag(selectedTag.id).length} 个账号
                    </span>
                  </div>
                  <Dialog open={showAddAccountDialog} onOpenChange={setShowAddAccountDialog}>
                    <DialogTrigger asChild>
                      <Button>
                        <UserPlus className="h-4 w-4 mr-2" />
                        添加账号
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>向标签添加账号</DialogTitle>
                        <DialogDescription>
                          从现有TK账号中选择要添加到此标签的账号。
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="flex space-x-4">
                          <div className="flex-1">
                            <div className="relative">
                              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input
                                placeholder="搜索账号..."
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
                              <SelectItem value="active">活跃</SelectItem>
                              <SelectItem value="inactive">停用</SelectItem>
                              <SelectItem value="banned">封禁</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="max-h-96 overflow-y-auto">
                          <div className="space-y-2">
                            {getAccountsWithoutTag(selectedTag.id)
                              .filter(account => {
                                const matchesSearch = account.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                                   account.email.toLowerCase().includes(searchTerm.toLowerCase());
                                const matchesStatus = statusFilter === 'all' || account.status === statusFilter;
                                return matchesSearch && matchesStatus;
                              })
                              .map((account) => (
                              <div key={account.id} className="flex items-center space-x-3 p-3 border rounded">
                                <Checkbox
                                  checked={selectedAccounts.includes(account.id)}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      setSelectedAccounts([...selectedAccounts, account.id]);
                                    } else {
                                      setSelectedAccounts(selectedAccounts.filter(id => id !== account.id));
                                    }
                                  }}
                                />
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium">{account.username}</span>
                                    {getStatusBadge(account.status)}
                                  </div>
                                  <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                                    <span>粉丝: {account.followers.toLocaleString()}</span>
                                    <span>关注: {account.following.toLocaleString()}</span>
                                    <span>帖子: {account.posts}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">
                            已选择 {selectedAccounts.length} 个账号
                          </span>
                          <div className="flex space-x-2">
                            <Button variant="outline" onClick={() => {
                              setShowAddAccountDialog(false);
                              setSelectedAccounts([]);
                            }}>
                              取消
                            </Button>
                            <Button 
                              onClick={() => handleAddAccountsToTag(selectedAccounts)}
                              disabled={selectedAccounts.length === 0}
                            >
                              添加到标签
                            </Button>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getAccountsWithTag(selectedTag.id).map((account) => (
                    <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium">{account.username}</span>
                          {getStatusBadge(account.status)}
                          <div className="flex space-x-1">
                            {getTagByIds(account.tags).map((tag) => (
                              <Badge key={tag.id} className={getTagColorClass(tag.color)} variant="outline">
                                {tag.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 mt-2 text-sm text-muted-foreground">
                          <span>邮箱: {account.email}</span>
                          <span>粉丝: {account.followers.toLocaleString()}</span>
                          <span>关注: {account.following.toLocaleString()}</span>
                          <span>帖子: {account.posts}</span>
                          <span>最后活跃: {account.lastActive}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveAccountFromTag(account.id)}
                      >
                        <UserMinus className="h-4 w-4 mr-2" />
                        移除
                      </Button>
                    </div>
                  ))}
                  
                  {getAccountsWithTag(selectedTag.id).length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <Tag className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>该标签下暂无账号</p>
                      <p className="text-sm">点击"添加账号"按钮将账号添加到此标签</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-16">
                <div className="text-center text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>请选择一个标签查看其下的账号</p>
                  <p className="text-sm">在左侧标签列表中点击标签即可查看</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* 编辑标签对话框 */}
      <Dialog open={showEditTagDialog} onOpenChange={setShowEditTagDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑标签</DialogTitle>
            <DialogDescription>
              修改标签的名称、颜色或描述信息。
            </DialogDescription>
          </DialogHeader>
          {editingTag && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="editTagName">标签名称</Label>
                <Input
                  id="editTagName"
                  value={editingTag.name}
                  onChange={(e) => setEditingTag({ ...editingTag, name: e.target.value })}
                  placeholder="输入标签名称"
                />
              </div>
              <div>
                <Label htmlFor="editTagColor">标签颜色</Label>
                <Select value={editingTag.color} onValueChange={(value) => 
                  setEditingTag({ ...editingTag, color: value })
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tagColors.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${color.class.split(' ')[0]}`}></div>
                          <span>{color.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="editTagDescription">描述</Label>
                <Input
                  id="editTagDescription"
                  value={editingTag.description}
                  onChange={(e) => setEditingTag({ ...editingTag, description: e.target.value })}
                  placeholder="输入标签描述（可选）"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => {
                  setShowEditTagDialog(false);
                  setEditingTag(null);
                }}>
                  取消
                </Button>
                <Button onClick={handleEditTag}>
                  保存
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}