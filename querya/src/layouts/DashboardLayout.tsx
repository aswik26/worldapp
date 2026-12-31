import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  MessageSquare,
  Clock,
  Users,
  Bell,
  UserCircle,
  LogOut,
  Landmark,
  Menu,
  X,
} from 'lucide-react';
import { Sidebar, type SidebarItem } from '../components/navigation';
import { Badge, Button } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { getRoleLabel } from '../utils/permissions';
import { APP_NAME } from '../utils/constants';

const sidebarItems: SidebarItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Explore Services', to: '/services', icon: <Compass className="w-4 h-4" /> },
  { label: 'Questions', to: '/explore', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Track Requests', to: '/dashboard/requests', icon: <Clock className="w-4 h-4" /> },
  { label: 'Connections', to: '/dashboard/connections', icon: <Users className="w-4 h-4" /> },
  { label: 'Messages', to: '/dashboard/messages', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Notifications', to: '/dashboard/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Profile', to: '/dashboard/profile', icon: <UserCircle className="w-4 h-4" /> },
];

export function DashboardLayout() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const sidebarHeader = (
    <Link to="/" className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-800 to-royal-600 flex items-center justify-center text-white">
        <Landmark className="w-4 h-4" />
      </div>
      <span className="text-lg font-bold text-navy-900">{APP_NAME}</span>
    </Link>
  );

  const sidebarFooter = (
    <div className="space-y-3">
      <div className="px-2">
        <p className="text-xs font-semibold text-navy-900 truncate">
          {user?.user_metadata?.full_name || user?.email || 'Citizen User'}
        </p>
        {role && (
          <Badge variant="primary" className="mt-1">
            {getRoleLabel(role)}
          </Badge>
        )}
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleSignOut}
        leftIcon={<LogOut className="w-4 h-4" />}
        className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
      >
        Sign Out
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        <div className="sticky top-0 h-screen">
          <Sidebar items={sidebarItems} header={sidebarHeader} footer={sidebarFooter} />
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 h-full">
            <Sidebar items={sidebarItems} header={sidebarHeader} footer={sidebarFooter} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between sticky top-0 z-30">
          <Link to="/" className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-royal-600" />
            <span className="font-bold text-navy-900">{APP_NAME}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((prev) => !prev)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle sidebar"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
