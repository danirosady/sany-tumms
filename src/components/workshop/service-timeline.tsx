"use client"

import { formatDate } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { RotateCw, ClipboardCheck, Wrench, AlertTriangle, Gauge } from "lucide-react"

interface ServiceEvent {
  id: string
  eventType: string
  description: string
  eventDate: string
  position?: {
    position: string
  }
  user?: {
    name: string
  }
}

interface ServiceTimelineProps {
  events: ServiceEvent[]
}

const eventIcons = {
  pressure_adjustment: Gauge,
  tyre_rotation: RotateCw,
  scheduled_inspection: ClipboardCheck,
  replacement: Wrench,
  default: AlertTriangle
}

const eventLabels = {
  pressure_adjustment: "Pressure Adjustment",
  tyre_rotation: "Tyre Rotation",
  scheduled_inspection: "Scheduled Inspection",
  replacement: "Tyre Replacement",
  puncture_repair: "Puncture Repair"
}

const eventColors = {
  pressure_adjustment: "bg-blue-500",
  tyre_rotation: "bg-purple-500",
  scheduled_inspection: "bg-green-500",
  replacement: "bg-orange-500",
  puncture_repair: "bg-red-500",
  default: "bg-gray-500"
}

export function ServiceTimeline({ events }: ServiceTimelineProps) {
  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const Icon = eventIcons[event.eventType as keyof typeof eventIcons] || eventIcons.default
        const color = eventColors[event.eventType as keyof typeof eventColors] || eventColors.default
        const label = eventLabels[event.eventType as keyof typeof eventLabels] || event.eventType

        return (
          <div key={event.id} className="flex gap-4">
            {/* Timeline indicator */}
            <div className="flex flex-col items-center">
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", color)}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              {index < events.length - 1 && (
                <div className="w-0.5 h-full bg-border mt-2" />
              )}
            </div>

            {/* Event content */}
            <div className="flex-1 pb-6">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium">{label}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatDate(event.eventDate)}
                    {event.position && ` • ${event.position.position}`}
                    {event.user && ` • ${event.user.name}`}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-sm">{event.description}</p>
            </div>
          </div>
        )
      })}
      {events.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No service events recorded
        </div>
      )}
    </div>
  )
}
