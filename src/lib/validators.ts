import { z } from 'zod'

export const unitReadingSchema = z.object({
  unitId: z.string().min(1, 'Unit is required'),
  readingDate: z.date({
    required_error: 'Date is required',
  }),
  hmValue: z.coerce.number().int().min(0).optional().nullable(),
  kmValue: z.coerce.number().int().min(0).optional().nullable(),
  shift: z.enum(['day', 'night', 'none']).optional().nullable(),
}).refine(
  (data) => data.hmValue !== undefined || data.kmValue !== undefined,
  { message: 'At least one of HM or KM value is required' }
)

export const tyreSchema = z.object({
  serialNumber: z.string().min(1, 'Serial number is required'),
  brand: z.string().min(1, 'Brand is required'),
  size: z.string().min(1, 'Size is required'),
  pattern: z.string().min(1, 'Pattern is required'),
  otdMm: z.coerce.number().min(0).default(50),
})

export const unitSchema = z.object({
  unitId: z.string().min(1, 'Unit ID is required'),
  vehicleType: z.string().min(1, 'Vehicle type is required'),
  vehicleModel: z.string().min(1, 'Vehicle model is required'),
  mileage: z.coerce.number().int().min(0).default(0),
})

export const serviceEventSchema = z.object({
  unitId: z.string().min(1, 'Unit is required'),
  eventType: z.enum(['pressure_adjustment', 'tyre_rotation', 'scheduled_inspection', 'puncture_repair', 'replacement']),
  description: z.string().min(1, 'Description is required'),
  eventDate: z.date({
    required_error: 'Date is required',
  }),
  positionId: z.string().optional().nullable(),
})

export const maintenanceAlertSchema = z.object({
  unitId: z.string().min(1, 'Unit is required'),
  position: z.string().min(1, 'Position is required'),
  hmKm: z.coerce.number().int().min(0),
  condition: z.enum(['limit_reached', 'approaching_limit', 'uneven_wear']),
  action: z.enum(['INSPECT', 'SCHEDULE', 'REVIEW']),
})

export type UnitReadingInput = z.infer<typeof unitReadingSchema>
export type TyreInput = z.infer<typeof tyreSchema>
export type UnitInput = z.infer<typeof unitSchema>
export type ServiceEventInput = z.infer<typeof serviceEventSchema>
export type MaintenanceAlertInput = z.infer<typeof maintenanceAlertSchema>
