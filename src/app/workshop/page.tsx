"use client"

import Link from "next/link"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge, StatusDot } from "@/components/ui/badge"
import { Search, Plus } from "lucide-react"

// Sample units data
const sampleUnits = [
  { id: "1", unitId: "BWB 051", status: "active", vehicleType: "Truck", vehicleModel: "Volvo FMX 440", positions: 6 },
  { id: "2", unitId: "DT-405", status: "active", vehicleType: "Dump Truck", vehicleModel: "Scanania G500", positions: 6 },
  { id: "3", unitId: "EX-092", status: "active", vehicleType: "Excavator", vehicleModel: "CAT 336F", positions: 4 },
  { id: "4", unitId: "VL-22", status: "active", vehicleType: "Wheel Loader", vehicleModel: "Komatsu WA470", positions: 4 },
  { id: "5", unitId: "DT-388", status: "maintenance", vehicleType: "Dump Truck", vehicleModel: "Hino 500", positions: 6 },
]

export default function WorkshopPage() {
  return (
    <AppLayout
      title="Workshop"
      subtitle="Manage and monitor fleet units"
    >
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search units..." className="pl-9" />
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Unit
        </Button>
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sampleUnits.map((unit) => (
          <Link key={unit.id} href={`/workshop/${unit.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{unit.unitId}</CardTitle>
                  <StatusDot status={unit.status} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium">{unit.vehicleType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Model</span>
                    <span className="font-medium">{unit.vehicleModel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tyres</span>
                    <span className="font-medium">{unit.positions} positions</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Pagination placeholder */}
      <div className="flex justify-center mt-6">
        <p className="text-sm text-muted-foreground">
          Showing {sampleUnits.length} of 142 units
        </p>
      </div>
    </AppLayout>
  )
}
