import { ArrowUp } from "lucide-react";

const MessageComposer = ({
  input,
  isSending,
  onChange,
  onSubmit,
}) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div className="shrink-0 px-4 pb-5 pt-3 sm:px-6">
      <form
        onSubmit={onSubmit}
        className="mx-auto max-w-3xl rounded-2xl border border-white/[0.12] bg-black/35 p-3 shadow-2xl shadow-black/20 backdrop-blur-xl"
      >
        <textarea
          value={input}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Zero..."
          rows={2}
          className="chat-composer-input max-h-40 min-h-13 w-full resize-none bg-transparent px-2 py-2 text-sm text-white placeholder:text-gray-400"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            aria-label="Send message"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessageComposer;
