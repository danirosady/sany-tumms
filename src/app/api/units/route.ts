import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')

    const where = status ? { status } : {}

    const [units, total] = await Promise.all([
      prisma.unit.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          positions: {
            include: { tyre: true }
          },
          _count: {
            select: { readings: true }
          }
        }
      }),
      prisma.unit.count({ where })
    ])

    return NextResponse.json({
      units,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Units API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch units' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const unit = await prisma.unit.create({
      data: {
        unitId: body.unitId,
        vehicleType: body.vehicleType,
        vehicleModel: body.vehicleModel,
        mileage: body.mileage || 0,
        status: body.status || 'active'
      }
    })

    return NextResponse.json(unit, { status: 201 })
  } catch (error) {
    console.error('Create Unit Error:', error)
    return NextResponse.json(
      { error: 'Failed to create unit' },
      { status: 500 }
    )
  }
}
