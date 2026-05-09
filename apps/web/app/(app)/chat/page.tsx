import { ChatPanel } from "../../../src/components/widgets/ChatPanel";
import { SectionHeader } from "../../../src/components/widgets/SectionHeader";

export default function ChatPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="CipherFlow AI"
        title="Secure treasury co-pilot"
        subtitle="Ask for recommendations using sanitized summaries only."
      />
      <ChatPanel />
    </div>
  );
}
