import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await prisma.maintenanceAlert.deleteMany()
  await prisma.serviceEvent.deleteMany()
  await prisma.unitReading.deleteMany()
  await prisma.tyrePosition.deleteMany()
  await prisma.tyre.deleteMany()
  await prisma.unit.deleteMany()
  await prisma.user.deleteMany()

  console.log('✅ Cleared existing data')

  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: { name: 'John Smith', email: 'j.smith@alexandria.com', role: 'operator' }
    }),
    prisma.user.create({
      data: { name: 'Maria Chen', email: 'm.chen@alexandria.com', role: 'admin' }
    }),
    prisma.user.create({
      data: { name: 'Ahmad Davis', email: 'a.davis@alexandria.com', role: 'manager' }
    }),
    prisma.user.create({
      data: { name: 'Sarah Wilson', email: 's.wilson@alexandria.com', role: 'operator' }
    }),
  ])
  console.log(`✅ Created ${users.length} users`)

  // Create tyre brands and patterns
  const tyreBrands = [
    { brand: 'Michelin', patterns: ['XZY3', 'XDR3', 'XZL'], sizes: ['29.5R25', '27.00R49', '24.00R35'] },
    { brand: 'Bridgestone', patterns: ['V-Steel L3', 'M840', 'R-TRAILER'], sizes: ['29.5R25', '27.00R49'] },
    { brand: 'Goodyear', patterns: ['RT-3B', 'RL-3K', 'SGL'], sizes: ['29.5R25', '24.00R35'] },
    { brand: 'Continental', patterns: ['HCS', 'EM-Master'], sizes: ['29.5R25', '27.00R49'] },
  ]

  // Create tyres (100 tyres)
  const tyres: any[] = []
  let tyreIndex = 1

  for (const tyreBrand of tyreBrands) {
    for (const size of tyreBrand.sizes) {
      for (let i = 0; i < 6; i++) {
        const otd = Math.floor(Math.random() * 45) + 5 // 5-50mm
        const status = otd < 10 ? 'scrapped' : (Math.random() > 0.3 ? 'available' : 'fitted')

        tyres.push({
          serialNumber: `${tyreBrand.brand.substring(0, 2).toUpperCase()}-${String(tyreIndex).padStart(4, '0')}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
          brand: tyreBrand.brand,
          size: size,
          pattern: tyreBrand.patterns[Math.floor(Math.random() * tyreBrand.patterns.length)],
          otdMm: otd,
          status: status
        })
        tyreIndex++
      }
    }
  }

  // Add more tyres to reach ~100
  while (tyres.length < 100) {
    const tyreBrand = tyreBrands[Math.floor(Math.random() * tyreBrands.length)]
    tyres.push({
      serialNumber: `TR-${String(tyreIndex).padStart(4, '0')}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      brand: tyreBrand.brand,
      size: tyreBrand.sizes[Math.floor(Math.random() * tyreBrand.sizes.length)],
      pattern: tyreBrand.patterns[Math.floor(Math.random() * tyreBrand.patterns.length)],
      otdMm: Math.floor(Math.random() * 45) + 5,
      status: 'available'
    })
    tyreIndex++
  }

  const createdTyres = await Promise.all(
    tyres.map(t => prisma.tyre.create({ data: t }))
  )
  console.log(`✅ Created ${createdTyres.length} tyres`)

  // Create units (142 units as per UI reference)
  const vehicleTypes = [
    { type: 'Dump Truck', models: ['Scania G500', 'Hino 500', 'Isuzu Giga', 'FAW 8x4'] },
    { type: 'Truck', models: ['Volvo FMX 440', 'Mercedes Actros', 'MAN TGX'] },
    { type: 'Excavator', models: ['CAT 336F', 'Komatsu PC300', 'Hitachi ZX350'] },
    { type: 'Wheel Loader', models: ['Komatsu WA470', 'CAT 966M', 'Volvo L220'] },
    { type: 'Bulldozer', models: ['CAT D8T', 'Komatsu D155'] },
  ]

  const units: any[] = []
  const unitIdPrefixes = ['DT', 'EX', 'VL', 'BD', 'BWB']

  for (let i = 0; i < 142; i++) {
    const prefix = unitIdPrefixes[Math.floor(Math.random() * unitIdPrefixes.length)]
    const number = String(i + 1).padStart(3, '0')
    const vType = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)]
    const model = vType.models[Math.floor(Math.random() * vType.models.length)]

    units.push({
      unitId: `${prefix}-${number}`,
      vehicleType: vType.type,
      vehicleModel: model,
      mileage: Math.floor(Math.random() * 150000) + 10000,
      status: Math.random() > 0.1 ? 'active' : (Math.random() > 0.5 ? 'maintenance' : 'inactive'),
      addedDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    })
  }

  const createdUnits = await Promise.all(
    units.map(u => prisma.unit.create({ data: u }))
  )
  console.log(`✅ Created ${createdUnits.length} units`)

  // Create tyre positions for each unit and fit tyres
  const fittedTyres = createdTyres.filter(t => t.status === 'fitted')
  let fittedIndex = 0

  for (const unit of createdUnits.slice(0, 100)) { // First 100 units have tyres
    const positionCount = ['Dump Truck', 'Truck'].includes(unit.vehicleType) ? 6 : 4

    for (let p = 1; p <= positionCount; p++) {
      if (fittedIndex < fittedTyres.length) {
        const tyre = fittedTyres[fittedIndex]
        const treadDepth = Math.floor(Math.random() * 30) + 5
        const condition = treadDepth < 8 ? 'critical' : (treadDepth < 15 ? 'warning' : 'good')

        await prisma.tyrePosition.create({
          data: {
            position: `P${p}`,
            treadDepth: treadDepth,
            pressure: Math.floor(Math.random() * 20) + 90, // 90-110 psi
            condition: condition,
            unitId: unit.id,
            tyreId: tyre.id,
            installDate: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
          }
        })
        fittedIndex++
      }
    }
  }
  console.log(`✅ Created tyre positions`)

  // Create unit readings
  const readings: any[] = []
  for (const unit of createdUnits) {
    const readingCount = Math.floor(Math.random() * 10) + 1
    let lastHm = Math.floor(Math.random() * 10000)
    let lastKm = Math.floor(Math.random() * 50000) + 10000

    for (let r = 0; r < readingCount; r++) {
      const daysAgo = Math.floor(Math.random() * 90)
      const user = users[Math.floor(Math.random() * users.length)]

      readings.push({
        unitId: unit.id,
        readingDate: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
        hmValue: lastHm,
        kmValue: lastKm,
        shift: ['day', 'night'][Math.floor(Math.random() * 2)],
        userId: user.id,
        createdAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000)
      })

      lastHm += Math.floor(Math.random() * 50) + 5
      lastKm += Math.floor(Math.random() * 500) + 50
    }
  }

  await prisma.unitReading.createMany({ data: readings })
  console.log(`✅ Created ${readings.length} unit readings`)

  // Create maintenance alerts
  const alerts = []
  for (const unit of createdUnits.slice(0, 10)) {
    const positions = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6']
    const conditions = ['limit_reached', 'approaching_limit', 'uneven_wear']
    const actions = ['INSPECT', 'SCHEDULE', 'REVIEW']

    alerts.push({
      unitId: unit.id,
      position: positions[Math.floor(Math.random() * positions.length)],
      hmKm: Math.floor(Math.random() * 3000) + 5000,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      action: actions[Math.floor(Math.random() * actions.length)],
      status: 'pending'
    })
  }

  await prisma.maintenanceAlert.createMany({ data: alerts })
  console.log(`✅ Created ${alerts.length} maintenance alerts`)

  // Create service events
  const eventTypes = ['pressure_adjustment', 'tyre_rotation', 'scheduled_inspection', 'replacement']
  const events: any[] = []

  for (const unit of createdUnits.slice(0, 50)) {
    const eventCount = Math.floor(Math.random() * 3) + 1
    const user = users[Math.floor(Math.random() * users.length)]

    for (let e = 0; e < eventCount; e++) {
      const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)]
      const daysAgo = Math.floor(Math.random() * 180)

      let description = ''
      switch (eventType) {
        case 'pressure_adjustment':
          description = `Adjusted tyre pressure. Topped up to recommended PSI.`
          break
        case 'tyre_rotation':
          description = `Rotated tyres to even out wear. Moved front tyres to rear.`
          break
        case 'scheduled_inspection':
          description = `Full vehicle inspection completed. All parameters normal.`
          break
        case 'replacement':
          description = `Replaced worn tyre with new one from inventory.`
          break
      }

      events.push({
        unitId: unit.id,
        eventType: eventType,
        description: description,
        eventDate: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
        userId: user.id
      })
    }
  }

  await prisma.serviceEvent.createMany({ data: events })
  console.log(`✅ Created ${events.length} service events`)

  console.log('\n🎉 Database seeding completed!')
  console.log(`   - ${users.length} users`)
  console.log(`   - ${createdTyres.length} tyres`)
  console.log(`   - ${createdUnits.length} units`)
  console.log(`   - ${readings.length} readings`)
  console.log(`   - ${alerts.length} maintenance alerts`)
  console.log(`   - ${events.length} service events`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
