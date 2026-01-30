import { useState } from "react";
import { Link } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Calendar, Clock, Layers, Hand, EyeOff } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Smart Contract Development for DeFi Protocol",
    overview: "Looking for an experienced Solidity developer to build and audit smart contracts for a decentralized finance application. Must have experience with security best practices.",
    category: "Development",
    domain: ["Blockchain", "Solidity", "DeFi"],
    deadline: "Feb 15, 2024",
    duration: "2-4 weeks",
    paymentType: "Milestones",
  },
  {
    id: 2,
    title: "Brand Identity & Visual Design System",
    overview: "Need a comprehensive brand identity including logo, color palette, typography, and design system documentation. Looking for a designer with fintech experience.",
    category: "Design",
    domain: ["Branding", "UI/UX", "Fintech"],
    deadline: "Mar 1, 2024",
    duration: "1-2 weeks",
    paymentType: "Single",
  },
  {
    id: 3,
    title: "Technical Documentation Writer",
    overview: "Seeking a technical writer to create developer documentation, API guides, and tutorials. Must be able to explain complex concepts clearly.",
    category: "Writing",
    domain: ["Technical Writing", "Documentation", "API"],
    deadline: "Flexible",
    duration: "1-3 months",
    paymentType: "Milestones",
  },
  {
    id: 4,
    title: "Security Audit & Penetration Testing",
    overview: "Require comprehensive security audit of web application including penetration testing, vulnerability assessment, and detailed report.",
    category: "Consulting",
    domain: ["Security", "Audit", "Web"],
    deadline: "Jan 30, 2024",
    duration: "1-2 weeks",
    paymentType: "Single",
  },
  {
    id: 5,
    title: "Mobile App UI/UX Design",
    overview: "Looking for a mobile app designer to create intuitive user interfaces for iOS and Android. Experience with privacy-focused apps is a plus.",
    category: "Design",
    domain: ["Mobile", "UI/UX", "iOS", "Android"],
    deadline: "Feb 28, 2024",
    duration: "2-4 weeks",
    paymentType: "Milestones",
  },
];

const categories = ["All", "Development", "Design", "Writing", "Marketing", "Consulting"];

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.overview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = 
      selectedCategory === "All" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout title="Discover Projects" subtitle="Browse available projects and express your interest">
      <div className="space-y-6">
        {/* Privacy Notice */}
        <div className="p-4 rounded-xl bg-muted/50 border border-border">
          <div className="flex items-center gap-3">
            <EyeOff className="h-5 w-5 text-muted-foreground shrink-0" />
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Client identities and budgets are hidden.</span>
              {" "}Express interest to begin private negotiations.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Project List */}
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-soft transition-shadow animate-fade-in"
            >
              <div className="space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-medium">{project.title}</h3>
                      <PrivacyBadge variant="hidden" />
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.overview}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.domain.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex lg:flex-col items-center lg:items-end gap-4">
                    <Button className="gap-2" asChild>
                      <Link to={`/interest/${project.id}`}>
                        <Hand className="h-4 w-4" />
                        Express Interest
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {project.deadline}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {project.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-4 w-4" />
                    {project.paymentType} Payment
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
