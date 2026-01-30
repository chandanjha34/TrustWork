import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { 
  ArrowLeft, 
  Send, 
  FileText, 
  Wallet,
  Lock,
  Paperclip
} from "lucide-react";

const messages = [
  {
    id: 1,
    sender: "them",
    content: "Hi, I'm interested in your DeFi project. I have extensive experience with Solidity and smart contract security.",
    timestamp: "2:30 PM",
  },
  {
    id: 2,
    sender: "me",
    content: "Thanks for reaching out. Can you tell me more about your experience with DeFi protocols specifically?",
    timestamp: "2:35 PM",
  },
  {
    id: 3,
    sender: "them",
    content: "I've worked on 3 DeFi projects including a lending protocol and a DEX. All passed security audits. I can provide proofs for these if needed.",
    timestamp: "2:38 PM",
  },
  {
    id: 4,
    sender: "me",
    content: "That sounds promising. Let's discuss the scope in detail. The project involves building smart contracts for a yield aggregator.",
    timestamp: "2:42 PM",
  },
];

export default function PrivateChat() {
  const { chatId } = useParams();
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      setNewMessage("");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2" asChild>
              <Link to="/negotiations">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Smart Contract Development</h1>
              <p className="text-sm text-muted-foreground">With Freelancer #2847</p>
            </div>
          </div>
          <PrivacyBadge variant="encrypted" size="md" />
        </div>

        {/* Privacy Notice */}
        <div className="p-3 rounded-lg bg-private-muted border border-private/20 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Lock className="h-4 w-4 text-private" />
            <span className="text-muted-foreground">
              End-to-end encrypted • Only visible to you and this counterparty
            </span>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 rounded-xl bg-muted/30 border border-border">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] p-4 rounded-2xl ${
                  message.sender === "me"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-card border border-border rounded-bl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <p
                  className={`text-xs mt-2 ${
                    message.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Button variant="outline" size="sm" className="gap-2">
            <FileText className="h-4 w-4" />
            Define Milestones
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Wallet className="h-4 w-4" />
            Create Escrow
          </Button>
        </div>

        {/* Message Input */}
        <div className="flex gap-3">
          <Button variant="outline" size="icon" className="shrink-0">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} className="gap-2">
            <Send className="h-4 w-4" />
            Send
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
