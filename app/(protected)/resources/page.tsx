import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const RESOURCES = [
  {
    id: "1",
    title: "Python for Data Science",
    type: "video",
    branch: "AI & DS",
    semester: 4,
    subject: "Python",
    source: "nptel",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Machine Learning Basics",
    type: "video",
    branch: "AI & DS",
    semester: 6,
    subject: "ML",
    source: "youtube",
    rating: 4.7,
  },
  {
    id: "3",
    title: "Statistics for Analytics",
    type: "notes",
    branch: "AI & DS",
    semester: 5,
    subject: "Statistics",
    source: "github",
    rating: 4.5,
  },
  {
    id: "4",
    title: "SQL Queries Practice",
    type: "pyq",
    branch: "AI & DS",
    semester: 4,
    subject: "Database",
    source: "nptel",
    rating: 4.6,
  },
  {
    id: "5",
    title: "Deep Learning Fundamentals",
    type: "book",
    branch: "AI & DS",
    semester: 7,
    subject: "DL",
    source: "nptel",
    rating: 4.9,
  },
];

export default async function ResourcesPage() {
  const { data: { user } } = await supabaseServer.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Filter Resources
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Resource Type
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm">
                  <option>All Types</option>
                  <option>Video</option>
                  <option>Notes</option>
                  <option>PYQ</option>
                  <option>Book</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Subject
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm">
                  <option>All Subjects</option>
                  <option>Python</option>
                  <option>ML</option>
                  <option>Statistics</option>
                  <option>SQL</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Source
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm">
                  <option>All Sources</option>
                  <option>NPTEL</option>
                  <option>YouTube</option>
                  <option>GitHub</option>
                </select>
              </div>

              <Button variant="primary" className="w-full">
                Apply Filters
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text-primary">
              Resource Library
            </h2>
            <span className="text-sm text-text-secondary">
              {RESOURCES.length} resources found
            </span>
          </div>

          <div className="space-y-4">
            {RESOURCES.map((resource) => (
              <Card key={resource.id} className="hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Badge
                        variant={
                          resource.type === "video" ? "default" : resource.type === "notes" ? "success" : resource.type === "pyq" ? "warning" : "danger"
                        }
                      >
                        {resource.type}
                      </Badge>
                      <span className="text-sm text-text-secondary">{resource.source}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-1">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-text-secondary mb-3">
                      {resource.subject} • Semester {resource.semester}
                    </p>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-text-secondary">
                        ★ {resource.rating}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="ml-4">
                    Access
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
