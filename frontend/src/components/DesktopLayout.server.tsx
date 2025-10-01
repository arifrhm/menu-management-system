import { MenuDropdown } from "@/components/MenuDropdown.server";
import { MenuTreeViewServer } from "@/components/MenuTreeView.server";
import { MenuDetailForm } from "@/components/MenuDetailForm.server";
import { ExpandCollapseButtonsServer } from "@/components/ExpandCollapseButtons.server";
import { Breadcrumb } from "./Breadcrumb";
import { DesktopHeader } from "./DesktopHeader";
import { menuOptions } from "@/data/menuData";
import { MenuItem } from "@/types/menu";

interface DesktopLayoutServerProps {
  menuItems: MenuItem[];
  selectedItem: MenuItem | null;
  expandedItems: Set<string>;
}

export function DesktopLayoutServer({
  menuItems,
  selectedItem,
  expandedItems,
}: DesktopLayoutServerProps) {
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
            <ExpandCollapseButtonsServer 
              menuItems={menuItems}
              currentExpanded={expandedItems}
              currentSelected={selectedItem?.id || null}
            />
          </div>

          {/* Tree View */}
          <MenuTreeViewServer
            items={menuItems}
            selectedItem={selectedItem}
            expandedItems={expandedItems}
          />
        </div>

        {/* Right Column - Detail Form (visible on desktop only when menu is selected) */}
        <div className="hidden lg:block w-80 xl:w-96">
          <MenuDetailForm 
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
}
