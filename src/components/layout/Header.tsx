import { Bell, HelpCircle, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 shadow bg-white">
      <h1 className="text-xl font-bold">DemoApp</h1>

      <div className="flex items-center gap-4">
        <Search className="w-5 h-5 text-gray-600 cursor-pointer" />
        <HelpCircle className="w-5 h-5 text-gray-600 cursor-pointer" />
        <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
      </div>
    </header>
  );
}
