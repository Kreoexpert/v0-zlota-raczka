import { NextResponse } from "next/server"

// InPost public API for Poland lockers
const INPOST_API_URL = "https://api-pl-points.easypack24.net/v1/points"

interface InpostApiPoint {
  name: string
  type: string[]
  status: string
  location: {
    latitude: number
    longitude: number
  }
  location_description?: string
  opening_hours?: string
  address: {
    line1: string
    line2: string
  }
  address_details?: {
    city: string
    post_code: string
    street: string
    building_number: string
  }
}

interface InpostApiResponse {
  items: InpostApiPoint[]
  count: number
  total_pages: number
  page: number
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get("city")
    const search = searchParams.get("search")
    
    // Build query parameters
    const params = new URLSearchParams({
      // Only parcel lockers (not POP or other types)
      type: "parcel_locker",
      status: "Operating",
      per_page: "5000", // Get all lockers
      fields: "name,type,status,location,location_description,address,address_details,opening_hours",
    })

    if (city) {
      params.append("city", city)
    }

    if (search) {
      params.append("relative_point", search)
    }

    const response = await fetch(`${INPOST_API_URL}?${params.toString()}`, {
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      // Cache for 1 hour since locker data doesn't change often
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error(`InPost API error: ${response.status}`)
    }

    const data: InpostApiResponse = await response.json()

    // Transform to our format
    const lockers = data.items.map((point) => ({
      name: point.name,
      address: {
        line1: point.address.line1,
        line2: point.address.line2,
      },
      location: {
        latitude: point.location.latitude,
        longitude: point.location.longitude,
      },
      location_description: point.location_description || null,
      opening_hours: point.opening_hours || null,
      type: point.type,
    }))

    return NextResponse.json({
      lockers,
      count: lockers.length,
    })
  } catch (error) {
    console.error("[v0] Error fetching InPost lockers:", error)
    
    return NextResponse.json(
      { error: "Nie udalo sie pobrac listy paczkomatow", lockers: [] },
      { status: 500 }
    )
  }
}
