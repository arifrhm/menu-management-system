import { useState } from "react";
import { 
  Grid3X3, 
  Code, 
  Settings, 
  List, 
  Users, 
  Trophy,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MenuSidebarProps {
  selectedMenu: string;
  onMenuSelect: (menu: string) => void;
  className?: string;
}

interface SidebarMenuItem {
  id: string;
  label: string;
  icon: any;
  isActive?: boolean;
}

export function MenuSidebar({ selectedMenu, onMenuSelect, className }: MenuSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems: SidebarMenuItem[] = [
    { id: "systems", label: "Systems", icon: Grid3X3 },
    { id: "system-code", label: "System Code", icon: Code },
    { id: "properties", label: "Properties", icon: Settings },
    { id: "menus", label: "Menus", icon: List },
    { id: "api-list", label: "API List", icon: List },
    { id: "users-group", label: "Users & Group", icon: Users },
    { id: "competition", label: "Competition", icon: Trophy },
  ];

  return (
    <div className={cn(
      "h-screen bg-menu-sidebar transition-all duration-300",
      isCollapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-menu-sidebar-muted/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-menu-sidebar-foreground rounded-lg flex items-center justify-center">
            <span className="text-menu-sidebar font-bold text-sm">CL</span>
          </div>
          {!isCollapsed && (
            <span className="text-menu-sidebar-foreground font-bold text-lg">CLOIT</span>
          )}
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 text-menu-sidebar-muted hover:text-menu-sidebar-foreground transition-colors"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = selectedMenu === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onMenuSelect(item.id)}
              className={cn(
                "w-[208px] h-[48px] flex items-center gap-4 px-3 rounded-[16px] transition-all duration-200",
                "font-plus-jakarta font-bold text-[14px] leading-[100%] tracking-[-0.02em] align-middle",
                isActive
                  ? "bg-[#9FF443] text-menu-sidebar-active-foreground"
                  : "text-menu-sidebar-muted hover:text-menu-sidebar-foreground hover:bg-menu-sidebar-foreground/10"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
