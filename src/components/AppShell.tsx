import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavigation from './layout/TopNavigation';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './layout/AppSidebar';

const AppShell: React.FC = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <TopNavigation />
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppShell;