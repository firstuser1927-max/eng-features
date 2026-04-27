import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const SUBJECTS = [
  { id: "python", name: "Python Programming", icon: "🐍" },
  { id: "ml", name: "Machine Learning", icon: "🧠" },
  { id: "stats", name: "Statistics", icon: "📊" },
  { id: "sql", name: "SQL / Database", icon: "💾" },
  { id: "web", name: "Web Development", icon: "🌐" },
];

export default async function MockTestPage() {
  const { data: { user } } = await supabaseServer.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <DashboardHeader />

      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Select Subject for Mock Test
            </h2>
            <p className="text-text-secondary">
              Choose a subject to generate AI-powered practice questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SUBJECTS.map((subject) => (
              <button
                key={subject.id}
                className="group p-6 border-2 border-slate-200 rounded-xl hover:border-primary hover:shadow-md transition-all text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{subject.icon}</div>
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {subject.name}
                    </h3>
                    <p className="text-sm text-text-secondary mt-1">
                      10 AI-generated MCQs
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="mt-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            How it works
          </h3>
          <div className="space-y-3 text-sm text-text-secondary">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                1
              </div>
              <p>Choose a subject from the list above</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                2
              </div>
              <p>Claude generates 10 tailored questions for you</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                3
              </div>
              <p>Get instant feedback and skill analysis</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
