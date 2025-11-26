"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Users, PlusCircle } from "lucide-react";
import { WorkgroupForm } from "@/components/collaboration/workgroup-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const workgroups = [
  {
    name: "فريق التسويق",
    description: "مسؤول عن جميع الحملات والمبادرات التسويقية.",
    members: [findImage('avatar-1'), findImage('avatar-2')],
    tasksCompleted: 75,
  },
  {
    name: "فريق المبيعات",
    description: "التركيز على العملاء المحتملين والصفقات وإغلاق المبيعات.",
    members: [findImage('avatar-3'), findImage('avatar-5')],
    tasksCompleted: 90,
  },
  {
    name: "فريق تطوير المنتج",
    description: "بناء وتحسين ميزات المنتج.",
    members: [findImage('avatar-4')],
    tasksCompleted: 60,
  },
];

export default function WorkgroupsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="مجموعات العمل" icon={Users} className="mb-0" />
        <WorkgroupForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء مجموعة عمل
          </Button>
        </WorkgroupForm>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workgroups.map((group, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{group.name}</CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">الأعضاء</p>
                <div className="flex -space-x-2">
                  {group.members.map((avatar, i) => (
                     <Avatar key={i} className="h-8 w-8 border-2 border-card">
                       <AvatarImage src={avatar} />
                       <AvatarFallback>U</AvatarFallback>
                     </Avatar>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">تقدم المهام</p>
                <Progress value={group.tasksCompleted} />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">عرض التفاصيل</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
