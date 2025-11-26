"use client";

import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  DollarSign,
  Users,
  BarChart,
  Target,
  PieChart,
  Clock,
  LayoutDashboard,
} from "lucide-react";
import LeadsByStageChart from "@/components/dashboard/leads-by-stage-chart";
import TeamPerformanceChart from "@/components/dashboard/team-performance-chart";
import AcquisitionChannelsChart from "@/components/dashboard/acquisition-channels-chart";
import OverdueTasks from "@/components/dashboard/overdue-tasks";
import {
  acquisitionData,
  leadsByStageData,
  overdueTasksData,
  statsData,
  teamPerformanceData,
} from "@/lib/data";
import { PageHeader } from "@/components/page-header";

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
       <PageHeader title="لوحة المعلومات" icon={LayoutDashboard} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="عملاء محتملون جدد اليوم"
          value={statsData.newLeadsToday}
          icon={Users}
          change={statsData.newLeadsChange}
          changeText="عن الشهر الماضي"
        />
        <StatsCard
          title="العروض المرسلة"
          value={statsData.proposalsSent}
          icon={FileText}
          change={statsData.proposalsSentChange}
          changeText="عن الشهر الماضي"
        />
        <StatsCard
          title="الصفقات الفائزة"
          value={`$${(statsData.dealsWon / 1000).toFixed(1)}k`}
          icon={DollarSign}
          change={statsData.dealsWonChange}
          changeText="عن الشهر الماضي"
        />
        <StatsCard
          title="معدل التحويل"
          value={`${statsData.conversionRate}%`}
          icon={BarChart}
          change={statsData.conversionRateChange}
          changeText="عن الشهر الماضي"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Clock className="h-5 w-5" />
              المهام المتأخرة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <OverdueTasks tasks={overdueTasksData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Target className="h-5 w-5" />
              العملاء حسب المرحلة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <LeadsByStageChart data={leadsByStageData} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              أهم قنوات الاستحواذ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AcquisitionChannelsChart data={acquisitionData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              أداء الفريق
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TeamPerformanceChart data={teamPerformanceData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
