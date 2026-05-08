"use client";

import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Image as ImageIcon, 
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { authService } from '@/services/authService';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Leads Inbox', icon: Users, path: '/admin/leads' },
  { name: 'Services', icon: Stethoscope, path: '/admin/services' },
  { name: 'Case Studies', icon: Sparkles, path: '/admin/cases' },
  { name: 'Gallery', icon: ImageIcon, path: '/admin/gallery' },
];

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
        <div className="p-6 lg:p-8 flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold tracking-widest text-xs uppercase">Admin Panel</span>
          </div>
          <div className="lg:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Mobile View
          </div>
        </div>

        <nav className="flex-1 px-4 py-2 lg:py-0 space-y-1 overflow-x-auto lg:overflow-x-visible flex lg:flex-col gap-2 lg:gap-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group whitespace-nowrap lg:whitespace-normal",
                  isActive 
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {item.name}
                </div>
                {isActive && <ChevronRight size={14} className="hidden lg:block" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 hidden lg:block">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-12">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Note */}
          <div className="lg:hidden mb-8 p-4 bg-amber-50 border border-amber-100 rounded-2xl text-[10px] font-bold text-amber-700 uppercase tracking-widest text-center">
            Note: Advanced management is best on desktop
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;