"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, PlusCircle, Users, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { DocForm } from "@/components/collaboration/doc-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const documents = [
  {
    title: "خطة التسويق للربع الثالث",
    lastModified: "منذ ساعتين",
    sharedWith: [findImage('avatar-1'), findImage('avatar-2'), findImage('avatar-3')],
  },
  {
    title: "ملاحظات اجتماع إطلاق المنتج",
    lastModified: "بالأمس",
    sharedWith: [findImage('avatar-1'), findImage('avatar-5')],
  },
  {
    title: "مسودة اقتراح العميل",
    lastModified: "3 أيام مضت",
    sharedWith: [findImage('avatar-2')],
  },
];

export default function DocsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="مستندات على الانترنت" icon={FileText} className="mb-0"/>
        <DocForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            مستند جديد
          </Button>
        </DocForm>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-primary" />
                <span>{doc.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground gap-2">
                <Clock className="h-4 w-4" />
                <span>آخر تعديل: {doc.lastModified}</span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div className="flex -space-x-2">
                  {doc.sharedWith.map((avatar, i) => (
                     <Avatar key={i} className="h-6 w-6 border-2 border-card">
                       <AvatarImage src={avatar} />
                       <AvatarFallback>U</AvatarFallback>
                     </Avatar>
                  ))}
                </div>
              </div>
              <Button variant="secondary" size="sm">فتح</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
