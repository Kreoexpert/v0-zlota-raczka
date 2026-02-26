import "server-only"
import { createHmac } from "crypto"

const APACZKA_API_URL = "https://www.apaczka.pl/api/v2"
const APACZKA_APP_ID = process.env.APACZKA_APP_ID!
const APACZKA_APP_SECRET = process.env.APACZKA_APP_SECRET!

// Sender data - hardcoded for Zlota Raczka
export const SENDER = {
  country_code: "PL",
  name: "D&P Service Partner Damian Fratczak",
  line1: "Jana Blatona 1",
  line2: "",
  postal_code: "01-494",
  state_code: "",
  city: "Warszawa",
  is_residential: 0,
  contact_person: "Damian Fratczak",
  email: "biuro@kreoexpert.pl",
  phone: "660771120",
  foreign_address_id: "",
}

function generateSignature(
  appId: string,
  route: string,
  data: string,
  expires: number
): string {
  const stringToSign = `${appId}:${route}:${data}:${expires}`
  return createHmac("sha256", APACZKA_APP_SECRET)
    .update(stringToSign)
    .digest("hex")
}

async function apaczkaRequest(
  route: string,
  requestData: Record<string, unknown> = {}
) {
  const expires = Math.floor(Date.now() / 1000) + 600 // 10 min
  const dataJson = JSON.stringify(requestData)
  const signature = generateSignature(APACZKA_APP_ID, route, dataJson, expires)

  const formData = new URLSearchParams()
  formData.append("app_id", APACZKA_APP_ID)
  formData.append("request", dataJson)
  formData.append("expires", String(expires))
  formData.append("signature", signature)

  const url = `${APACZKA_API_URL}${route}`

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData.toString(),
    cache: "no-store",
  })

  const json = await response.json()

  if (json.status !== 200) {
    throw new Error(json.message || `Apaczka API error: ${json.status}`)
  }

  return json.response
}

// ========== API METHODS ==========

export interface ApaczkaService {
  service_id: string
  name: string
  supplier: string
  domestic: string
  pickup_courier: string
  door_to_door: string
}

export async function getServiceStructure(): Promise<{
  services: ApaczkaService[]
  options: Record<string, { type: string; name: string; desc: string }>
}> {
  return apaczkaRequest("/service_structure/")
}

export interface ApaczkaValuation {
  price_table: Record<
    string,
    { price: string; price_gross: string }
  >
}

export interface ApaczkaOrderData {
  service_id: number
  receiver: {
    name: string
    contact_person: string
    email: string
    phone: string
    line1: string
    line2?: string
    postal_code: string
    city: string
    country_code: string
  }
  shipments: Array<{
    weight: number
    length: number
    width: number
    height: number
    is_nstd: boolean
    shipment_type_code: string
  }>
  pickup_type?: string
  content?: string
  comment?: string
  cod_amount?: number
}

function buildOrderStructure(data: ApaczkaOrderData) {
  return {
    service_id: data.service_id,
    address: {
      sender: SENDER,
      receiver: {
        country_code: data.receiver.country_code || "PL",
        name: data.receiver.name,
        line1: data.receiver.line1,
        line2: data.receiver.line2 || "",
        postal_code: data.receiver.postal_code,
        state_code: "",
        city: data.receiver.city,
        is_residential: 1,
        contact_person: data.receiver.contact_person,
        email: data.receiver.email,
        phone: data.receiver.phone.replace(/[^0-9+]/g, ""),
        foreign_address_id: "",
      },
    },
    option: {
      31: 1, // SMS notification
    },
    notification: {
      new: { isReceiverEmail: 1, isReceiverSms: 0, isSenderEmail: 1 },
      sent: { isReceiverEmail: 1, isReceiverSms: 1, isSenderEmail: 1, isSenderSms: 0 },
      exception: { isReceiverEmail: 1, isReceiverSms: 0, isSenderEmail: 1, isSenderSms: 0 },
      delivered: { isReceiverEmail: 1, isReceiverSms: 1, isSenderEmail: 1, isSenderSms: 0 },
    },
    pickup: {
      type: data.pickup_type || "COURIER",
    },
    shipment: data.shipments.map((s) => ({
      weight: s.weight,
      length: s.length,
      width: s.width,
      height: s.height,
      is_nstd: s.is_nstd,
      shipment_type_code: s.shipment_type_code || "PACZKA",
    })),
    comment: data.comment || "",
    content: data.content || "Narzedzia",
  }
}

export async function valuateOrder(
  data: ApaczkaOrderData
): Promise<ApaczkaValuation> {
  const order = buildOrderStructure(data)
  return apaczkaRequest("/order_valuation/", { order })
}

export interface ApaczkaOrderResponse {
  order: {
    id: string
    service_id: string
    service_name: string
    waybill_number: string
    tracking_url: string
    status: string
  }
}

export async function sendOrder(
  data: ApaczkaOrderData
): Promise<ApaczkaOrderResponse> {
  const order = buildOrderStructure(data)
  return apaczkaRequest("/order_send/", { order })
}

export async function getWaybill(
  orderId: string
): Promise<{ waybill: string; type: string }> {
  return apaczkaRequest(`/waybill/${orderId}/`)
}

export async function getOrderDetails(orderId: string) {
  return apaczkaRequest(`/order/${orderId}/`)
}

export async function cancelOrder(orderId: string) {
  return apaczkaRequest(`/cancel_order/${orderId}/`)
}

export async function getOrders(page = 1, limit = 10) {
  return apaczkaRequest("/orders/", { page, limit })
}
