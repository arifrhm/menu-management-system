import { cn } from "@/lib/utils";

interface MenuDetailFormProps {
  className?: string;
}

export function MenuDetailForm({ className }: MenuDetailFormProps) {
  // For server components, we'll show a static form
  return (
    <div className={cn("p-8 bg-white", className)}>
      
      {/* Field: Menu ID */}
      <div className="mb-6">
        <label className="block text-sm font-normal text-gray-500 mb-1">Menu ID</label>
        <input 
          type="text" 
          value="system-management"
          className="w-full px-4 py-3.5 bg-gray-50 text-gray-500 rounded-xl text-base leading-none tracking-[-0.02em] placeholder-gray-400"
          readOnly
        />
      </div>

      {/* Field: Depth */}
      <div className="mb-6">
        <label className="block text-sm font-normal text-gray-500 mb-1">Depth</label>
        <input 
          type="number" 
          value="1"
          className="w-full px-4 py-3.5 bg-gray-100 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em]"
          readOnly
        />
      </div>

      {/* Field: Parent Data */}
      <div className="mb-10">
        <label className="block text-sm font-normal text-gray-500 mb-1">Parent Data</label>
        <input 
          type="text" 
          value="Systems"
          className="w-full px-4 py-3.5 bg-gray-50 text-gray-700 rounded-xl text-base leading-none tracking-[-0.02em]"
          readOnly
        />
      </div>

      {/* Save Button */}
      <button
        className="w-[263px] h-[52px] min-h-[52px] bg-[#253BFF] text-white rounded-[48px] flex items-center justify-center gap-2.5 py-3.5 px-8 font-bold text-sm leading-none tracking-[-0.02em] hover:bg-[#253BFF]/90 transition-colors"
      >
        Save
      </button>
    </div>
  );
}
