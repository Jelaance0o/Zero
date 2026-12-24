import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useChat } from "../hooks/useChat";
import WelcomeScreen from "../components/WelcomeScreen";
import ChatSidebar from "../components/ChatSidebar";
import ChatHeader from "../components/ChatHeader";
import ChatConversation from "../components/ChatConversation";
import MessageComposer from "../components/MessageComposer";
import SpaceBackground from "../components/SpaceBackground";
import { setCurrentChatId } from "../chat.slice";

const Dashboard = () => {
  const chat = useChat();
  const dispatch = useDispatch();
  const [chatInput, setChatInput] = useState("");
  const [chatSearch, setChatSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const conversationEndRef = useRef(null);

  const chats = useSelector((state) => state.chat.chats);
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const isSending = useSelector((state) => state.chat.isSending);
  const error = useSelector((state) => state.chat.error);
  const initializeSocketConnection = chat.initializeSocketConnection;
  const handleGetChats = chat.handleGetChats;

  const currentMessages = chats?.[currentChatId]?.message ?? [];
  const filteredChats = Object.values(chats ?? {}).filter((item) =>
    item.title?.toLowerCase().includes(chatSearch.trim().toLowerCase()),
  );

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages.length, isSending]);

  useEffect(() => {
    const socket = initializeSocketConnection();
    handleGetChats();

    return () => {
      socket?.disconnect();
    };
  }, [handleGetChats, initializeSocketConnection]);

  const handleSubmitMessage = async (event) => {
    event.preventDefault();

    const trimmedMessage = chatInput.trim();
    if (!trimmedMessage) return;

    setChatInput("");

    try {
      await chat.handleSendMessage({
        message: trimmedMessage,
        chatId: currentChatId,
      });
    } catch {
      setChatInput(trimmedMessage);
    }
  };

  const handleNewChat = () => {
    setChatInput("");
    dispatch(setCurrentChatId(null));
  };

  const handleDeleteChat = (chatId) => {
    chat.handleDeleteChat(chatId);
  };

  return (
    <div className="relative isolate flex h-dvh overflow-hidden bg-[#050507] text-white">
      <SpaceBackground />
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close chat panel"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      <ChatSidebar
        chats={filteredChats}
        currentChatId={currentChatId}
        isOpen={isSidebarOpen}
        search={chatSearch}
        onClose={() => setIsSidebarOpen(false)}
        onDelete={handleDeleteChat}
        onNewChat={handleNewChat}
        onOpenChat={chat.handleOpenChat}
        onSearch={setChatSearch}
      />

      <main className="relative z-10 flex min-w-0 flex-1 flex-col bg-black/10">
        <ChatHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
        />

        <section className="relative flex min-h-0 flex-1 flex-col">
          {error && (
            <p
              role="alert"
              className="mx-auto mt-4 w-full max-w-3xl rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200"
            >
              {error}
            </p>
          )}

          {currentChatId === null ? (
            <WelcomeScreen />
          ) : (
            <ChatConversation
              messages={currentMessages}
              isSending={isSending}
              conversationEndRef={conversationEndRef}
            />
          )}

          <MessageComposer
            input={chatInput}
            isSending={isSending}
            onChange={setChatInput}
            onSubmit={handleSubmitMessage}
          />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
