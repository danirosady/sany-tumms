"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { MetricCard } from "@/components/dashboard/metric-card"
import { TyreRangeChart } from "@/components/dashboard/tyres-range-chart"
import { RecentLogsTable } from "@/components/dashboard/recent-logs-table"
import { MaintenanceAlertsTable } from "@/components/dashboard/maintenance-alerts-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Truck, CircleDot, Package, Trash2 } from "lucide-react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface DashboardData {
  overview: {
    totalUnitsActive: number
    totalTyresRunning: number
    tyresInSpare: number
    tyresScrappedYTD: number
  }
  recentLogs: Array<{
    id: string
    unitId: string
    hmValue: number | null
    kmValue: number | null
    shift: string | null
    createdAt: string
    user: string
  }>
  maintenanceAlerts: Array<{
    id: string
    unitId: string
    position: string
    hmKm: number
    condition: string
    action: string
    status: string
  }>
  tyresByRange: Array<{
    range: string
    count: number
  }>
}

export default function DashboardPage() {
  // Sample data for demo (replace with actual API call)
  const data: DashboardData = {
    overview: {
      totalUnitsActive: 142,
      totalTyresRunning: 852,
      tyresInSpare: 48,
      tyresScrappedYTD: 115
    },
    recentLogs: [
      { id: "1", unitId: "DT-405", hmValue: 12, kmValue: null, shift: "day", createdAt: new Date().toISOString(), user: "J. Smith" },
      { id: "2", unitId: "EX-092", hmValue: 8, kmValue: null, shift: "day", createdAt: new Date(Date.now() - 27 * 60 * 1000).toISOString(), user: "M. Chen" },
      { id: "3", unitId: "VL-22", hmValue: 5, kmValue: null, shift: "day", createdAt: new Date(Date.now() - 72 * 60 * 1000).toISOString(), user: "J. Smith" },
      { id: "4", unitId: "DT-388", hmValue: 24, kmValue: null, shift: "night", createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), user: "A. Davis" }
    ],
    maintenanceAlerts: [
      { id: "1", unitId: "DT-402", position: "Pos 3", hmKm: 6182, condition: "limit_reached", action: "INSPECT", status: "pending" },
      { id: "2", unitId: "EX-118", position: "Pos 1", hmKm: 5890, condition: "approaching_limit", action: "SCHEDULE", status: "pending" },
      { id: "3", unitId: "DT-399", position: "Pos 6", hmKm: 4520, condition: "uneven_wear", action: "REVIEW", status: "pending" }
    ],
    tyresByRange: [
      { range: "0-999", count: 128 },
      { range: "1000-1999", count: 298 },
      { range: "2000-2999", count: 213 },
      { range: "3000-3999", count: 102 },
      { range: "4000-4999", count: 68 },
      { range: "5000-5999", count: 34 },
      { range: "+6000", count: 9 }
    ]
  }

  return (
    <AppLayout
      title="Dashboard"
      subtitle="Real-time metrics and operational alerts for current fleet standing"
    >
      {/* Workshop Overview Cards */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Workshop Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Units Active"
            value={data.overview.totalUnitsActive}
            icon={Truck}
            trend={{ value: 2.4, isPositive: false }}
          />
          <MetricCard
            title="Total Tyres Running"
            value={data.overview.totalTyresRunning}
            icon={CircleDot}
          />
          <MetricCard
            title="Tyres in Spare"
            value={data.overview.tyresInSpare}
            icon={Package}
            subtitle="Stocked"
          />
          <MetricCard
            title="Tyres Scrapped (YTD)"
            value={data.overview.tyresScrappedYTD}
            icon={Trash2}
          />
        </div>
      </section>

      {/* Lifetime Inventory Summary */}
      <section className="mt-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Lifetime Inventory Summary</CardTitle>
                <CardDescription>
                  Distribution of active tyres by current Hour Meter / Kilometer reading
                </CardDescription>
              </div>
              <Link
                href="/analytics"
                className="flex items-center gap-1 text-sm text-primary hover:underline"
              >
                View Full Report
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <TyreRangeChart data={data.tyresByRange} />
          </CardContent>
        </Card>
      </section>

      {/* Recent Logs and Maintenance Alerts */}
      <section className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentLogsTable logs={data.recentLogs} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <MaintenanceAlertsTable alerts={data.maintenanceAlerts} />
          </CardContent>
        </Card>
      </section>
    </AppLayout>
  )
}
