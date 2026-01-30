import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  Shield, 
  Wallet,
  Plus,
  Trash2
} from "lucide-react";

interface Milestone {
  id: number;
  title: string;
  amount: string;
  description: string;
}

export default function CreateEscrow() {
  const navigate = useNavigate();
  const [paymentType, setPaymentType] = useState("single");
  const [totalAmount, setTotalAmount] = useState("");
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: 1, title: "", amount: "", description: "" },
  ]);

  const addMilestone = () => {
    setMilestones([
      ...milestones,
      { id: Date.now(), title: "", amount: "", description: "" },
    ]);
  };

  const removeMilestone = (id: number) => {
    if (milestones.length > 1) {
      setMilestones(milestones.filter((m) => m.id !== id));
    }
  };

  const updateMilestone = (id: number, field: keyof Milestone, value: string) => {
    setMilestones(
      milestones.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="gap-2 mb-4" asChild>
            <Link to="/chat/1">
              <ArrowLeft className="h-4 w-4" />
              Back to Chat
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold mb-2">Create Escrow</h1>
          <p className="text-muted-foreground">
            Lock funds in non-custodial escrow for your agreed terms.
          </p>
        </div>

        {/* Privacy Notice */}
        <div className="p-4 rounded-xl bg-trust-muted border border-trust/20 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-trust mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-medium text-sm">Non-custodial escrow</p>
              <p className="text-sm text-muted-foreground">
                Funds are locked in a smart contract, not held by the platform. 
                Amounts and identities remain private to both parties only.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Summary */}
          <div className="p-4 rounded-xl bg-card border border-border">
            <h3 className="font-medium mb-2">Project</h3>
            <p className="text-muted-foreground">Smart Contract Development for DeFi Protocol</p>
            <p className="text-sm text-muted-foreground mt-1">With Freelancer #2847</p>
          </div>

          {/* Payment Type */}
          <div className="space-y-3">
            <Label>Payment Structure</Label>
            <RadioGroup
              value={paymentType}
              onValueChange={setPaymentType}
              className="grid sm:grid-cols-2 gap-3"
            >
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  paymentType === "single"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem value="single" />
                <div>
                  <p className="font-medium">Single Payment</p>
                  <p className="text-sm text-muted-foreground">Release on completion</p>
                </div>
              </label>
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  paymentType === "milestones"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem value="milestones" />
                <div>
                  <p className="font-medium">Milestones</p>
                  <p className="text-sm text-muted-foreground">Release per phase</p>
                </div>
              </label>
            </RadioGroup>
          </div>

          {paymentType === "single" ? (
            <div className="space-y-2">
              <Label htmlFor="amount">Total Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  id="amount"
                  type="number"
                  placeholder="5,000"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  className="pl-8"
                  required
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Milestones</Label>
                <Button type="button" variant="outline" size="sm" onClick={addMilestone} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Milestone
                </Button>
              </div>
              
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className="p-4 rounded-xl bg-muted/50 border border-border space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Milestone {index + 1}</span>
                    {milestones.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMilestone(milestone.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input
                        placeholder="e.g., Phase 1 Complete"
                        value={milestone.title}
                        onChange={(e) => updateMilestone(milestone.id, "title", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          placeholder="1,500"
                          value={milestone.amount}
                          onChange={(e) => updateMilestone(milestone.id, "amount", e.target.value)}
                          className="pl-8"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="What needs to be completed for this milestone?"
                      value={milestone.description}
                      onChange={(e) => updateMilestone(milestone.id, "description", e.target.value)}
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Submit */}
          <div className="pt-6 border-t border-border space-y-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" />
              <span>Funds will be locked until milestones are approved or released</span>
            </div>
            
            <div className="flex items-center gap-3">
              <Button type="submit" className="gap-2 flex-1">
                <Wallet className="h-4 w-4" />
                Create & Send Escrow Invite
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex justify-center">
              <PrivacyBadge variant="secure" />
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
