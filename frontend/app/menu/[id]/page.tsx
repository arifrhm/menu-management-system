import { RefactoredMenuSidebarServer } from "@/components/RefactoredMenuSidebar.server";
import { DesktopLayoutServer } from "@/components/DesktopLayout.server";
import { MobileLayoutWithHeaderServer } from "@/components/MobileLayoutWithHeader.server";
import { cn } from "@/lib/utils";
import { menuApiService } from "@/services/menuApi";
import { MenuItem } from "@/types/menu";

interface MenuDetailPageProps {
  params: {
    id: string;
  };
  searchParams: {
    menu?: string;
  };
}

export default async function MenuDetailPage({ params, searchParams }: MenuDetailPageProps) {
  const selectedMenu = searchParams.menu || "menus";
  const menuId = params.id;
  
  // Pre-fetch all menu data on the server
  const menuItems: MenuItem[] = await menuApiService.getAllMenus();
  
  // Pre-fetch specific menu detail on the server
  const selectedItem: MenuItem | null = await menuApiService.getMenuById(menuId);
  
  // Server-side state initialization
  const initialExpandedItems = new Set<string>();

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
            expandedItems={initialExpandedItems}
          />

          {/* Mobile Layout */}
          <MobileLayoutWithHeaderServer
            menuItems={menuItems}
            selectedItem={selectedItem}
            expandedItems={initialExpandedItems}
          />
        </div>
      </div>
    </div>
  );
}

// Generate static params for pre-rendering
export async function generateStaticParams() {
  try {
    const menuItems = await menuApiService.getAllMenus();
    
    // Extract all menu IDs for pre-rendering
    const getAllMenuIds = (items: MenuItem[]): string[] => {
      const ids: string[] = [];
      items.forEach(item => {
        ids.push(item.id);
        if (item.children) {
          ids.push(...getAllMenuIds(item.children));
        }
      });
      return ids;
    };
    
    const menuIds = getAllMenuIds(menuItems);
    
    return menuIds.map((id) => ({
      id: id,
    }));
  } catch (error) {
    console.warn("Failed to generate static params, using fallback:", error);
    return [{ id: "system-management" }];
  }
}
