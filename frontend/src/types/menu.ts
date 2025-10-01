export interface MenuItem {
  id: string;
  name: string;
  depth: number;
  parentId?: string;
  children?: MenuItem[];
  isExpanded?: boolean;
  hasChildren?: boolean;
}

export interface MenuFormData {
  menuId: string;
  depth: number;
  parentData: string;
  name: string;
}

export interface MenuState {
  selectedMenu: string;
  selectedMenuItem: MenuItem | null;
  expandedItems: Set<string>;
  menuItems: MenuItem[];
}