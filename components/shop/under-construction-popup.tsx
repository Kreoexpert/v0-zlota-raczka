import { createClient } from "@/lib/supabase/server"
import Image from "next/image"
import { PopupClient } from "./popup-client"

export async function UnderConstructionPopup() {
  const supabase = await createClient()

  const { data: popupSettings, error } = await supabase
    .from("shop_popup_settings")
    .select("*")
    .single()

  // Check is_enabled (correct column name from database)
  if (error || !popupSettings || !popupSettings.is_enabled) {
    return null
  }

  return (
    <PopupClient
      title={popupSettings.title || "Sklep"}
      description={popupSettings.description || ""}
      imageUrl={popupSettings.image_url}
    />
  )
}
