"use server"

import { createClient } from "@/lib/supabase/server"
import {
  getServiceStructure,
  valuateOrder,
  sendOrder,
  getWaybill,
  cancelOrder,
  type ApaczkaOrderData,
} from "@/lib/apaczka"

// ========== GET SERVICES ==========
export async function fetchApaczkaServices() {
  try {
    const data = await getServiceStructure()
    // Filter to domestic door-to-door services only
    const services = (data.services || [])
      .filter((s) => s.domestic === "1" && s.door_to_door === "1")
      .map((s) => ({
        service_id: s.service_id,
        name: s.name,
        supplier: s.supplier,
      }))
    return { success: true, services }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Blad pobierania serwisow"
    return { success: false, error: message, services: [] }
  }
}

// ========== VALUATE ==========
export async function valuateShipment(
  orderId: string,
  serviceId: number,
  packageData: { weight: number; length: number; width: number; height: number }
) {
  try {
    const supabase = await createClient()
    const { data: order, error: orderError } = await supabase
      .from("shop_orders")
      .select("*")
      .eq("id", orderId)
      .single()

    if (orderError || !order) {
      return { success: false, error: "Nie znaleziono zamowienia" }
    }

    const apaczkaData: ApaczkaOrderData = {
      service_id: serviceId,
      receiver: {
        name: order.customer_name,
        contact_person: order.customer_name,
        email: order.customer_email,
        phone: order.customer_phone || "",
        line1: order.shipping_address || "",
        postal_code: order.shipping_postal_code || "",
        city: order.shipping_city || "",
        country_code: "PL",
      },
      shipments: [
        {
          weight: packageData.weight,
          length: packageData.length,
          width: packageData.width,
          height: packageData.height,
          is_nstd: false,
          shipment_type_code: "PACZKA",
        },
      ],
    }

    const result = await valuateOrder(apaczkaData)
    return { success: true, priceTable: result.price_table }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Blad wyceny"
    return { success: false, error: message }
  }
}

// ========== SEND ORDER ==========
export async function createApaczkaShipment(
  orderId: string,
  serviceId: number,
  packageData: { weight: number; length: number; width: number; height: number }
) {
  try {
    const supabase = await createClient()
    const { data: order, error: orderError } = await supabase
      .from("shop_orders")
      .select("*")
      .eq("id", orderId)
      .single()

    if (orderError || !order) {
      return { success: false, error: "Nie znaleziono zamowienia" }
    }

    const apaczkaData: ApaczkaOrderData = {
      service_id: serviceId,
      receiver: {
        name: order.customer_name,
        contact_person: order.customer_name,
        email: order.customer_email,
        phone: order.customer_phone || "",
        line1: order.shipping_address || "",
        postal_code: order.shipping_postal_code || "",
        city: order.shipping_city || "",
        country_code: "PL",
      },
      shipments: [
        {
          weight: packageData.weight,
          length: packageData.length,
          width: packageData.width,
          height: packageData.height,
          is_nstd: false,
          shipment_type_code: "PACZKA",
        },
      ],
      content: "Narzedzia Erbauer",
    }

    const result = await sendOrder(apaczkaData)
    const apaczkaOrder = result.order

    // Update order in database
    await supabase
      .from("shop_orders")
      .update({
        apaczka_order_id: apaczkaOrder.id,
        apaczka_waybill_number: apaczkaOrder.waybill_number,
        apaczka_tracking_url: apaczkaOrder.tracking_url,
        apaczka_status: apaczkaOrder.status,
        apaczka_service_id: apaczkaOrder.service_name,
        package_weight: packageData.weight,
        package_length: packageData.length,
        package_width: packageData.width,
        package_height: packageData.height,
        status: "shipped",
      })
      .eq("id", orderId)

    return {
      success: true,
      apaczkaOrderId: apaczkaOrder.id,
      waybillNumber: apaczkaOrder.waybill_number,
      trackingUrl: apaczkaOrder.tracking_url,
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Blad wysylania zamowienia"
    return { success: false, error: message }
  }
}

// ========== GET WAYBILL (PDF) ==========
export async function fetchWaybill(apaczkaOrderId: string) {
  try {
    const result = await getWaybill(apaczkaOrderId)
    return { success: true, waybill: result.waybill, type: result.type }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Blad pobierania listu przewozowego"
    return { success: false, error: message }
  }
}

// ========== CANCEL ==========
export async function cancelApaczkaShipment(orderId: string) {
  try {
    const supabase = await createClient()
    const { data: order, error: orderError } = await supabase
      .from("shop_orders")
      .select("apaczka_order_id")
      .eq("id", orderId)
      .single()

    if (orderError || !order?.apaczka_order_id) {
      return { success: false, error: "Brak zamowienia Apaczka do anulowania" }
    }

    await cancelOrder(order.apaczka_order_id)

    await supabase
      .from("shop_orders")
      .update({
        apaczka_status: "CANCELLED",
        status: "cancelled",
      })
      .eq("id", orderId)

    return { success: true }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Blad anulowania"
    return { success: false, error: message }
  }
}
