import { Link } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { 
  Shield, 
  Eye, 
  Copy, 
  CheckCircle2, 
  Briefcase, 
  DollarSign,
  Tag,
  FileKey
} from "lucide-react";

const reputationData = {
  totalContracts: 47,
  totalValue: "$150K - $250K",
  domains: ["Blockchain", "Smart Contracts", "DeFi", "Security", "Web3"],
  disputeFree: true,
  completionRate: "100%",
};

const proofTypes = [
  {
    id: 1,
    title: "Project Completion Proof",
    description: "Prove you've completed ≥ X projects without revealing exact count",
    available: true,
  },
  {
    id: 2,
    title: "Earnings Range Proof",
    description: "Prove your earnings fall within a range without revealing exact amount",
    available: true,
  },
  {
    id: 3,
    title: "Domain Experience Proof",
    description: "Prove experience in specific domains",
    available: true,
  },
  {
    id: 4,
    title: "Dispute-Free Proof",
    description: "Prove you have no disputes or resolved disputes in your favor",
    available: true,
  },
];

export default function Reputation() {
  return (
    <DashboardLayout title="Reputation & Proofs" subtitle="Generate verifiable proofs of your work history">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Privacy Notice */}
        <div className="p-4 rounded-xl bg-private-muted border border-private/20">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-private mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-medium text-sm">Your full history is never public</p>
              <p className="text-sm text-muted-foreground">
                Generate selective proofs to share with clients. You control exactly what information 
                is revealed through zero-knowledge proofs.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <section>
          <h2 className="section-title">Your Private Stats</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <Briefcase className="h-5 w-5" />
                <span className="text-sm">Completed Contracts</span>
              </div>
              <p className="text-2xl font-semibold">{reputationData.totalContracts}</p>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <DollarSign className="h-5 w-5" />
                <span className="text-sm">Total Value Settled</span>
              </div>
              <p className="text-2xl font-semibold">{reputationData.totalValue}</p>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-sm">Completion Rate</span>
              </div>
              <p className="text-2xl font-semibold">{reputationData.completionRate}</p>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <Shield className="h-5 w-5" />
                <span className="text-sm">Disputes</span>
              </div>
              <p className="text-2xl font-semibold text-trust flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                None
              </p>
            </div>
          </div>
        </section>

        {/* Domain Experience */}
        <section>
          <h2 className="section-title flex items-center gap-2">
            <Tag className="h-5 w-5" />
            Domain Experience
          </h2>
          <div className="flex flex-wrap gap-2">
            {reputationData.domains.map((domain) => (
              <span
                key={domain}
                className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-medium"
              >
                {domain}
              </span>
            ))}
          </div>
        </section>

        {/* Generate Proofs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0 flex items-center gap-2">
              <FileKey className="h-5 w-5" />
              Generate Proofs
            </h2>
          </div>
          
          <div className="space-y-3">
            {proofTypes.map((proof) => (
              <div
                key={proof.id}
                className="p-5 rounded-xl bg-card border border-border hover:shadow-soft transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-medium">{proof.title}</h3>
                    <p className="text-sm text-muted-foreground">{proof.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      Preview
                    </Button>
                    <Button size="sm" className="gap-2">
                      <Copy className="h-4 w-4" />
                      Generate
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Proofs */}
        <section>
          <h2 className="section-title">Recently Generated Proofs</h2>
          <div className="p-6 rounded-xl bg-muted/30 border border-border text-center">
            <p className="text-muted-foreground">No proofs generated yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Generate proofs above to share with clients
            </p>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
