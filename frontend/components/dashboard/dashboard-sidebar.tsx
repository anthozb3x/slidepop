"use client";

import { 
  Home, 
  Plus, 
  FolderOpen
} from "lucide-react";
import { useDashboard } from "@/components/providers/dashboard-provider";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Mes Projets", href: "/projects", icon: FolderOpen },
  { name: "Création", href: "/create", icon: Plus },
];

export function DashboardSidebar() {
  const { sidebarOpen, setSidebarOpen } = useDashboard();
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar desktop */}
      <div className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50">
        <div className="flex grow flex-col gap-y-8 overflow-y-auto bg-white border-r border-slate-100 px-8 py-8">
          {/* Logo et titre */}
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black">
              <div className="h-6 w-6 bg-white rounded-lg flex items-center justify-center">
                <div className="h-3 w-3 bg-black rounded-sm"></div>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                SlidePop
              </h1>
              <p className="text-xs text-slate-500">Création • IA • Design</p>
            </div>
          </div>

          {/* Navigation principale */}
          <nav className="flex flex-1 flex-col">
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider px-2 mb-4">
              Navigation
            </div>
            <ul role="list" className="flex flex-1 flex-col gap-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                                     <Link
                     href={item.href}
                     className={cn(
                       pathname === item.href
                         ? "bg-black text-white shadow-sm"
                         : "text-slate-600 hover:text-black hover:bg-slate-50",
                       "group flex gap-x-4 rounded-2xl p-4 text-sm font-medium transition-all duration-200"
                     )}
                   >
                     <item.icon
                       className={cn(
                         pathname === item.href
                           ? "text-white" 
                           : "text-slate-400 group-hover:text-black",
                         "h-5 w-5 shrink-0 transition-colors duration-200"
                       )}
                       aria-hidden="true"
                     />
                     {item.name}
                   </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="px-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white text-sm font-medium">U</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-black">Utilisateur</p>
                  <p className="text-xs text-slate-500">Premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bouton menu mobile */}
      <div className="lg:hidden fixed top-6 left-6 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-3 rounded-2xl bg-white shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-200"
        >
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Sidebar mobile */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm" 
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-80 flex-col bg-white border-r border-slate-100 shadow-2xl">
            <div className="flex grow flex-col gap-y-8 overflow-y-auto px-8 py-8">
              {/* Logo mobile */}
              <div className="flex items-center gap-3 px-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black">
                  <div className="h-6 w-6 bg-white rounded-lg flex items-center justify-center">
                    <div className="h-3 w-3 bg-black rounded-sm"></div>
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-black">
                    SlidePop
                  </h1>
                  <p className="text-xs text-slate-500">Création • IA • Design</p>
                </div>
              </div>

              {/* Navigation mobile */}
              <nav className="flex flex-1 flex-col">
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider px-2 mb-4">
                  Navigation
                </div>
                <ul role="list" className="flex flex-1 flex-col gap-y-2">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          pathname === item.href
                            ? "bg-black text-white shadow-sm"
                            : "text-slate-600 hover:text-black hover:bg-slate-50",
                          "group flex gap-x-4 rounded-2xl p-4 text-sm font-medium transition-all duration-200"
                        )}
                        onClick={() => setSidebarOpen(false)}
                      >
                        <item.icon
                          className={cn(
                            pathname === item.href
                              ? "text-white" 
                              : "text-slate-400 group-hover:text-black",
                            "h-5 w-5 shrink-0 transition-colors duration-200"
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Footer mobile */}
              <div className="px-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-black flex items-center justify-center">
                      <span className="text-white text-sm font-medium">U</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-black">Utilisateur</p>
                      <p className="text-xs text-slate-500">Premium</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Espace pour la sidebar desktop */}
      <div className="hidden lg:block lg:w-72" />
    </>
  );
}
