import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const brand = searchParams.get('brand')
    const size = searchParams.get('size')
    const status = searchParams.get('status')

    const where: any = {}
    if (brand) where.brand = brand
    if (size) where.size = size
    if (status) where.status = status

    const [tyres, total] = await Promise.all([
      prisma.tyre.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.tyre.count({ where })
    ])

    // Get unique brands and sizes for filters
    const [brands, sizes] = await Promise.all([
      prisma.tyre.findMany({
        select: { brand: true },
        distinct: ['brand']
      }),
      prisma.tyre.findMany({
        select: { size: true },
        distinct: ['size']
      })
    ])

    return NextResponse.json({
      tyres,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      filters: {
        brands: brands.map(b => b.brand),
        sizes: sizes.map(s => s.size)
      }
    })
  } catch (error) {
    console.error('Tyres API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tyres' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const tyre = await prisma.tyre.create({
      data: {
        serialNumber: body.serialNumber,
        brand: body.brand,
        size: body.size,
        pattern: body.pattern,
        otdMm: body.otdMm || 50,
        status: body.status || 'available'
      }
    })

    return NextResponse.json(tyre, { status: 201 })
  } catch (error) {
    console.error('Create Tyre Error:', error)
    return NextResponse.json(
      { error: 'Failed to create tyre' },
      { status: 500 }
    )
  }
}
