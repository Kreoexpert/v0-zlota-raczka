import { NextResponse } from "next/server"

// InPost public API for Poland lockers - paginated endpoint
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

// Cache for lockers data
let lockersCache: {
  data: ReturnType<typeof transformLockers> | null
  timestamp: number
} = {
  data: null,
  timestamp: 0,
}

const CACHE_DURATION = 60 * 60 * 1000 // 1 hour in milliseconds

function transformLockers(items: InpostApiPoint[]) {
  return items.map((point) => ({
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
}

async function fetchAllLockers(): Promise<InpostApiPoint[]> {
  const allLockers: InpostApiPoint[] = []
  let page = 1
  let totalPages = 1
  const perPage = 1000 // Maximum allowed by InPost API
  
  console.log("[v0] Starting to fetch all InPost lockers...")
  
  while (page <= totalPages) {
    const params = new URLSearchParams({
      type: "parcel_locker",
      status: "Operating",
      per_page: perPage.toString(),
      page: page.toString(),
      fields: "name,type,status,location,location_description,address,address_details,opening_hours",
    })

    const response = await fetch(`${INPOST_API_URL}?${params.toString()}`, {
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`InPost API error: ${response.status}`)
    }

    const data: InpostApiResponse = await response.json()
    
    allLockers.push(...data.items)
    totalPages = data.total_pages
    
    console.log(`[v0] Fetched page ${page}/${totalPages}, got ${data.items.length} lockers, total: ${allLockers.length}`)
    
    page++
  }
  
  console.log(`[v0] Finished fetching all lockers. Total: ${allLockers.length}`)
  
  return allLockers
}

export async function GET() {
  try {
    // Check if we have valid cached data
    const now = Date.now()
    if (lockersCache.data && now - lockersCache.timestamp < CACHE_DURATION) {
      console.log(`[v0] Returning cached lockers data (${lockersCache.data.length} lockers)`)
      return NextResponse.json({
        lockers: lockersCache.data,
        count: lockersCache.data.length,
        cached: true,
      })
    }

    // Fetch all lockers from all pages
    const allLockers = await fetchAllLockers()
    
    // Transform to our format
    const lockers = transformLockers(allLockers)
    
    // Update cache
    lockersCache = {
      data: lockers,
      timestamp: now,
    }

    return NextResponse.json({
      lockers,
      count: lockers.length,
      cached: false,
    })
  } catch (error) {
    console.error("[v0] Error fetching InPost lockers:", error)
    
    // If we have stale cache data, return it instead of error
    if (lockersCache.data) {
      console.log("[v0] Returning stale cache due to error")
      return NextResponse.json({
        lockers: lockersCache.data,
        count: lockersCache.data.length,
        cached: true,
        stale: true,
      })
    }
    
    return NextResponse.json(
      { error: "Nie udalo sie pobrac listy paczkomatow", lockers: [] },
      { status: 500 }
    )
  }
}
