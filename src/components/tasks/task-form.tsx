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
import { Task } from "@/app/tasks/page";
import { Textarea } from "../ui/textarea";

type TaskFormProps = {
  task?: Task;
  children: React.ReactNode;
};

export function TaskForm({ task, children }: TaskFormProps) {
  const title = task ? "تعديل المهمة" : "إضافة مهمة جديدة";
  const description = task ? "قم بتحديث بيانات المهمة هنا." : "أضف مهمة جديدة إلى قائمتك.";
  const buttonText = task ? "حفظ التغييرات" : "إنشاء مهمة";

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
            <Textarea id="title" defaultValue={task?.title} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">
              الحالة
            </Label>
            <Select defaultValue={task?.status}>
              <SelectTrigger id="status" className="col-span-3">
                <SelectValue placeholder="اختر الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">المهام المطلوبة</SelectItem>
                <SelectItem value="inProgress">قيد التنفيذ</SelectItem>
                <SelectItem value="done">تم الانتهاء</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="priority" className="text-right">
              الأولوية
            </Label>
            <Select defaultValue={task?.priority}>
              <SelectTrigger id="priority" className="col-span-3">
                <SelectValue placeholder="اختر الأولوية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="منخفضة">منخفضة</SelectItem>
                <SelectItem value="متوسطة">متوسطة</SelectItem>
                <SelectItem value="عالية">عالية</SelectItem>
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