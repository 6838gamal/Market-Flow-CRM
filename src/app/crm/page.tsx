import { PageHeader } from "@/components/page-header";
import { Contact } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Briefcase, Target, Users } from "lucide-react";

const crmSections = [
    {
        title: "العملاء المحتملون",
        description: "إدارة وتتبع العملاء المحتملين الجدد.",
        icon: Users,
        href: "/leads",
        cta: "عرض العملاء المحتملين",
    },
    {
        title: "العملاء",
        description: "عرض وإدارة قاعدة عملائك الحاليين.",
        icon: Briefcase,
        href: "/clients",
        cta: "عرض العملاء",
    },
    {
        title: "الحملات",
        description: "إنشاء وتتبع الحملات التسويقية.",
        icon: Target,
        href: "/campaigns",
        cta: "عرض الحملات",
    },
]

export default function CrmPage() {
  return (
    <div>
      <PageHeader title="CRM" icon={Contact} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {crmSections.map((section) => (
            <Card key={section.title}>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <section.icon className="w-8 h-8 text-primary"/>
                        <CardTitle>{section.title}</CardTitle>
                    </div>
                    <CardDescription>{section.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href={section.href} passHref>
                        <Button className="w-full">{section.cta}</Button>
                    </Link>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
