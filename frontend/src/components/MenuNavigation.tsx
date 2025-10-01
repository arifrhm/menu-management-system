import Link from "next/link";
import { MenuItem } from "@/types/menu";

interface MenuNavigationProps {
  menuItems: MenuItem[];
  currentMenuId?: string;
}

export function MenuNavigation({ menuItems, currentMenuId }: MenuNavigationProps) {
  const renderMenuLinks = (items: MenuItem[], level: number = 0) => {
    return (
      <ul className={`${level > 0 ? 'ml-4' : ''}`}>
        {items.map((item) => (
          <li key={item.id} className="mb-1">
            <Link 
              href={`/menu/${item.id}`}
              className={`block px-3 py-2 rounded hover:bg-gray-100 transition-colors ${
                currentMenuId === item.id ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700'
              }`}
            >
              {item.name}
            </Link>
            {item.children && item.children.length > 0 && (
              <div className="mt-1">
                {renderMenuLinks(item.children, level + 1)}
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="p-4 bg-white border rounded-lg">
      <h3 className="text-lg font-semibold mb-3">Menu Navigation</h3>
      {renderMenuLinks(menuItems)}
    </div>
  );
}
