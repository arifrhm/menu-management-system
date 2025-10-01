'use client';

import { useState } from "react";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { MenuItem } from "@/types/menu";
import "./EnhancedMenuTree.css";

interface EnhancedMenuTreeProps {
  items: MenuItem[];
  selectedItem: MenuItem | null;
  onItemSelect: (item: MenuItem) => void;
  className?: string;
}

// Fungsi matematis untuk menghitung padding berdasarkan depth
const calculatePadding = (depth: number): number => {
  if (depth <= 4) {
    // Untuk depth 0-4, gunakan nilai tetap seperti referensi
    const basePadding = 26;
    return depth * basePadding;
  } else {
    // Untuk depth > 4, gunakan fungsi matematis
    // f(depth) = 26 * 4 + 20 * (depth - 4) + 5 * Math.log(depth - 3)
    return 26 * 4 + 20 * (depth - 4) + 5 * Math.log(depth - 3);
  }
};

// Fungsi untuk menghitung lebar garis horizontal berdasarkan depth
const calculateHorizontalLineWidth = (depth: number): number => {
  if (depth <= 4) {
    // Untuk depth 1-4, gunakan nilai tetap seperti referensi
    const baseWidth = 26;
    return (depth * baseWidth) - 13;
  } else {
    // Untuk depth > 4, gunakan fungsi matematis
    // f(depth) = (calculatePadding(depth) - 13) * 0.8
    return (calculatePadding(depth) - 13) * 0.8;
  }
};

// Fungsi helper untuk mendapatkan semua item IDs yang memiliki children
const getAllExpandableItemIds = (items: MenuItem[]): string[] => {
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
};

export function EnhancedMenuTree({
  items,
  selectedItem,
  onItemSelect,
  className
}: EnhancedMenuTreeProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    const allExpandableIds = getAllExpandableItemIds(items);
    setExpandedItems(new Set(allExpandableIds));
  };

  const collapseAll = () => {
    setExpandedItems(new Set());
  };

  const renderTreeItem = (item: MenuItem, depth: number = 0, isLastChild: boolean = false) => {
    const isExpanded = expandedItems.has(item.id);
    const isSelected = selectedItem?.id === item.id;
    const hasChildren = item.children && item.children.length > 0;
    const paddingLeft = calculatePadding(depth);
    const horizontalLineWidth = calculateHorizontalLineWidth(depth);

    // Untuk depth > 4, gunakan style inline dengan variabel CSS
    const dynamicStyles = depth > 4 ? {
      '--dynamic-padding': `${paddingLeft}px`,
      '--dynamic-line-width': `${horizontalLineWidth}px`,
      '--dynamic-margin': `${paddingLeft}px`,
    } as React.CSSProperties : {};

    return (
      <div key={item.id} className="relative">
        {/* Node Item */}
        <div 
          className={cn(
            "tree-node flex items-center gap-3 h-8 relative",
            `level-${depth}`
          )}
          style={depth > 4 ? dynamicStyles : {}}
        >
          {/* Garis Horizontal - untuk semua level kecuali root */}
          {depth > 0 && (
            <div 
              className="tree-line-horizontal absolute left-[13px] top-1/2 transform -translate-y-1/2 border-b border-[#98A2B3] pointer-events-none z-[-1]"
              style={{ width: `${horizontalLineWidth}px` }}
            />
          )}

          {/* Icon Button (Expand/Collapse) */}
          <div className={cn(
            "icon-button w-6 h-6 bg-white rounded-full flex justify-center items-center p-1.5 border border-[#101828]",
            isSelected && "active bg-[#253BFF] border-white"
          )}>
            {hasChildren ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(item.id);
                }}
                className="w-full h-full flex items-center justify-center"
              >
                <ChevronDown 
                  size={14} 
                  className={cn(
                    "chevron-down stroke-[1.5]",
                    isSelected ? "stroke-white" : "stroke-[#101828]"
                  )} 
                />
              </button>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-1 h-1 bg-[#101828] rounded-full" />
              </div>
            )}
          </div>

          {/* Item Label */}
          <span className={cn(
            "text-sm font-normal leading-none tracking-[-0.02em] text-[#101828]",
            isSelected && "font-medium"
          )}>
            {item.name}
          </span>

          {/* Plus Icon untuk item tertentu */}
          {item.name === "System Code" && (
            <div className="plus-icon w-6 h-6 bg-[#253BFF] rounded-full flex justify-center items-center p-1.5 ml-auto">
              <Plus size={14} className="stroke-white stroke-[2]" />
            </div>
          )}
        </div>

        {/* Children dengan garis vertikal */}
        {hasChildren && isExpanded && item.children && (
          <div 
            className={cn(
              "subtree-wrapper relative",
              `level-${depth}`
            )}
            style={depth > 4 ? dynamicStyles : {}}
          >
            {/* Garis Vertikal */}
            <div 
              className="subtree-vertical-line absolute left-[13px] top-0 bottom-0 border-l border-[#98A2B3] pointer-events-none z-[-1]"
            />
            
            {/* Render children */}
            {item.children.map((child, index) => 
              renderTreeItem(child, depth + 1, index === item.children!.length - 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={cn("space-y-4", className)}>

      <div className="space-y-1">
        {items.map((item) => renderTreeItem(item))}
      </div>
    </div>
  );
}
