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

type InventoryItem = {
    sku: string;
    name: string;
    category: string;
    stock: number;
    status: string;
};

type InventoryItemFormProps = {
  item?: InventoryItem;
  children: React.ReactNode;
};

export function InventoryItemForm({ item, children }: InventoryItemFormProps) {
  const title = item ? "تعديل العنصر" : "إضافة عنصر جديد";
  const description = item ? "قم بتحديث تفاصيل العنصر هنا." : "أضف عنصرًا جديدًا إلى مخزونك.";
  const buttonText = item ? "حفظ التغييرات" : "إضافة عنصر";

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
            <Label htmlFor="sku" className="text-right">
              SKU
            </Label>
            <Input id="sku" defaultValue={item?.sku} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              الاسم
            </Label>
            <Input id="name" defaultValue={item?.name} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              الفئة
            </Label>
            <Input id="category" defaultValue={item?.category} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="stock" className="text-right">
              المخزون
            </Label>
            <Input id="stock" type="number" defaultValue={item?.stock} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{buttonText}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
