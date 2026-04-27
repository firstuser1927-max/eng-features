import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import { Sidebar, MobileNav } from "@/components/navigation";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: { user } } = await supabaseServer.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Check if profile exists
  const { data: profile } = await supabaseServer
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .single();

  // Redirect to onboarding if profile doesn't exist
  if (!profile) {
    redirect("/onboarding");
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
