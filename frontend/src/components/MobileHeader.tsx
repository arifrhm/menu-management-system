interface MobileHeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function MobileHeader({ isSidebarOpen, onToggleSidebar }: MobileHeaderProps) {
  return (
    <div className="lg:hidden flex items-center justify-between p-4 bg-background border-b border-border">
      <button
        onClick={onToggleSidebar}
        className="p-2 hover:bg-secondary rounded-lg transition-colors"
      >
        <img 
          src={isSidebarOpen ? "/menu_open_24dp_FILL0_wght400_GRAD0_opsz24 1.svg" : "/menu_closed_24dp_FILL0_wght400_GRAD0_opsz24 1.svg"} 
          alt="Menu" 
          className="w-5 h-5" 
        />
      </button>
      <h1 className="font-semibold text-lg">Menu Management</h1>
      <div className="w-9" /> {/* Spacer */}
    </div>
  );
}
