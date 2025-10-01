import { MenuItem } from "@/types/menu";
import { sampleMenuData } from "@/data/menuData";

// Types based on Swagger API contract
export interface ApiMenu {
  id: string;
  name: string;
  depth: number;
  parentId: string | null;
  menuId: string;
  createdAt: string;
  updatedAt: string;
  children?: ApiMenu[];
}

export interface CreateMenuDto {
  name: string;
  parentId?: string | null;
  menuId: string;
}

export interface UpdateMenuDto {
  name?: string;
  parentId?: string | null;
  menuId?: string;
}

// API Base URL - can be configured via environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://app.menu-management-system-backend.orb.local";

// Helper function to convert API menu to local MenuItem
const convertApiMenuToMenuItem = (apiMenu: ApiMenu): MenuItem => {
  return {
    id: apiMenu.id,
    name: apiMenu.name,
    depth: apiMenu.depth,
    parentId: apiMenu.parentId || undefined,
    children: apiMenu.children?.map(convertApiMenuToMenuItem),
    hasChildren: !!(apiMenu.children && apiMenu.children.length > 0),
  };
};

// Helper function to convert local MenuItem to API menu structure
const convertMenuItemToApiMenu = (menuItem: MenuItem): ApiMenu => {
  return {
    id: menuItem.id,
    name: menuItem.name,
    depth: menuItem.depth,
    parentId: menuItem.parentId || null,
    menuId: menuItem.id, // Using id as menuId for now, adjust as needed
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    children: menuItem.children?.map(convertMenuItemToApiMenu),
  };
};

// API Service with fallback to dummy data
export class MenuApiService {
  private async fetchWithFallback<T>(
    apiCall: () => Promise<T>,
    fallbackData: T
  ): Promise<T> {
    try {
      const response = await apiCall();
      console.log("menu api call", response);
      return response;
    } catch (error) {
      console.warn("API call failed, using fallback data:", error);
      return fallbackData;
    }
  }

  // GET /menus - Get all menus in hierarchical structure
  async getAllMenus(): Promise<MenuItem[]> {
    const apiCall = async (): Promise<MenuItem[]> => {
      const response = await fetch(`${API_BASE_URL}/menus`);
      if (!response.ok) {
        throw new Error(`Failed to fetch menus: ${response.statusText}`);
      }
      const apiMenus: ApiMenu[] = await response.json();
      return apiMenus.map(convertApiMenuToMenuItem);
    };

    // Fallback to sample data
    return this.fetchWithFallback(apiCall, sampleMenuData);
  }

  // GET /menus/{id} - Get a specific menu item with its children
  async getMenuById(id: string): Promise<MenuItem | null> {
    const apiCall = async (): Promise<MenuItem | null> => {
      const response = await fetch(`${API_BASE_URL}/menus/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          return null;
        }
        throw new Error(`Failed to fetch menu: ${response.statusText}`);
      }
      const apiMenu: ApiMenu = await response.json();
      return convertApiMenuToMenuItem(apiMenu);
    };

    // Fallback: find in sample data
    const findInSampleData = (items: MenuItem[], targetId: string): MenuItem | null => {
      for (const item of items) {
        if (item.id === targetId) {
          return item;
        }
        if (item.children) {
          const found = findInSampleData(item.children, targetId);
          if (found) return found;
        }
      }
      return null;
    };

    const fallbackData = findInSampleData(sampleMenuData, id);
    return this.fetchWithFallback(apiCall, fallbackData);
  }

  // POST /menus - Create a new menu item
  async createMenu(createMenuDto: CreateMenuDto): Promise<MenuItem> {
    const apiCall = async (): Promise<MenuItem> => {
      const response = await fetch(`${API_BASE_URL}/menus`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(createMenuDto),
      });

      if (!response.ok) {
        throw new Error(`Failed to create menu: ${response.statusText}`);
      }

      const apiMenu: ApiMenu = await response.json();
      return convertApiMenuToMenuItem(apiMenu);
    };

    // Fallback: create mock menu item
    const fallbackData: MenuItem = {
      id: `menu-${Date.now()}`,
      name: createMenuDto.name,
      depth: createMenuDto.parentId ? 1 : 0, // Simple depth calculation
      parentId: createMenuDto.parentId || undefined,
      hasChildren: false,
    };

    return this.fetchWithFallback(apiCall, fallbackData);
  }

  // PUT /menus/{id} - Update a menu item
  async updateMenu(id: string, updateMenuDto: UpdateMenuDto): Promise<MenuItem> {
    const apiCall = async (): Promise<MenuItem> => {
      const response = await fetch(`${API_BASE_URL}/menus/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateMenuDto),
      });

      if (!response.ok) {
        throw new Error(`Failed to update menu: ${response.statusText}`);
      }

      const apiMenu: ApiMenu = await response.json();
      return convertApiMenuToMenuItem(apiMenu);
    };

    // Fallback: return mock updated menu
    const fallbackData: MenuItem = {
      id,
      name: updateMenuDto.name || "Updated Menu",
      depth: 0,
      parentId: updateMenuDto.parentId || undefined,
      hasChildren: false,
    };

    return this.fetchWithFallback(apiCall, fallbackData);
  }

  // DELETE /menus/{id} - Delete a menu and its children recursively
  async deleteMenu(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/menus/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to delete menu: ${response.statusText}`);
      }
    } catch (error) {
      console.warn("API call failed, using fallback:", error);
      console.log(`Simulating deletion of menu with id: ${id}`);
    }
  }

  // POST /menus/save - Save the current hierarchical menu configuration
  async saveConfiguration(): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/menus/save`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error(`Failed to save configuration: ${response.statusText}`);
      }
    } catch (error) {
      console.warn("API call failed, using fallback:", error);
      console.log("Simulating configuration save");
    }
  }
}

// Export singleton instance
export const menuApiService = new MenuApiService();
