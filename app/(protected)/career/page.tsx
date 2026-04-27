import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

async function getProfileData(userId: string) {
  const { data: profile, error } = await supabaseServer
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error || !profile) return null;

  return profile;
}

async function getCareerPaths() {
  // Mock data for AI & DS branch careers
  return [
    {
      id: "data-scientist",
      title: "Data Scientist",
      description: "Analyze complex data to drive business decisions",
      required_skills: ["Python", "ML", "Statistics", "SQL"],
      match_percentage: 85,
    },
    {
      id: "ml-engineer",
      title: "ML Engineer",
      description: "Build and deploy machine learning models",
      required_skills: ["PyTorch", "MLOps", "Python", "Docker"],
      match_percentage: 78,
    },
    {
      id: "nlp-engineer",
      title: "NLP Engineer",
      description: "Work with natural language processing systems",
      required_skills: ["Transformers", "Python", "NLP", "BERT"],
      match_percentage: 72,
    },
    {
      id: "data-analyst",
      title: "Data Analyst",
      description: "Interpret data to provide business insights",
      required_skills: ["SQL", "Excel", "Tableau", "Python"],
      match_percentage: 90,
    },
    {
      id: "ai-product-manager",
      title: "AI Product Manager",
      description: "Manage AI product development lifecycle",
      required_skills: ["Product thinking", "ML basics", "Agile"],
      match_percentage: 65,
    },
  ];
}

export default async function CareerPage() {
  const { data: { user } } = await supabaseServer.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await getProfileData(user.id);
  const careers = await getCareerPaths();

  if (!profile) {
    redirect("/onboarding");
  }

  return (
    <div className="space-y-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Your Profile
            </h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-text-secondary">Branch</span>
                <p className="font-medium text-text-primary">{profile.branch}</p>
              </div>
              <div>
                <span className="text-sm text-text-secondary">Semester</span>
                <p className="font-medium text-text-primary">{profile.semester}</p>
              </div>
              <div>
                <span className="text-sm text-text-secondary">Career Interests</span>
                <div className="flex flex-wrap gap-1 mt-2">
                  {profile.career_interests.map((interest: string) => (
                    <Badge key={interest} variant="default">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Career Recommendations
          </h2>

          <div className="space-y-4">
            {careers.map((career) => (
              <Card key={career.id}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      {career.title}
                    </h3>
                    <p className="text-sm text-text-secondary">{career.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">
                      {career.match_percentage}% Match
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${career.match_percentage}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {career.required_skills.map((skill) => (
                      <Badge key={skill} variant="default">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  View Path & Resources
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
