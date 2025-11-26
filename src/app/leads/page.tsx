"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
}

from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Users, PlusCircle, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { LeadForm } from "@/components/leads/lead-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const leadsData = [
  {
    id: "LEAD-001",
    name: "أحمد المحمد",
    company: "شركة ألفا",
    email: "ahmad@alpha.com",
    status: "جديد",
    assignedTo: "Ana Johnson",
    avatar: findImage('avatar-1'),
  },
  {
    id: "LEAD-002",
    name: "فاطمة علي",
    company: "مؤسسة بيتا",
    email: "fatima@beta.com",
    status: "تم التواصل",
    assignedTo: "Leo Garcia",
    avatar: findImage('avatar-2'),
  },
  {
    id: "LEAD-003",
    name: "خالد سالم",
    company: "منظمة جاما",
    email: "khalid@gamma.com",
    status: "مؤهل",
    assignedTo: "Mia Brown",
    avatar: findImage('avatar-3'),
  },
  {
    id: "LEAD-004",
    name: "سارة عبدالله",
    company: "شركة دلتا",
    email: "sara@delta.com",
    status: "عرض سعر",
    assignedTo: "Ana Johnson",
    avatar: findImage('avatar-1'),
  },
  {
    id: "LEAD-005",
    name: "محمد حسن",
    company: "شركة إبسيلون",
    email: "mohamed@epsilon.com",
    status: "جديد",
    assignedTo: "Sam Wilson",
    avatar: findImage('avatar-5'),
  },
];

export default function LeadsPage() {
  return (
    <div>
      <PageHeader title="العملاء المحتملون" icon={Users} />
       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>إدارة العملاء المحتملين</CardTitle>
          <LeadForm>
            <Button size="sm">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة عميل محتمل
            </Button>
          </LeadForm>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم</TableHead>
                <TableHead>البريد الإلكتروني</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>مُعين إلى</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leadsData.map((lead) => (
                <TableRow key={lead.email}>
                  <TableCell>
                    <div className="font-medium">{lead.name}</div>
                    <div className="text-sm text-muted-foreground">{lead.company}</div>
                  </TableCell>
                  <TableCell>{lead.email}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        lead.status === "جديد" && "border-blue-500/50 text-blue-500",
                        lead.status === "تم التواصل" && "border-yellow-500/50 text-yellow-500",
                        lead.status === "مؤهل" && "border-green-500/50 text-green-500",
                        lead.status === "عرض سعر" && "border-purple-500/50 text-purple-500"
                      )}
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={lead.avatar} />
                        <AvatarFallback>{lead.assignedTo.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{lead.assignedTo}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-left">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">قائمة</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <LeadForm lead={lead}>
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Edit className="ml-2 h-4 w-4" />
                            تعديل
                          </DropdownMenuItem>
                        </LeadForm>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="ml-2 h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
