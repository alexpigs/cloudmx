import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, Eye, Download, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  cardId: string;
  cardName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  pointsUsed: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
  paymentMethod: 'alipay' | 'wechat' | 'points' | 'bank';
  orderDate: string;
  completedDate?: string;
  notes?: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    userId: '1',
    userName: '张三',
    cardId: '1',
    cardName: '基础云卡',
    quantity: 2,
    unitPrice: 99,
    totalPrice: 180,
    pointsUsed: 18,
    status: 'completed',
    paymentMethod: 'alipay',
    orderDate: '2024-12-08 14:30:00',
    completedDate: '2024-12-08 14:32:15'
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    userId: '2',
    userName: '李四',
    cardId: '2',
    cardName: '专业云卡',
    quantity: 1,
    unitPrice: 299,
    totalPrice: 299,
    pointsUsed: 0,
    status: 'processing',
    paymentMethod: 'wechat',
    orderDate: '2024-12-09 10:15:00'
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    userId: '3',
    userName: '王五',
    cardId: '3',
    cardName: '企业云卡',
    quantity: 1,
    unitPrice: 999,
    totalPrice: 850,
    pointsUsed: 149,
    status: 'pending',
    paymentMethod: 'bank',
    orderDate: '2024-12-10 09:20:00',
    notes: '企业采购，需要发票'
  }
];

export function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.cardName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      case 'refunded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待处理';
      case 'processing': return '处理中';
      case 'completed': return '已完成';
      case 'cancelled': return '已取消';
      case 'refunded': return '已退款';
      default: return status;
    }
  };

  const getPaymentMethodText = (method: string) => {
    switch (method) {
      case 'alipay': return '支付宝';
      case 'wechat': return '微信支付';
      case 'points': return '积分支付';
      case 'bank': return '银行转账';
      default: return method;
    }
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailDialogOpen(true);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus, completedDate: newStatus === 'completed' ? new Date().toISOString() : order.completedDate }
        : order
    ));
  };

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    completed: orders.filter(o => o.status === 'completed').length,
    totalRevenue: orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.totalPrice, 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">订单管理</h2>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          导出订单
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>订单统计</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{orderStats.total}</div>
              <div className="text-sm text-gray-600">总订单数</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{orderStats.pending}</div>
              <div className="text-sm text-gray-600">待处理</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{orderStats.processing}</div>
              <div className="text-sm text-gray-600">处理中</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{orderStats.completed}</div>
              <div className="text-sm text-gray-600">已完成</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">¥{orderStats.totalRevenue.toLocaleString()}</div>
              <div className="text-sm text-gray-600">总收入</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>订单列表</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="pending">待处理</SelectItem>
                  <SelectItem value="processing">处理中</SelectItem>
                  <SelectItem value="completed">已完成</SelectItem>
                  <SelectItem value="cancelled">已取消</SelectItem>
                  <SelectItem value="refunded">已退款</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="搜索订单..."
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
                <TableHead>订单号</TableHead>
                <TableHead>用户</TableHead>
                <TableHead>商品</TableHead>
                <TableHead>数量</TableHead>
                <TableHead>金额</TableHead>
                <TableHead>积分抵扣</TableHead>
                <TableHead>支付方式</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>下单时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                  <TableCell>{order.userName}</TableCell>
                  <TableCell>{order.cardName}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>¥{order.totalPrice.toLocaleString()}</TableCell>
                  <TableCell>{order.pointsUsed > 0 ? `${order.pointsUsed} 积分` : '-'}</TableCell>
                  <TableCell>{getPaymentMethodText(order.paymentMethod)}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.status)}>
                      {getStatusText(order.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewOrder(order)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {order.status === 'pending' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleUpdateOrderStatus(order.id, 'processing')}
                        >
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      )}
                      {order.status === 'processing' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleUpdateOrderStatus(order.id, 'completed')}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      {(order.status === 'pending' || order.status === 'processing') && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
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
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500">订单号</div>
                  <div className="font-mono">{selectedOrder.orderNumber}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">订单状态</div>
                  <Badge className={getStatusColor(selectedOrder.status)}>
                    {getStatusText(selectedOrder.status)}
                  </Badge>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">用户信息</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">用户名</div>
                    <div>{selectedOrder.userName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">用户ID</div>
                    <div>{selectedOrder.userId}</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">商品信息</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{selectedOrder.cardName}</div>
                      <div className="text-sm text-gray-600">数量: {selectedOrder.quantity}</div>
                      <div className="text-sm text-gray-600">单价: ¥{selectedOrder.unitPrice}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">¥{selectedOrder.totalPrice}</div>
                      {selectedOrder.pointsUsed > 0 && (
                        <div className="text-sm text-green-600">积分抵扣: {selectedOrder.pointsUsed}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">支付信息</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">支付方式</div>
                    <div>{getPaymentMethodText(selectedOrder.paymentMethod)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">支付金额</div>
                    <div className="font-medium">¥{selectedOrder.totalPrice}</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">时间信息</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">下单时间</div>
                    <div>{selectedOrder.orderDate}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">完成时间</div>
                    <div>{selectedOrder.completedDate || '-'}</div>
                  </div>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">备注</h4>
                  <div className="text-sm text-gray-600">{selectedOrder.notes}</div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}