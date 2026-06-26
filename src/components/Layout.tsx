import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Scissors,
  Store,
  Trophy,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/", icon: Trophy },
    { name: "Competitions", href: "/competitions", icon: Trophy },
    { name: "Shops & Brands", href: "/shops", icon: Store },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  ];

  const [users, setUsers] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  React.useEffect(() => {
    fetch('/api/mock/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        fetch('/api/users/me')
          .then(r => {
            if (r.ok) return r.json();
            return null;
          })
          .then(u => setCurrentUser(u))
          .catch(() => setCurrentUser(null));
      });
  }, []);

  const handleUserSwitch = async (userId: string) => {
    await fetch('/api/mock-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 flex flex-col">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-stone-900 p-2.5 rounded-full flex items-center justify-center">
              <Scissors className="w-5 h-5 text-stone-50" />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-stone-900 uppercase">
              Sew & Post
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={clsx(
                  "text-sm font-medium tracking-wide transition-colors",
                  location.pathname === item.href
                    ? "text-stone-900"
                    : "text-stone-500 hover:text-stone-900",
                )}
              >
                {item.name}
              </Link>
            ))}
            
            <div className="flex items-center">
              <select 
                className="text-sm bg-stone-50 border border-stone-200 rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-stone-900 max-w-[150px] truncate"
                value={currentUser?.id || ""}
                onChange={(e) => handleUserSwitch(e.target.value)}
              >
                <option value="" disabled>Switch User...</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                ))}
              </select>
            </div>
          </nav>

          {/* Mobile menu button and User Select */}
          <div className="md:hidden flex items-center gap-3">
            <select 
              className="text-xs bg-stone-50 border border-stone-200 rounded-md px-1.5 py-1 outline-none focus:ring-1 focus:ring-stone-900 max-w-[120px] truncate"
              value={currentUser?.id || ""}
              onChange={(e) => handleUserSwitch(e.target.value)}
            >
              <option value="" disabled>User...</option>
              {users.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
            <button
              className="p-2 -mr-2 text-stone-500 hover:text-stone-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-4 py-4 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium",
                  location.pathname === item.href
                    ? "bg-stone-100 text-stone-900"
                    : "text-stone-600 hover:bg-stone-50",
                )}
              >
                <item.icon className="w-5 h-5 opacity-75" />
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Outlet />
      </main>

      <footer className="bg-stone-900 text-stone-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm tracking-wide">
          <p className="font-serif italic text-lg mb-4 text-stone-300">
            "Style is a way to say who you are without having to speak."
          </p>
          <p>
            &copy; {new Date().getFullYear()} Sew & Post Platform. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
