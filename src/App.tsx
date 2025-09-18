import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { UserManagement } from './components/UserManagement';
import { CloudCardShop } from './components/CloudCardShop';
import { AgentShop } from './components/AgentShop';
import { ProxyShop } from './proxy/components';
import { OrderManagement } from './components/OrderManagement';
import { CloudCardOrders } from './components/CloudCardOrders';
import { AgentOrders } from './components/AgentOrders';
import { PointsManagement } from './components/PointsManagement';
import { CloudCardManagementNew } from './components/CloudCardManagementNew';
import { TagManagementNew } from './components/TagManagementNew';
import { ProxyManagement } from './components/ProxyManagement';
import { TkAccount } from './components/TkAccount';
import { TkAutomationNurture } from './components/TkAutomationNurture';
import { TkAutomationFollow } from './components/TkAutomationFollow';
import { TkAutomationDm } from './components/TkAutomationDm';
import { TkTagManagement } from './components/TkTagManagement';
import { CaptchaManagement } from './components/CaptchaManagement';
import { SmsManagement } from './components/SmsManagement';

type ActivePage = 'dashboard' | 'users' | 'points' | 'tags' | 'management' | 'tag-management' | 'proxy-management' | 'tk' | 'tk-account' | 'tk-automation' | 'tk-automation-nurture' | 'tk-automation-follow' | 'tk-automation-dm' | 'tk-tag-management' | 'proxy' | 'agent-shop' | 'agent-orders' | 'cloud-card' | 'cloud-card-shop' | 'cloud-card-orders' | 'cloud-card-management' | 'cloud-card-tag-management' | 'integration' | 'integration-captcha' | 'integration-sms';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'cloud-card-shop':
        return <CloudCardShop />;
      case 'cloud-card-orders':
        return <CloudCardOrders />;
      case 'cloud-card-management':
        return <CloudCardManagementNew />;
      case 'cloud-card-tag-management':
        return <TagManagementNew />;
      case 'agent-shop':
        return <ProxyShop />;
      case 'agent-orders':
        return <AgentOrders />;
      case 'points':
        return <PointsManagement />;
      case 'tags':
        return <TagManagementNew />;
      case 'tag-management':
        return <TagManagementNew />;
      case 'proxy-management':
        return <ProxyManagement />;
      case 'tk-account':
        return <TkAccount />;
      case 'tk-tag-management':
        return <TkTagManagement />;
      case 'tk-automation-nurture':
        return <TkAutomationNurture />;
      case 'tk-automation-follow':
        return <TkAutomationFollow />;
      case 'tk-automation-dm':
        return <TkAutomationDm />;
      case 'integration-captcha':
        return <CaptchaManagement />;
      case 'integration-sms':
        return <SmsManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 p-6">
        {renderPage()}
      </main>
    </div>
  );
}