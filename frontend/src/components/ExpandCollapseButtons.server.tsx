import Link from "next/link";
import { MenuItem } from "@/types/menu";

interface ExpandCollapseButtonsServerProps {
  className?: string;
  menuItems: MenuItem[];
  currentExpanded: Set<string>;
  currentSelected?: string | null;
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

export function ExpandCollapseButtonsServer({ 
  className,
  menuItems,
  currentExpanded,
  currentSelected
}: ExpandCollapseButtonsServerProps) {
  // Generate expand all URL - include all expandable item IDs
  const allExpandableIds = getAllExpandableItemIds(menuItems);
  const expandAllUrl = `/?expanded=${allExpandableIds.join(',')}${currentSelected ? `&selected=${currentSelected}` : ''}`;
  
  // Generate collapse all URL - empty expanded parameter
  const collapseAllUrl = `/?expanded=${currentSelected ? `&selected=${currentSelected}` : ''}`;

  return (
    <div className={className}>
      {/* Container untuk dua tombol dalam satu baris */}
      <div className="flex flex-row gap-[10px]">
        
        {/* Tombol Expand All (lebar diperbesar) */}
        <Link 
          href={expandAllUrl}
          className="flex items-center justify-center w-[160px] h-[38px] px-[32px] py-[12px] bg-[#1D2939] rounded-full hover:bg-[#1D2939]/90 transition-colors"
        >
          <span className="text-white font-bold text-[14px] leading-[100%] tracking-[-2%]">
            Expand All
          </span>
        </Link>

        {/* Tombol Collapse All (lebar diperbesar) */}
        <Link 
          href={collapseAllUrl}
          className="flex items-center justify-center w-[170px] h-[38px] px-[32px] py-[12px] border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
        >
          <span className="text-gray-700 font-bold text-[14px] leading-[100%] tracking-[-2%]">
            Collapse All
          </span>
        </Link>

      </div>
    </div>
  );
}
