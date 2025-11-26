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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Lead = {
    id: string;
    name: string;
    company: string;
    email: string;
    status: string;
    assignedTo: string;
    avatar: string;
};

type LeadFormProps = {
  lead?: Lead;
  children: React.ReactNode;
};

export function LeadForm({ lead, children }: LeadFormProps) {
  const title = lead ? "تعديل العميل المحتمل" : "إضافة عميل محتمل جديد";
  const description = lead ? "قم بتحديث بيانات العميل المحتمل هنا." : "أضف عميلاً محتملاً جديدًا إلى قائمتك.";
  const buttonText = lead ? "حفظ التغييرات" : "إنشاء عميل محتمل";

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
            <Input id="name" defaultValue={lead?.name} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">
              الشركة
            </Label>
            <Input id="company" defaultValue={lead?.company} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              البريد الإلكتروني
            </Label>
            <Input id="email" type="email" defaultValue={lead?.email} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              الحالة
            </Label>
             <Select defaultValue={lead?.status}>
                <SelectTrigger id="status" className="col-span-3">
                    <SelectValue placeholder="اختر الحالة" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="جديد">جديد</SelectItem>
                    <SelectItem value="تم التواصل">تم التواصل</SelectItem>
                    <SelectItem value="مؤهل">مؤهل</SelectItem>
                    <SelectItem value="عرض سعر">عرض سعر</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{buttonText}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}