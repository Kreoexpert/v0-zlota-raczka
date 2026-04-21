"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  ArrowUp,
  ArrowDown,
  Save,
  Eye,
  EyeOff,
  Loader2,
  GripVertical,
  Check,
  RotateCcw,
  Layout,
} from "lucide-react"

interface PageSection {
  id: string
  section_key: string
  title: string
  subtitle: string | null
  description: string | null
  is_visible: boolean
  sort_order: number
  extra_data: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

const SECTION_LABELS: Record<string, string> = {
  hero: "Sekcja Hero (powitanie)",
  services: "Nasze Uslugi",
  bathroom: "Remonty Lazienek",
  panels: "Panele i Okladziny",
  infrared: "Ogrzewanie na Podczerwien",
  whyus: "Dlaczego My",
  compare: "Porownanie",
  howwework: "Jak Pracujemy",
  servicearea: "Obszar Dzialania",
  faq: "FAQ",
  contact: "Kontakt",
}

export function AdminSectionsTab() {
  const [sections, setSections] = useState<PageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [reordering, setReordering] = useState(false)



  useEffect(() => {
    fetchSections()
  }, [])

  const fetchSections = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/sections')
      const data = await res.json()
      if (data) {
        setSections(data)
      }
    } catch (error) {
      console.error("Blad pobierania sekcji:", error)
    }
    setLoading(false)
  }

  const updateSection = (id: string, field: keyof PageSection, value: unknown) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    )
  }

  const saveSection = async (section: PageSection) => {
    setSaving(section.id)
    try {
      const res = await fetch('/api/admin/sections', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: section.id,
          title: section.title,
          subtitle: section.subtitle,
          description: section.description,
          is_visible: section.is_visible,
          sort_order: section.sort_order,
          extra_data: section.extra_data,
        })
      })

      if (!res.ok) {
        console.error("Blad zapisu")
      } else {
        setSavedId(section.id)
        setTimeout(() => setSavedId(null), 2000)
      }
    } catch (error) {
      console.error("Blad zapisu:", error)
    }
    setSaving(null)
  }

  const moveSection = async (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= sections.length) return

    setReordering(true)
    const newSections = [...sections]
    const temp = newSections[index]
    newSections[index] = newSections[newIndex]
    newSections[newIndex] = temp

    // Update sort_order values
    const updated = newSections.map((s, i) => ({ ...s, sort_order: i + 1 }))
    setSections(updated)

    // Save both to DB
    const promises = [
      fetch('/api/admin/sections', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id: updated[index].id, 
          sort_order: updated[index].sort_order,
          title: updated[index].title,
          subtitle: updated[index].subtitle,
          description: updated[index].description,
          is_visible: updated[index].is_visible,
        })
      }),
      fetch('/api/admin/sections', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id: updated[newIndex].id, 
          sort_order: updated[newIndex].sort_order,
          title: updated[newIndex].title,
          subtitle: updated[newIndex].subtitle,
          description: updated[newIndex].description,
          is_visible: updated[newIndex].is_visible,
        })
      }),
    ]

    await Promise.all(promises)
    setReordering(false)
  }

  const toggleVisibility = async (section: PageSection) => {
    const newVisible = !section.is_visible
    updateSection(section.id, "is_visible", newVisible)

    await fetch('/api/admin/sections', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        id: section.id,
        is_visible: newVisible,
        title: section.title,
        subtitle: section.subtitle,
        description: section.description,
        sort_order: section.sort_order,
      })
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Ladowanie sekcji...</span>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header info */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-center gap-3">
            <Layout className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Zarzadzaj sekcjami strony glownej
              </p>
              <p className="text-xs text-muted-foreground">
                Edytuj tytuly, opisy, zmieniaj kolejnosc strzalkami i wlaczaj/wylaczaj sekcje. Zmiany widoczne po odswiezeniu strony glownej.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sections list */}
      {sections.map((section, index) => (
        <Card
          key={section.id}
          className={`transition-all duration-200 ${
            !section.is_visible ? "opacity-60 border-dashed" : "border-border"
          } ${savedId === section.id ? "ring-2 ring-green-500/50" : ""}`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex flex-col gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    disabled={index === 0 || reordering}
                    onClick={() => moveSection(index, "up")}
                    aria-label="Przenies w gore"
                  >
                    <ArrowUp className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    disabled={index === sections.length - 1 || reordering}
                    onClick={() => moveSection(index, "down")}
                    aria-label="Przenies w dol"
                  >
                    <ArrowDown className="h-3 w-3" />
                  </Button>
                </div>
                <GripVertical className="h-4 w-4 text-muted-foreground" />
                <div>
                  <CardTitle className="text-base">
                    <span className="text-muted-foreground text-sm mr-2">#{section.sort_order}</span>
                    {SECTION_LABELS[section.section_key] || section.section_key}
                  </CardTitle>
                  <span className="text-xs text-muted-foreground font-mono">{section.section_key}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Visibility toggle */}
                <div className="flex items-center gap-2">
                  {section.is_visible ? (
                    <Eye className="h-4 w-4 text-green-500" />
                  ) : (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  )}
                  <Switch
                    checked={section.is_visible}
                    onCheckedChange={() => toggleVisibility(section)}
                    aria-label={`${section.is_visible ? "Ukryj" : "Pokaz"} sekcje ${SECTION_LABELS[section.section_key]}`}
                  />
                </div>

                {/* Save button */}
                <Button
                  size="sm"
                  onClick={() => saveSection(section)}
                  disabled={saving === section.id}
                  className={`gap-1 ${savedId === section.id ? "bg-green-600 hover:bg-green-600" : ""}`}
                >
                  {saving === section.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : savedId === section.id ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Save className="h-3 w-3" />
                  )}
                  {savedId === section.id ? "Zapisano" : "Zapisz"}
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Title */}
            <div>
              <Label htmlFor={`title-${section.id}`} className="text-xs text-muted-foreground">
                Tytul sekcji
              </Label>
              <Input
                id={`title-${section.id}`}
                value={section.title || ""}
                onChange={(e) => updateSection(section.id, "title", e.target.value)}
                className="mt-1 bg-secondary border-border"
                placeholder="Tytul sekcji..."
              />
            </div>

            {/* Subtitle */}
            <div>
              <Label htmlFor={`subtitle-${section.id}`} className="text-xs text-muted-foreground">
                Podtytul / etykieta
              </Label>
              <Input
                id={`subtitle-${section.id}`}
                value={section.subtitle || ""}
                onChange={(e) => updateSection(section.id, "subtitle", e.target.value || null)}
                className="mt-1 bg-secondary border-border"
                placeholder="Podtytul (opcjonalny)..."
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor={`desc-${section.id}`} className="text-xs text-muted-foreground">
                Opis
              </Label>
              <Textarea
                id={`desc-${section.id}`}
                value={section.description || ""}
                onChange={(e) => updateSection(section.id, "description", e.target.value || null)}
                className="mt-1 bg-secondary border-border min-h-[80px]"
                placeholder="Opis sekcji (opcjonalny)..."
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Reload button */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" onClick={fetchSections} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Odswiez dane
        </Button>
      </div>
    </div>
  )
}
