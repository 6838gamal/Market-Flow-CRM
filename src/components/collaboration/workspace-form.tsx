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

type WorkspaceFormProps = {
  children: React.ReactNode;
};

export function WorkspaceForm({ children }: WorkspaceFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>إنشاء مساحة عمل</DialogTitle>
          <DialogDescription>أنشئ مساحة عمل جديدة للتعاون مع فريقك.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              الاسم
            </Label>
            <Input id="name" placeholder="e.g. New Product Launch" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              الوصف
            </Label>
            <Textarea id="description" placeholder="A space to coordinate the upcoming product launch" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إنشاء</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
