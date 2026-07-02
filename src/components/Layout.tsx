import React from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../hooks/useAuth';

const Layout: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getTitle = () => {
    if (location.pathname.includes('/finance')) return 'المالية';
    if (location.pathname.includes('/dashboard')) return 'لوحة التحكم';
    return 'مختصر';
  }

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
    { to: '/finance', icon: Wallet, label: 'المالية' },
  ];

  return (
    <div dir="rtl" className="flex min-h-screen bg-muted/40 text-foreground">
      <aside className="w-20 md:w-60 bg-card p-2 md:p-4 flex-col border-l hidden sm:flex">
        <h1 className="text-2xl font-bold mb-8 text-center text-primary hidden md:block">مختصر</h1>
        <div className="w-full flex justify-center md:hidden mb-8">
            <Wallet className="h-8 w-8 text-primary" />
        </div>
        <nav className="flex-grow">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg transition-colors ${ 
                    isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5" />
                  <span className="hidden md:inline">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <Button variant="ghost" className="w-full justify-center md:justify-start gap-3" onClick={handleLogout}>
            <LogOut className="h-5 w-5" />
            <span className="hidden md:inline">تسجيل الخروج</span>
          </Button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
          <header className="bg-card border-b p-4 flex sm:hidden justify-between items-center shadow-sm">
              <h1 className="text-xl font-bold">{getTitle()}</h1>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="h-5 w-5" />
              </Button>
          </header>
          <main className="flex-1 pb-16 sm:pb-0">
            <Outlet />
          </main>
          <nav className="sm:hidden bg-card border-t p-1 fixed bottom-0 left-0 right-0">
              <ul className="flex justify-around">
                {navItems.map((item) => (
                  <li key={item.to} className="flex-1">
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `flex flex-col items-center gap-1 p-2 rounded-lg transition-colors text-xs ${ 
                        isActive
                            ? 'text-primary'
                            : 'text-muted-foreground font-semibold'
                        }`
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
          </nav>
      </div>
    </div>
  );
};

export default Layout;
