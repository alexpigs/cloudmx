import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PaginationWrapper } from './PaginationWrapper';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Globe, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Download,
  Upload,
  Wifi,
  WifiOff,
  Clock,
  MapPin,
  Smartphone,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface Proxy {
  id: string;
  name: string;
  type: 'socks5' | 'http' | 'https';
  host: string;
  port: number;
  username?: string;
  password?: string;
  country: string;
  region: string;
  city: string;
  ip: string;
  status: 'online' | 'offline' | 'testing' | 'error';
  isAssigned: boolean;
  assignedTo?: string; // 环境ID
  assignedEnvironmentName?: string;
  speed: number; // ms
  lastChecked: string;
  createdDate: string;
  source: 'purchased' | 'manual';
  provider?: string;
}

const mockProxies: Proxy[] = [
  {
    id: 'proxy-1',
    name: '美国代理-001',
    type: 'socks5',
    host: '198.51.100.1',
    port: 1080,
    username: 'user001',
    password: '****',
    country: '美国',
    region: '加利福尼亚州',
    city: '洛杉矶',
    ip: '198.51.100.1',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-1',
    assignedEnvironmentName: '测试环境-1',
    speed: 45,
    lastChecked: '2024-12-10 16:45:00',
    createdDate: '2024-12-01 10:30:00',
    source: 'purchased',
    provider: 'ProxyProvider Inc.'
  },
  {
    id: 'proxy-2',
    name: '日本代理-001',
    type: 'http',
    host: '203.0.113.5',
    port: 8080,
    username: 'jpuser',
    password: '****',
    country: '日本',
    region: '东京都',
    city: '东京',
    ip: '203.0.113.5',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-2',
    assignedEnvironmentName: '开发环境-A',
    speed: 28,
    lastChecked: '2024-12-10 16:42:00',
    createdDate: '2024-12-02 14:20:00',
    source: 'purchased',
    provider: 'ProxyProvider Inc.'
  },
  {
    id: 'proxy-3',
    name: '英国代理-001',
    type: 'socks5',
    host: '192.0.2.10',
    port: 1080,
    country: '英国',
    region: '英格兰',
    city: '伦敦',
    ip: '192.0.2.10',
    status: 'offline',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:30:00',
    createdDate: '2024-12-03 09:15:00',
    source: 'manual'
  },
  {
    id: 'proxy-4',
    name: '新加坡代理-001',
    type: 'https',
    host: '198.51.100.20',
    port: 443,
    username: 'sguser',
    password: '****',
    country: '新加坡',
    region: '新加坡',
    city: '新加坡',
    ip: '198.51.100.20',
    status: 'testing',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 16:40:00',
    createdDate: '2024-12-04 11:45:00',
    source: 'purchased',
    provider: 'GlobalProxy Ltd.'
  },
  {
    id: 'proxy-5',
    name: '德国代理-001',
    type: 'socks5',
    host: '203.0.113.25',
    port: 1080,
    country: '德国',
    region: '巴伐利亚州',
    city: '慕尼黑',
    ip: '203.0.113.25',
    status: 'error',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 16:35:00',
    createdDate: '2024-12-05 15:30:00',
    source: 'manual'
  },
  {
    id: 'proxy-6',
    name: '韩国代理-001',
    type: 'socks5',
    host: '203.0.113.30',
    port: 1080,
    username: 'kruser',
    password: '****',
    country: '韩国',
    region: '首尔特别市',
    city: '首尔',
    ip: '203.0.113.30',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-3',
    assignedEnvironmentName: '生产环境-1',
    speed: 52,
    lastChecked: '2024-12-10 16:30:00',
    createdDate: '2024-12-06 09:20:00',
    source: 'purchased',
    provider: 'AsiaProxy Network'
  },
  {
    id: 'proxy-7',
    name: '加拿大代理-001',
    type: 'http',
    host: '198.51.100.35',
    port: 8080,
    username: 'causer',
    password: '****',
    country: '加拿大',
    region: '安大略省',
    city: '多伦多',
    ip: '198.51.100.35',
    status: 'online',
    isAssigned: false,
    speed: 38,
    lastChecked: '2024-12-10 16:25:00',
    createdDate: '2024-12-07 11:45:00',
    source: 'purchased',
    provider: 'NorthAmerica Proxies'
  },
  {
    id: 'proxy-8',
    name: '澳大利亚代理-001',
    type: 'https',
    host: '192.0.2.40',
    port: 443,
    username: 'auuser',
    password: '****',
    country: '澳大利亚',
    region: '新南威尔士州',
    city: '悉尼',
    ip: '192.0.2.40',
    status: 'online',
    isAssigned: false,
    speed: 85,
    lastChecked: '2024-12-10 16:20:00',
    createdDate: '2024-12-08 14:30:00',
    source: 'purchased',
    provider: 'OceaniaProxy Ltd.'
  },
  {
    id: 'proxy-9',
    name: '法国代理-001',
    type: 'socks5',
    host: '203.0.113.45',
    port: 1080,
    country: '法国',
    region: '法兰西岛大区',
    city: '巴黎',
    ip: '203.0.113.45',
    status: 'offline',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:45:00',
    createdDate: '2024-12-09 08:15:00',
    source: 'manual'
  },
  {
    id: 'proxy-10',
    name: '巴西代理-001',
    type: 'http',
    host: '198.51.100.50',
    port: 8080,
    username: 'bruser',
    password: '****',
    country: '巴西',
    region: '圣保罗州',
    city: '圣保罗',
    ip: '198.51.100.50',
    status: 'testing',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 16:15:00',
    createdDate: '2024-12-10 10:20:00',
    source: 'purchased',
    provider: 'SouthAmerica Proxies'
  },
  {
    id: 'proxy-11',
    name: '印度代理-001',
    type: 'socks5',
    host: '192.0.2.55',
    port: 1080,
    username: 'inuser',
    password: '****',
    country: '印度',
    region: '马哈拉施特拉邦',
    city: '孟买',
    ip: '192.0.2.55',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-4',
    assignedEnvironmentName: '测试环境-2',
    speed: 72,
    lastChecked: '2024-12-10 16:10:00',
    createdDate: '2024-12-10 12:45:00',
    source: 'purchased',
    provider: 'IndiaProxy Network'
  },
  {
    id: 'proxy-12',
    name: '俄罗斯代理-001',
    type: 'https',
    host: '203.0.113.60',
    port: 443,
    username: 'ruuser',
    password: '****',
    country: '俄罗斯',
    region: '莫斯科州',
    city: '莫斯科',
    ip: '203.0.113.60',
    status: 'error',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:50:00',
    createdDate: '2024-12-10 13:30:00',
    source: 'purchased',
    provider: 'EasternProxy Corp.'
  },
  {
    id: 'proxy-13',
    name: '美国代理-002',
    type: 'socks5',
    host: '198.51.100.65',
    port: 1080,
    username: 'user002',
    password: '****',
    country: '美国',
    region: '纽约州',
    city: '纽约',
    ip: '198.51.100.65',
    status: 'online',
    isAssigned: false,
    speed: 35,
    lastChecked: '2024-12-10 16:05:00',
    createdDate: '2024-12-10 14:15:00',
    source: 'purchased',
    provider: 'ProxyProvider Inc.'
  },
  {
    id: 'proxy-14',
    name: '日本代理-002',
    type: 'http',
    host: '192.0.2.70',
    port: 8080,
    username: 'jpuser2',
    password: '****',
    country: '日本',
    region: '大阪府',
    city: '大阪',
    ip: '192.0.2.70',
    status: 'online',
    isAssigned: false,
    speed: 41,
    lastChecked: '2024-12-10 16:00:00',
    createdDate: '2024-12-10 15:20:00',
    source: 'purchased',
    provider: 'AsiaProxy Network'
  },
  {
    id: 'proxy-15',
    name: '英国代理-002',
    type: 'https',
    host: '203.0.113.75',
    port: 443,
    country: '英国',
    region: '苏格兰',
    city: '爱丁堡',
    ip: '203.0.113.75',
    status: 'offline',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:40:00',
    createdDate: '2024-12-10 16:00:00',
    source: 'manual'
  },
  {
    id: 'proxy-16',
    name: '德国代理-002',
    type: 'socks5',
    host: '198.51.100.80',
    port: 1080,
    username: 'deuser2',
    password: '****',
    country: '德国',
    region: '北莱茵-威斯特法伦州',
    city: '科隆',
    ip: '198.51.100.80',
    status: 'testing',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:55:00',
    createdDate: '2024-12-10 16:10:00',
    source: 'purchased',
    provider: 'EuropeProxy GmbH'
  },
  {
    id: 'proxy-17',
    name: '荷兰代理-001',
    type: 'http',
    host: '192.0.2.85',
    port: 8080,
    username: 'nluser',
    password: '****',
    country: '荷兰',
    region: '北荷兰省',
    city: '阿姆斯特丹',
    ip: '192.0.2.85',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-5',
    assignedEnvironmentName: '演示环境',
    speed: 29,
    lastChecked: '2024-12-10 15:50:00',
    createdDate: '2024-12-10 16:15:00',
    source: 'purchased',
    provider: 'EuropeProxy GmbH'
  },
  {
    id: 'proxy-18',
    name: '意大利代理-001',
    type: 'https',
    host: '203.0.113.90',
    port: 443,
    username: 'ituser',
    password: '****',
    country: '意大利',
    region: '拉齐奥大区',
    city: '罗马',
    ip: '203.0.113.90',
    status: 'online',
    isAssigned: false,
    speed: 58,
    lastChecked: '2024-12-10 15:45:00',
    createdDate: '2024-12-10 16:20:00',
    source: 'purchased',
    provider: 'MediterraneanProxy S.p.A.'
  },
  {
    id: 'proxy-19',
    name: '西班牙代理-001',
    type: 'socks5',
    host: '198.51.100.95',
    port: 1080,
    country: '西班牙',
    region: '马德里自治区',
    city: '马德里',
    ip: '198.51.100.95',
    status: 'error',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:35:00',
    createdDate: '2024-12-10 16:25:00',
    source: 'manual'
  },
  {
    id: 'proxy-20',
    name: '瑞士代理-001',
    type: 'http',
    host: '192.0.2.100',
    port: 8080,
    username: 'chuser',
    password: '****',
    country: '瑞士',
    region: '苏黎世州',
    city: '苏黎世',
    ip: '192.0.2.100',
    status: 'online',
    isAssigned: true,
    assignedTo: 'env-6',
    assignedEnvironmentName: '基础测试环境',
    speed: 33,
    lastChecked: '2024-12-10 15:30:00',
    createdDate: '2024-12-10 16:30:00',
    source: 'purchased',
    provider: 'SwissProxy AG'
  },
  {
    id: 'proxy-21',
    name: '泰国代理-001',
    type: 'socks5',
    host: '203.0.113.105',
    port: 1080,
    username: 'thuser',
    password: '****',
    country: '泰国',
    region: '曼谷',
    city: '曼谷',
    ip: '203.0.113.105',
    status: 'online',
    isAssigned: false,
    speed: 65,
    lastChecked: '2024-12-10 15:25:00',
    createdDate: '2024-12-10 16:35:00',
    source: 'purchased',
    provider: 'SoutheastAsiaProxy Co.'
  },
  {
    id: 'proxy-22',
    name: '墨西哥代理-001',
    type: 'https',
    host: '198.51.100.110',
    port: 443,
    username: 'mxuser',
    password: '****',
    country: '墨西哥',
    region: '墨西哥城联邦区',
    city: '墨西哥城',
    ip: '198.51.100.110',
    status: 'offline',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:20:00',
    createdDate: '2024-12-10 16:40:00',
    source: 'purchased',
    provider: 'LatinAmericaProxy LLC'
  },
  {
    id: 'proxy-23',
    name: '南非代理-001',
    type: 'http',
    host: '192.0.2.115',
    port: 8080,
    username: 'zauser',
    password: '****',
    country: '南非',
    region: '豪登省',
    city: '约翰内斯堡',
    ip: '192.0.2.115',
    status: 'testing',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:15:00',
    createdDate: '2024-12-10 16:45:00',
    source: 'purchased',
    provider: 'AfricaProxy Ltd.'
  },
  {
    id: 'proxy-24',
    name: '阿联酋代理-001',
    type: 'socks5',
    host: '203.0.113.120',
    port: 1080,
    username: 'aeuser',
    password: '****',
    country: '阿联酋',
    region: '迪拜酋长国',
    city: '迪拜',
    ip: '203.0.113.120',
    status: 'online',
    isAssigned: false,
    speed: 47,
    lastChecked: '2024-12-10 15:10:00',
    createdDate: '2024-12-10 16:50:00',
    source: 'purchased',
    provider: 'MiddleEastProxy DMCC'
  },
  {
    id: 'proxy-25',
    name: '波兰代理-001',
    type: 'https',
    host: '198.51.100.125',
    port: 443,
    country: '波兰',
    region: '马佐夫舍省',
    city: '华沙',
    ip: '198.51.100.125',
    status: 'error',
    isAssigned: false,
    speed: 0,
    lastChecked: '2024-12-10 15:05:00',
    createdDate: '2024-12-10 16:55:00',
    source: 'manual'
  }
];

