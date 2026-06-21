"use client"

import { cn } from "@/lib/utils"

interface TyrePositionData {
  position: string
  treadDepth: number
  pressure: number
  condition: string
  tyre?: {
    serialNumber: string
    brand: string
    pattern: string
  }
}

interface ChassisVisualProps {
  positions: TyrePositionData[]
  vehicleType?: string
}

export function ChassisVisual({ positions, vehicleType = "6x4" }: ChassisVisualProps) {
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "critical":
        return "bg-red-500 border-red-600"
      case "warning":
        return "bg-yellow-500 border-yellow-600"
      default:
        return "bg-green-500 border-green-600"
    }
  }

  const getConditionBorder = (condition: string) => {
    switch (condition) {
      case "critical":
        return "ring-2 ring-red-500 ring-offset-2"
      case "warning":
        return "ring-2 ring-yellow-500 ring-offset-2"
      default:
        return ""
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-slate-50 rounded-lg">
      {/* Truck Cab */}
      <div className="w-24 h-16 bg-slate-300 rounded-lg border-2 border-slate-400 flex items-center justify-center">
        <svg className="w-10 h-10 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
          <path d="M3 17h2m12 0h6m-6 0a2 2 0 1 0 4 0m-4 0a2 2 0 1 1-4 0m0 0H3" />
          <path d="M5 12h14l-2 5H7L5 12Z" />
          <path d="M19 6l-2-2H7l-2 2" />
        </svg>
      </div>

      {/* Chassis Frame */}
      <div className="w-full max-w-md bg-slate-400 h-4 rounded" />

      {/* Tyre Positions */}
      <div className="flex justify-center gap-8">
        {/* Front Axle (2 tyres) */}
        <div className="flex gap-4">
          {positions.filter(p => p.position.includes("1") || p.position === "P1").slice(0, 2).map((pos, i) => (
            <div
              key={`front-${i}`}
              className={cn(
                "w-16 h-16 rounded-full border-4 flex flex-col items-center justify-center text-white font-bold",
                getConditionColor(pos.condition),
                getConditionBorder(pos.condition)
              )}
            >
              <span className="text-xs opacity-80">P{i + 1}</span>
              <span className="text-sm">{pos.treadDepth}mm</span>
              <span className="text-xs opacity-70">{pos.pressure} psi</span>
            </div>
          ))}
        </div>

        {/* Rear Axles (4 tyres - dual) */}
        <div className="flex flex-col gap-4">
          {/* Rear Axle 1 */}
          <div className="flex gap-4">
            {positions.filter(p => p.position.includes("3") || p.position === "P3" || p.position.includes("4") || p.position === "P4").slice(0, 2).map((pos, i) => (
              <div
                key={`rear1-${i}`}
                className={cn(
                  "w-16 h-16 rounded-full border-4 flex flex-col items-center justify-center text-white font-bold",
                  getConditionColor(pos.condition),
                  getConditionBorder(pos.condition)
                )}
              >
                <span className="text-xs opacity-80">{pos.position}</span>
                <span className="text-sm">{pos.treadDepth}mm</span>
                <span className="text-xs opacity-70">{pos.pressure} psi</span>
              </div>
            ))}
          </div>
          {/* Rear Axle 2 */}
          <div className="flex gap-4">
            {positions.filter(p => p.position.includes("5") || p.position === "P5" || p.position.includes("6") || p.position === "P6").slice(0, 2).map((pos, i) => (
              <div
                key={`rear2-${i}`}
                className={cn(
                  "w-16 h-16 rounded-full border-4 flex flex-col items-center justify-center text-white font-bold",
                  getConditionColor(pos.condition),
                  getConditionBorder(pos.condition)
                )}
              >
                <span className="text-xs opacity-80">{pos.position}</span>
                <span className="text-sm">{pos.treadDepth}mm</span>
                <span className="text-xs opacity-70">{pos.pressure} psi</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mt-4">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded-full bg-green-500" />
          <span>Good</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded-full bg-yellow-500" />
          <span>Warning</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-4 h-4 rounded-full bg-red-500" />
          <span>Critical</span>
        </div>
      </div>
    </div>
  )
}
