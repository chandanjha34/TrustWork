import { Link, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Shield, 
  MessageSquare,
  Briefcase,
  DollarSign,
  ThumbsUp
} from "lucide-react";

const freelancers = [
  {
    id: 1,
    identifier: "Freelancer #2847",
    completedProjects: "≥ 25",
    earnings: "$50K - $100K",
    domains: ["Blockchain", "Smart Contracts", "Security"],
    disputeFree: true,
    responseTime: "Usually responds within 2 hours",
  },
  {
    id: 2,
    identifier: "Freelancer #9123",
    completedProjects: "≥ 10",
    earnings: "$10K - $25K",
    domains: ["Solidity", "DeFi", "Web3"],
    disputeFree: true,
    responseTime: "Usually responds within 4 hours",
  },
  {
    id: 3,
    identifier: "Freelancer #5672",
    completedProjects: "≥ 50",
    earnings: "$100K - $250K",
    domains: ["Blockchain", "Audit", "Smart Contracts", "Security"],
    disputeFree: false,
    responseTime: "Usually responds within 24 hours",
  },
];

export default function InterestedFreelancers() {
  const { projectId } = useParams();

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
          <h1 className="text-2xl font-semibold mb-2">Interested Freelancers</h1>
          <p className="text-muted-foreground">
            Smart Contract Development for DeFi Protocol
          </p>
        </div>

        {/* Privacy Notice */}
        <div className="p-4 rounded-xl bg-private-muted border border-private/20 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-private mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-medium text-sm">Verified credentials only</p>
              <p className="text-sm text-muted-foreground">
                Freelancer identities remain private. The information shown is verified through 
                zero-knowledge proofs without revealing personal details.
              </p>
            </div>
          </div>
        </div>

        {/* Freelancer List */}
        <div className="space-y-4">
          {freelancers.map((freelancer) => (
            <div
              key={freelancer.id}
              className="p-6 rounded-xl bg-card border border-border animate-fade-in"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-lg font-medium">
                        {freelancer.identifier.split("#")[1].slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-medium">{freelancer.identifier}</h3>
                      <p className="text-sm text-muted-foreground">
                        {freelancer.responseTime}
                      </p>
                    </div>
                  </div>

                  {/* Verified Stats */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <Briefcase className="h-4 w-4" />
                        <span>Projects</span>
                      </div>
                      <p className="font-medium">{freelancer.completedProjects}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <DollarSign className="h-4 w-4" />
                        <span>Total Earned</span>
                      </div>
                      <p className="font-medium">{freelancer.earnings}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>Disputes</span>
                      </div>
                      <p className="font-medium">
                        {freelancer.disputeFree ? (
                          <span className="flex items-center gap-1.5 text-trust">
                            <CheckCircle2 className="h-4 w-4" />
                            None
                          </span>
                        ) : (
                          <span className="text-muted-foreground">Some history</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Domain Tags */}
                  <div className="flex flex-wrap gap-2">
                    {freelancer.domains.map((domain) => (
                      <span
                        key={domain}
                        className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button className="gap-2" asChild>
                    <Link to={`/chat/${freelancer.id}`}>
                      <MessageSquare className="h-4 w-4" />
                      Invite to Chat
                    </Link>
                  </Button>
                  <PrivacyBadge variant="secure" className="justify-center" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {freelancers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No freelancers have expressed interest yet.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
