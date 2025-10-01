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
  className?: string;
}

interface SidebarMenuItem {
  id: string;
  label: string;
  icon: any;
  isActive?: boolean;
}

export function MenuSidebar({ selectedMenu, className }: MenuSidebarProps) {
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
      "h-screen bg-menu-sidebar transition-all duration-300 w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-menu-sidebar-muted/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-menu-sidebar-foreground rounded-lg flex items-center justify-center">
            <span className="text-menu-sidebar font-bold text-sm">CL</span>
          </div>
          <span className="text-menu-sidebar-foreground font-bold text-lg">CLOIT</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = selectedMenu === item.id;
          
          return (
            <a
              key={item.id}
              href={`?menu=${item.id}`}
              className={cn(
                "w-[208px] h-[48px] flex items-center gap-4 px-3 rounded-[16px] transition-all duration-200",
                "font-plus-jakarta font-bold text-[14px] leading-[100%] tracking-[-0.02em] align-middle",
                isActive
                  ? "bg-[#9FF443] text-menu-sidebar-active-foreground"
                  : "text-menu-sidebar-muted hover:text-menu-sidebar-foreground hover:bg-menu-sidebar-foreground/10"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
