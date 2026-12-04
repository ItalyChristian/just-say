import { ChatPanel } from "../ChatPanel/ChatPanel";
import { ChatPanelEmptyState } from "./ChatPanelEmptyState";
import { ChatAreaProps } from "./types";

export function ChatArea({
  selectedTicket,
  users,
  typingLabel,
  onBackToQueue,
}: ChatAreaProps) {
  if (!selectedTicket) {
    return <ChatPanelEmptyState />;
  }

  return (
    <ChatPanel
      ticket={selectedTicket}
      users={users}
      typingLabel={typingLabel}
      onBackToQueue={onBackToQueue}
    />
  );
}
