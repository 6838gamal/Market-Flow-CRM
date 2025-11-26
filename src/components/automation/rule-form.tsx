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

type AutomationRule = {
    title: string;
    description: string;
    isActive: boolean;
};

type AutomationRuleFormProps = {
  rule?: AutomationRule;
  children: React.ReactNode;
};

export function AutomationRuleForm({ rule, children }: AutomationRuleFormProps) {
  const title = rule ? "تعديل القاعدة" : "إنشاء قاعدة جديدة";
  const description = rule ? "قم بتحديث تفاصيل القاعدة هنا." : "أضف قاعدة أتمتة جديدة.";
  const buttonText = rule ? "حفظ التغييرات" : "إنشاء قاعدة";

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
            <Label htmlFor="title" className="text-right">
              العنوان
            </Label>
            <Input id="title" defaultValue={rule?.title} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              الوصف
            </Label>
            <Textarea id="description" defaultValue={rule?.description} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{buttonText}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
