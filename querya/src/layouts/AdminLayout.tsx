import { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  FolderKanban,
  BarChart3,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react';
import { Sidebar, type SidebarItem } from '../components/navigation';
import { Badge, Button } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import { APP_NAME } from '../utils/constants';

const adminSidebarItems: SidebarItem[] = [
  { label: 'Overview', to: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'User Management', to: '/admin/users', icon: <Users className="w-4 h-4" /> },
  { label: 'Question Management', to: '/admin/questions', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Category Management', to: '/admin/categories', icon: <FolderKanban className="w-4 h-4" /> },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: <BarChart3 className="w-4 h-4" /> },
];

export function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const header = (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center text-white">
        <ShieldCheck className="w-4 h-4 text-royal-500" />
      </div>
      <div>
        <span className="text-base font-bold text-navy-900 block leading-none">{APP_NAME}</span>
        <span className="text-[11px] font-semibold text-royal-600">Admin Console</span>
      </div>
    </div>
  );

  const footer = (
    <div className="space-y-2.5">
      <div className="px-2">
        <p className="text-xs font-semibold text-navy-900 truncate">
          {user?.user_metadata?.full_name || user?.email || 'Administrator'}
        </p>
        <Badge variant="navy" className="mt-1">Administrator</Badge>
      </div>
      <Link to="/dashboard">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
          className="w-full justify-start"
        >
          User Dashboard
        </Button>
      </Link>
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
      <div className="hidden lg:block shrink-0">
        <div className="sticky top-0 h-screen">
          <Sidebar items={adminSidebarItems} header={header} footer={footer} />
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 h-full">
            <Sidebar items={adminSidebarItems} header={header} footer={footer} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-royal-600" />
            <span className="font-bold text-navy-900">{APP_NAME} Admin</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle admin sidebar"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
