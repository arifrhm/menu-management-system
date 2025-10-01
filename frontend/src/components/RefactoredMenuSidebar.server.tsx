import { RefactoredMenuSidebar } from "./RefactoredMenuSidebar";

interface RefactoredMenuSidebarServerProps {
  selectedMenu: string;
  className?: string;
  onClose?: () => void;
}

export function RefactoredMenuSidebarServer({ 
  selectedMenu,
  className,
  onClose
}: RefactoredMenuSidebarServerProps) {
  return (
    <RefactoredMenuSidebar
      selectedMenu={selectedMenu}
      className={className}
      onClose={onClose}
    />
  );
}
