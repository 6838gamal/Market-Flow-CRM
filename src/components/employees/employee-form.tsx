"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Employee = {
    name: string;
    role: string;
    email: string;
    phone: string;
    avatar: string;
};

type EmployeeFormProps = {
  employee?: Employee;
  children: React.ReactNode;
};

export function EmployeeForm({ employee, children }: EmployeeFormProps) {
  const title = employee ? "تعديل موظف" : "إضافة موظف جديد";
  const description = employee ? "قم بتحديث تفاصيل الموظف هنا." : "أضف موظفًا جديدًا إلى فريقك.";
  const buttonText = employee ? "حفظ التغييرات" : "إضافة موظف";

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              الاسم
            </Label>
            <Input id="name" defaultValue={employee?.name} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              الدور
            </Label>
            <Input id="role" defaultValue={employee?.role} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              البريد الإلكتروني
            </Label>
            <Input id="email" type="email" defaultValue={employee?.email} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              الهاتف
            </Label>
            <Input id="phone" defaultValue={employee?.phone} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{buttonText}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
