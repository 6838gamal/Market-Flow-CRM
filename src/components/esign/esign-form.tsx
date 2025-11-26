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

type ESignFormProps = {
  children: React.ReactNode;
};

export function ESignForm({ children }: ESignFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>طلب توقيع</DialogTitle>
          <DialogDescription>أرسل مستندًا للحصول على توقيع إلكتروني.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="document-name" className="text-right">
              اسم المستند
            </Label>
            <Input id="document-name" placeholder="e.g. Service Agreement" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="recipient-email" className="text-right">
             بريد المستلم
            </Label>
            <Input id="recipient-email" type="email" placeholder="recipient@example.com" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="document-file" className="text-right">
              ملف المستند
            </Label>
            <Input id="document-file" type="file" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إرسال للطلب</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
