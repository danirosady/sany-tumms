import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const [
      totalUnitsActive,
      totalTyresRunning,
      tyresInSpare,
      tyresScrappedYTD,
      recentLogs,
      maintenanceAlerts,
      tyresByRange
    ] = await Promise.all([
      // Total Units Active
      prisma.unit.count({
        where: { status: 'active' }
      }),

      // Total Tyres Running (fitted)
      prisma.tyre.count({
        where: { status: 'fitted' }
      }),

      // Tyres in Spare (available)
      prisma.tyre.count({
        where: { status: 'available' }
      }),

      // Tyres Scrapped YTD
      prisma.tyre.count({
        where: {
          status: 'scrapped',
          updatedAt: {
            gte: new Date(new Date().getFullYear(), 0, 1) // Jan 1st of current year
          }
        }
      }),

      // Recent Logs (last 10)
      prisma.unitReading.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          unit: { select: { unitId: true } },
          user: { select: { name: true } }
        }
      }),

      // Maintenance Alerts (pending)
      prisma.maintenanceAlert.findMany({
        where: { status: 'pending' },
        take: 5,
        orderBy: { createdAt: 'desc' }
      }),

      // Tyres by HM/KM Range (for chart)
      prisma.tyrePosition.findMany({
        include: {
          tyre: { select: { otdMm: true } },
          unit: {
            include: {
              readings: {
                orderBy: { createdAt: 'desc' },
                take: 1,
                select: { hmValue: true, kmValue: true }
              }
            }
          }
        }
      })
    ])

    // Calculate tyres by HM/KM range
    const rangeBuckets = {
      '0-999': 0,
      '1000-1999': 0,
      '2000-2999': 0,
      '3000-3999': 0,
      '4000-4999': 0,
      '5000-5999': 0,
      '+6000': 0
    }

    tyresByRange.forEach(tp => {
      const lastReading = tp.unit.readings[0]
      const value = lastReading?.hmValue || lastReading?.kmValue || 0

      if (value < 1000) rangeBuckets['0-999']++
      else if (value < 2000) rangeBuckets['1000-1999']++
      else if (value < 3000) rangeBuckets['2000-2999']++
      else if (value < 4000) rangeBuckets['3000-3999']++
      else if (value < 5000) rangeBuckets['4000-4999']++
      else if (value < 6000) rangeBuckets['5000-5999']++
      else rangeBuckets['+6000']++
    })

    return NextResponse.json({
      overview: {
        totalUnitsActive,
        totalTyresRunning,
        tyresInSpare,
        tyresScrappedYTD
      },
      recentLogs: recentLogs.map(log => ({
        id: log.id,
        unitId: log.unit.unitId,
        hmValue: log.hmValue,
        kmValue: log.kmValue,
        shift: log.shift,
        createdAt: log.createdAt,
        user: log.user?.name || 'Unknown'
      })),
      maintenanceAlerts,
      tyresByRange: Object.entries(rangeBuckets).map(([range, count]) => ({
        range,
        count
      }))
    })
  } catch (error) {
    console.error('Dashboard API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}
