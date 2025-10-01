import { MenuDropdown } from "@/components/MenuDropdown.server";
import { MenuTreeView } from "@/components/MenuTreeView";
import { MenuDetailForm } from "@/components/MenuDetailForm";
import { ExpandCollapseButtons } from "@/components/ExpandCollapseButtons";
import { Breadcrumb } from "./Breadcrumb";
import { DesktopHeader } from "./DesktopHeader";
import { menuOptions } from "@/data/menuData";
import { MenuItem } from "@/types/menu";
import { useMenuState } from "@/hooks/useMenuState";

interface DesktopLayoutProps {
  menuItems: MenuItem[];
  selectedItem: MenuItem | null;
  expandedItems: Set<string>;
  onItemSelect: (item: MenuItem) => void;
  onItemExpand: (itemId: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export function DesktopLayout({
  menuItems,
  selectedItem,
  expandedItems,
  onItemSelect,
  onItemExpand,
  onExpandAll,
  onCollapseAll,
}: DesktopLayoutProps) {
  const { loading, handleUpdateMenu } = useMenuState();

  return (
    <div className="hidden lg:block flex-1 p-4 lg:p-6 overflow-y-auto">
      <Breadcrumb />
      <DesktopHeader />

      {/* Menu Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-2">
          Menu
        </label>
        <MenuDropdown
          value="system-management"
          options={menuOptions}
          placeholder="Select a menu..."
          className="max-w-sm"
        />
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column - Tree View Section */}
        <div className="flex-1 flex flex-col">
          {/* Expand/Collapse Buttons */}
          <div className="mb-4">
            <ExpandCollapseButtons
              onExpandAll={onExpandAll}
              onCollapseAll={onCollapseAll}
            />
          </div>

          {/* Tree View */}
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <div className="text-muted-foreground">Loading menus...</div>
            </div>
          ) : (
            <MenuTreeView
              items={menuItems}
              selectedItem={selectedItem}
              expandedItems={expandedItems}
              onItemSelect={onItemSelect}
              onItemExpand={onItemExpand}
              onExpandAll={onExpandAll}
              onCollapseAll={onCollapseAll}
            />
          )}
        </div>

        {/* Right Column - Detail Form (visible on desktop only when menu is selected) */}
        <div className="hidden lg:block w-80 xl:w-96">
          <MenuDetailForm 
            selectedItem={selectedItem}
            className="h-full"
            onMenuUpdate={() => {
              // Trigger a refresh of menu data when menu is updated
              // This could be enhanced to reload the menu tree
            }}
          />
        </div>
      </div>
    </div>
  );
}
