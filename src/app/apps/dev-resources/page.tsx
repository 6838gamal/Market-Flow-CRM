import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GitBranch, Book, Code, Share2 } from "lucide-react";

const resources = [
  {
    title: "مستودع GitHub",
    description: "الوصول إلى الكود المصدري الكامل للمشروع.",
    icon: GitBranch,
    href: "#",
  },
  {
    title: "توثيق واجهة برمجة التطبيقات (API)",
    description: "وثائق مفصلة لنقاط نهاية API.",
    icon: Book,
    href: "#",
  },
  {
    title: "أمثلة على الكود",
    description: "مقتطفات وأمثلة لمساعدتك على البدء.",
    icon: Code,
    href: "#",
  },
  {
    title: "مشاركة الموارد",
    description: "شارك الموارد مع فريقك.",
    icon: Share2,
    href: "#",
  },
];

export default function DevResourcesPage() {
  return (
    <div>
      <PageHeader title="موارد المطور" icon={GitBranch} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center gap-4">
              <resource.icon className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>{resource.title}</CardTitle>
                <CardDescription>{resource.description}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
