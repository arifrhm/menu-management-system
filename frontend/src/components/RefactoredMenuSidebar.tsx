import { 
  Grid3X3, 
  Code, 
  Settings, 
  List, 
  Users, 
  Trophy,
  Menu
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  isActive?: boolean;
}

interface RefactoredMenuSidebarProps {
  selectedMenu: string;
  className?: string;
  onClose?: () => void;
}

export function RefactoredMenuSidebar({ selectedMenu, className, onClose }: RefactoredMenuSidebarProps) {
  const menuItems: MenuItem[] = [
    { id: "systems", label: "Systems", icon: Grid3X3 },
    { id: "system-code", label: "System Code", icon: Code },
    { id: "properties", label: "Properties", icon: Settings },
    { id: "menus", label: "Menus", icon: List },
    { id: "api-list", label: "API List", icon: List },
    { id: "users-group", label: "Users & Group", icon: Users },
    { id: "competition", label: "Competition", icon: Trophy },
  ];

  const renderMenuItem = (item: MenuItem) => {
    const Icon = item.icon;
    const isActive = selectedMenu === item.id;
    
    return (
      <a
        key={item.id}
        href={`?menu=${item.id}`}
        className={cn(
          "item-menu flex items-center px-3 py-3 gap-4 w-52 h-12 rounded-[16px]",
          "font-plus-jakarta font-bold text-[14px] leading-[100%] tracking-[-0.02em]",
          isActive
            ? "bg-[#9FF443] text-[#101828]"
            : "text-white hover:bg-[#9FF443] hover:text-[#101828] transition-all duration-200"
        )}
        aria-current={isActive ? "page" : undefined}
      >
        <div className={cn(
          "submenu w-6 h-6",
          isActive ? "text-[#101828]" : "text-[#667085]"
        )}>
          <Icon size={24} />
        </div>
        <span className="label">{item.label}</span>
      </a>
    );
  };

  return (
    <aside className={cn(
      "sidebar w-60 h-[1032px] bg-[#101828] rounded-[24px]",
      className
    )}>
      {/* Header */}
      <div className="head flex justify-between items-center px-8 py-7 w-60 h-21 border-b border-[#1D2939]">
        <div className="logo w-[70px] h-[21px]">
          <img src="/cloit-logo.svg" alt="CLOIT" className="w-full h-full" />
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="menu-open w-6 h-6 text-white hover:opacity-70 transition-opacity"
          >
            <img 
              src="/menu_open_24dp_FILL0_wght400_GRAD0_opsz24 1.svg" 
              alt="Close Menu" 
              className="w-6 h-6" 
            />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="content flex flex-col items-start px-4 py-2 gap-2 w-60 h-[942px]">
        {/* Main Menu - Wrapped in card */}
        <div 
          className="menu flex flex-col items-start gap-2 w-52 h-368 rounded-[16px] p-2"
          style={{ background: "var(--Blue-Gray-800, #1D2939)" }}
        >
          {menuItems.slice(0, 5).map(renderMenuItem)}
        </div>

        {/* Additional Menu Items */}
        <div className="flex flex-col items-start gap-2 w-52">
          {menuItems.slice(5).map(renderMenuItem)}
        </div>
      </div>
    </aside>
  );
}
