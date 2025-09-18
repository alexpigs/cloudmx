import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PaginationWrapper } from './PaginationWrapper';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, Plus, Edit, Trash2, Tag, Link, Unlink, Palette, Type, Hash, Archive, Copy, Eye } from 'lucide-react';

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
  {
    id: '3',
    name: '基础',
    description: '基础功能标签',
    color: 'green',
    category: 'level',
    usageCount: 8,
    createdDate: '2024-01-17',
    createdBy: '管理员',
    format: {
      usePrefix: false,
      prefix: '',
      useSuffix: true,
      suffix: ' v1.0',
      useIcon: false,
      icon: '',
      fontSize: 'small',
      fontWeight: 'normal',
      borderStyle: 'dashed',
      borderRadius: 'large'
    },
    isTemplate: false
  },
  {
    id: '4',
    name: '高级',
    description: '高级功能标签',
    color: 'orange',
    category: 'level',
    usageCount: 4,
    createdDate: '2024-01-18',
    createdBy: '管理员',
    format: {
      usePrefix: false,
      prefix: '',
      useSuffix: false,
      suffix: '',
      useIcon: true,
      icon: '⭐',
      fontSize: 'large',
      fontWeight: 'bold',
      borderStyle: 'solid',
      borderRadius: 'full'
    },
    isTemplate: false
  },
  {
    id: '5',
    name: '云存储模板',
    description: '包含云存储功能的标签模板',
    color: 'cyan',
    category: 'feature',
    usageCount: 0,
    createdDate: '2024-01-19',
    createdBy: '管理员',
    format: {
      usePrefix: true,
      prefix: '☁️',
      useSuffix: true,
      suffix: ' Pro',
      useIcon: false,
      icon: '',
      fontSize: 'medium',
      fontWeight: 'medium',
      borderStyle: 'dotted',
      borderRadius: 'medium'
    },
    isTemplate: true
  },
  {
    id: '6',
    name: '重要标签模板',
    description: '用于重要功能的标签模板',
    color: 'red',
    category: 'custom',
    usageCount: 0,
    createdDate: '2024-01-20',
    createdBy: '管理员',
    format: {
      usePrefix: true,
      prefix: '🔥',
      useSuffix: true,
      suffix: '!',
      useIcon: false,
      icon: '',
      fontSize: 'large',
      fontWeight: 'bold',
      borderStyle: 'solid',
      borderRadius: 'small'
    },
    isTemplate: true
  }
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

