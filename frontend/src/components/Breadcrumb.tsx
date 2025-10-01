export function Breadcrumb() {
  return (
    <div className="flex flex-row items-center gap-2 mb-4 w-auto h-[24px] rounded-lg bg-white px-3 py-1 border border-gray-200">
      {/* Home Icon */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="#667085" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.70711 1.29289C8.31658 0.902369 7.68342 0.902369 7.29289 1.29289L1.29289 7.29289C0.902369 7.68342 0.902369 8.31658 1.29289 8.70711C1.68342 9.09763 2.31658 9.09763 2.70711 8.70711L3 8.41421V14C3 14.5523 3.44772 15 4 15H6C6.55228 15 7 14.5523 7 14V11C7 10.4477 7.44772 10 8 10C8.55228 10 9 10.4477 9 11V14C9 14.5523 9.44772 15 10 15H12C12.5523 15 13 14.5523 13 14V8.41421L13.2929 8.70711C13.6834 9.09763 14.3166 9.09763 14.7071 8.70711C15.0976 8.31658 15.0976 7.68342 14.7071 7.29289L8.70711 1.29289Z"/>
      </svg>

      {/* Slash Separator */}
      <span className="text-gray-300 text-sm leading-[20px]">/</span>

      {/* Dashboard */}
      <span className="text-gray-600 font-normal text-sm leading-[20px] hover:text-gray-900 cursor-pointer">Dashboard</span>

      {/* Slash Separator */}
      <span className="text-gray-300 text-sm leading-[20px]">/</span>

      {/* Settings */}
      <span className="text-gray-600 font-normal text-sm leading-[20px] hover:text-gray-900 cursor-pointer">Settings</span>

      {/* Slash Separator */}
      <span className="text-gray-300 text-sm leading-[20px]">/</span>

      {/* Folder Icon */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="#667085" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V5C2 4.44772 2.44772 4 3 4H6L7 6H13C13.5523 6 14 6.44772 14 7V13Z"/>
      </svg>

      {/* Slash Separator */}
      <span className="text-gray-300 text-sm leading-[20px]">/</span>

      {/* Text "Menus" (Current Page) */}
      <span className="text-gray-900 font-medium text-sm leading-[14px]">Menus</span>
    </div>
  );
}
