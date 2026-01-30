import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { 
  ArrowLeft, 
  Upload, 
  Clock, 
  FileText,
  Shield,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const disputeData = {
  projectTitle: "Smart Contract Development for DeFi Protocol",
  status: "in-review",
  filedDate: "Jan 20, 2024",
  counterparty: "Client #4821",
  timeline: [
    { date: "Jan 20, 2024", event: "Dispute opened", description: "Freelancer submitted dispute regarding milestone 2 payment" },
    { date: "Jan 21, 2024", event: "Client responded", description: "Client submitted evidence and response" },
    { date: "Jan 22, 2024", event: "Under review", description: "Arbitrator assigned and reviewing evidence" },
  ],
};

export default function Dispute() {
  const { disputeId } = useParams();
  const [evidence, setEvidence] = useState("");
  const [fileHash, setFileHash] = useState("");

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="gap-2 mb-4" asChild>
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold mb-2">Dispute Resolution</h1>
          <p className="text-muted-foreground">
            {disputeData.projectTitle}
          </p>
        </div>

        {/* Status */}
        <div className="p-4 rounded-xl bg-pending-muted border border-pending/20 mb-8">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-pending" />
            <div className="flex-1">
              <p className="font-medium text-sm">Under Arbitrator Review</p>
              <p className="text-sm text-muted-foreground">
                An arbitrator is reviewing the submitted evidence from both parties.
              </p>
            </div>
            <PrivacyBadge variant="private" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Evidence Submission */}
            <section className="p-6 rounded-xl bg-card border border-border">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Submit Evidence
              </h2>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="evidence">Your Statement</Label>
                  <Textarea
                    id="evidence"
                    placeholder="Describe your position clearly and factually. Avoid emotional language."
                    value={evidence}
                    onChange={(e) => setEvidence(e.target.value)}
                    rows={5}
                  />
                  <p className="text-xs text-muted-foreground">
                    Be specific about dates, deliverables, and communications.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hash">File Hash / Proof</Label>
                  <div className="flex gap-3">
                    <Input
                      id="hash"
                      placeholder="Enter file hash as evidence..."
                      value={fileHash}
                      onChange={(e) => setFileHash(e.target.value)}
                      className="flex-1"
                    />
                    <Button variant="outline" className="gap-2">
                      <Upload className="h-4 w-4" />
                      Add
                    </Button>
                  </div>
                </div>

                <Button className="w-full">Submit Evidence</Button>
              </div>
            </section>

            {/* Guidelines */}
            <section className="p-5 rounded-xl bg-muted/30 border border-border">
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Dispute Guidelines
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-trust" />
                  <span>Provide factual, verifiable evidence</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-trust" />
                  <span>Reference specific milestones and agreements</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-trust" />
                  <span>Include file hashes for any work submitted</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                  <span>Avoid personal attacks or inflammatory language</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar - Timeline */}
          <div className="space-y-6">
            <section className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-medium mb-4">Timeline</h3>
              <div className="space-y-4">
                {disputeData.timeline.map((item, index) => (
                  <div key={index} className="relative pl-6">
                    <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-border" />
                    {index < disputeData.timeline.length - 1 && (
                      <div className="absolute left-1.5 top-4 w-px h-full bg-border -translate-x-1/2" />
                    )}
                    <div>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                      <p className="font-medium text-sm mt-0.5">{item.event}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-medium mb-3">Dispute Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Filed</span>
                  <span>{disputeData.filedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Counterparty</span>
                  <span>{disputeData.counterparty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="capitalize">{disputeData.status.replace("-", " ")}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
