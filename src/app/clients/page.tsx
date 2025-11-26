"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Briefcase, PlusCircle, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ClientForm } from "@/components/clients/client-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const clientsData = [
  {
    id: "CLI-001",
    name: "Acme Inc.",
    contact: "John Doe",
    email: "john.doe@acme.com",
    avatar: findImage('avatar-1'),
    projects: 5,
    totalBilled: 50000,
  },
  {
    id: "CLI-002",
    name: "Globex Corp.",
    contact: "Jane Smith",
    email: "jane.smith@globex.com",
    avatar: findImage('avatar-2'),
    projects: 3,
    totalBilled: 75000,
  },
  {
    id: "CLI-003",
    name: "Stark Industries",
    contact: "Tony Stark",
    email: "tony@stark.com",
    avatar: findImage('avatar-3'),
    projects: 10,
    totalBilled: 250000,
  },
  {
    id: "CLI-004",
    name: "Wayne Enterprises",
    contact: "Bruce Wayne",
    email: "bruce@wayne.com",
    avatar: findImage('avatar-4'),
    projects: 8,
    totalBilled: 180000,
  },
];


export default function ClientsPage() {
  return (
    <div>
      <PageHeader title="العملاء" icon={Briefcase} />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>قائمة العملاء</CardTitle>
          <ClientForm>
            <Button size="sm">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة عميل
            </Button>
          </ClientForm>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>العميل</TableHead>
                <TableHead>جهة الاتصال</TableHead>
                <TableHead>عدد المشاريع</TableHead>
                <TableHead>إجمالي الفواتير</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientsData.map((client) => (
                <TableRow key={client.email}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={client.avatar} alt={client.name} />
                        <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{client.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>{client.contact}</div>
                    <div className="text-sm text-muted-foreground">{client.email}</div>
                  </TableCell>
                  <TableCell>{client.projects}</TableCell>
                  <TableCell>${client.totalBilled.toLocaleString()}</TableCell>
                  <TableCell className="text-left">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">قائمة</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <ClientForm client={client}>
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Edit className="ml-2 h-4 w-4" />
                            تعديل
                          </DropdownMenuItem>
                        </ClientForm>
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
