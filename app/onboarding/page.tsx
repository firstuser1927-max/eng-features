"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const BRANCHES = [
  { value: "AI & DS", label: "Artificial Intelligence & Data Science" },
  { value: "CE", label: "Computer Engineering" },
  { value: "EC", label: "Electronics & Communication" },
  { value: "ME", label: "Mechanical Engineering" },
  { value: "CE", label: "Civil Engineering" },
];

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

const CAREER_INTERESTS = [
  "Data Scientist",
  "ML Engineer",
  "NLP Engineer",
  "Data Analyst",
  "AI Product Manager",
  "Software Developer",
  "DevOps Engineer",
  "Cybersecurity Analyst",
  "VLSI Engineer",
  "Embedded Systems",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    branch: "",
    semester: 1,
    career_interests: [] as string[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user }, error: authError } = await supabaseBrowser.auth.getUser();

      if (authError || !user) {
        throw new Error("Not authenticated");
      }

      // Create profile in profiles table
      const { error } = await supabaseBrowser.from("profiles").insert({
        id: user.id,
        name: formData.name,
        email: formData.email,
        branch: formData.branch,
        semester: formData.semester,
        career_interests: formData.career_interests,
      });

      if (error) throw error;

      router.push("/dashboard");
    } catch (error) {
      console.error("Error creating profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCareerInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      career_interests: prev.career_interests.includes(interest)
        ? prev.career_interests.filter((i) => i !== interest)
        : [...prev.career_interests, interest],
    }));
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-primary">Welcome to Engineered Futures</h1>
          <p className="mt-2 text-text-secondary">
            Let&apos;s get to know you better to personalize your journey
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    disabled
                  />
                  <p className="mt-1 text-xs text-text-secondary">
                    Your email will be pre-filled from your account
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Your Branch
                  </label>
                  <select
                    required
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    <option value="">Select your branch</option>
                    {BRANCHES.map((branch) => (
                      <option key={branch.value} value={branch.value}>
                        {branch.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Current Semester
                  </label>
                  <select
                    required
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    {SEMESTERS.map((sem) => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </CardContent>
            )}

            {step === 2 && (
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-3">
                    Career Interests (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {CAREER_INTERESTS.map((interest) => (
                      <label
                        key={interest}
                        className={cn(
                          "flex items-center p-3 rounded-lg border cursor-pointer transition-all",
                          formData.career_interests.includes(interest)
                            ? "border-primary bg-primary/5"
                            : "border-slate-200 hover:border-slate-300"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={formData.career_interests.includes(interest)}
                          onChange={() => toggleCareerInterest(interest)}
                          className="h-4 w-4 text-primary rounded focus:ring-primary border-slate-300"
                        />
                        <span className="ml-2 text-sm text-text-primary">{interest}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            )}

            <CardContent className="flex justify-between pt-6">
              {step > 1 ? (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              ) : <div />}
              <Button type="submit" isLoading={loading}>
                {step === 2 ? "Complete Onboarding" : "Next Step"}
              </Button>
            </CardContent>
          </form>
        </Card>
      </div>
    </div>
  );
}
