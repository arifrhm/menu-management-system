import { MenuTreeViewServer } from "@/components/MenuTreeView.server";
import { MenuItem } from "@/types/menu";

interface MobileLayoutServerProps {
  menuItems: MenuItem[];
  selectedItem: MenuItem | null;
  expandedItems: Set<string>;
}

export function MobileLayoutServer({
  menuItems,
  selectedItem,
  expandedItems,
}: MobileLayoutServerProps) {
  // Server components don't have state, so we'll use the initial state passed from the server
  // Client-side interactions will be handled by the client components within

  return (
    <div className="lg:hidden flex-1 overflow-y-auto">
      {/* Main Content - Scrollable */}
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        {/* Tree View Section - Appears First */}
        <div className="mb-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Menu Selection</h2>
          
          {/* Filter Dropdown */}
          <div className="mb-4">
            <label className="block text-sm md:text-base font-medium mb-2">Select Menu Category</label>
            <select className="w-full p-3 md:p-4 text-sm md:text-base border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>system management</option>
              <option>user management</option>
              <option>system configuration</option>
            </select>
          </div>

          {/* Expand/Collapse Buttons */}
          <div className="flex gap-2 md:gap-3 mb-4">
            <button 
              className="flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 text-sm md:text-base bg-gray-800 text-white rounded-full font-medium hover:bg-gray-700 transition-colors"
            >
              Expand All
            </button>
            <button 
              className="flex-1 md:flex-none px-3 py-2 md:px-4 md:py-2 text-sm md:text-base border border-gray-300 rounded-full font-medium hover:bg-gray-50 transition-colors"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Menu Structure Section - Primary Focus */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Menu Structure</h2>
          <div className="bg-gray-50 rounded-lg p-4 md:p-6 border border-gray-200 min-h-[300px]">
            <div className="relative pl-2 md:pl-4">
              <MenuTreeViewServer
                items={menuItems}
                selectedItem={selectedItem}
                expandedItems={expandedItems}
              />
            </div>
          </div>
        </div>

        {/* Menu Details Section - Appears After Scrolling */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Menu Details</h2>
          <div className="space-y-3 md:space-y-4">
            <div>
              <label className="block text-sm md:text-base font-medium mb-1">Menu ID</label>
              <input 
                type="text" 
                value={selectedItem?.id || "No menu selected"} 
                className="w-full p-3 md:p-4 text-sm md:text-base border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                readOnly 
              />
            </div>

            <div>
              <label className="block text-sm md:text-base font-medium mb-1">Depth</label>
              <input 
                type="text" 
                value={selectedItem?.depth?.toString() || "0"} 
                className="w-full p-3 md:p-4 text-sm md:text-base border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                readOnly 
              />
            </div>

            <div>
              <label className="block text-sm md:text-base font-medium mb-1">Parent Data</label>
              <input 
                type="text" 
                value={selectedItem?.parentId || "No parent"} 
                className="w-full p-3 md:p-4 text-sm md:text-base border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                readOnly 
              />
            </div>

            <div>
              <label className="block text-sm md:text-base font-medium mb-1">Name</label>
              <input 
                type="text" 
                value={selectedItem?.name || "No menu selected"} 
                className="w-full p-3 md:p-4 text-sm md:text-base border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                readOnly 
              />
            </div>

            <button
              className="w-[263px] h-[52px] min-h-[52px] bg-[#253BFF] text-white rounded-[48px] flex items-center justify-center gap-2.5 py-3.5 px-8 font-bold text-sm leading-none tracking-[-0.02em] hover:bg-[#253BFF]/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
