"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowRight } from "lucide-react"

interface RecentLog {
  id: string
  unitId: string
  hmValue: number | null
  kmValue: number | null
  shift: string | null
  createdAt: string
  user: string
}

interface RecentLogsTableProps {
  logs: RecentLog[]
}

export function RecentLogsTable({ logs }: RecentLogsTableProps) {
  const formatValue = (log: RecentLog) => {
    if (log.hmValue) return `+${log.hmValue} HM`
    if (log.kmValue) return `+${log.kmValue.toLocaleString()} KM`
    return "-"
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Link
          href="/logs"
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          View All Activity
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Time</TableHead>
            <TableHead>Unit ID</TableHead>
            <TableHead>Entry</TableHead>
            <TableHead>By</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.map((log) => (
            <TableRow key={log.id}>
              <TableCell className="font-medium">
                {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
              </TableCell>
              <TableCell>
                <Link
                  href={`/workshop/${log.unitId}`}
                  className="text-primary hover:underline"
                >
                  {log.unitId}
                </Link>
              </TableCell>
              <TableCell className="text-green-600 font-medium">
                {formatValue(log)}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {log.user}
              </TableCell>
            </TableRow>
          ))}
          {logs.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                No recent logs found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
