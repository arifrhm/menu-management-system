import { RefactoredMenuSidebarServer } from "@/components/RefactoredMenuSidebar.server";
import { DesktopLayoutServer } from "@/components/DesktopLayout.server";
import { MobileLayoutWithHeaderServer } from "@/components/MobileLayoutWithHeader.server";
import { cn } from "@/lib/utils";
import { menuApiService } from "@/services/menuApi";
import { MenuItem } from "@/types/menu";
import Link from "next/link";

interface PageProps {
  searchParams: {
    menu?: string;
    expanded?: string;
    selected?: string;
  };
}

// Helper function to parse expanded items from URL parameter
function parseExpandedItems(expandedParam: string | undefined): Set<string> {
  if (!expandedParam) return new Set();
  
  try {
    const expandedArray = expandedParam.split(',');
    return new Set(expandedArray);
  } catch {
    return new Set();
  }
}

// Helper function to find selected item by ID
function findSelectedItem(items: MenuItem[], selectedId: string | undefined): MenuItem | null {
  if (!selectedId) return null;
  
  const findItem = (menuItems: MenuItem[]): MenuItem | null => {
    for (const item of menuItems) {
      if (item.id === selectedId) return item;
      if (item.children) {
        const found = findItem(item.children);
        if (found) return found;
      }
    }
    return null;
  };
  
  return findItem(items);
}

// Helper function to get all expandable item IDs
function getAllExpandableItemIds(items: MenuItem[]): string[] {
  const ids: string[] = [];
  
  const traverse = (menuItems: MenuItem[]) => {
    menuItems.forEach(item => {
      if (item.children && item.children.length > 0) {
        ids.push(item.id);
        traverse(item.children);
      }
    });
  };
  
  traverse(items);
  return ids;
}

export default async function Home({ searchParams }: PageProps) {
  const selectedMenu = searchParams.menu || "menus";
  const expandedParam = searchParams.expanded;
  const selectedId = searchParams.selected;
  
  // Pre-fetch menu data on the server
  const menuItems: MenuItem[] = await menuApiService.getAllMenus();
  
  // Parse expanded items from URL parameter
  const expandedItems = parseExpandedItems(expandedParam);
  
  // Find selected item
  const selectedItem = findSelectedItem(menuItems, selectedId);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Hidden on mobile by default, shown on desktop */}
      <div className="hidden lg:block">
        <RefactoredMenuSidebarServer
          selectedMenu={selectedMenu}
          className={cn(
            "relative z-50 lg:z-auto"
          )}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Desktop Layout */}
          <DesktopLayoutServer
            menuItems={menuItems}
            selectedItem={selectedItem}
            expandedItems={expandedItems}
          />

          {/* Mobile Layout */}
          <MobileLayoutWithHeaderServer
            menuItems={menuItems}
            selectedItem={selectedItem}
            expandedItems={expandedItems}
          />
        </div>
      </div>
    </div>
  );
}
