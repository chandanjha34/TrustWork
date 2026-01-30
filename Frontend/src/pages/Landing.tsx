import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Shield, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2,
  Wallet,
  FileCheck,
  Users
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-private-muted text-private text-sm font-medium">
              <Lock className="h-4 w-4" />
              Privacy-First Freelance Platform
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Private escrow & reputation for freelancers and clients
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Work together without exposing your identity, budget, or earnings. 
              Non-custodial escrow ensures trust without intermediaries.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="gap-2 text-base px-8" asChild>
                <Link to="/create-project">
                  Post a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-base px-8" asChild>
                <Link to="/discover">
                  Find Work
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16">
            {/* For Clients */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                  For Clients
                </div>
                <h2 className="text-3xl font-semibold">Hire privately, pay securely</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Keep your budget, identity, and business relationships confidential. 
                  Only reveal what you choose.
                </p>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Budget stays private — no public bidding wars",
                  "Identity hidden until you choose to reveal",
                  "Non-custodial escrow — you control your funds",
                  "Verifiable freelancer credentials without exposure"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-trust mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Freelancers */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                  For Freelancers
                </div>
                <h2 className="text-3xl font-semibold">Protect your earnings and reputation</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Build a verifiable track record without exposing your client list, 
                  exact earnings, or personal details.
                </p>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Private reputation — prove skills without exposure",
                  "Earnings protected — share ranges, not exact amounts",
                  "Payment guaranteed — escrow locks funds before work",
                  "Selective proofs — reveal only what's needed"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-trust mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-semibold mb-4">How it works</h2>
            <p className="text-muted-foreground">
              A simple, private workflow from discovery to payment
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: FileCheck,
                title: "Post Intent",
                description: "Share what you need without revealing budget or identity"
              },
              {
                icon: Users,
                title: "Private Match",
                description: "Review interested freelancers through verifiable proofs"
              },
              {
                icon: Lock,
                title: "Negotiate Privately",
                description: "Discuss scope and terms in encrypted conversations"
              },
              {
                icon: Wallet,
                title: "Secure Payment",
                description: "Non-custodial escrow releases funds on completion"
              }
            ].map((step, i) => (
              <div 
                key={i} 
                className="relative p-6 rounded-xl bg-card border border-border hover:shadow-soft transition-shadow animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                  {i + 1}
                </div>
                <step.icon className="h-8 w-8 text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-trust-muted">
              <Shield className="h-8 w-8 text-trust" />
            </div>
            <h2 className="text-3xl font-semibold">Built on trust, not exposure</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unlike traditional platforms, TrustWork doesn't require you to build a public profile, 
              compete in visible bidding wars, or expose your financial history. 
              Trust is established through cryptographic proofs, not social signals.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
                <EyeOff className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">No public profiles</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Non-custodial escrow</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border">
                <Shield className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Verifiable proofs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-3xl font-semibold">Ready to work privately?</h2>
            <p className="text-muted-foreground">
              Connect your wallet to get started. No email, no personal details required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link to="/create-project">
                  Post a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/discover">Browse Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
