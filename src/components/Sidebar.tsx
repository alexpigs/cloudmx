import React, { useState } from 'react';
import { Users, CreditCard, ShoppingCart, Coins, Database, Tags, LayoutDashboard, Store, ChevronDown, ChevronRight, UserPlus, Receipt, Server, Network, Settings, Smartphone, Globe, Zap, User, Bot, UserPlus2, MessageCircle, Heart, Puzzle, Shield, Smartphone as SmsIcon } from 'lucide-react';
import { Button } from './ui/button';

type ActivePage = 'dashboard' | 'users' | 'points' | 'tags' | 'management' | 'tag-management' | 'proxy-management' | 'tk' | 'tk-account' | 'tk-automation' | 'tk-automation-nurture' | 'tk-automation-follow' | 'tk-automation-dm' | 'tk-tag-management' | 'proxy' | 'agent-shop' | 'agent-orders' | 'cloud-card' | 'cloud-card-shop' | 'cloud-card-orders' | 'cloud-card-management' | 'cloud-card-tag-management' | 'integration' | 'integration-captcha' | 'integration-sms';

interface SidebarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
}

interface MenuItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<any>;
  children?: SubMenuItem[];
}

interface SubMenuItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<any>;
  children?: SubSubMenuItem[];
}

interface SubSubMenuItem {
  id: ActivePage;
  label: string;
  icon: React.ComponentType<any>;
}

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<ActivePage[]>(['cloud-card', 'proxy', 'tk', 'integration']);
  const [expandedSubItems, setExpandedSubItems] = useState<ActivePage[]>(['tk-automation']);

  const menuItems: MenuItem[] = [
    { id: 'dashboard' as ActivePage, label: '个人中心', icon: LayoutDashboard },
    { 
      id: 'cloud-card' as ActivePage, 
      label: '云卡', 
      icon: Smartphone,
      children: [
        { id: 'cloud-card-shop' as ActivePage, label: '商店', icon: Store },
        { id: 'cloud-card-orders' as ActivePage, label: '订单', icon: Receipt },
        { id: 'cloud-card-management' as ActivePage, label: '我的云卡', icon: CreditCard },
        { id: 'cloud-card-tag-management' as ActivePage, label: '标签管理', icon: Tags }
      ]
    },
    { 
      id: 'proxy' as ActivePage, 
      label: '代理', 
      icon: Globe,
      children: [
        { id: 'agent-shop' as ActivePage, label: '购买代理', icon: ShoppingCart },
        { id: 'agent-orders' as ActivePage, label: '代理订单', icon: Receipt },
        { id: 'proxy-management' as ActivePage, label: '代理管理', icon: Network }
      ]
    },
    { 
      id: 'tk' as ActivePage, 
      label: 'TK', 
      icon: Zap,
      children: [
        { id: 'tk-account' as ActivePage, label: '账号', icon: User },
        { id: 'tk-tag-management' as ActivePage, label: '标签管理', icon: Tags },
        { 
          id: 'tk-automation' as ActivePage, 
          label: '自动化', 
          icon: Bot,
          children: [
            { id: 'tk-automation-nurture' as ActivePage, label: '养号', icon: UserPlus2 },
            { id: 'tk-automation-follow' as ActivePage, label: '关注', icon: Heart },
            { id: 'tk-automation-dm' as ActivePage, label: '私信', icon: MessageCircle }
          ]
        }
      ]
    },
    { 
      id: 'integration' as ActivePage, 
      label: '三方对接', 
      icon: Puzzle,
      children: [
        { id: 'integration-captcha' as ActivePage, label: '打码', icon: Shield },
        { id: 'integration-sms' as ActivePage, label: '短信', icon: SmsIcon }
      ]
    },
    { id: 'points' as ActivePage, label: '积分中心', icon: Coins },
    { id: 'users' as ActivePage, label: '用户管理', icon: Users },
  ];

  const toggleExpanded = (itemId: ActivePage) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const toggleSubExpanded = (itemId: ActivePage) => {
    setExpandedSubItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-gray-800">云卡管理系统</h1>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedItems.includes(item.id);
            const hasChildren = item.children && item.children.length > 0;
            
            return (
              <li key={item.id}>
                {hasChildren ? (
                  <>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => toggleExpanded(item.id)}
                    >
                      <Icon className="mr-3 h-4 w-4" />
                      {item.label}
                      {isExpanded ? (
                        <ChevronDown className="ml-auto h-4 w-4" />
                      ) : (
                        <ChevronRight className="ml-auto h-4 w-4" />
                      )}
                    </Button>
                    {isExpanded && item.children && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {item.children.map((subItem) => {
                          const SubIcon = subItem.icon;
                          const isSubExpanded = expandedSubItems.includes(subItem.id);
                          const hasSubChildren = subItem.children && subItem.children.length > 0;
                          
                          return (
                            <li key={subItem.id}>
                              {hasSubChildren ? (
                                <>
                                  <Button
                                    variant="ghost"
                                    className="w-full justify-start text-sm"
                                    onClick={() => toggleSubExpanded(subItem.id)}
                                  >
                                    <SubIcon className="mr-3 h-4 w-4" />
                                    {subItem.label}
                                    {isSubExpanded ? (
                                      <ChevronDown className="ml-auto h-4 w-4" />
                                    ) : (
                                      <ChevronRight className="ml-auto h-4 w-4" />
                                    )}
                                  </Button>
                                  {isSubExpanded && subItem.children && (
                                    <ul className="ml-4 mt-2 space-y-1">
                                      {subItem.children.map((subSubItem) => {
                                        const SubSubIcon = subSubItem.icon;
                                        return (
                                          <li key={subSubItem.id}>
                                            <Button
                                              variant={activePage === subSubItem.id ? "default" : "ghost"}
                                              className="w-full justify-start text-xs pl-6"
                                              onClick={() => setActivePage(subSubItem.id)}
                                            >
                                              <SubSubIcon className="mr-3 h-3 w-3" />
                                              {subSubItem.label}
                                            </Button>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  )}
                                </>
                              ) : (
                                <Button
                                  variant={activePage === subItem.id ? "default" : "ghost"}
                                  className="w-full justify-start text-sm"
                                  onClick={() => setActivePage(subItem.id)}
                                >
                                  <SubIcon className="mr-3 h-4 w-4" />
                                  {subItem.label}
                                </Button>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <Button
                    variant={activePage === item.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActivePage(item.id)}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.label}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}