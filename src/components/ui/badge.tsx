import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success:
          "border-transparent bg-green-100 text-green-800",
        warning:
          "border-transparent bg-yellow-100 text-yellow-800",
        danger:
          "border-transparent bg-red-100 text-red-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

// Status dot variant
const statusDotVariants = cva(
  "inline-flex items-center gap-1.5",
  {
    variants: {
      status: {
        active: "text-green-600",
        available: "text-green-600",
        fitted: "text-blue-600",
        inactive: "text-gray-500",
        maintenance: "text-yellow-600",
        warning: "text-yellow-600",
        critical: "text-red-600",
        scrapped: "text-red-600",
      },
    },
    defaultVariants: {
      status: "active",
    },
  }
)

function StatusDot({ status, className }: { status: string; className?: string }) {
  const colorMap: Record<string, string> = {
    active: "bg-green-500",
    available: "bg-green-500",
    fitted: "bg-blue-500",
    inactive: "bg-gray-500",
    maintenance: "bg-yellow-500",
    warning: "bg-yellow-500",
    critical: "bg-red-500",
    scrapped: "bg-red-500",
  }

  return (
    <span className={cn("flex items-center gap-1.5", status !== undefined && statusDotVariants({ status: status as any, className }))}>
      <span className={cn("h-2 w-2 rounded-full", colorMap[status] || "bg-gray-500")} />
      <span className="capitalize">{status}</span>
    </span>
  )
}

export { Badge, badgeVariants, StatusDot }
