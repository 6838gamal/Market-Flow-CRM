"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Fingerprint, PlusCircle, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { ESignForm } from "@/components/esign/esign-form";

const documents = [
  { name: "عقد Acme Corp", status: "مكتمل", lastUpdate: "2023-10-26" },
  { name: "اتفاقية عدم إفشاء Globex", status: "في انتظار التوقيع", lastUpdate: "2023-10-27" },
  { name: "أمر شراء Stark Industries", status: "مكتمل", lastUpdate: "2023-10-24" },
  { name: "بيان عمل Wayne Enterprises", status: "تم الرفض", lastUpdate: "2023-10-22" },
];

export default function ESignPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="التوقيع الإلكتروني" icon={Fingerprint} className="mb-0"/>
        <ESignForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            طلب توقيع
          </Button>
        </ESignForm>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>المستند</TableHead>
            <TableHead>الحالة</TableHead>
            <TableHead>آخر تحديث</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{doc.name}</TableCell>
              <TableCell>
                <Badge variant={
                  doc.status === "مكتمل" ? "default" :
                  doc.status === "تم الرفض" ? "destructive" :
                  "secondary"
                }>
                  {doc.status === "مكتمل" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                  {doc.status === "في انتظار التوقيع" && <Clock className="mr-1 h-3 w-3" />}
                  {doc.status === "تم الرفض" && <AlertCircle className="mr-1 h-3 w-3" />}
                  {doc.status}
                </Badge>
              </TableCell>
              <TableCell>{doc.lastUpdate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
