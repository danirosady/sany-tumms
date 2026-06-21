import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const readings = await prisma.unitReading.findMany({
      take: 20,
      orderBy: { createdAt: 'desc' },
      include: {
        unit: { select: { unitId: true, vehicleType: true } },
        user: { select: { name: true } }
      }
    })

    return NextResponse.json(readings)
  } catch (error) {
    console.error('Readings API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch readings' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate: HM/KM cannot be lower than previous reading
    const lastReading = await prisma.unitReading.findFirst({
      where: { unitId: body.unitId },
      orderBy: { createdAt: 'desc' }
    })

    if (body.hmValue && lastReading?.hmValue && body.hmValue < lastReading.hmValue) {
      return NextResponse.json(
        { error: `HM value cannot be lower than previous (${lastReading.hmValue})` },
        { status: 400 }
      )
    }

    if (body.kmValue && lastReading?.kmValue && body.kmValue < lastReading.kmValue) {
      return NextResponse.json(
        { error: `KM value cannot be lower than previous (${lastReading.kmValue})` },
        { status: 400 }
      )
    }

    const reading = await prisma.unitReading.create({
      data: {
        unitId: body.unitId,
        readingDate: body.readingDate ? new Date(body.readingDate) : new Date(),
        hmValue: body.hmValue,
        kmValue: body.kmValue,
        shift: body.shift,
        userId: body.userId
      },
      include: {
        unit: { select: { unitId: true } },
        user: { select: { name: true } }
      }
    })

    // Update unit mileage if km is provided
    if (body.kmValue) {
      await prisma.unit.update({
        where: { id: body.unitId },
        data: { mileage: body.kmValue }
      })
    }

    return NextResponse.json(reading, { status: 201 })
  } catch (error) {
    console.error('Create Reading Error:', error)
    return NextResponse.json(
      { error: 'Failed to create reading' },
      { status: 500 }
    )
  }
}
