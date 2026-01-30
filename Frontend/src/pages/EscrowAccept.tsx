import { Link, useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Shield, 
  Wallet,
  Calendar,
  FileText
} from "lucide-react";

const escrowDetails = {
  projectTitle: "Smart Contract Development for DeFi Protocol",
  client: "Client #4821",
  milestones: [
    { title: "Smart Contract Architecture", amount: 2000, description: "Design and document the contract architecture" },
    { title: "Core Contract Development", amount: 4000, description: "Implement main smart contract functionality" },
    { title: "Testing & Audit Prep", amount: 1500, description: "Comprehensive testing and audit preparation" },
    { title: "Deployment & Documentation", amount: 1000, description: "Mainnet deployment and technical documentation" },
  ],
  totalAmount: 8500,
  deadline: "Feb 28, 2024",
};

export default function EscrowAccept() {
  const { escrowId } = useParams();
  const navigate = useNavigate();

  const handleAccept = () => {
    navigate(`/project/${escrowId}`);
  };

  const handleDecline = () => {
    navigate("/dashboard");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="gap-2 mb-4" asChild>
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold mb-2">Review Escrow Terms</h1>
          <p className="text-muted-foreground">
            Review and accept the escrow terms to begin working on this project.
          </p>
        </div>

        {/* Status Banner */}
        <div className="p-4 rounded-xl bg-trust-muted border border-trust/20 mb-8">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-trust" />
            <div className="flex-1">
              <p className="font-medium text-sm">Funds secured</p>
              <p className="text-sm text-muted-foreground">
                Client has locked ${escrowDetails.totalAmount.toLocaleString()} in non-custodial escrow
              </p>
            </div>
            <StatusBadge status="locked" />
          </div>
        </div>

        {/* Project Info */}
        <div className="p-5 rounded-xl bg-card border border-border mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-medium">{escrowDetails.projectTitle}</h3>
              <p className="text-sm text-muted-foreground">With {escrowDetails.client}</p>
            </div>
            <PrivacyBadge variant="private" />
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              Due: {escrowDetails.deadline}
            </span>
            <span className="flex items-center gap-1.5">
              <Wallet className="h-4 w-4" />
              ${escrowDetails.totalAmount.toLocaleString()} total
            </span>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-4 mb-8">
          <h3 className="font-medium flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Payment Milestones
          </h3>
          
          <div className="space-y-3">
            {escrowDetails.milestones.map((milestone, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-muted/50 border border-border"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </span>
                      <h4 className="font-medium">{milestone.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground pl-8">
                      {milestone.description}
                    </p>
                  </div>
                  <span className="font-medium">${milestone.amount.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border">
            <span className="font-medium">Total Escrow Amount</span>
            <span className="text-lg font-semibold">${escrowDetails.totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
          <Button 
            variant="outline" 
            className="gap-2 flex-1" 
            onClick={handleDecline}
          >
            <XCircle className="h-4 w-4" />
            Decline
          </Button>
          <Button 
            className="gap-2 flex-1" 
            onClick={handleAccept}
          >
            <CheckCircle2 className="h-4 w-4" />
            Accept Terms & Begin Work
          </Button>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          By accepting, you agree to complete the milestones as described. 
          Funds will be released upon approval.
        </p>
      </div>
    </DashboardLayout>
  );
}
