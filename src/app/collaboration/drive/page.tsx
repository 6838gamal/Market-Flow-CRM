"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, Upload, File, Folder, MoreHorizontal } from "lucide-react";

const files = [
  { name: "خطة المشروع", type: "Folder", size: "2.5 GB", lastModified: "2023-10-27" },
  { name: "أصول العلامة التجارية", type: "Folder", size: "1.2 GB", lastModified: "2023-10-26" },
  { name: "logo.png", type: "File", size: "1.2 MB", lastModified: "2023-10-25" },
  { name: "تقرير الربع الثالث.pdf", type: "File", size: "5.4 MB", lastModified: "2023-10-24" },
  { name: "video-presentation.mp4", type: "File", size: "128 MB", lastModified: "2023-10-22" },
];

export default function DrivePage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="مساحة التخزين" icon={Database} className="mb-0"/>
        <Button>
          <Upload className="ml-2 h-4 w-4" />
          تحميل ملف
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>الاسم</TableHead>
            <TableHead>الحجم</TableHead>
            <TableHead>آخر تعديل</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium flex items-center gap-2">
                {file.type === 'Folder' ? <Folder className="text-primary" /> : <File />}
                {file.name}
              </TableCell>
              <TableCell>{file.size}</TableCell>
              <TableCell>{file.lastModified}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
