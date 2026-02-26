export interface ShippingOption {
  id: string
  courier: string
  name: string
  description: string
  type: "paczkomat" | "dom"
  price: number // brutto w zl
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  // Paczkomat - Paczkomat
  { id: "inpost-pp-mini", courier: "InPost", name: "Paczkomat - Paczkomat", description: "Mini: max. 4 x 23 x 40 cm do 3 kg", type: "paczkomat", price: 11.99 },
  { id: "inpost-pp-mala", courier: "InPost", name: "Paczkomat - Paczkomat", description: "Mala: max. 8 x 38 x 64 cm do 25 kg", type: "paczkomat", price: 16.99 },
  { id: "inpost-pp-srednia", courier: "InPost", name: "Paczkomat - Paczkomat", description: "Srednia: max. 19 x 38 x 64 cm do 25 kg", type: "paczkomat", price: 18.99 },
  { id: "inpost-pp-duza", courier: "InPost", name: "Paczkomat - Paczkomat", description: "Duza: max. 41 x 38 x 64 cm do 25 kg", type: "paczkomat", price: 20.99 },
  // Paczkomat - Dom
  { id: "inpost-pd-mini", courier: "InPost", name: "Paczkomat - Dom", description: "Mini: max. 4 x 23 x 40 cm do 3 kg", type: "dom", price: 14.99 },
  { id: "inpost-pd-mala", courier: "InPost", name: "Paczkomat - Dom", description: "Mala: max. 8 x 38 x 64 cm do 25 kg", type: "dom", price: 19.99 },
  { id: "inpost-pd-srednia", courier: "InPost", name: "Paczkomat - Dom", description: "Srednia: max. 19 x 38 x 64 cm do 25 kg", type: "dom", price: 20.99 },
  { id: "inpost-pd-duza", courier: "InPost", name: "Paczkomat - Dom", description: "Duza: max. 41 x 38 x 64 cm do 25 kg", type: "dom", price: 25.99 },
]

export const FREE_SHIPPING_THRESHOLD = 500

export function getShippingOption(id: string): ShippingOption | undefined {
  return SHIPPING_OPTIONS.find((o) => o.id === id)
}

export function getShippingCost(optionId: string, subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  const option = getShippingOption(optionId)
  return option?.price ?? 0
}
