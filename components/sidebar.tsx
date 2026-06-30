import { Home, FolderOpen, Building2, Zap, LayoutGrid, Puzzle, Users, BarChart3, BookOpen, Settings, MessageCircle } from 'lucide-react';

interface SidebarProps {
  activeView: 'dashboard' | 'projects';
  setActiveView: (view: 'dashboard' | 'projects') => void;
}

export function Sidebar({ activeView, setActiveView }: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, view: 'dashboard' as const },
    { id: 'projects', label: 'Projects', icon: FolderOpen, view: 'projects' as const },
    { id: 'industry', label: 'Industry', icon: Building2 },
    { id: 'technologies', label: 'Technologies', icon: Zap },
    { id: 'gallery', label: 'Dashboard Gallery', icon: LayoutGrid },
    { id: 'integrations', label: 'Integrations', icon: Puzzle },
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'resources', label: 'Resources', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-lg">D</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">DCC</h2>
            <p className="text-xs text-sidebar-foreground/70">Project Hub</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => item.view && setActiveView(item.view)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              (item.view && activeView === item.view)
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent/30'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        <button className="w-full flex items-center gap-2 px-4 py-2 text-sidebar-foreground hover:bg-sidebar-accent/30 rounded-lg transition-colors text-sm">
          <MessageCircle className="w-4 h-4" />
          <span>Give Feedback</span>
        </button>
        <div className="flex items-center gap-3 px-4 py-3 bg-sidebar-accent/20 rounded-lg">
          <div className="w-8 h-8 bg-sidebar-primary rounded-full flex items-center justify-center">
            <span className="text-sidebar-primary-foreground text-xs font-bold">RV</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium">Rajesh Varma</p>
            <p className="text-xs text-sidebar-foreground/70">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
