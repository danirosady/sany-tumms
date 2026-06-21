"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { formatDistanceToNow } from "date-fns"

import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePicker } from "@/components/ui/date-picker"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Truck, Clock, AlertCircle } from "lucide-react"

const readingSchema = z.object({
  readingDate: z.date({ required_error: "Date is required" }),
  unitId: z.string().min(1, "Unit is required"),
  shift: z.string().optional(),
  hmValue: z.coerce.number().int().min(0).optional().nullable(),
  kmValue: z.coerce.number().int().min(0).optional().nullable(),
})

type ReadingFormData = z.infer<typeof readingSchema>

// Sample recent inputs
const recentInputs = [
  { id: "1", unitId: "DT-002", time: new Date(), shift: "Day Shift", hm: 15420, km: null },
  { id: "2", unitId: "LV-102", time: new Date(Date.now() - 87 * 60 * 1000), shift: "Day Shift", hm: null, km: 112850 },
  { id: "3", unitId: "EX-015", time: new Date(Date.now() - 24 * 60 * 60 * 1000), shift: "Night Shift", hm: 8920, km: null },
  { id: "4", unitId: "DT-001", time: new Date(Date.now() - 24 * 60 * 60 * 1000), shift: "Night Shift", hm: 12488, km: null },
]

// Sample units for dropdown
const units = [
  { id: "1", unitId: "DT-405" },
  { id: "2", unitId: "EX-092" },
  { id: "3", unitId: "VL-22" },
  { id: "4", unitId: "DT-388" },
  { id: "5", unitId: "BWB 051" },
]

export default function DailyEntryPage() {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date())
  const [submitting, setSubmitting] = React.useState(false)

  const form = useForm<ReadingFormData>({
    resolver: zodResolver(readingSchema),
    defaultValues: {
      readingDate: new Date(),
      unitId: "",
      shift: "",
      hmValue: undefined,
      kmValue: undefined,
    },
  })

  const onSubmit = async (data: ReadingFormData) => {
    setSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Form submitted:", data)
    form.reset()
    setSubmitting(false)
  }

  const handleClear = () => {
    form.reset()
    setSelectedDate(new Date())
  }

  return (
    <AppLayout
      title="Daily Entry"
      subtitle="Log Daily Usage"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Reading Details</CardTitle>
              <CardDescription>
                Record hour meter (HM) or kilometer (KM) readings for active fleet units to maintain accurate lifecycle tracking.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Date and Unit Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="readingDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Input Date</FormLabel>
                          <FormControl>
                            <DatePicker
                              date={selectedDate}
                              onSelect={(date) => {
                                setSelectedDate(date)
                                field.onChange(date)
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="unitId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unit ID</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <div className="flex items-center gap-2">
                                  <Truck className="h-4 w-4 text-muted-foreground" />
                                  <SelectValue placeholder="Select active unit..." />
                                </div>
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {units.map((unit) => (
                                <SelectItem key={unit.id} value={unit.unitId}>
                                  {unit.unitId}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Shift */}
                  <FormField
                    control={form.control}
                    name="shift"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shift (Optional)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <SelectValue placeholder="None specified" />
                              </div>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="day">Day Shift</SelectItem>
                            <SelectItem value="night">Night Shift</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* HM and KM Values */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="hmValue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>HM Value</FormLabel>
                          <FormControl>
                            <div className="flex items-center">
                              <Input
                                type="number"
                                placeholder="e.g. 12500"
                                value={field.value ?? ""}
                                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                className="rounded-r-none"
                              />
                              <span className="px-3 py-2 bg-muted border border-l-0 rounded-r-md text-muted-foreground">
                                hrs
                              </span>
                            </div>
                          </FormControl>
                          <p className="text-xs text-muted-foreground mt-1">
                            Previous recorded: 12,488 hrs
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="kmValue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>KM Value</FormLabel>
                          <FormControl>
                            <div className="flex items-center">
                              <Input
                                type="number"
                                placeholder="e.g. 45000"
                                value={field.value ?? ""}
                                onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                className="rounded-r-none"
                              />
                              <span className="px-3 py-2 bg-muted border border-l-0 rounded-r-md text-muted-foreground">
                                km
                              </span>
                            </div>
                          </FormControl>
                          {field.value && field.value < 45350 && (
                            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              Input cannot be lower than previous (45,350 km)
                            </p>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleClear}
                    >
                      Clear Form
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="flex-1"
                    >
                      {submitting ? "Submitting..." : "Submit Log"}
                      {!submitting && <span className="ml-2">▷</span>}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Recent Inputs Sidebar */}
        <div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">My Recent Inputs</CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                  </svg>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentInputs.map((input) => (
                  <div
                    key={input.id}
                    className="p-3 rounded-lg border bg-card hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{input.unitId}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(input.time, { addSuffix: true })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <span>{input.shift}</span>
                      <span>•</span>
                      <span className="text-foreground font-medium">
                        {input.hm
                          ? `${input.hm.toLocaleString()} HM`
                          : `${input.km?.toLocaleString()} KM`
                        }
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-primary">
                View Full History
                <span className="ml-2">→</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
