"use client";

import { useState, useCallback, useEffect } from "react";
import { MenuItem, MenuState, MenuFormData } from "@/types/menu";
import { menuApiService, CreateMenuDto, UpdateMenuDto } from "@/services/menuApi";
import { toast } from "@/hooks/use-toast";

export function useMenuState() {
  const [menuState, setMenuState] = useState<MenuState>({
    selectedMenu: "menus",
    selectedMenuItem: null,
    expandedItems: new Set(["system-management-root", "system-management", "systems", "system-code"]),
    menuItems: [],
  });

  const [loading, setLoading] = useState(false);

  // Load menus from API on component mount
  useEffect(() => {
    const loadMenus = async () => {
      setLoading(true);
      try {
        const menus = await menuApiService.getAllMenus();
        setMenuState(prev => ({
          ...prev,
          menuItems: menus,
        }));
      } catch (error) {
        console.error("Failed to load menus:", error);
        toast({
          title: "Error",
          description: "Failed to load menus. Using fallback data.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadMenus();
  }, []);

  const handleMenuSelect = useCallback((menu: string) => {
    setMenuState(prev => ({
      ...prev,
      selectedMenu: menu,
    }));
  }, []);

  const handleMenuItemSelect = useCallback((item: MenuItem) => {
    setMenuState(prev => ({
      ...prev,
      selectedMenuItem: item,
    }));
  }, []);

  const handleItemExpand = useCallback((itemId: string) => {
    setMenuState(prev => {
      const newExpandedItems = new Set(prev.expandedItems);
      if (newExpandedItems.has(itemId)) {
        newExpandedItems.delete(itemId);
      } else {
        newExpandedItems.add(itemId);
      }
      return {
        ...prev,
        expandedItems: newExpandedItems,
      };
    });
  }, []);

  const handleExpandAll = useCallback(() => {
    const getAllItemIds = (items: MenuItem[]): string[] => {
      const ids: string[] = [];
      items.forEach(item => {
        ids.push(item.id);
        if (item.children) {
          ids.push(...getAllItemIds(item.children));
        }
      });
      return ids;
    };

    setMenuState(prev => ({
      ...prev,
      expandedItems: new Set(getAllItemIds(prev.menuItems)),
    }));
  }, []);

  const handleCollapseAll = useCallback(() => {
    setMenuState(prev => ({
      ...prev,
      expandedItems: new Set(),
    }));
  }, []);

  const handleSave = useCallback(async (data: MenuFormData) => {
    setLoading(true);
    try {
      const createMenuDto: CreateMenuDto = {
        name: data.name,
        parentId: data.parentData || null,
        menuId: data.menuId,
      };

      const newMenu = await menuApiService.createMenu(createMenuDto);
      
      // Update local state with the new menu
      setMenuState(prev => ({
        ...prev,
        menuItems: [...prev.menuItems, newMenu],
      }));

      toast({
        title: "Menu Saved",
        description: `Menu "${data.name}" has been saved successfully.`,
      });
      
      console.log("Menu saved:", newMenu);
    } catch (error) {
      console.error("Failed to save menu:", error);
      toast({
        title: "Error",
        description: "Failed to save menu. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDropdownChange = useCallback((value: string) => {
    // Handle dropdown menu change
    console.log("Dropdown menu changed to:", value);
  }, []);

  const handleUpdateMenu = useCallback(async (id: string, updateData: UpdateMenuDto) => {
    setLoading(true);
    try {
      const updatedMenu = await menuApiService.updateMenu(id, updateData);
      
      // Update local state with the updated menu
      const updateMenuInItems = (items: MenuItem[]): MenuItem[] => {
        return items.map(item => {
          if (item.id === id) {
            return { ...item, ...updatedMenu };
          }
          if (item.children) {
            return { ...item, children: updateMenuInItems(item.children) };
          }
          return item;
        });
      };

      setMenuState(prev => ({
        ...prev,
        menuItems: updateMenuInItems(prev.menuItems),
      }));

      toast({
        title: "Menu Updated",
        description: `Menu has been updated successfully.`,
      });
    } catch (error) {
      console.error("Failed to update menu:", error);
      toast({
        title: "Error",
        description: "Failed to update menu. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteMenu = useCallback(async (id: string) => {
    setLoading(true);
    try {
      await menuApiService.deleteMenu(id);
      
      // Remove menu from local state
      const removeMenuFromItems = (items: MenuItem[]): MenuItem[] => {
        return items.filter(item => item.id !== id).map(item => {
          if (item.children) {
            return { ...item, children: removeMenuFromItems(item.children) };
          }
          return item;
        });
      };

      setMenuState(prev => ({
        ...prev,
        menuItems: removeMenuFromItems(prev.menuItems),
        selectedMenuItem: prev.selectedMenuItem?.id === id ? null : prev.selectedMenuItem,
      }));

      toast({
        title: "Menu Deleted",
        description: `Menu has been deleted successfully.`,
      });
    } catch (error) {
      console.error("Failed to delete menu:", error);
      toast({
        title: "Error",
        description: "Failed to delete menu. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSaveConfiguration = useCallback(async () => {
    setLoading(true);
    try {
      await menuApiService.saveConfiguration();
      toast({
        title: "Configuration Saved",
        description: "Menu configuration has been saved successfully.",
      });
    } catch (error) {
      console.error("Failed to save configuration:", error);
      toast({
        title: "Error",
        description: "Failed to save configuration. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    menuState,
    loading,
    handleMenuSelect,
    handleMenuItemSelect,
    handleItemExpand,
    handleExpandAll,
    handleCollapseAll,
    handleSave,
    handleUpdateMenu,
    handleDeleteMenu,
    handleSaveConfiguration,
    handleDropdownChange,
  };
}
