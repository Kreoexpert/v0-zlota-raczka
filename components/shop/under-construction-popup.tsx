import { createClient } from "@/lib/supabase/server"
import Image from "next/image"
import { PopupClient } from "./popup-client"

export async function UnderConstructionPopup() {
  const supabase = await createClient()

  const { data: popupSettings } = await supabase
    .from("shop_popup_settings")
    .select("*")
    .single()

  if (!popupSettings || !popupSettings.enabled) {
    return null
  }

  return (
    <PopupClient
      title={popupSettings.title}
      description={popupSettings.description}
      imageUrl={popupSettings.image_url}
    />
  )
}
