"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ProgressRing from "@/components/dashboard/ProgressRing";
import QuickCard from "@/components/dashboard/QuickCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

// Simple client wrapper for DashboardHeader to handle auth
function DashboardHeaderWrapper() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  if (typeof window !== "undefined") {
    supabaseBrowser.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    supabaseBrowser.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });
  }

  const user = session?.user;

  if (loading) return null;

  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary">
          Welcome back, {user?.user_metadata?.name}
        </p>
      </div>
      <button
        onClick={() => supabaseBrowser.auth.signOut()}
        className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 focus:ring-offset-2"
      >
        Sign out
      </button>
    </header>
  );
}

export default function DashboardPage() {
  // Calculate overall progress (placeholder logic)
  const overallProgress = 45;

  return (
    <div className="space-y-6">
      <DashboardHeaderWrapper />

      {/* Welcome Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-text-primary">Today&apos;s Goal</h2>
              <p className="text-sm text-text-secondary">
                Complete 1 quiz to improve your Python skills
              </p>
            </div>
            <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg">
              <span className="font-semibold">85%</span>
              <span className="text-sm ml-2">to goal</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "85%" }} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col items-center justify-center py-4">
            <h3 className="text-sm font-medium text-text-secondary mb-2">
              Weekly Progress
            </h3>
            <ProgressRing progress={overallProgress} size="lg" />
            <p className="mt-2 text-sm text-text-secondary">
              AI & DS Student
            </p>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickCard
          title="Take a Mock Test"
          description="Practice with AI-generated questions"
          href="/mock-test"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
          color="blue"
        />
        <QuickCard
          title="Explore Careers"
          description="Discover paths for your branch"
          href="/career"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
          color="green"
        />
        <QuickCard
          title="View Resources"
          description="Study materials and notes"
          href="/resources"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
          color="purple"
        />
        <QuickCard
          title="Skill Analysis"
          description="Identify your weak areas"
          href="/resources"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>
          }
          color="orange"
        />
      </div>

      {/* Recent Quiz Results */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">
            Recent Quiz Results
          </h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="font-medium text-text-primary">Python</div>
              <Badge variant="success">85/100</Badge>
            </div>
            <span className="text-sm text-text-secondary">Apr 20, 2026</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="font-medium text-text-primary">Statistics</div>
              <Badge variant="success">90/100</Badge>
            </div>
            <span className="text-sm text-text-secondary">Apr 18, 2026</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
