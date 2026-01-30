import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FolderOpen, 
  MessageSquare, 
  Shield, 
  FileText, 
  Settings,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "./Header";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

const sidebarLinks = [
  // { path: "/dashboard", label: "   ", icon: LayoutDashboard },
  // { path: "/discover", label: "Find Work", icon: FolderOpen },
  // { path: "/negotiations", label: "Negotiations", icon: MessageSquare },
  // { path: "/reputation", label: "Reputation", icon: Shield },
  // { path: "/disputes", label: "Disputes", icon: FileText },
];

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        {/* Sidebar */}
        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-4rem)]">
          {(title || subtitle) && (
            <div className="border-b border-border bg-card/50 px-6 py-6">
              {title && <h1 className="text-2xl font-semibold">{title}</h1>}
              {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
            </div>
          )}
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
