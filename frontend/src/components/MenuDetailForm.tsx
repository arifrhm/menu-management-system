"use client";

import { useState, useEffect } from "react";
import { MenuItem } from "@/types/menu";
import { menuApiService } from "@/services/menuApi";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface MenuDetailFormProps {
  selectedItem: MenuItem | null;
  className?: string;
  onMenuUpdate?: () => void;
}

export function MenuDetailForm({ selectedItem, className, onMenuUpdate }: MenuDetailFormProps) {
  const [loading, setLoading] = useState(false);
  const [menuDetail, setMenuDetail] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    menuId: "",
    depth: 0,
    parentId: "",
  });

  // Fetch detailed menu data when selected item changes
  useEffect(() => {
    if (selectedItem) {
      const fetchMenuDetail = async () => {
        setLoading(true);
        try {
          const detail = await menuApiService.getMenuById(selectedItem.id);
          setMenuDetail(detail);
          
          if (detail) {
            setFormData({
              name: detail.name,
              menuId: detail.id,
              depth: detail.depth,
              parentId: detail.parentId || "",
            });
          }
        } catch (error) {
          console.error("Failed to fetch menu detail:", error);
          toast({
            title: "Error",
            description: "Failed to load menu details.",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      };

      fetchMenuDetail();
    } else {
      // Reset form when no item is selected
      setMenuDetail(null);
      setFormData({
        name: "",
        menuId: "",
        depth: 0,
        parentId: "",
      });
    }
  }, [selectedItem]);

  const handleSave = async () => {
    if (!selectedItem || !formData.name.trim()) {
      toast({
        title: "Error",
        description: "Please select a menu and provide a name.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      await menuApiService.updateMenu(selectedItem.id, {
        name: formData.name,
        menuId: formData.menuId,
        parentId: formData.parentId || null,
      });

      toast({
        title: "Menu Updated",
        description: `Menu "${formData.name}" has been updated successfully.`,
      });

      // Trigger refresh of menu data
      if (onMenuUpdate) {
        onMenuUpdate();
      }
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
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // Don't render if no menu is selected
  if (!selectedItem) {
    return (
      <div className={cn("p-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center", className)}>
        <div className="text-center text-gray-500">
          <p className="text-sm">Select a menu item to view details</p>
        </div>
      </div>
    );
  }

  if (loading && !menuDetail) {
    return (
      <div className={cn("p-8 bg-white rounded-lg border border-gray-200 flex items-center justify-center", className)}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-500">Loading menu details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("p-8 bg-white rounded-lg border border-gray-200", className)}>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Menu Details</h3>
      
      {/* Field: Menu ID */}
      <div className="mb-6">
        <label className="block text-sm font-normal text-gray-500 mb-1">Menu ID</label>
        <input 
          type="text" 
          value={formData.menuId}
          onChange={(e) => handleInputChange("menuId", e.target.value)}
          className="w-full px-4 py-3.5 bg-gray-50 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter menu ID"
        />
      </div>

      {/* Field: Name */}
      <div className="mb-6">
        <label className="block text-sm font-normal text-gray-500 mb-1">Name</label>
        <input 
          type="text" 
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          className="w-full px-4 py-3.5 bg-gray-50 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter menu name"
        />
      </div>

      {/* Field: Depth */}
      <div className="mb-6">
        <label className="block text-sm font-normal text-gray-500 mb-1">Depth</label>
        <input 
          type="number" 
          value={formData.depth}
          onChange={(e) => handleInputChange("depth", e.target.value)}
          className="w-full px-4 py-3.5 bg-gray-100 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          readOnly
        />
      </div>

      {/* Field: Parent Data */}
      <div className="mb-10">
        <label className="block text-sm font-normal text-gray-500 mb-1">Parent Data</label>
        <input 
          type="text" 
          value={formData.parentId}
          onChange={(e) => handleInputChange("parentId", e.target.value)}
          className="w-full px-4 py-3.5 bg-gray-50 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter parent ID (optional)"
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={loading}
        className={cn(
          "w-full h-[52px] min-h-[52px] bg-[#253BFF] text-white rounded-[48px] flex items-center justify-center gap-2.5 py-3.5 px-8 font-bold text-sm leading-none tracking-[-0.02em] hover:bg-[#253BFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
          loading && "opacity-50 cursor-not-allowed"
        )}
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Saving...
          </>
        ) : (
          "Save"
        )}
      </button>
    </div>
  );
}
