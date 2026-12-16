import { useEffect, useState } from "react";
import { ArrowUp, Copy, MessageSquare, Mic, MoreHorizontal, Paperclip, Plus, Search, Settings, Sparkles, ThumbsDown, ThumbsUp, UserRound,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useChat } from "../hooks/useChat";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"

const Dashboard = () => {

  const chat = useChat();
  
  const [chatInput, setChatInput] = useState("");
  
  const chats = useSelector((state) => state.chat.chats);
  
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  
  // Use messages from the selected Redux chat; no selection shows the welcome layout.

  const currentMessages = chats?.[currentChatId]?.message ?? [];

  // Connect the chat socket and load the user's conversations.
  useEffect(() => {
    chat.initializeSocketConnection();
    chat.handleGetChats();
  }, []);

  // Submit the message currently entered in the composer.
  const handleSubmitMessage = async (event) => {
    event.preventDefault();

    const trimmedMessage = chatInput.trim();

    if (!trimmedMessage) return;

    setChatInput("");

    await chat.handleSendMessage({
      message: trimmedMessage,
      chatId: currentChatId,
    });
  };
  const openChat = (chatId)=>{
    chat.handleOpenChat(chatId)
  } 

  return (
    // Dashboard page layout
    <div className="flex h-screen overflow-hidden bg-[#101010] text-white">
      {/* Sidebar: navigation, chat history and profile. */}
      <aside className="flex w-70 shrink-0 flex-col border-r border-white/[0.07] bg-[#151515]">
        {/* Brand. */}
        <div className="flex h-18 shrink-0 items-center px-6">
          <h1 className="text-xl font-semibold tracking-[0.25em]">ZERO</h1>
        </div>

        {/* Start a new conversation. */}
        <div className="px-4">
          <button className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm transition hover:bg-white/9">
            <Plus size={19} />
            New Chat
          </button>
        </div>

        {/* Chat search field. */}
        <div className="px-4 pt-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3">
            <Search size={17} className="text-gray-500" />
            <input
              placeholder="Search chats..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Chat list: selecting a Redux chat updates the conversation view. */}
        <div className="mt-7 flex-1 overflow-y-auto px-3">
          <p className="mb-3 px-3 text-xs font-medium text-gray-500">Chats</p>
          <div className="space-y-1">
            {Object.values(chats ?? {}).map((chat, index) => (
              <button
                key={chat.id ?? index}
                onClick={() => openChat(chat.id)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition hover:bg-white/5 hover:text-white ${
                  currentChatId === chat.id
                    ? "bg-white/9 text-white"
                    : "text-gray-400"
                }`}
              >
                <MessageSquare size={17} className="shrink-0" />
                <span className="flex-1 truncate">{chat.title}</span>
                <MoreHorizontal
                  size={17}
                  className="opacity-0 group-hover:opacity-100"
                />
              </button>
            ))}
            {Object.keys(chats ?? {}).length === 0 && (
              <p className="px-3 text-sm text-gray-500">No chats yet</p>
            )}
          </div>
        </div>

        {/* User profile and plan details. */}
        <div className="border-t border-white/[0.07] p-4">
          <div className="flex w-full items-center gap-3 rounded-xl p-2 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              <UserRound size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Your Name</p>
              <p className="text-xs text-gray-500">Free Plan</p>
            </div>
            <Settings size={18} className="text-gray-500" />
          </div>
        </div>
      </aside>

      {/* Main panel: page header, conversation area and composer. */}
      <main className="flex min-w-0 flex-1 flex-col bg-[#101010]">
        {/* Header with page title and actions. */}
        <header className="flex h-18 shrink-0 items-center justify-between border-b border-white/6 px-5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-300">
              Zero <span className="text-gray-600">/</span> AI Assistant
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white">
              <Sparkles size={19} />
            </button>
            <button className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white">
              <Settings size={19} />
            </button>
          </div>
        </header>

        {/* Conversation area switches between welcome and messages. */}
        <section className="relative flex min-h-0 flex-1 flex-col">
          {currentMessages.length === 0 ? (
            // Welcome screen shown when the selected chat has no messages.
            <div className="flex flex-1 flex-col items-center justify-center px-5 pb-12">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/4">
                <Sparkles size={26} className="text-white" />
              </div>
              <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
                What can I help with?
              </h2>
              <p className="mt-3 text-center text-sm text-gray-500">
                Ask questions, explore ideas, or build something amazing.
              </p>
            </div>
          ) : (
            // Selected conversation; AI replies are rendered as Markdown.
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-8 sm:px-8">
                {currentMessages.map((message, index) => (
                  <div
                    key={message.id ?? index}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "ai" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                        <Sparkles size={18} />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] ${
                        message.role === "user" ? "order-1" : ""
                      }`}
                    >
                      {message.role === "ai" && (
                        <p className="mb-2 text-sm font-medium text-gray-300">
                          Zero
                        </p>
                      )}
                      {message.role === "ai" ? (
                        <div className="text-sm leading-7 text-gray-300 [&_a]:text-blue-400 [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-white/20 [&_blockquote]:pl-4 [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black/40 [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              table({ children }) {
                                return (
                                  <div className="my-4 w-full overflow-x-auto rounded-xl border border-white/10">
                                    <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                                      {children}
                                    </table>
                                  </div>
                                );
                              },

                              thead({ children }) {
                                return (
                                  <thead className="bg-white/5 text-gray-100">
                                    {children}
                                  </thead>
                                );
                              },

                              th({ children }) {
                                return (
                                  <th className="border-b border-white/10 px-4 py-3 font-semibold">
                                    {children}
                                  </th>
                                );
                              },

                              td({ children }) {
                                return (
                                  <td className="border-b border-white/10 px-4 py-3 align-top text-gray-300">
                                    {children}
                                  </td>
                                );
                              },
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap wrap-break-word rounded-2xl bg-[#252525] px-5 py-3 text-sm leading-7 text-gray-100">
                          {message.content}
                        </div>
                      )}
                      {message.role === "ai" && (
                        <div className="mt-3 flex items-center gap-3 text-gray-500">
                          <button className="hover:text-white" title="Copy">
                            <Copy size={15} />
                          </button>
                          <button className="hover:text-white" title="Helpful">
                            <ThumbsUp size={15} />
                          </button>
                          <button
                            className="hover:text-white"
                            title="Not helpful"
                          >
                            <ThumbsDown size={15} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Message composer and send controls. */}
          <div className="shrink-0 px-4 pb-5 pt-3 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <form
                onSubmit={handleSubmitMessage}
                className="rounded-2xl border border-white/12 bg-[#1B1B1B] p-3 transition focus-within:border-white/25"
              >
                <textarea
                  value={chatInput}
                  onChange={(event) => setChatInput(event.target.value)}
                  placeholder="Message Zero..."
                  rows={2}
                  className="max-h-40 min-h-13 w-full resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white"
                    >
                      <Paperclip size={19} />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white"
                    >
                      <Settings size={19} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white"
                    >
                      <Mic size={19} />
                    </button>
                    <button
                      type="submit"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition hover:bg-gray-200"
                    >
                      <ArrowUp size={20} />
                    </button>
                  </div>
                </div>
              </form>
              {/* Accuracy reminder shown below the composer. */}
              <p className="mt-3 text-center text-[11px] text-gray-600">
                Zero can make mistakes. Verify important information.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
