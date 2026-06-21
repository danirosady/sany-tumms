"use client"

import * as React from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge, StatusDot } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search, Edit, Trash2, Download } from "lucide-react"

// Sample tyres data
const sampleTyres = [
  { id: "1", serialNumber: "TR-9928-A1", brand: "Bridgestone", size: "29.5R25", pattern: "V-Steel L3", otdMm: 42.5, status: "available" },
  { id: "2", serialNumber: "MX-1102-X9", brand: "Michelin", size: "27.00R49", pattern: "XDR3", otdMm: 68.0, status: "fitted" },
  { id: "3", serialNumber: "TR-8834-B2", brand: "Goodyear", size: "29.5R25", pattern: "RT-3B", otdMm: 12.0, status: "scrapped" },
  { id: "4", serialNumber: "MX-4451-Y2", brand: "Michelin", size: "27.00R49", pattern: "XDR3", otdMm: 45.2, status: "available" },
]

// Sample units data
const sampleUnits = [
  { id: "1", unitId: "BWB 051", vehicleType: "Truck", vehicleModel: "Volvo FMX 440", status: "active", tyresCount: 6 },
  { id: "2", unitId: "DT-405", vehicleType: "Dump Truck", vehicleModel: "Scania G500", status: "active", tyresCount: 6 },
  { id: "3", unitId: "EX-092", vehicleType: "Excavator", vehicleModel: "CAT 336F", status: "active", tyresCount: 4 },
  { id: "4", unitId: "VL-22", vehicleType: "Wheel Loader", vehicleModel: "Komatsu WA470", status: "inactive", tyresCount: 4 },
]

// Sample users data
const sampleUsers = [
  { id: "1", name: "John Smith", email: "j.smith@alexandria.com", role: "operator" },
  { id: "2", name: "Maria Chen", email: "m.chen@alexandria.com", role: "admin" },
  { id: "3", name: "Ahmad Davis", email: "a.davis@alexandria.com", role: "manager" },
  { id: "4", name: "Sarah Wilson", email: "s.wilson@alexandria.com", role: "operator" },
]

export default function MasterDataPage() {
  const [brandFilter, setBrandFilter] = React.useState("all")
  const [sizeFilter, setSizeFilter] = React.useState("all")
  const [tab, setTab] = React.useState("tyres")
  const [searchQuery, setSearchQuery] = React.useState("")

  // Get unique brands and sizes for filters
  const brands = [...new Set(sampleTyres.map(t => t.brand))]
  const sizes = [...new Set(sampleTyres.map(t => t.size))]

  return (
    <AppLayout
      title="Master Data"
      subtitle="Curate and maintain the foundational entities of the industrial fleet"
    >
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search Master Data..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="tyres">Master Tyre</TabsTrigger>
          <TabsTrigger value="units">Master Unit</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
        </TabsList>

        {/* Master Tyre Tab */}
        <TabsContent value="tyres" className="space-y-4">
          {/* Filters */}
          <div className="flex gap-4">
            <Select value={brandFilter} onValueChange={setBrandFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Brands" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Sizes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                {sizes.map((size) => (
                  <SelectItem key={size} value={size}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Tyre</DialogTitle>
                  <DialogDescription>
                    Add a new tyre to the master inventory.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Serial Number</Label>
                      <Input placeholder="e.g., TR-9928-A1" />
                    </div>
                    <div className="space-y-2">
                      <Label>Brand</Label>
                      <Input placeholder="e.g., Bridgestone" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Size</Label>
                      <Input placeholder="e.g., 29.5R25" />
                    </div>
                    <div className="space-y-2">
                      <Label>Pattern</Label>
                      <Input placeholder="e.g., V-Steel L3" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Add Tyre</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <input type="checkbox" className="rounded" />
                    </TableHead>
                    <TableHead>Serial Number</TableHead>
                    <TableHead>Brand</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Pattern</TableHead>
                    <TableHead>OTD (MM)</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleTyres.map((tyre) => (
                    <TableRow key={tyre.id}>
                      <TableCell>
                        <input type="checkbox" className="rounded" />
                      </TableCell>
                      <TableCell className="font-medium">{tyre.serialNumber}</TableCell>
                      <TableCell>{tyre.brand}</TableCell>
                      <TableCell>{tyre.size}</TableCell>
                      <TableCell>{tyre.pattern}</TableCell>
                      <TableCell>{tyre.otdMm}</TableCell>
                      <TableCell>
                        <StatusDot status={tyre.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Showing 1 to {sampleTyres.length} of 248 entries</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>←</Button>
              <Button variant="outline" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">→</Button>
            </div>
          </div>
        </TabsContent>

        {/* Master Unit Tab */}
        <TabsContent value="units" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <input type="checkbox" className="rounded" />
                    </TableHead>
                    <TableHead>Unit ID</TableHead>
                    <TableHead>Vehicle Type</TableHead>
                    <TableHead>Model</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tyres</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleUnits.map((unit) => (
                    <TableRow key={unit.id}>
                      <TableCell>
                        <input type="checkbox" className="rounded" />
                      </TableCell>
                      <TableCell className="font-medium">{unit.unitId}</TableCell>
                      <TableCell>{unit.vehicleType}</TableCell>
                      <TableCell>{unit.vehicleModel}</TableCell>
                      <TableCell>
                        <StatusDot status={unit.status} />
                      </TableCell>
                      <TableCell>{unit.tyresCount}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{user.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppLayout>
  )
}
