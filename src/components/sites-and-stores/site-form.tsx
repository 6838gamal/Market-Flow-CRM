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

type SiteFormProps = {
  children: React.ReactNode;
};

export function SiteForm({ children }: SiteFormProps) {

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>إنشاء موقع جديد</DialogTitle>
          <DialogDescription>أنشئ موقعًا أو متجرًا جديدًا.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              الاسم
            </Label>
            <Input id="name" placeholder="e.g. Acme Online Store" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="url" className="text-right">
              URL
            </Label>
            <Input id="url" placeholder="store.acme.com" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">إنشاء موقع</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
