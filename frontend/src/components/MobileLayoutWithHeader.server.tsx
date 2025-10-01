import { MobileLayoutWithHeader } from "@/components/MobileLayoutWithHeader";
import { MenuItem } from "@/types/menu";

interface MobileLayoutWithHeaderServerProps {
  menuItems: MenuItem[];
  selectedItem: MenuItem | null;
  expandedItems: Set<string>;
}

export function MobileLayoutWithHeaderServer({
  menuItems,
  selectedItem,
  expandedItems,
}: MobileLayoutWithHeaderServerProps) {
  return (
    <MobileLayoutWithHeader
      menuItems={menuItems}
      selectedItem={selectedItem}
      expandedItems={expandedItems}
    />
  );
}
