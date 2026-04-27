"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";

interface QuickCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: "blue" | "green" | "purple" | "orange";
}

const colorMap = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
};

export default function QuickCard({ title, description, icon, href, color }: QuickCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <a href={href} className="flex items-start space-x-4">
        <div className={cn("p-3 rounded-lg text-white", colorMap[color])}>
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">{title}</h3>
          <p className="text-sm text-text-secondary">{description}</p>
        </div>
      </a>
    </Card>
  );
}
