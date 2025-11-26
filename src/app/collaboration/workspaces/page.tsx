"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Group, PlusCircle } from "lucide-react";
import { WorkspaceForm } from "@/components/collaboration/workspace-form";

const workspaces = [
  {
    name: "إطلاق المنتج الجديد",
    description: "مساحة تعاون لتنسيق إطلاق المنتج القادم.",
    status: "نشط",
  },
  {
    name: "إعادة تصميم الموقع",
    description: "تخطيط وتنفيذ إعادة تصميم موقع الشركة.",
    status: "نشط",
  },
  {
    name: "حملة الربع الرابع",
    description: "مساحة عمل مخصصة لحملة التسويق للربع الرابع.",
    status: "مؤرشف",
  },
];

export default function WorkspacesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="مساحات التعاون" icon={Group} className="mb-0"/>
        <WorkspaceForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء مساحة عمل
          </Button>
        </WorkspaceForm>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workspaces.map((space, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{space.name}</CardTitle>
              <CardDescription>{space.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between">
              <span className={`text-sm font-semibold ${space.status === 'نشط' ? 'text-green-500' : 'text-muted-foreground'}`}>
                {space.status}
              </span>
              <Button variant="secondary" size="sm">الدخول</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
