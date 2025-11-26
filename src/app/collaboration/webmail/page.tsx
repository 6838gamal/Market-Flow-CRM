"use client";

import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Mail, Send, Inbox, Star, Trash2, Archive, Pencil } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

const mails = [
  { from: "Slack", avatar: "", subject: "لديك رسالة مباشرة جديدة", time: "3:45 PM", unread: true },
  { from: "Leo Garcia", avatar: findImage('avatar-2'), subject: "إعادة: خطة المشروع", time: "1:20 PM", unread: true },
  { from: "GitHub", avatar: "", subject: "[acme-corp/website] تم دمج طلب السحب رقم 23", time: "11:10 AM", unread: false },
  { from: "Mia Brown", avatar: findImage('avatar-3'), subject: "ملاحظات سريعة", time: "9:00 AM", unread: false },
];

export default function WebmailPage() {
  return (
    <div className="h-[calc(100vh-8rem)]">
    <PageHeader title="بريد الويب" icon={Mail} />
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full">
      <div className="md:col-span-1 bg-card border rounded-lg p-4 flex flex-col gap-2">
        <Button className="w-full justify-start gap-2">
          <Pencil className="h-4 w-4" /> إنشاء
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2 bg-muted">
          <Inbox className="h-4 w-4" /> البريد الوارد <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 rounded-full">2</span>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Star className="h-4 w-4" /> مميز بنجمة
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Send className="h-4 w-4" /> البريد المرسل
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2">
          <Archive className="h-4 w-4" /> الأرشيف
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2 text-destructive">
          <Trash2 className="h-4 w-4" /> سلة المهملات
        </Button>
      </div>

      <div className="md:col-span-3 bg-card border rounded-lg flex flex-col h-full">
        <div className="p-4 border-b">
          <Input placeholder="بحث في البريد..." />
        </div>
        <Table>
          <TableBody>
            {mails.map((mail, index) => (
              <TableRow key={index} className={cn("cursor-pointer", mail.unread && "bg-muted/50 font-bold")}>
                <TableCell className="w-12">
                  <Checkbox />
                </TableCell>
                <TableCell className="w-12">
                  <Star className={cn("h-5 w-5 text-muted-foreground", !mail.unread && "fill-yellow-400 text-yellow-500")} />
                </TableCell>
                <TableCell className="w-40">
                  <div className="flex items-center gap-2">
                    {mail.avatar && <Avatar className="h-6 w-6"><AvatarImage src={mail.avatar} /><AvatarFallback>{mail.from.charAt(0)}</AvatarFallback></Avatar>}
                    <span>{mail.from}</span>
                  </div>
                </TableCell>
                <TableCell>{mail.subject}</TableCell>
                <TableCell className="w-24 text-right text-muted-foreground">{mail.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
    </div>
  );
}
