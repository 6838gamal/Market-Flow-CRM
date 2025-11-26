"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Recycle, FileText, Briefcase, Calendar } from "lucide-react";
import Link from "next/link";

const hrSections = [
  {
    title: "دليل الموظف",
    description: "الوصول إلى سياسات الشركة وإجراءاتها.",
    icon: FileText,
    href: "/collaboration/docs"
  },
  {
    title: "فرص العمل",
    description: "عرض الوظائف الشاغرة الحالية.",
    icon: Briefcase,
    href: "/employees"
  },
  {
    title: "تقويم الإجازات",
    description: "عرض تقويم إجازات الشركة.",
    icon: Calendar,
    href: "/collaboration/calendar"
  },
];

export default function HrSitePage() {
  return (
    <div>
      <PageHeader title="الموقع الالكتروني لقسم الموارد البشرية" icon={Recycle} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hrSections.map((section, index) => (
          <Link href={section.href} key={index}>
            <Card className="hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center gap-4">
                <section.icon className="h-8 w-8 text-primary" />
                <div>
                  <CardTitle>{section.title}</CardTitle>
                  <CardDescription>{section.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
