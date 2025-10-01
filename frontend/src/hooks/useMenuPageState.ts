import { useState } from "react";
import { MenuItem } from "@/types/menu";
import { sampleMenuData } from "@/data/menuData";

export function useMenuPageState() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleItemSelect = (item: MenuItem) => {
    setSelectedItem(item);
  };

  const handleItemExpand = (itemId: string) => {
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

  const handleExpandAll = () => {
    const allItemIds = new Set<string>();
    const collectAllIds = (items: MenuItem[]) => {
      items.forEach(item => {
        allItemIds.add(item.id);
        if (item.children) {
          collectAllIds(item.children);
        }
      });
    };
    collectAllIds(sampleMenuData);
    setExpandedItems(allItemIds);
  };

  const handleCollapseAll = () => {
    setExpandedItems(new Set());
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return {
    selectedItem,
    expandedItems,
    isSidebarOpen,
    handleItemSelect,
    handleItemExpand,
    handleExpandAll,
    handleCollapseAll,
    toggleSidebar,
    setIsSidebarOpen,
  };
}
