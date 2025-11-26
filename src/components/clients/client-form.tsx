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

type Client = {
    id: string;
    name: string;
    contact: string;
    email: string;
    avatar: string;
    projects: number;
    totalBilled: number;
};

type ClientFormProps = {
  client?: Client;
  children: React.ReactNode;
};

export function ClientForm({ client, children }: ClientFormProps) {
  const title = client ? "تعديل العميل" : "إضافة عميل جديد";
  const description = client ? "قم بتحديث بيانات العميل هنا." : "أضف عميلاً جديدًا إلى قائمتك.";
  const buttonText = client ? "حفظ التغييرات" : "إنشاء عميل";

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
              اسم الشركة
            </Label>
            <Input id="name" defaultValue={client?.name} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="contact" className="text-right">
              جهة الاتصال
            </Label>
            <Input id="contact" defaultValue={client?.contact} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              البريد الإلكتروني
            </Label>
            <Input id="email" type="email" defaultValue={client?.email} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{buttonText}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}