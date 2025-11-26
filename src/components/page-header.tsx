import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type PageHeaderProps = {
  title: string;
  icon: LucideIcon;
  className?: string;
};

export function PageHeader({ title, icon: Icon, className }: PageHeaderProps) {
  return (
    <div className={cn("mb-6 flex items-center gap-3", className)}>
      <Icon className="h-8 w-8 text-primary" />
      <h1 className="font-headline text-3xl font-semibold tracking-tight">
        {title}
      </h1>
    </div>
  );
}
