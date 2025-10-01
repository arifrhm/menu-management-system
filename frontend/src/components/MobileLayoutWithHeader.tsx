"use client";

import { MobileHeader } from "@/components/MobileHeader";
import { RefactoredMenuSidebar } from "@/components/RefactoredMenuSidebar";
import { MobileLayout } from "@/components/MobileLayout";
import { MenuItem } from "@/types/menu";
import { useMenuPageState } from "@/hooks/useMenuPageState";
import { cn } from "@/lib/utils";

interface MobileLayoutWithHeaderProps {
  menuItems: MenuItem[];
  selectedItem: MenuItem | null;
  expandedItems: Set<string>;
}

export function MobileLayoutWithHeader({
  menuItems,
  selectedItem,
  expandedItems,
}: MobileLayoutWithHeaderProps) {
  const {
    selectedItem: clientSelectedItem,
    expandedItems: clientExpandedItems,
    isSidebarOpen,
    handleItemSelect,
    handleItemExpand,
    handleExpandAll,
    handleCollapseAll,
    toggleSidebar,
  } = useMenuPageState();

  // Use client state if available, otherwise use server state
  const currentSelectedItem = clientSelectedItem || selectedItem;
  const currentExpandedItems = clientExpandedItems || expandedItems;

  return (
    <div className="lg:hidden flex flex-col h-screen bg-background overflow-hidden">
      {/* Mobile Header with Hamburger Menu */}
      <MobileHeader 
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Hidden by default on mobile, shown when toggled */}
        <div className={cn(
          "fixed inset-0 z-40 transition-transform duration-300",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="absolute inset-0 bg-black/50" onClick={toggleSidebar} />
          <div className="absolute left-0 top-0 h-full">
            <RefactoredMenuSidebar
              selectedMenu="menus"
              onClose={toggleSidebar}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <MobileLayout
            selectedItem={currentSelectedItem}
            expandedItems={currentExpandedItems}
            onItemSelect={handleItemSelect}
            onItemExpand={handleItemExpand}
            onExpandAll={handleExpandAll}
            onCollapseAll={handleCollapseAll}
          />
        </div>
      </div>
    </div>
  );
}
