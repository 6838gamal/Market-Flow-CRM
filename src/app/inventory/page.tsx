"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Warehouse, PlusCircle, PackageCheck, PackageX, Package } from "lucide-react";
import { InventoryItemForm } from "@/components/inventory/item-form";

const inventoryItems = [
  { sku: "HW-001", name: "لابتوب Dell XPS 15", category: "أجهزة لابتوب", stock: 25, status: "في المخزون" },
  { sku: "HW-002", name: "شاشة LG UltraWide", category: "شاشات", stock: 15, status: "في المخزون" },
  { sku: "SW-001", name: "رخصة Adobe Creative Cloud", category: "برامج", stock: 100, status: "في المخزون" },
  { sku: "HW-003", name: "لوحة مفاتيح Logitech MX", category: "ملحقات", stock: 0, status: "نفد المخزون" },
  { sku: "HW-004", name: "ماوس Logitech MX Master 3", category: "ملحقات", stock: 5, status: "مخزون منخفض" },
];

export default function InventoryPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="إدارة المخزون" icon={Warehouse} className="mb-0"/>
        <InventoryItemForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة عنصر
          </Button>
        </InventoryItemForm>
      </div>
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>الاسم</TableHead>
                <TableHead>الفئة</TableHead>
                <TableHead>المخزون</TableHead>
                <TableHead>الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryItems.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-mono">{item.sku}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>
                    <span className="flex items-center">
                      {item.status === "في المخزون" && <PackageCheck className="h-4 w-4 mr-2 text-green-500"/>}
                      {item.status === "مخزون منخفض" && <Package className="h-4 w-4 mr-2 text-yellow-500"/>}
                      {item.status === "نفد المخزون" && <PackageX className="h-4 w-4 mr-2 text-red-500"/>}
                      {item.status}
                    </span>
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
