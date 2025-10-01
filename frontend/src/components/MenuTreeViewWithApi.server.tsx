import { ChevronRight, ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { menuApiService } from "@/services/menuApi";

interface MenuTreeViewWithApiProps {
  className?: string;
}

export async function MenuTreeViewWithApi({ className }: MenuTreeViewWithApiProps) {
  // Fetch menus from API with fallback to dummy data
  const menuItems = await menuApiService.getAllMenus();

  // For server components, we'll show a static expanded view
  const renderTreeItem = (item: any, level: number = 0, isLastChild: boolean = false, ancestorLevels: boolean[] = []) => {
    const hasChildren = item.children && item.children.length > 0;
    
    return (
      <div key={item.id} className="select-none">
        <div
          className={cn(
            "flex items-center py-1.5 pr-2 cursor-pointer hover:bg-secondary/50 rounded-sm group transition-colors relative"
          )}
          style={{ paddingLeft: `${level * 20 + 8}px` }}
        >
          {/* Tree connecting lines */}
          {level > 0 && (
            <>
              {/* Vertical lines for all ancestor levels */}
              {ancestorLevels.map((hasMoreSiblings, ancestorLevel) => (
                hasMoreSiblings && (
                  <div
                    key={ancestorLevel}
                    className="absolute top-0 bottom-0 w-px bg-border/40"
                    style={{ left: `${(ancestorLevel + 1) * 20 - 2}px` }}
                  />
                )
              ))}
              
              {/* Current level vertical line (top half) */}
              <div
                className="absolute top-0 w-px bg-border/40"
                style={{ 
                  left: `${level * 20 - 2}px`,
                  height: '50%'
                }}
              />
              
              {/* Current level vertical line (bottom half) - only if not last child */}
              {!isLastChild && (
                <div
                  className="absolute bottom-0 w-px bg-border/40"
                  style={{ 
                    left: `${level * 20 - 2}px`,
                    height: '50%'
                  }}
                />
              )}
              
              {/* Horizontal line to item */}
              <div
                className="absolute top-1/2 h-px bg-border/40"
                style={{ 
                  left: `${level * 20 - 2}px`,
                  width: '14px',
                  transform: 'translateY(-0.5px)'
                }}
              />
            </>
          )}

          {/* Expand/Collapse Button */}
          <div className="w-6 h-6 flex items-center justify-center mr-1 relative z-10">
            {hasChildren ? (
              <div className="w-4 h-4 flex items-center justify-center rounded bg-secondary border border-border">
                <ChevronDown size={12} className="text-muted-foreground" />
              </div>
            ) : (
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-1 h-1 bg-muted-foreground/50 rounded-full" />
              </div>
            )}
          </div>

          {/* Plus Icon for certain items */}
          {item.name === "System Code" && (
            <div className="w-5 h-5 mr-2 bg-primary rounded-full flex items-center justify-center">
              <Plus size={12} className="text-primary-foreground" />
            </div>
          )}

          {/* Item Name */}
          <span className={cn(
            "text-sm flex-1 text-foreground"
          )}>
            {item.name}
          </span>
        </div>

        {/* Children */}
        {hasChildren && item.children && (
          <div>
            {item.children.map((child: any, index: number) => {
              const isLastChildAtLevel = index === item.children!.length - 1;
              const newAncestorLevels = [...ancestorLevels, !isLastChild];
              return renderTreeItem(child, level + 1, isLastChildAtLevel, newAncestorLevels);
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={className}>
      {/* API Status Indicator */}
      <div className="mb-2 text-xs text-muted-foreground">
        Data loaded from API with fallback support
      </div>
      
      {/* Tree View */}
      <div className="border border-border rounded-lg bg-background p-2 max-h-96 overflow-y-auto">
        {menuItems.map((item) => renderTreeItem(item))}
      </div>
    </div>
  );
}
