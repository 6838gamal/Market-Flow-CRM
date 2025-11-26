"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, PlusCircle, BarChart2, Settings, ExternalLink } from "lucide-react";
import Image from "next/image";
import { SiteForm } from "@/components/sites-and-stores/site-form";

const sites = [
  {
    name: "متجر Acme الإلكتروني",
    url: "store.acme.com",
    thumbnail: "/placeholder-store-1.png",
  },
  {
    name: "مدونة Globex",
    url: "blog.globex.com",
    thumbnail: "/placeholder-store-2.png",
  },
];

export default function SitesAndStoresPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <PageHeader title="المواقع والمتاجر" icon={Globe} className="mb-0"/>
        <SiteForm>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء موقع جديد
          </Button>
        </SiteForm>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sites.map((site, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{site.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 text-primary">
                <ExternalLink className="h-4 w-4" />
                {site.url}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                 <p className="text-muted-foreground">صورة مصغرة للموقع</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="ghost" size="sm"><BarChart2 className="ml-2 h-4 w-4" /> تحليلات</Button>
              <Button variant="outline" size="sm"><Settings className="ml-2 h-4 w-4" /> إدارة</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
