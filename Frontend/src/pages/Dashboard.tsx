import { Link } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PrivacyBadge } from "@/components/ui/PrivacyBadge";
import {
  Plus,
  ArrowRight,
  FolderOpen,
  Wallet,
  MessageSquare,
  Clock,
  CheckCircle2,
} from "lucide-react";

const activeProjects = [
  {
    id: 1,
    title: "E-commerce Platform Redesign",
    status: "active" as const,
    milestones: { completed: 2, total: 4 },
    nextMilestone: "Payment gateway integration",
    escrowAmount: "2,500 – 5,000",
  },
  {
    id: 2,
    title: "Mobile App Development",
    status: "pending" as const,
    milestones: { completed: 0, total: 6 },
    nextMilestone: "Awaiting escrow acceptance",
    escrowAmount: "10,000 – 15,000",
  },
];

const pendingEscrows = [
  {
    id: 1,
    title: "Brand Identity Design",
    counterparty: "Designer #847",
    amount: "1,500 – 3,000",
    status: "pending" as const,
  },
];

const negotiations = [
  {
    id: 1,
    project: "Smart Contract Audit",
    lastMessage: "Can we discuss the timeline for phase 2?",
    unread: 2,
    timestamp: "2h ago",
  },
  {
    id: 2,
    project: "Technical Writing",
    lastMessage: "I’ll review the scope and follow up shortly.",
    unread: 0,
    timestamp: "1d ago",
  },
];

export default function Dashboard() {
  return (
    <DashboardLayout
      title="Dashboard"
      subtitle="Private overview of your work, funds, and agreements"
    >
      <div className="space-y-10">

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Button
            className="gap-2 bg-black hover:bg-blue-700 text-white shadow-sm"
            asChild
          >
            <Link to="/create-project">
              <Plus className="h-4 w-4" />
              Create Project
            </Link>
          </Button>

          <Button
            variant="outline"
            className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-100"
            asChild
          >
            <Link to="/discover">
              <FolderOpen className="h-4 w-4" />
              Browse Projects
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Projects", value: "3", icon: FolderOpen },
            { label: "Pending Escrows", value: "1", icon: Wallet },
            { label: "Negotiations", value: "2", icon: MessageSquare },
            { label: "Completed", value: "12", icon: CheckCircle2 },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <stat.icon className="h-5 w-5 text-blue-600/70 mb-3" />
              <p className="text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Active Projects */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Active Projects
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <Link to="/projects">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="space-y-3">
            {activeProjects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="block p-5 rounded-xl bg-white border border-slate-200
                           hover:border-blue-300 hover:shadow-sm transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-medium text-slate-900">
                        {project.title}
                      </h3>
                      <StatusBadge status={project.status} />
                    </div>

                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4" />
                        {project.milestones.completed}/{project.milestones.total} milestones
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {project.nextMilestone}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <PrivacyBadge variant="private" />
                    <span className="text-sm font-semibold text-slate-900">
                      ${project.escrowAmount}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pending Escrows */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Pending Escrows
          </h2>

          <div className="space-y-3">
            {pendingEscrows.map((escrow) => (
              <div
                key={escrow.id}
                className="p-5 rounded-xl bg-white border border-slate-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-slate-900">
                      {escrow.title}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Counterparty: {escrow.counterparty}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge status={escrow.status} />
                    <span className="text-sm font-semibold text-emerald-600">
                      ${escrow.amount}
                    </span>
                    <Button
                      size="sm"
                      className="bg-black hover:bg-blue-700 text-white"
                      asChild
                    >
                      <Link to={`/escrow/${escrow.id}`}>Review</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Negotiations */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Negotiations
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <Link to="/negotiations">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="space-y-3">
            {negotiations.map((neg) => (
              <Link
                key={neg.id}
                to={`/chat/${neg.id}`}
                className="flex items-center justify-between p-4 rounded-xl
                           bg-white border border-slate-200
                           hover:border-blue-300 hover:shadow-sm transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-slate-900">
                        {neg.project}
                      </h3>
                      {neg.unread > 0 && (
                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                          {neg.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-1">
                      {neg.lastMessage}
                    </p>
                  </div>
                </div>

                <span className="text-xs text-slate-400">
                  {neg.timestamp}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
