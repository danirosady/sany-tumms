"use client"

import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

interface MaintenanceAlert {
  id: string
  unitId: string
  position: string
  hmKm: number
  condition: string
  action: string
  status: string
}

interface MaintenanceAlertsTableProps {
  alerts: MaintenanceAlert[]
}

const conditionColors: Record<string, string> = {
  limit_reached: "danger",
  approaching_limit: "warning",
  uneven_wear: "warning"
} as const

const actionColors: Record<string, string> = {
  INSPECT: "secondary",
  SCHEDULE: "default",
  REVIEW: "warning"
} as const

export function MaintenanceAlertsTable({ alerts }: MaintenanceAlertsTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-500" />
          <span className="text-sm font-medium">
            {alerts.length} Pending
          </span>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Unit ID</TableHead>
            <TableHead>Tyre Pos</TableHead>
            <TableHead>H.M./KM</TableHead>
            <TableHead>Condition</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alerts.map((alert) => (
            <TableRow key={alert.id}>
              <TableCell className="font-medium">
                <Link
                  href={`/workshop/${alert.unitId}`}
                  className="text-primary hover:underline"
                >
                  {alert.unitId}
                </Link>
              </TableCell>
              <TableCell>{alert.position}</TableCell>
              <TableCell>{alert.hmKm.toLocaleString()}</TableCell>
              <TableCell>
                <Badge variant={conditionColors[alert.condition] as any || "secondary"}>
                  {alert.condition.replace(/_/g, " ")}
                </Badge>
              </TableCell>
              <TableCell>
                <Button size="sm" variant="outline">
                  {alert.action}
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {alerts.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                No pending alerts
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
