import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: { unitId: string } }
) {
  try {
    const unit = await prisma.unit.findUnique({
      where: { id: params.unitId },
      include: {
        positions: {
          include: {
            tyre: true
          },
          orderBy: { position: 'asc' }
        },
        readings: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: { user: { select: { name: true } } }
        },
        serviceEvents: {
          orderBy: { eventDate: 'desc' },
          take: 10,
          include: {
            position: true,
            user: { select: { name: true } }
          }
        }
      }
    })

    if (!unit) {
      return NextResponse.json(
        { error: 'Unit not found' },
        { status: 404 }
      )
    }

    // Calculate total readings count
    const totalReadings = await prisma.unitReading.count({
      where: { unitId: params.unitId }
    })

    // Get last reading for mileage calculation
    const lastReading = await prisma.unitReading.findFirst({
      where: { unitId: params.unitId },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({
      ...unit,
      totalReadings,
      lastHm: lastReading?.hmValue,
      lastKm: lastReading?.kmValue
    })
  } catch (error) {
    console.error('Unit Detail API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch unit details' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { unitId: string } }
) {
  try {
    const body = await request.json()

    const unit = await prisma.unit.update({
      where: { id: params.unitId },
      data: {
        vehicleType: body.vehicleType,
        vehicleModel: body.vehicleModel,
        mileage: body.mileage,
        status: body.status
      }
    })

    return NextResponse.json(unit)
  } catch (error) {
    console.error('Update Unit Error:', error)
    return NextResponse.json(
      { error: 'Failed to update unit' },
      { status: 500 }
    )
  }
}