export function TagManagement() {
  const [activeTab, setActiveTab] = useState<'tags' | 'templates' | 'associations'>('tags');
  const [tags, setTags] = useState<Tag[]>(mockTags);
  const [cloudCards, setCloudCards] = useState<CloudCard[]>(mockCloudCards);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAssocDialogOpen, setIsAssocDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [selectedCard, setSelectedCard] = useState<CloudCard | null>(null);
  const [previewTag, setPreviewTag] = useState<Tag | null>(null);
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

  // 渲染带格式的标签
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

  const handleManageAssociations = (card: CloudCard) => {
    setSelectedCard(card);
    setIsAssocDialogOpen(true);
  };

  const handleToggleTag = (cardId: string, tagName: string, isChecked: boolean) => {
    setCloudCards(cards => cards.map(card => {
      if (card.id === cardId) {
        if (isChecked) {
          return { ...card, tags: [...card.tags, tagName] };
        } else {
          return { ...card, tags: card.tags.filter(t => t !== tagName) };
        }
      }
      return card;
    }));
  };

  // 创建标签模板
  const handleCreateTemplate = (tag: Tag) => {
    const template = {
      ...tag,
      id: `template-${Date.now()}`,
      name: `${tag.name}模板`,
      description: `基于${tag.name}的标签模板`,
      usageCount: 0,
      isTemplate: true,
      createdDate: new Date().toISOString().split('T')[0]
    };
    setTags([...tags, template]);
  };

  // 从模板创建标签
  const handleCreateFromTemplate = (template: Tag) => {
    setEditingTag({
      ...template,
      id: '',
      name: template.name.replace('模板', ''),
      isTemplate: false,
      usageCount: 0,
      createdDate: new Date().toISOString().split('T')[0]
    });
    setIsDialogOpen(true);
  };

  const handlePreviewTag = (tag: Tag) => {
    setPreviewTag(tag);
    setIsPreviewDialogOpen(true);
  };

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
            </DialogHeader>
            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList>
                <TabsTrigger value="basic">基本信息</TabsTrigger>
                <TabsTrigger value="format">自定义格式</TabsTrigger>
                <TabsTrigger value="preview">预览效果</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>标签名称</Label>
                    <Input placeholder="请输入标签名称" defaultValue={editingTag?.name} />
                  </div>
                  <div>
                    <Label>标签分类</Label>
                    <Select defaultValue={editingTag?.category}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择分类" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feature">功能</SelectItem>
                        <SelectItem value="user-type">用户类型</SelectItem>
                        <SelectItem value="level">等级</SelectItem>
                        <SelectItem value="custom">自定义</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>标签描述</Label>
                  <Textarea placeholder="请输入标签描述" defaultValue={editingTag?.description} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>标签颜色</Label>
                    <Select defaultValue={editingTag?.color}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择颜色" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blue">蓝色</SelectItem>
                        <SelectItem value="green">绿色</SelectItem>
                        <SelectItem value="purple">紫色</SelectItem>
                        <SelectItem value="orange">橙色</SelectItem>
                        <SelectItem value="cyan">青色</SelectItem>
                        <SelectItem value="red">红色</SelectItem>
                        <SelectItem value="yellow">黄色</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Label>保存为模板</Label>
                    <Switch defaultChecked={editingTag?.isTemplate} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="format" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">文本格式</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={editingTag?.format.usePrefix} />
                        <Label>使用前缀</Label>
                        <Input 
                          className="w-32" 
                          placeholder="前缀" 
                          defaultValue={editingTag?.format.prefix}
                          disabled={!editingTag?.format.usePrefix}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={editingTag?.format.useSuffix} />
                        <Label>使用后缀</Label>
                        <Input 
                          className="w-32" 
                          placeholder="后缀" 
                          defaultValue={editingTag?.format.suffix}
                          disabled={!editingTag?.format.useSuffix}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={editingTag?.format.useIcon} />
                        <Label>使用图标</Label>
                        <Input 
                          className="w-32" 
                          placeholder="图标" 
                          defaultValue={editingTag?.format.icon}
                          disabled={!editingTag?.format.useIcon}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">样式设置</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>字体大小</Label>
                        <Select defaultValue={editingTag?.format.fontSize}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="small">小</SelectItem>
                            <SelectItem value="medium">中</SelectItem>
                            <SelectItem value="large">大</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>字体粗细</Label>
                        <Select defaultValue={editingTag?.format.fontWeight}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="normal">正常</SelectItem>
                            <SelectItem value="medium">中等</SelectItem>
                            <SelectItem value="bold">粗体</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>边框样式</Label>
                        <Select defaultValue={editingTag?.format.borderStyle}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">无边框</SelectItem>
                            <SelectItem value="solid">实线</SelectItem>
                            <SelectItem value="dashed">虚线</SelectItem>
                            <SelectItem value="dotted">点线</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>圆角样式</Label>
                        <Select defaultValue={editingTag?.format.borderRadius}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">无圆角</SelectItem>
                            <SelectItem value="small">小圆角</SelectItem>
                            <SelectItem value="medium">中圆角</SelectItem>
                            <SelectItem value="large">大圆角</SelectItem>
                            <SelectItem value="full">完全圆角</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preview" className="space-y-4">
                <div className="text-center">
                  <h4 className="font-medium mb-4">标签预览效果</h4>
                  <div className="flex justify-center">
                    {editingTag && renderFormattedTag(editingTag)}
                  </div>
                  <div className="mt-4 text-sm text-gray-500">
                    预览显示标签的最终外观效果
                  </div>
                </div>
              </TabsContent>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  取消
                </Button>
                <Button>
                  {editingTag ? '更新标签' : '创建标签'}
                </Button>
              </div>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* 标签页 */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList>
          <TabsTrigger value="tags">标签管理</TabsTrigger>
          <TabsTrigger value="templates">模板管理</TabsTrigger>
          <TabsTrigger value="associations">关联管理</TabsTrigger>
        </TabsList>

        <TabsContent value="tags" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>标签统计</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{tags.filter(t => !t.isTemplate).length}</div>
                  <div className="text-sm text-gray-600">活跃标签</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {tags.filter(t => t.category === 'feature' && !t.isTemplate).length}
                  </div>
                  <div className="text-sm text-gray-600">功能标签</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {tags.filter(t => t.category === 'user-type' && !t.isTemplate).length}
                  </div>
                  <div className="text-sm text-gray-600">用户类型</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {tags.filter(t => !t.isTemplate).reduce((sum, t) => sum + t.usageCount, 0)}
                  </div>
                  <div className="text-sm text-gray-600">总使用次数</div>
                </div>
              </div>
            </CardContent>
          </Card>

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
                            onClick={() => handleEditTag(tag)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handlePreviewTag(tag)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleCreateTemplate(tag)}
                          >
                            <Archive className="h-4 w-4" />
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
                    <TableHead>格式特性</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTags.map((tag) => (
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
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {tag.format.usePrefix && <Badge variant="outline" className="text-xs">前缀</Badge>}
                          {tag.format.useSuffix && <Badge variant="outline" className="text-xs">后缀</Badge>}
                          {tag.format.useIcon && <Badge variant="outline" className="text-xs">图标</Badge>}
                          <Badge variant="outline" className="text-xs">{tag.format.fontSize}</Badge>
                          <Badge variant="outline" className="text-xs">{tag.format.borderRadius}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>{tag.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleCreateFromTemplate(tag)}
                          >
                            <Copy className="h-4 w-4" />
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
        </TabsContent>

        <TabsContent value="associations" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>云卡与标签关联</CardTitle>
                <div className="text-sm text-gray-500">
                  管理云卡与标签之间的关联关系
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>云卡名称</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>关联标签</TableHead>
                    <TableHead>标签数量</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cloudCards.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell>{card.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {card.type === 'basic' ? '基础版' : 
                           card.type === 'premium' ? '专业版' : '企业版'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {card.tags.map((tagName, index) => {
                            const tag = tags.find(t => t.name === tagName);
                            return tag ? renderFormattedTag(tag) : (
                              <Badge key={index} className="bg-gray-100 text-gray-800">
                                {tagName}
                              </Badge>
                            );
                          })}
                        </div>
                      </TableCell>
                      <TableCell>{card.tags.length}</TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleManageAssociations(card)}
                        >
                          <Link className="mr-2 h-4 w-4" />
                          管理关联
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 标签预览对话框 */}
      <Dialog open={isPreviewDialogOpen} onOpenChange={setIsPreviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>标签预览 - {previewTag?.name}</DialogTitle>
          </DialogHeader>
          {previewTag && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="mb-4">
                  {renderFormattedTag(previewTag)}
                </div>
                <div className="text-sm text-gray-500">
                  格式化效果预览
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">标签名称:</span>
                  <span>{previewTag.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">分类:</span>
                  <Badge className={getCategoryColor(previewTag.category)}>
                    {getCategoryText(previewTag.category)}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">颜色:</span>
                  <div className={`w-4 h-4 rounded-full ${previewTag.color === 'blue' ? 'bg-blue-500' : 
                    previewTag.color === 'green' ? 'bg-green-500' :
                    previewTag.color === 'purple' ? 'bg-purple-500' :
                    previewTag.color === 'orange' ? 'bg-orange-500' :
                    previewTag.color === 'cyan' ? 'bg-cyan-500' :
                    previewTag.color === 'red' ? 'bg-red-500' :
                    previewTag.color === 'yellow' ? 'bg-yellow-500' : 'bg-gray-500'
                  }`}></div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">使用次数:</span>
                  <span>{previewTag.usageCount}</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">格式设置</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>前缀: {previewTag.format.usePrefix ? previewTag.format.prefix || '无' : '未使用'}</div>
                  <div>后缀: {previewTag.format.useSuffix ? previewTag.format.suffix || '无' : '未使用'}</div>
                  <div>图标: {previewTag.format.useIcon ? previewTag.format.icon || '无' : '未使用'}</div>
                  <div>字体大小: {previewTag.format.fontSize}</div>
                  <div>字体粗细: {previewTag.format.fontWeight}</div>
                  <div>边框样式: {previewTag.format.borderStyle}</div>
                  <div>圆角样式: {previewTag.format.borderRadius}</div>
                  <div>模板: {previewTag.isTemplate ? '是' : '否'}</div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 标签关联管理对话框 */}
      <Dialog open={isAssocDialogOpen} onOpenChange={setIsAssocDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>管理云卡标签 - {selectedCard?.name}</DialogTitle>
          </DialogHeader>
          {selectedCard && (
            <div className="space-y-4">
              <div className="text-sm text-gray-600">
                为云卡添加或移除标签，标签可以帮助用户更好地找到和分类云卡。
              </div>
              
              <div className="space-y-3">
                {tags.filter(t => !t.isTemplate).map((tag) => {
                  const isChecked = selectedCard.tags.includes(tag.name);
                  return (
                    <div key={tag.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={(checked) => 
                          handleToggleTag(selectedCard.id, tag.name, checked as boolean)
                        }
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          {renderFormattedTag(tag)}
                          <Badge className={getCategoryColor(tag.category)} variant="outline">
                            {getCategoryText(tag.category)}
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-500 mt-1">{tag.description}</div>
                      </div>
                      <div className="text-sm text-gray-400">
                        使用 {tag.usageCount} 次
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between pt-4 border-t">
                <div className="text-sm text-gray-500">
                  已选择 {selectedCard.tags.length} 个标签
                </div>
                <Button onClick={() => setIsAssocDialogOpen(false)}>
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