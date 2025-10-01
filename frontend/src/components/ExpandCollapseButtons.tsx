"use client";

interface ExpandCollapseButtonsProps {
  onExpandAll: () => void;
  onCollapseAll: () => void;
  className?: string;
}

export function ExpandCollapseButtons({ 
  onExpandAll, 
  onCollapseAll, 
  className 
}: ExpandCollapseButtonsProps) {
  return (
    <div className={className}>
      {/* Container untuk dua tombol dalam satu baris */}
      <div className="flex flex-row gap-[10px]">
        
        {/* Tombol Expand All (lebar diperbesar) */}
        <button 
          onClick={onExpandAll}
          className="flex items-center justify-center w-[160px] h-[38px] px-[32px] py-[12px] bg-[#1D2939] rounded-full hover:bg-[#1D2939]/90 transition-colors"
        >
          <span className="text-white font-bold text-[14px] leading-[100%] tracking-[-2%]">
            Expand All
          </span>
        </button>

        {/* Tombol Collapse All (lebar diperbesar) */}
        <button 
          onClick={onCollapseAll}
          className="flex items-center justify-center w-[170px] h-[38px] px-[32px] py-[12px] border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
        >
          <span className="text-gray-700 font-bold text-[14px] leading-[100%] tracking-[-2%]">
            Collapse All
          </span>
        </button>

      </div>
    </div>
  );
}
