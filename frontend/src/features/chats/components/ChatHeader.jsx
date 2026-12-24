import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

const ChatHeader = ({ isSidebarOpen, onToggleSidebar }) => (
  <header className="flex h-18 shrink-0 items-center border-b border-white/[0.06] bg-black/10 px-5 backdrop-blur-sm sm:px-7">
    <button
      type="button"
      onClick={onToggleSidebar}
      aria-label={isSidebarOpen ? "Close chat panel" : "Open chat panel"}
      className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white"
    >
      {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
    </button>
    <span className="ml-3 text-sm font-medium tracking-wide text-gray-300">
      Zero <span className="mx-1 text-gray-600">/</span> AI Assistant
    </span>
  </header>
);

export default ChatHeader;
