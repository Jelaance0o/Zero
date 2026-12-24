import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents = {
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
    return <thead className="bg-white/5 text-gray-100">{children}</thead>;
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
};

const RevealingMarkdown = ({ content, animate }) => {
  const [visibleLength, setVisibleLength] = useState(
    animate ? 0 : content.length,
  );

  useEffect(() => {
    if (!animate) return;

    const interval = window.setInterval(() => {
      setVisibleLength((length) => {
        const nextLength = Math.min(length + 2, content.length);
        if (nextLength === content.length) {
          window.clearInterval(interval);
        }
        return nextLength;
      });
    }, 18);

    return () => window.clearInterval(interval);
  }, [animate, content]);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {content.slice(0, visibleLength)}
    </ReactMarkdown>
  );
};

export default RevealingMarkdown;
