"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  Briefcase,
  CheckSquare,
  Flame,
  LayoutDashboard,
  Settings,
  Target,
  Users,
  MessageSquare,
  Newspaper,
  Calendar,
  FileText,
  Database,
  Mail,
  Group,
  ListTodo,
  Contact,
  Book,
  Warehouse,
  Megaphone,
  Globe,
  Recycle,
  Fingerprint,
  PieChart,
  Users2,
  Cog,
  AppWindow,
  ShoppingBasket,
  GitBranch,
  CreditCard,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const mainMenuItems = [
  { href: "/tasks", label: "المهام والمشروعات", icon: ListTodo },
  { href: "/crm", label: "CRM", icon: Contact },
  { href: "/booking", label: "الحجز", icon: Book },
  { href: "/inventory", label: "إدارة المخزون", icon: Warehouse },
  { href: "/marketing", label: "التسويق", icon: Megaphone },
  { href: "/sites-and-stores", label: "المواقع والمتاجر", icon: Globe },
  { href: "/hr-site", label: "الموقع الالكتروني لقسم الموارد البشرية", icon: Recycle },
  { href: "/esign", label: "التوقيع الإلكتروني", icon: Fingerprint },
  { href: "/bi-builder", label: "منشئ BI", icon: PieChart },
  { href: "/employees", label: "الموظفون", icon: Users2 },
  { href: "/automation", label: "أتمتة", icon: Cog },
  { href: "/reports", label: "التقارير", icon: BarChart2 },
];

const collaborationMenuItems = [
  { href: "/collaboration/chat", label: "برنامج المراسلة الفورية", icon: MessageSquare },
  { href: "/collaboration/feed", label: "موجز", icon: Newspaper },
  { href: "/collaboration/workspaces", label: "مساحات التعاون", icon: Group },
  { href: "/collaboration/calendar", label: "التقويم", icon: Calendar },
  { href: "/collaboration/docs", label: "مستندات على الانترنت", icon: FileText },
  { href: "/collaboration/drive", label: "مساحة التخزين", icon: Database },
  { href: "/collaboration/webmail", label: "بريد الويب", icon: Mail },
  { href: "/collaboration/workgroups", label: "مجموعات العمل", icon: Users },
];

const appsMenuItems = [
  { href: "/apps/market", label: "Market", icon: ShoppingBasket },
  { href: "/apps/dev-resources", label: "موارد المطور", icon: GitBranch },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isLinkActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === href;
    return pathname.startsWith(href);
  };
  
  const defaultOpenValue = collaborationMenuItems.some(item => isLinkActive(item.href)) ? "collaboration" : appsMenuItems.some(item => isLinkActive(item.href)) ? "apps" : "";

  return (
    <Sidebar side="right">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-lg font-semibold">MarketFlow</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isLinkActive("/")}
              tooltip="لوحة المعلومات"
            >
              <Link href="/">
                <LayoutDashboard />
                <span>لوحة المعلومات</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <Accordion type="single" collapsible defaultValue={defaultOpenValue} className="w-full">
            <AccordionItem value="collaboration" className="border-none">
              <AccordionTrigger className={cn("hover:no-underline p-2 rounded-md hover:bg-sidebar-accent", {"bg-sidebar-accent": collaborationMenuItems.some(item => isLinkActive(item.href))})}>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <LayoutDashboard />
                  <span>التعاون</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-0 pl-7">
                <SidebarMenu>
                  {collaborationMenuItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isLinkActive(item.href)}
                        tooltip={item.label}
                        className="h-8"
                      >
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

        <SidebarMenu className="mt-2">
          {mainMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isLinkActive(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <Accordion type="single" collapsible defaultValue={appsMenuItems.some(item => isLinkActive(item.href)) ? "apps" : ""} className="w-full">
          <AccordionItem value="apps" className="border-none">
            <AccordionTrigger className={cn("hover:no-underline p-2 rounded-md hover:bg-sidebar-accent", {"bg-sidebar-accent": appsMenuItems.some(item => isLinkActive(item.href))})}>
              <div className="flex items-center gap-2 text-sm font-medium">
                <AppWindow />
                <span>التطبيقات</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="p-0 pl-7">
              <SidebarMenu>
                {appsMenuItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isLinkActive(item.href)}
                      tooltip={item.label}
                      className="h-8"
                    >
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isLinkActive("/subscription")} tooltip="الاشتراك">
                    <Link href="/subscription">
                        <CreditCard />
                        <span>الاشتراك</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isLinkActive("/settings")} tooltip="الإعدادات">
                    <Link href="/settings">
                        <Settings />
                        <span>الإعدادات</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
