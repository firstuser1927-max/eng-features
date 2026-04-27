"use client";

import { useSupabase } from "@/app/providers/supabase-provider";
import { Button } from "@/components/ui/Button";

export default function DashboardHeader() {
  const { supabase, session } = useSupabase();
  const user = session?.user;

  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary">
          Welcome back, {user?.user_metadata?.name}
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => supabase.auth.signOut()}
      >
        Sign out
      </Button>
    </header>
  );
}
