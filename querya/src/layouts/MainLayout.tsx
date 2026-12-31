import { Outlet } from 'react-router-dom';
import { Landmark, Info, Home } from 'lucide-react';
import { Navbar, type NavItem } from '../components/navigation';
import { Badge } from '../components/ui';
import { APP_NAME, PLATFORM_DISCLAIMER } from '../utils/constants';

const navItems: NavItem[] = [
  { label: 'Home', to: '/', icon: <Home className="w-4 h-4" /> },
];

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Independent Platform Disclaimer */}
      <div className="bg-navy-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <Info className="w-3.5 h-3.5 text-royal-500 shrink-0" />
          <span>{PLATFORM_DISCLAIMER}</span>
        </div>
      </div>

      {/* Navigation */}
      <Navbar
        items={navItems}
        actions={<Badge variant="primary">Design System Ready</Badge>}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-slate-300 py-6 px-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-royal-500" />
            <span className="font-semibold text-white">{APP_NAME}</span>
            <span className="text-slate-400">— Government Services Platform</span>
          </div>
          <p className="text-slate-400 text-center sm:text-right">
            {PLATFORM_DISCLAIMER}
          </p>
        </div>
      </footer>
    </div>
  );
}
