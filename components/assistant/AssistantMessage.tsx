import type { AssistantReply } from "@/lib/assistantKnowledge";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: AssistantReply["action"];
}

export default function AssistantMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
          isUser
            ? "bg-teal text-ink"
            : "border border-line bg-panel2/60 text-text/90"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        {message.action && (
          <a
            href={message.action.href}
            target={message.action.href.startsWith("http") ? "_blank" : undefined}
            rel={
              message.action.href.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className="mt-2 inline-flex items-center gap-1 rounded-md border border-teal/40 px-2.5 py-1 font-mono text-[11px] text-teal transition-colors hover:bg-teal/10"
          >
            {message.action.label} →
          </a>
        )}
      </div>
    </div>
  );
}
