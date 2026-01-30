import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Lock, Info, ArrowLeft, ArrowRight } from "lucide-react";

const categories = [
  "Development",
  "Design",
  "Writing",
  "Marketing",
  "Consulting",
  "Legal",
  "Finance",
  "Other",
];

const durations = [
  "Less than 1 week",
  "1-2 weeks",
  "2-4 weeks",
  "1-3 months",
  "3+ months",
];

export default function CreateProject() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    overview: "",
    category: "",
    duration: "",
    deadline: "",
    paymentType: "single",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to the backend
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
          <h1 className="text-2xl font-semibold mb-2">Create New Project</h1>
          <p className="text-muted-foreground">
            Post a public intent to find freelancers. Your budget and identity remain private.
          </p>
        </div>

        {/* Privacy Notice */}
        <div className="p-4 rounded-xl bg-private-muted border border-private/20 mb-8">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-private mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-medium text-sm">Budget & identity are kept private</p>
              <p className="text-sm text-muted-foreground">
                Only the project overview and requirements will be visible to freelancers. 
                Your identity and budget remain hidden until you choose to negotiate.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Project Title</Label>
            <Input
              id="title"
              placeholder="e.g., E-commerce Website Development"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <p className="text-xs text-muted-foreground">
              Keep it descriptive but don't include sensitive details
            </p>
          </div>

          {/* Project Overview */}
          <div className="space-y-2">
            <Label htmlFor="overview">Project Overview</Label>
            <Textarea
              id="overview"
              placeholder="Describe the project at a high level. What do you need done? What skills are required?"
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              rows={5}
              required
            />
            <p className="text-xs text-muted-foreground">
              This will be publicly visible. Avoid including sensitive business information.
            </p>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>Category / Domain</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat.toLowerCase()}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Duration & Deadline */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Expected Duration</Label>
              <Select
                value={formData.duration}
                onValueChange={(value) => setFormData({ ...formData, duration: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  {durations.map((dur) => (
                    <SelectItem key={dur} value={dur.toLowerCase().replace(/\s/g, "-")}>
                      {dur}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline (Optional)</Label>
              <Input
                id="deadline"
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
            </div>
          </div>

          {/* Payment Type */}
          <div className="space-y-3">
            <Label>Payment Structure</Label>
            <RadioGroup
              value={formData.paymentType}
              onValueChange={(value) => setFormData({ ...formData, paymentType: value })}
              className="grid sm:grid-cols-2 gap-3"
            >
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  formData.paymentType === "single"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem value="single" />
                <div>
                  <p className="font-medium">Single Payment</p>
                  <p className="text-sm text-muted-foreground">One payment on completion</p>
                </div>
              </label>
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  formData.paymentType === "milestones"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <RadioGroupItem value="milestones" />
                <div>
                  <p className="font-medium">Milestones</p>
                  <p className="text-sm text-muted-foreground">Multiple payments per phase</p>
                </div>
              </label>
            </RadioGroup>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Info className="h-4 w-4" />
              <span>Project can be edited after posting</span>
            </div>
            <Button type="submit" className="gap-2">
              Post Project
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
