import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date))
}

export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(date))
}

export function getRelativeTime(date: Date | string): string {
  const now = new Date()
  const then = new Date(date)
  const diff = now.getTime() - then.getTime()

  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

export function getTreadCondition(treadDepth: number, maxTread: number = 50): string {
  const percentage = (treadDepth / maxTread) * 100
  if (percentage <= 15) return 'critical'
  if (percentage <= 40) return 'warning'
  return 'good'
}

export function getTreadColor(condition: string): string {
  switch (condition) {
    case 'critical': return 'text-red-500'
    case 'warning': return 'text-yellow-500'
    default: return 'text-green-500'
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'active': return 'text-green-500'
    case 'inactive': return 'text-gray-500'
    case 'maintenance': return 'text-yellow-500'
    case 'available': return 'text-green-500'
    case 'fitted': return 'text-blue-500'
    case 'scrapped': return 'text-red-500'
    default: return 'text-gray-500'
  }
}