const mockEnvironments = [
  { id: 'env-1', name: '测试环境-1' },
  { id: 'env-2', name: '开发环境-A' },
  { id: 'env-3', name: '生产环境-1' },
  { id: 'env-4', name: '测试环境-2' },
  { id: 'env-5', name: '演示环境' },
  { id: 'env-6', name: '基础测试环境' }
];

export function ProxyManagement() {
  const [proxies, setProxies] = useState<Proxy[]>(mockProxies);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [editingProxy, setEditingProxy] = useState<Proxy | null>(null);
  const [importText, setImportText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      case 'testing': return 'bg-blue-100 text-blue-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return '在线';
      case 'offline': return '离线';
      case 'testing': return '测试中';
      case 'error': return '错误';
      default: return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="h-4 w-4" />;
      case 'offline': return <XCircle className="h-4 w-4" />;
      case 'testing': return <Clock className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getSpeedColor = (speed: number) => {
    if (speed === 0) return 'text-gray-400';
    if (speed <= 50) return 'text-green-600';
    if (speed <= 100) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredProxies = proxies.filter(proxy => {
    const matchesSearch = searchTerm === '' || 
      proxy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proxy.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proxy.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proxy.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || proxy.status === statusFilter;
    const matchesCountry = countryFilter === 'all' || proxy.country === countryFilter;
    const matchesSource = sourceFilter === 'all' || proxy.source === sourceFilter;
    
    return matchesSearch && matchesStatus && matchesCountry && matchesSource;
  });

  const totalPages = Math.ceil(filteredProxies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProxies = filteredProxies.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const allCountries = Array.from(new Set(proxies.map(proxy => proxy.country)));

  const handleEditProxy = (proxy: Proxy) => {
    setEditingProxy(proxy);
    setIsAddDialogOpen(true);
  };

  const handleDeleteProxy = (proxyId: string) => {
    const proxy = proxies.find(p => p.id === proxyId);
    if (proxy && proxy.isAssigned) {
      alert('该代理正在使用中，无法删除');
      return;
    }
    setProxies(proxies.filter(proxy => proxy.id !== proxyId));
  };

  const handleTestProxy = (proxyId: string) => {
    setProxies(prev => prev.map(proxy => 
      proxy.id === proxyId 
        ? { ...proxy, status: 'testing' as const }
        : proxy
    ));
    
    // 模拟测试
    setTimeout(() => {
      setProxies(prev => prev.map(proxy => 
        proxy.id === proxyId 
          ? { 
              ...proxy, 
              status: Math.random() > 0.2 ? 'online' as const : 'error' as const,
              speed: Math.random() > 0.2 ? Math.floor(Math.random() * 100) + 20 : 0,
              lastChecked: new Date().toLocaleString('zh-CN')
            }
          : proxy
      ));
    }, 2000);
  };

  const handleAssignProxy = (proxyId: string, environmentId: string) => {
    if (environmentId === 'unassign') {
      setProxies(prev => prev.map(proxy => {
        if (proxy.id === proxyId) {
          return {
            ...proxy,
            isAssigned: false,
            assignedTo: undefined,
            assignedEnvironmentName: undefined
          };
        }
        return proxy;
      }));
      return;
    }

    const environment = mockEnvironments.find(env => env.id === environmentId);
    if (!environment) return;

    setProxies(prev => prev.map(proxy => {
      if (proxy.id === proxyId) {
        return {
          ...proxy,
          isAssigned: true,
          assignedTo: environmentId,
          assignedEnvironmentName: environment.name
        };
      }
      return proxy;
    }));
  };

  const handleImportProxies = () => {
    const lines = importText.trim().split('\n');
    const newProxies: Proxy[] = [];

    lines.forEach((line, index) => {
      if (line.trim()) {
        try {
          const url = new URL(line.trim());
          const proxy: Proxy = {
            id: `imported-${Date.now()}-${index}`,
            name: `导入代理-${index + 1}`,
            type: url.protocol.replace(':', '') as 'socks5' | 'http' | 'https',
            host: url.hostname,
            port: parseInt(url.port) || (url.protocol === 'https:' ? 443 : 8080),
            username: url.username || undefined,
            password: url.password || undefined,
            country: '未知',
            region: '未知',
            city: '未知',
            ip: url.hostname,
            status: 'offline',
            isAssigned: false,
            speed: 0,
            lastChecked: '从未',
            createdDate: new Date().toLocaleString('zh-CN'),
            source: 'manual'
          };
          newProxies.push(proxy);
        } catch (error) {
          console.error('解析代理URL失败:', line);
        }
      }
    });

    setProxies(prev => [...prev, ...newProxies]);
    setImportText('');
    setIsImportDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Globe className="h-6 w-6 text-blue-600" />
          <h2>代理管理</h2>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            导入代理
          </Button>
          <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>批量导入代理</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>代理URL列表</Label>
                  <div className="text-sm text-gray-500 mb-2">
                    每行一个代理URL，支持格式：
                  </div>
                  <div className="text-xs text-gray-400 mb-2 space-y-1">
                    <div>• socks5://username:password@host:port</div>
                    <div>• http://username:password@host:port</div>
                    <div>• https://host:port</div>
                  </div>
                  <Textarea
                    placeholder={`socks5://user:pass@192.168.1.1:1080\nhttp://user:pass@192.168.1.2:8080\nhttps://192.168.1.3:443`}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    rows={8}
                  />
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1" onClick={() => setIsImportDialogOpen(false)}>
                    取消
                  </Button>
                  <Button className="flex-1" onClick={handleImportProxies}>
                    导入
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            添加代理
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingProxy ? '编辑代理' : '添加代理'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>代理名称</Label>
                    <Input placeholder="请输入代理名称" defaultValue={editingProxy?.name} />
                  </div>
                  <div>
                    <Label>代理类型</Label>
                    <Select defaultValue={editingProxy?.type}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择代理类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="socks5">SOCKS5</SelectItem>
                        <SelectItem value="http">HTTP</SelectItem>
                        <SelectItem value="https">HTTPS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <Label>主机地址</Label>
                    <Input placeholder="192.168.1.1" defaultValue={editingProxy?.host} />
                  </div>
                  <div>
                    <Label>端口</Label>
                    <Input placeholder="1080" defaultValue={editingProxy?.port} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>用户名（可选）</Label>
                    <Input placeholder="username" defaultValue={editingProxy?.username} />
                  </div>
                  <div>
                    <Label>密码（可选）</Label>
                    <Input type="password" placeholder="password" defaultValue={editingProxy?.password} />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>国家</Label>
                    <Input placeholder="中国" defaultValue={editingProxy?.country} />
                  </div>
                  <div>
                    <Label>地区</Label>
                    <Input placeholder="广东省" defaultValue={editingProxy?.region} />
                  </div>
                  <div>
                    <Label>城市</Label>
                    <Input placeholder="深圳" defaultValue={editingProxy?.city} />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1" onClick={() => setIsAddDialogOpen(false)}>
                    取消
                  </Button>
                  <Button className="flex-1">
                    {editingProxy ? '更新代理' : '创建代理'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="proxies">
        <TabsList>
          <TabsTrigger value="proxies">代理列表</TabsTrigger>
          <TabsTrigger value="statistics">统计信息</TabsTrigger>
        </TabsList>

        <TabsContent value="statistics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Globe className="h-5 w-5 text-blue-500" />
                  <div>
                    <div className="text-2xl font-bold">{proxies.length}</div>
                    <div className="text-sm text-gray-600">总代理数</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {proxies.filter(p => p.status === 'online').length}
                    </div>
                    <div className="text-sm text-gray-600">在线代理</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-5 w-5 text-orange-500" />
                  <div>
                    <div className="text-2xl font-bold text-orange-600">
                      {proxies.filter(p => p.isAssigned).length}
                    </div>
                    <div className="text-sm text-gray-600">已分配</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-purple-500" />
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {allCountries.length}
                    </div>
                    <div className="text-sm text-gray-600">覆盖国家</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>代理分布</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {allCountries.map(country => {
                  const countryProxies = proxies.filter(p => p.country === country);
                  const onlineCount = countryProxies.filter(p => p.status === 'online').length;
                  const assignedCount = countryProxies.filter(p => p.isAssigned).length;
                  
                  return (
                    <div key={country} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{country}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span>总数: {countryProxies.length}</span>
                        <span className="text-green-600">在线: {onlineCount}</span>
                        <span className="text-orange-600">使用中: {assignedCount}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="proxies" className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="搜索代理名称、IP地址、国家..."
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
                    <SelectItem value="online">在线</SelectItem>
                    <SelectItem value="offline">离线</SelectItem>
                    <SelectItem value="testing">测试中</SelectItem>
                    <SelectItem value="error">错误</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={countryFilter} onValueChange={setCountryFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部国家</SelectItem>
                    {allCountries.map(country => (
                      <SelectItem key={country} value={country}>{country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sourceFilter} onValueChange={setSourceFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部来源</SelectItem>
                    <SelectItem value="purchased">已购买</SelectItem>
                    <SelectItem value="manual">手动导入</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>代理列表</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>代理信息</TableHead>
                    <TableHead>地址</TableHead>
                    <TableHead>位置</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>分配情况</TableHead>
                    <TableHead>速度</TableHead>
                    <TableHead>来源</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentProxies.map((proxy) => (
                    <TableRow key={proxy.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{proxy.name}</div>
                          <div className="text-sm text-gray-500">
                            {proxy.type.toUpperCase()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-mono text-sm">{proxy.host}:{proxy.port}</div>
                          <div className="text-xs text-gray-500">{proxy.ip}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span className="text-sm">{proxy.country}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            {proxy.region} • {proxy.city}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(proxy.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(proxy.status)}
                            <span>{getStatusText(proxy.status)}</span>
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {proxy.isAssigned ? (
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1">
                              <Smartphone className="h-3 w-3 text-orange-500" />
                              <span className="text-sm">已分配</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              {proxy.assignedEnvironmentName}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">未分配</Badge>
                            <Select onValueChange={(value) => handleAssignProxy(proxy.id, value)}>
                              <SelectTrigger className="w-24 h-6">
                                <SelectValue placeholder="分配" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="unassign">取消分配</SelectItem>
                                {mockEnvironments.map(env => (
                                  <SelectItem key={env.id} value={env.id}>
                                    {env.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className={`text-sm ${getSpeedColor(proxy.speed)}`}>
                            {proxy.speed > 0 ? `${proxy.speed}ms` : '-'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {proxy.lastChecked}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge variant="outline">
                            {proxy.source === 'purchased' ? '已购买' : '手动导入'}
                          </Badge>
                          {proxy.provider && (
                            <div className="text-xs text-gray-500">
                              {proxy.provider}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleTestProxy(proxy.id)}
                            disabled={proxy.status === 'testing'}
                          >
                            <Activity className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEditProxy(proxy)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteProxy(proxy.id)}
                            disabled={proxy.isAssigned}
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
        </TabsContent>
      </Tabs>
    </div>
  );
}