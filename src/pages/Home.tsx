import { Link, Navigate } from "react-router-dom";
import {
    Zap,
    Target,
    Calendar,
    ArrowRight,
    Sparkles,
    Clock,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Plans",
    description:
        "Get a training program tailored to your goals, experience, and schedule.",
  },
  {
    icon: Target,
    title: "Goal-Oriented",
    description:
      "Whether you want to build muscle, lose fat, or get stronger — we optimize for your goal.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description:
      "Plans that fit your lifestyle. Train 2 days or 6 — we adapt to you.",
  },
  {
    icon: Clock,
    title: "Time-Efficient",
    description:
      "Every workout is designed to maximize results in your available time.",
  },
];

export default function Home() {
    const { user, isLoading } = useAuth();

  // Redirect authenticated users to profile
    if (!isLoading && user) {
        return <Navigate to="/profile" replace />;
    }
return (
    <div className="min-h-screen">
      {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background gradient animation */}
            <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-30" />

            <div className="relative max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8 hover:border-accent/50 transition-colors">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm text-muted font-medium">
                AI-powered training plans
                </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                Your Perfect
                <br />
                <span className="text-accent bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">Gym Plan</span> in
                <br />
                Seconds
            </h1>

            <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                Stop guessing. Get a personalized training program built by AI,
                tailored to your goals, experience, and schedule.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/onboarding">
                <Button size="lg" className="gap-2 w-full sm:w-auto">
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                </Button>
                </Link>
                <Link to="/auth/sign-in">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Sign In
                </Button>
                </Link>
            </div>
            </div>
        </section>

      {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent" />
            <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Why GymAI?</h2>
                <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                We combine fitness expertise with AI to create programs that
                actually work for you.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                <Card
                    key={feature.title}
                    variant="bordered"
                    className="group hover:border-accent/50 hover:bg-card/90 transition-all duration-300 flex flex-col"
                >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">
                    {feature.description}
                    </p>
                </Card>
                ))}
            </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="relative max-w-4xl mx-auto">
                <Card variant="bordered" className="text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Training?</h2>
                    <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
                        Get started with GymAI today and experience personalized, AI-powered training.
                    </p>
                    <Link to="/onboarding">
                        <Button size="lg" className="gap-2">
                            Start Your Free Plan
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </Link>
                </Card>
            </div>
        </section>
        </div>
    );
}