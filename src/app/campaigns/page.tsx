"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Target, PlusCircle, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { CampaignForm } from "@/components/campaigns/campaign-form";

const campaignsData = [
  {
    id: "CAMP-001",
    name: "حملة إطلاق المنتج الجديد",
    status: "نشط",
    budget: 5000,
    spent: 2500,
    startDate: "2023-01-15",
    endDate: "2023-02-15",
  },
  {
    id: "CAMP-002",
    name: "حملة التسويق عبر البريد الإلكتروني للربع الأول",
    status: "مكتمل",
    budget: 3000,
    spent: 2950,
    startDate: "2023-01-01",
    endDate: "2023-03-31",
  },
  {
    id: "CAMP-003",
    name: "حملة وسائل التواصل الاجتماعي الصيفية",
    status: "نشط",
    budget: 7500,
    spent: 3500,
    startDate: "2023-06-01",
    endDate: "2023-08-31",
  },
  {
    id: "CAMP-004",
    name: "تخفيضات الجمعة البيضاء",
    status: "مخطط له",
    budget: 10000,
    spent: 0,
    startDate: "2023-11-01",
    endDate: "2023-11-30",
  },
];

export default function CampaignsPage() {
  return (
    <div>
      <PageHeader title="الحملات التسويقية" icon={Target} />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>جميع الحملات</CardTitle>
          <CampaignForm>
            <Button size="sm">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة حملة
            </Button>
          </CampaignForm>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم الحملة</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>الميزانية</TableHead>
                <TableHead>المصروف</TableHead>
                <TableHead>التقدم</TableHead>
                <TableHead>تاريخ البدء</TableHead>
                <TableHead>تاريخ الانتهاء</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaignsData.map((campaign, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>
                    <Badge variant={campaign.status === 'نشط' ? 'default' : campaign.status === 'مكتمل' ? 'secondary' : 'outline'}>
                      {campaign.status}
                    </Badge>
                  </TableCell>
                  <TableCell>${campaign.budget.toLocaleString()}</TableCell>
                  <TableCell>${campaign.spent.toLocaleString()}</TableCell>
                  <TableCell>
                    <Progress value={(campaign.spent / campaign.budget) * 100} className="w-full" />
                  </TableCell>
                  <TableCell>{campaign.startDate}</TableCell>
                  <TableCell>{campaign.endDate}</TableCell>
                  <TableCell className="text-left">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">قائمة</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <CampaignForm campaign={campaign}>
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Edit className="ml-2 h-4 w-4" />
                            تعديل
                          </DropdownMenuItem>
                        </CampaignForm>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="ml-2 h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
