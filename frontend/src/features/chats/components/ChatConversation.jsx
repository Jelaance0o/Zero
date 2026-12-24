import { Sparkles } from "lucide-react";
import RevealingMarkdown from "./RevealingMarkdown";

const ChatConversation = ({
  messages,
  isSending,
  conversationEndRef,
}) => (
  <div className="flex-1 overflow-y-auto">
    <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8">
      <div className="flex flex-col gap-8 p-5 sm:p-7">
        {messages.map((message, index) => (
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
            <div className={`max-w-[85%] ${message.role === "user" ? "order-1" : ""}`}>
              {message.role === "ai" && (
                <p className="mb-2 text-sm font-medium text-gray-300">Zero</p>
              )}
              {message.role === "ai" ? (
                <div className="text-sm leading-7 text-gray-300 [&_a]:text-blue-400 [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-white/20 [&_blockquote]:pl-4 [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black/40 [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6">
                  <RevealingMarkdown
                    content={message.content}
                    animate={message.animate}
                  />
                </div>
              ) : (
                <div className="whitespace-pre-wrap wrap-break-word rounded-2xl bg-white/[0.09] px-5 py-3 text-sm leading-7 text-gray-100">
                  {message.content}
                </div>
              )}
            </div>
          </div>
        ))}

        {isSending && (
          <div className="flex items-start gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Sparkles size={18} />
            </div>
            <div
              role="status"
              aria-label="Zero is thinking"
              className="flex items-center gap-1.5 rounded-2xl bg-white/5 px-4 py-3"
            >
              <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={conversationEndRef} />
      </div>
    </div>
  </div>
);

export default ChatConversation;
