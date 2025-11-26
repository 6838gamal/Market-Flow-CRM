"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users2, PlusCircle, MoreHorizontal, Mail, Phone } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { EmployeeForm } from "@/components/employees/employee-form";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const employeesData = [
  { name: "Ana Johnson", role: "مدير التسويق", email: "ana.j@example.com", phone: "555-0101", avatar: findImage('avatar-1') },
  { name: "Leo Garcia", role: "مندوب مبيعات", email: "leo.g@example.com", phone: "555-0102", avatar: findImage('avatar-2') },
  { name: "Mia Brown", role: "مطوّر منتجات", email: "mia.b@example.com", phone: "555-0103", avatar: findImage('avatar-3') },
  { name: "Sam Wilson", role: "مدير المشروع", email: "sam.w@example.com", phone: "555-0104", avatar: findImage('avatar-5') },
];

export default function EmployeesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="الموظفون" icon={Users2} className="mb-0" />
        <EmployeeForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة موظف
          </Button>
        </EmployeeForm>
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الموظف</TableHead>
                <TableHead>الدور</TableHead>
                <TableHead>معلومات الاتصال</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeesData.map((employee, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={employee.avatar} alt={employee.name} />
                        <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{employee.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4"/> {employee.email}
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Phone className="h-4 w-4"/> {employee.phone}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>عرض الملف الشخصي</DropdownMenuItem>
                        <EmployeeForm employee={employee}>
                           <DropdownMenuItem onSelect={(e) => e.preventDefault()}>تعديل</DropdownMenuItem>
                        </EmployeeForm>
                        <DropdownMenuItem className="text-destructive">حذف</DropdownMenuItem>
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
