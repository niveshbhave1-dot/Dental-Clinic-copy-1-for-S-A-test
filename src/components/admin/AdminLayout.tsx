"use client";

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Image as ImageIcon, 
  LogOut,
  ChevronRight,
  Sparkles,
  Settings,
  Monitor,
  LayoutTemplate,
  MessageSquare,
  ShieldCheck,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  Globe,
  UserRound
} from 'lucide-react';
import { authService } from '@/services/authService';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Leads Inbox', icon: Users, path: '/admin/leads' },
  { name: 'Homepage Content', icon: FileText, path: '/admin/content' },
  { name: 'Homepage Structure', icon: LayoutTemplate, path: '/admin/sections' },
  { name: 'Services', icon: Stethoscope, path: '/admin/services' },
  { name: 'Medical Team', icon: UserRound, path: '/admin/doctors' },
  { name: 'Case Studies', icon: Sparkles, path: '/admin/cases' },
  { name: 'Technology', icon: Monitor, path: '/admin/tech' },
  { name: 'Testimonials', icon: MessageSquare, path: '/admin/testimonials' },
  { name: 'Gallery', icon: ImageIcon, path: '/admin/gallery' },
  { name: 'Staff & Auth', icon: ShieldCheck, path: '/admin/users' },
  { name: 'Settings', icon: Settings, path: '/admin/settings' },
];

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    authService.logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <aside className={cn(
        "bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out relative",
        isCollapsed ? "w-full lg:w-20" : "w-full lg:w-64"
      )}>
        <div className="p-6 lg:p-8 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            {!isCollapsed && (
              <span className="font-bold tracking-widest text-xs uppercase whitespace-nowrap animate-in fade-in duration-500">Admin Panel</span>
            )}
          </div>
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
          >
            {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-2 lg:py-0 space-y-1 overflow-x-auto lg:overflow-x-visible flex lg:flex-col gap-2 lg:gap-1">
          <Link
            to="/"
            className={cn(
              "flex items-center px-4 py-3 rounded-xl text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all group whitespace-nowrap mb-2",
              isCollapsed ? "lg:justify-center lg:px-0" : ""
            )}
            title={isCollapsed ? "Back to Website" : ""}
          >
            <div className="flex items-center gap-3">
              <Globe size={18} className="shrink-0" />
              {!isCollapsed && <span className="animate-in fade-in duration-500">Back to Website</span>}
            </div>
          </Link>

          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all group whitespace-nowrap",
                  isActive ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                  isCollapsed ? "lg:justify-center lg:px-0" : "justify-between"
                )}
                title={isCollapsed ? item.name : ""}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} className="shrink-0" />
                  {!isCollapsed && <span className="animate-in fade-in duration-500">{item.name}</span>}
                </div>
                {!isCollapsed && isActive && <ChevronRight size={14} className="hidden lg:block" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 hidden lg:block">
          <button 
            onClick={handleLogout} 
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-all",
              isCollapsed && "justify-center px-0"
            )}
            title={isCollapsed ? "Logout" : ""}
          >
            <LogOut size={18} />
            {!isCollapsed && <span className="animate-in fade-in duration-500">Logout</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 lg:p-12">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;