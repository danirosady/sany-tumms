"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChassisVisual } from "@/components/workshop/chassis-visual"
import { RunningInventoryTable } from "@/components/workshop/running-inventory-table"
import { ServiceTimeline } from "@/components/workshop/service-timeline"
import { Truck, Edit, FileText } from "lucide-react"
import Link from "next/link"

// Sample data for demo
const sampleUnitData = {
  id: "unit-001",
  unitId: "BWB 051",
  status: "active",
  vehicleType: "Truck",
  vehicleModel: "Volvo FMX 440",
  mileage: 145230,
  addedDate: "2022-01-15",
  positions: [
    { position: "P1", treadDepth: 8.5, pressure: 110, condition: "good", tyre: { serialNumber: "S23901-A", brand: "Michelin", pattern: "XZY3" } },
    { position: "P2", treadDepth: 8.2, pressure: 110, condition: "good", tyre: { serialNumber: "S23902-B", brand: "Michelin", pattern: "XZY3" } },
    { position: "P3", treadDepth: 4.1, pressure: 95, condition: "critical", tyre: { serialNumber: "B88210-C", brand: "Bridgestone", pattern: "M840" } },
    { position: "P4", treadDepth: 6.0, pressure: 105, condition: "warning", tyre: { serialNumber: "S23903-D", brand: "Michelin", pattern: "XZY3" } },
    { position: "P5", treadDepth: 7.5, pressure: 110, condition: "good", tyre: { serialNumber: "S23904-E", brand: "Michelin", pattern: "XZY3" } },
    { position: "P6", treadDepth: 7.8, pressure: 110, condition: "good", tyre: { serialNumber: "S23905-F", brand: "Michelin", pattern: "XZY3" } },
  ],
  serviceEvents: [
    {
      id: "se-001",
      eventType: "pressure_adjustment",
      description: "Positions P3, P4 inflated to 105 psi. Found minor valve leak on P3.",
      eventDate: new Date().toISOString(),
      position: { position: "P3" },
      user: { name: "M. Chen" }
    },
    {
      id: "se-002",
      eventType: "tyre_rotation",
      description: "Rotated P1, P2 with spare inventory. New Michelin XZY3 installed.",
      eventDate: "2023-10-12",
      position: { position: "P1" },
      user: { name: "J. Smith" }
    },
    {
      id: "se-003",
      eventType: "scheduled_inspection",
      description: "Full vehicle inspection completed. All tread depths within acceptable parameters.",
      eventDate: "2023-09-01",
      user: { name: "A. Davis" }
    }
  ]
}

export default function WorkshopDetailPage() {
  const unit = sampleUnitData

  return (
    <AppLayout
      title="Workshop"
      subtitle={`Unit Details`}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/workshop" className="hover:text-foreground">Workshop</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{unit.unitId}</span>
      </div>

      {/* Unit Header */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold">{unit.unitId}</h2>
                  <Badge variant="success">{unit.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                  <span>{unit.vehicleType}</span>
                  <span>•</span>
                  <span>{unit.vehicleModel}</span>
                  <span>•</span>
                  <span>Added {new Date(unit.addedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
                <p className="text-sm mt-1">
                  Mileage: <span className="font-medium">{unit.mileage.toLocaleString()} km</span>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit Unit
              </Button>
              <Button size="sm">
                <FileText className="w-4 h-4 mr-2" />
                New Work Order
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Chassis & Inventory */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chassis Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Chassis Configuration</CardTitle>
              <p className="text-sm text-muted-foreground">6x4 Heavy Duty</p>
            </CardHeader>
            <CardContent>
              <ChassisVisual positions={unit.positions} vehicleType={unit.vehicleType} />
            </CardContent>
          </Card>

          {/* Running Inventory */}
          <Card>
            <CardHeader>
              <CardTitle>Running Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <RunningInventoryTable
                tyres={unit.positions.map(p => ({
                  position: p.position,
                  serialNumber: p.tyre?.serialNumber || "-",
                  brand: p.tyre?.brand || "-",
                  pattern: p.tyre?.pattern || "-",
                  installDate: unit.addedDate,
                  treadDepth: p.treadDepth,
                  pressure: p.pressure,
                  condition: p.condition
                }))}
                onExport={() => console.log("Export CSV")}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Service Events */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Service Events</CardTitle>
            </CardHeader>
            <CardContent>
              <ServiceTimeline events={unit.serviceEvents} />
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
