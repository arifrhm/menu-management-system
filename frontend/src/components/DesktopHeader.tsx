export function DesktopHeader() {
  return (
    <div className="flex items-center space-x-3 mb-6">
      <img 
        src="/icon-title.svg" 
        alt="Menus" 
        className="w-8 h-8" 
      />
      <h1 className="text-2xl font-bold text-foreground">Menus</h1>
    </div>
  );
}
