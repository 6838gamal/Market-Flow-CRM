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
import { Textarea } from "@/components/ui/textarea";

type WorkgroupFormProps = {
  children: React.ReactNode;
};

export function WorkgroupForm({ children }: WorkgroupFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>إنشاء مجموعة عمل</DialogTitle>
          <DialogDescription>أنشئ مجموعة عمل جديدة للتعاون في مشروع.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              الاسم
            </Label>
            <Input id="name" placeholder="e.g. Marketing Team" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              الوصف
            </Label>
            <Textarea id="description" placeholder="e.g. Responsible for all marketing campaigns" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إنشاء</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
