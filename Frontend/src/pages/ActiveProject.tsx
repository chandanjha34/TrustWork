import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle, 
  Upload, 
  MessageSquare,
  Clock,
  FileText,
  AlertTriangle,
  Wallet
} from "lucide-react";

const projectData = {
  title: "Smart Contract Development for DeFi Protocol",
  counterparty: "Freelancer #2847",
  status: "active" as const,
  milestones: [
    { id: 1, title: "Smart Contract Architecture", amount: 2000, status: "completed", completedAt: "Jan 15, 2024" },
    { id: 2, title: "Core Contract Development", amount: 4000, status: "in-progress" },
    { id: 3, title: "Testing & Audit Prep", amount: 1500, status: "pending" },
    { id: 4, title: "Deployment & Documentation", amount: 1000, status: "pending" },
  ],
  updates: [
    { date: "Jan 18, 2024", message: "Started work on core lending pool contract", type: "update" },
    { date: "Jan 15, 2024", message: "Milestone 1 completed and approved", type: "milestone" },
    { date: "Jan 10, 2024", message: "Project started", type: "start" },
  ],
};

export default function ActiveProject() {
  const { projectId } = useParams();
  const [proofHash, setProofHash] = useState("");

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-trust" />;
      case "in-progress":
        return <Clock className="h-5 w-5 text-pending" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="gap-2 mb-4" asChild>
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-semibold">{projectData.title}</h1>
                <StatusBadge status={projectData.status} />
              </div>
              <p className="text-muted-foreground">With {projectData.counterparty}</p>
            </div>
            <PrivacyBadge variant="secure" size="md" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Milestones */}
            <section className="p-6 rounded-xl bg-card border border-border">
              <h2 className="font-semibold mb-4">Milestones</h2>
              <div className="space-y-4">
                {projectData.milestones.map((milestone, index) => (
                  <div
                    key={milestone.id}
                    className={`p-4 rounded-xl border ${
                      milestone.status === "in-progress"
                        ? "bg-pending-muted/30 border-pending/30"
                        : milestone.status === "completed"
                        ? "bg-trust-muted/30 border-trust/30"
                        : "bg-muted/30 border-border"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {getMilestoneIcon(milestone.status)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium">{milestone.title}</h3>
                          <span className="font-medium">${milestone.amount.toLocaleString()}</span>
                        </div>
                        {milestone.status === "completed" && (
                          <p className="text-sm text-muted-foreground">
                            Completed on {milestone.completedAt}
                          </p>
                        )}
                        {milestone.status === "in-progress" && (
                          <div className="flex items-center gap-2 mt-3">
                            <Button size="sm" className="gap-2">
                              <CheckCircle2 className="h-4 w-4" />
                              Approve Milestone
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Proof Submission */}
            <section className="p-6 rounded-xl bg-card border border-border">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Submit Proof / File Hash
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Submit file hashes as proof of work. Files are not hosted on the platform.
              </p>
              <div className="flex gap-3">
                <Input
                  placeholder="Enter file hash or proof identifier..."
                  value={proofHash}
                  onChange={(e) => setProofHash(e.target.value)}
                  className="flex-1"
                />
                <Button className="gap-2">
                  <Upload className="h-4 w-4" />
                  Submit
                </Button>
              </div>
            </section>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="gap-2" asChild>
                <Link to="/chat/1">
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Link>
              </Button>
              <Button className="gap-2">
                <Wallet className="h-4 w-4" />
                Release Payment
              </Button>
              <Button variant="ghost" className="gap-2 text-muted-foreground" asChild>
                <Link to="/dispute/1">
                  <AlertTriangle className="h-4 w-4" />
                  Open Dispute
                </Link>
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Updates */}
            <section className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-medium mb-4">Status Updates</h3>
              <div className="space-y-4">
                {projectData.updates.map((update, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="mt-1.5">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          update.type === "milestone"
                            ? "bg-trust"
                            : update.type === "start"
                            ? "bg-primary"
                            : "bg-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm">{update.message}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {update.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Escrow Summary */}
            <section className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-medium mb-4">Escrow Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-medium">$8,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Released</span>
                  <span className="font-medium text-trust">$2,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Locked</span>
                  <span className="font-medium">$6,500</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
