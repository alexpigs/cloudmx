import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DatePickerWithRange } from './ui/date-picker-with-range';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  RefreshCw,
  Calendar,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  Server
} from 'lucide-react';

interface CloudCardOrder {
  id: string;
  orderNumber: string;
  productName: string;
  productType: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  status: 'paid' | 'pending' | 'expired';
  paymentMethod: string;
  createTime: string;
  payTime?: string;
  expireTime?: string;
  customerName: string;
  customerEmail: string;
}

const mockOrders: CloudCardOrder[] = [
  {
    id: '1',
    orderNumber: 'CC2024121001',
    productName: '基础版云卡',
    productType: '包年套餐',
    quantity: 2,
    unitPrice: 699,
    totalPrice: 1398,
    status: 'paid',
    paymentMethod: '支付宝',
    createTime: '2024-12-10 14:30:25',
    payTime: '2024-12-10 14:32:15',
    customerName: '张三',
    customerEmail: 'zhangsan@example.com'
  },
  {
    id: '2',
    orderNumber: 'CC2024121002',
    productName: '专业版云卡',
    productType: '包月套餐',
    quantity: 1,
    unitPrice: 249,
    totalPrice: 249,
    status: 'pending',
    paymentMethod: '微信支付',
    createTime: '2024-12-10 16:45:30',
    expireTime: '2024-12-11 16:45:30',
    customerName: '李四',
    customerEmail: 'lisi@example.com'
  },
  {
    id: '3',
    orderNumber: 'CC2024120901',
    productName: '企业版云卡',
    productType: '包季套餐',
    quantity: 5,
    unitPrice: 2399,
    totalPrice: 11995,
    status: 'paid',
    paymentMethod: '银行卡',
    createTime: '2024-12-09 10:15:20',
    payTime: '2024-12-09 10:18:45',
    customerName: '王五',
    customerEmail: 'wangwu@example.com'
  },
  {
    id: '4',
    orderNumber: 'CC2024120902',
    productName: '基础版云卡',
    productType: '按时计费',
    quantity: 10,
    unitPrice: 5,
    totalPrice: 50,
    status: 'expired',
    paymentMethod: '支付宝',
    createTime: '2024-12-09 18:20:10',
    expireTime: '2024-12-10 18:20:10',
    customerName: '赵六',
    customerEmail: 'zhaoliu@example.com'
  },
  {
    id: '5',
    orderNumber: 'CC2024120801',
    productName: '专业版云卡',
    productType: '包年套餐',
    quantity: 3,
    unitPrice: 1999,
    totalPrice: 5997,
    status: 'paid',
    paymentMethod: '微信支付',
    createTime: '2024-12-08 09:30:15',
    payTime: '2024-12-08 09:33:20',
    customerName: '孙七',
    customerEmail: 'sunqi@example.com'
  }
];

export function CloudCardOrders() {
  const [orders, setOrders] = useState<CloudCardOrder[]>(mockOrders);
  const [filteredOrders, setFilteredOrders] = useState<CloudCardOrder[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<CloudCardOrder | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return '支付成功';
      case 'pending': return '待支付';
      case 'expired': return '已失效';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'expired': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const handleSearch = () => {
    let filtered = orders;

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    setFilteredOrders(filtered);
  };

  const handleViewDetail = (order: CloudCardOrder) => {
    setSelectedOrder(order);
    setIsDetailDialogOpen(true);
  };

  const handleExport = () => {
    console.log('导出订单数据');
  };

  const handleRefresh = () => {
    // 模拟刷新数据
    console.log('刷新订单数据');
  };

  // 统计数据
  const totalOrders = orders.length;
  const paidOrders = orders.filter(order => order.status === 'paid').length;
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const expiredOrders = orders.filter(order => order.status === 'expired').length;
  const totalRevenue = orders.filter(order => order.status === 'paid').reduce((sum, order) => sum + order.totalPrice, 0);

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Server className="h-6 w-6 text-blue-600" />
          <h2>云卡订单</h2>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="mr-2 h-4 w-4" />
            刷新
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            导出
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">总订单数</p>
                <p className="text-2xl font-bold">{totalOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-gray-600">支付成功</p>
                <p className="text-2xl font-bold text-green-600">{paidOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-gray-600">待支付</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-gray-600">已失效</p>
                <p className="text-2xl font-bold text-red-600">{expiredOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">¥</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">总收入</p>
                <p className="text-2xl font-bold text-purple-600">¥{totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索和过滤 */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="搜索订单号、产品名称、客户信息..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="paid">支付成功</SelectItem>
                  <SelectItem value="pending">待支付</SelectItem>
                  <SelectItem value="expired">已失效</SelectItem>
                </SelectContent>
              </Select>
              
              <Button onClick={handleSearch}>
                <Filter className="mr-2 h-4 w-4" />
                查询
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 订单列表 */}
      <Card>
        <CardHeader>
          <CardTitle>订单列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>订单号</TableHead>
                <TableHead>产品信息</TableHead>
                <TableHead>客户信息</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.productName}</div>
                      <div className="text-sm text-gray-500">{order.productType} × {order.quantity}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-sm text-gray-500">{order.customerEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">¥{order.totalPrice.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">¥{order.unitPrice}/个</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.status)}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{order.createTime}</div>
                      {order.payTime && (
                        <div className="text-green-600">支付: {order.payTime}</div>
                      )}
                      {order.expireTime && order.status === 'pending' && (
                        <div className="text-yellow-600">过期: {order.expireTime}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewDetail(order)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 订单详情对话框 */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>订单详情</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              {/* 订单基本信息 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">订单信息</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">订单号:</span>
                      <span className="font-medium">{selectedOrder.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">状态:</span>
                      <Badge className={getStatusColor(selectedOrder.status)}>
                        {getStatusText(selectedOrder.status)}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">支付方式:</span>
                      <span>{selectedOrder.paymentMethod}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">客户信息</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">客户姓名:</span>
                      <span className="font-medium">{selectedOrder.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">客户邮箱:</span>
                      <span>{selectedOrder.customerEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 商品信息 */}
              <div>
                <h4 className="font-medium mb-2">商品信息</h4>
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{selectedOrder.productName}</div>
                      <div className="text-sm text-gray-600">{selectedOrder.productType}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">¥{selectedOrder.unitPrice} × {selectedOrder.quantity}</div>
                      <div className="text-lg font-bold">¥{selectedOrder.totalPrice.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 时间信息 */}
              <div>
                <h4 className="font-medium mb-2">时间记录</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">创建时间:</span>
                    <span>{selectedOrder.createTime}</span>
                  </div>
                  {selectedOrder.payTime && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">支付时间:</span>
                      <span className="text-green-600">{selectedOrder.payTime}</span>
                    </div>
                  )}
                  {selectedOrder.expireTime && selectedOrder.status === 'pending' && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">过期时间:</span>
                      <span className="text-red-600">{selectedOrder.expireTime}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}