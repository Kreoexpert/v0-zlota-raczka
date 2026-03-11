"use client"

import { useEffect, useRef, useMemo } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet.markercluster"
import "leaflet.markercluster/dist/MarkerCluster.css"
import "leaflet.markercluster/dist/MarkerCluster.Default.css"
import type { InpostLocker } from "./inpost-map"

interface MapComponentProps {
  lockers: InpostLocker[]
  selectedPoint: InpostLocker | null
  onSelect: (locker: InpostLocker) => void
  center: [number, number]
  zoom: number
  onCenterChange: (center: [number, number]) => void
  onZoomChange: (zoom: number) => void
}

// Custom InPost marker icon
const createMarkerIcon = (isSelected: boolean) => {
  return L.divIcon({
    className: "inpost-marker",
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background: ${isSelected ? "#FFCC00" : "#FFCC00"};
        border: 3px solid ${isSelected ? "#D97706" : "#333"};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        transform: ${isSelected ? "scale(1.3)" : "scale(1)"};
        transition: transform 0.2s ease;
      ">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <line x1="3" y1="9" x2="21" y2="9"/>
          <line x1="9" y1="21" x2="9" y2="9"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  })
}

export default function InpostMapLeaflet({
  lockers,
  selectedPoint,
  onSelect,
  center,
  zoom,
  onCenterChange,
  onZoomChange,
}: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<L.MarkerClusterGroup | null>(null)
  const selectedMarkerRef = useRef<L.Marker | null>(null)

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    // Create map
    const map = L.map(containerRef.current, {
      center: center,
      zoom: zoom,
      zoomControl: true,
    })

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    // Create marker cluster group
    const markers = L.markerClusterGroup({
      chunkedLoading: true,
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      iconCreateFunction: (cluster: L.MarkerCluster) => {
        const count = cluster.getChildCount()
        return L.divIcon({
          html: `<div style="
            background: #FFCC00;
            border: 3px solid #333;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
            color: #333;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">${count}</div>`,
          className: "inpost-cluster",
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        })
      },
    })

    map.addLayer(markers)
    markersRef.current = markers
    mapRef.current = map

    // Listen for map events
    map.on("moveend", () => {
      const c = map.getCenter()
      onCenterChange([c.lat, c.lng])
    })

    map.on("zoomend", () => {
      onZoomChange(map.getZoom())
    })

    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = null
    }
  }, [])

  // Update center and zoom when props change
  useEffect(() => {
    if (!mapRef.current) return
    const currentCenter = mapRef.current.getCenter()
    const currentZoom = mapRef.current.getZoom()
    
    if (
      Math.abs(currentCenter.lat - center[0]) > 0.0001 ||
      Math.abs(currentCenter.lng - center[1]) > 0.0001 ||
      currentZoom !== zoom
    ) {
      mapRef.current.setView(center, zoom, { animate: true })
    }
  }, [center, zoom])

  // Add markers for lockers
  useEffect(() => {
    if (!markersRef.current || !mapRef.current) return

    // Clear existing markers
    markersRef.current.clearLayers()
    if (selectedMarkerRef.current) {
      mapRef.current.removeLayer(selectedMarkerRef.current)
      selectedMarkerRef.current = null
    }

    // Add markers for all lockers
    const markerArray: L.Marker[] = []
    
    lockers.forEach((locker) => {
      const isSelected = selectedPoint?.name === locker.name
      
      if (isSelected) {
        // Selected marker is not in cluster
        const marker = L.marker([locker.location.latitude, locker.location.longitude], {
          icon: createMarkerIcon(true),
          zIndexOffset: 1000,
        })
        
        marker.bindPopup(`
          <div style="min-width: 200px;">
            <strong style="font-size: 14px; color: #333;">${locker.name}</strong>
            <p style="margin: 4px 0 0; font-size: 12px; color: #666;">${locker.address.line1}</p>
            <p style="margin: 2px 0 0; font-size: 12px; color: #666;">${locker.address.line2}</p>
            ${locker.location_description ? `<p style="margin: 6px 0 0; font-size: 11px; color: #888; font-style: italic;">${locker.location_description}</p>` : ""}
            <p style="margin: 8px 0 0; font-size: 12px; color: #16a34a; font-weight: 600;">Wybrany paczkomat</p>
          </div>
        `)
        
        marker.addTo(mapRef.current!)
        selectedMarkerRef.current = marker
        marker.openPopup()
      } else {
        const marker = L.marker([locker.location.latitude, locker.location.longitude], {
          icon: createMarkerIcon(false),
        })
        
        marker.bindPopup(`
          <div style="min-width: 200px;">
            <strong style="font-size: 14px; color: #333;">${locker.name}</strong>
            <p style="margin: 4px 0 0; font-size: 12px; color: #666;">${locker.address.line1}</p>
            <p style="margin: 2px 0 0; font-size: 12px; color: #666;">${locker.address.line2}</p>
            ${locker.location_description ? `<p style="margin: 6px 0 0; font-size: 11px; color: #888; font-style: italic;">${locker.location_description}</p>` : ""}
            <button 
              onclick="window.dispatchEvent(new CustomEvent('inpost-select', { detail: '${locker.name}' }))"
              style="
                margin-top: 8px;
                background: #FFCC00;
                border: none;
                padding: 8px 16px;
                border-radius: 6px;
                font-weight: 600;
                font-size: 12px;
                cursor: pointer;
                width: 100%;
              "
            >
              Wybierz ten paczkomat
            </button>
          </div>
        `)
        
        marker.on("click", () => {
          onSelect(locker)
        })
        
        markerArray.push(marker)
      }
    })

    markersRef.current.addLayers(markerArray)

    // Listen for popup button clicks
    const handlePopupSelect = (e: CustomEvent<string>) => {
      const locker = lockers.find((l) => l.name === e.detail)
      if (locker) {
        onSelect(locker)
      }
    }

    window.addEventListener("inpost-select", handlePopupSelect as EventListener)

    return () => {
      window.removeEventListener("inpost-select", handlePopupSelect as EventListener)
    }
  }, [lockers, selectedPoint, onSelect])

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full"
      style={{ minHeight: "100%" }}
    />
  )
}
