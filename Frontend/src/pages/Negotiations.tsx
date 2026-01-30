import { Link } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { MessageSquare, Clock, ArrowRight } from "lucide-react";

const negotiations = [
  {
    id: 1,
    project: "Smart Contract Development for DeFi Protocol",
    counterparty: "Freelancer #2847",
    lastMessage: "Can we discuss the timeline for phase 2?",
    unread: 2,
    timestamp: "2 hours ago",
    status: "active",
  },
  {
    id: 2,
    project: "Technical Documentation Writing",
    counterparty: "Client #5192",
    lastMessage: "Thanks, I'll review the scope and get back to you.",
    unread: 0,
    timestamp: "1 day ago",
    status: "active",
  },
  {
    id: 3,
    project: "Brand Identity Design",
    counterparty: "Client #8734",
    lastMessage: "The mockups look great. Let's proceed to escrow.",
    unread: 1,
    timestamp: "3 days ago",
    status: "pending-escrow",
  },
];

export default function Negotiations() {
  return (
    <DashboardLayout title="Negotiations" subtitle="Private discussions with clients and freelancers">
      <div className="space-y-6">
        {/* Info Banner */}
        <div className="p-4 rounded-xl bg-private-muted border border-private/20">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-private shrink-0" />
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">All conversations are end-to-end encrypted.</span>
              {" "}Only you and your counterparty can read these messages.
            </p>
          </div>
        </div>

        {/* Negotiation List */}
        <div className="space-y-3">
          {negotiations.map((neg) => (
            <Link
              key={neg.id}
              to={`/chat/${neg.id}`}
              className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:shadow-soft transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <MessageSquare className="h-5 w-5 text-muted-foreground" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium truncate">{neg.project}</h3>
                  {neg.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center shrink-0">
                      {neg.unread}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-1">{neg.counterparty}</p>
                <p className="text-sm text-muted-foreground truncate">{neg.lastMessage}</p>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {neg.timestamp}
                </div>
                <div className="flex items-center gap-2">
                  <PrivacyBadge variant="encrypted" />
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {negotiations.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No active negotiations</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start by expressing interest in a project or inviting a freelancer to chat
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
