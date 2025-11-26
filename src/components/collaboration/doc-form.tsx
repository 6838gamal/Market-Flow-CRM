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

type DocFormProps = {
  children: React.ReactNode;
};

export function DocForm({ children }: DocFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>مستند جديد</DialogTitle>
          <DialogDescription>أنشئ مستندًا جديدًا للتعاون مع فريقك.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              العنوان
            </Label>
            <Input id="title" placeholder="e.g. Marketing Plan Q3" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إنشاء مستند</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
