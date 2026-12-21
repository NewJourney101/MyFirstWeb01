export type OwnershipType = 'FARM2HOME_OWNED' | 'FARMER_OWNED'

export type Product = {
  id: number
  name: string
  category: string
  price: number
  unit: string
  origin: string
  farmer: string
  image: string
  stock: number
  ownershipType: OwnershipType
  grade: string
}

export type DashboardMetric = {
  label: string
  value: string
  change?: string
  tone?: 'green' | 'amber' | 'blue'
}
