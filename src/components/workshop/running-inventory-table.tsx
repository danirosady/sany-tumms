"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import { AlertCircle } from "lucide-react"

interface TyreData {
  position: string
  serialNumber: string
  brand: string
  pattern: string
  installDate: string
  treadDepth: number
  pressure: number
  condition: string
}

interface RunningInventoryTableProps {
  tyres: TyreData[]
  onExport?: () => void
}

const conditionVariant = {
  good: "success" as const,
  warning: "warning" as const,
  critical: "danger" as const
}

export function RunningInventoryTable({ tyres, onExport }: RunningInventoryTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          onClick={onExport}
          className="text-sm text-primary hover:underline"
        >
          Export CSV
        </button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>POS</TableHead>
            <TableHead>Serial Number</TableHead>
            <TableHead>Brand / Pattern</TableHead>
            <TableHead>Install Date</TableHead>
            <TableHead>Tread</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tyres.map((tyre) => (
            <TableRow key={tyre.position}>
              <TableCell className="font-medium">{tyre.position}</TableCell>
              <TableCell className="flex items-center gap-2">
                {tyre.condition === "critical" && (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}
                {tyre.serialNumber}
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{tyre.brand}</span>
                  <span className="text-sm text-muted-foreground">{tyre.pattern}</span>
                </div>
              </TableCell>
              <TableCell>{formatDate(tyre.installDate)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className={`
                    ${tyre.condition === 'critical' ? 'text-red-600 font-bold' : ''}
                    ${tyre.condition === 'warning' ? 'text-yellow-600' : ''}
                    ${tyre.condition === 'good' ? 'text-green-600' : ''}
                  `}>
                    {tyre.treadDepth} mm
                  </span>
                  <Badge variant={conditionVariant[tyre.condition as keyof typeof conditionVariant] || "secondary"}>
                    {tyre.condition}
                  </Badge>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {tyres.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                No tyres fitted on this unit
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
