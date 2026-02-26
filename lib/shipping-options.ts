export interface ShippingOption {
  id: string
  courier: string
  name: string
  type: "door" | "point"
  price: number // brutto w zl
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  { id: "orlen-punkt", courier: "Orlen Paczka", name: "Punkt-Punkt", type: "point", price: 11.97 },
  { id: "dpd-pickup", courier: "DPD", name: "Pickup Punkt-Punkt", type: "point", price: 13.10 },
  { id: "pocztex-kurier", courier: "Pocztex", name: "Kurier Drzwi-Drzwi", type: "door", price: 16.47 },
  { id: "inpost-kurier", courier: "InPost", name: "Kurier", type: "door", price: 16.53 },
  { id: "dhl-pop", courier: "DHL", name: "POP Do punktu", type: "point", price: 16.74 },
  { id: "gls-drzwi", courier: "GLS", name: "Drzwi-Drzwi", type: "door", price: 17.76 },
  { id: "dhl-parcel", courier: "DHL", name: "Parcel Kurier", type: "door", price: 21.86 },
  { id: "fedex-kurier", courier: "FedEx", name: "Kurier", type: "door", price: 22.68 },
  { id: "ups-standard", courier: "UPS", name: "Standard Kurier", type: "door", price: 32.75 },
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
