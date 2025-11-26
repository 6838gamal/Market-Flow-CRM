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

type EventFormProps = {
  children: React.ReactNode;
};

export function EventForm({ children }: EventFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>إنشاء حدث</DialogTitle>
          <DialogDescription>أضف حدثًا جديدًا إلى تقويمك.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              العنوان
            </Label>
            <Input id="title" placeholder="e.g. Team Meeting" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إنشاء حدث</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
