import {
  MessageSquare,
  PanelLeftClose,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

const ChatSidebar = ({
  chats,
  currentChatId,
  isOpen,
  search,
  onClose,
  onDelete,
  onNewChat,
  onOpenChat,
  onSearch,
}) => (
  <aside
    className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col overflow-hidden border-r border-white/[0.07] bg-[#07090d]/92 backdrop-blur-2xl transition-all duration-300 md:relative ${
      isOpen ? "w-72 translate-x-0" : "w-0 -translate-x-full border-r-0"
    }`}
  >
    <div className="flex h-18 shrink-0 items-center justify-between px-6">
      <h1 className="text-lg font-semibold tracking-[0.28em]">ZERO</h1>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close chat panel"
        className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
      >
        <PanelLeftClose size={20} />
      </button>
    </div>

    <div className="px-4">
      <button
        type="button"
        onClick={onNewChat}
        className="flex w-full items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.07] px-4 py-3 text-sm transition hover:border-white/20 hover:bg-white/[0.11]"
      >
        <Plus size={19} />
        New Chat
      </button>
    </div>

    <div className="px-4 pt-4">
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/25 px-3 py-3">
        <Search size={17} className="text-gray-500" />
        <input
          aria-label="Search chats"
          placeholder="Search chats..."
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
        />
      </div>
    </div>

    <div className="mt-7 flex-1 overflow-y-auto px-3">
      <p className="mb-3 px-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gray-500">
        Chats
      </p>
      <div className="space-y-1">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`group flex items-center rounded-lg transition hover:bg-white/5 ${
              currentChatId === chat.id ? "bg-white/[0.09]" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => onOpenChat(chat.id)}
              className={`flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left text-sm ${
                currentChatId === chat.id ? "text-white" : "text-gray-400"
              }`}
            >
              <MessageSquare size={17} className="shrink-0" />
              <span className="truncate">{chat.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onDelete(chat.id)}
              aria-label={`Delete ${chat.title}`}
              className="mr-2 rounded-md p-2 text-gray-500 opacity-0 hover:bg-red-400/10 hover:text-red-300 group-hover:opacity-100 focus:opacity-100"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        {chats.length === 0 && (
          <p className="px-3 text-sm text-gray-500">
            {search ? "No matching chats" : "No chats yet"}
          </p>
        )}
      </div>
    </div>
  </aside>
);

export default ChatSidebar;
