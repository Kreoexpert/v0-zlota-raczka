"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import type { Product } from "./product-card"

interface CompareContextType {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  toggleItem: (product: Product) => void
  clearAll: () => void
  isInCompare: (productId: string) => boolean
  isFull: boolean
}

const MAX_COMPARE_ITEMS = 2
const STORAGE_KEY = "zlota-raczka-compare"

function loadFromStorage(): Product[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

function saveToStorage(items: Product[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {}
}

const CompareContext = createContext<CompareContextType | undefined>(undefined)

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([])
  const [hydrated, setHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    setItems(loadFromStorage())
    setHydrated(true)
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    if (hydrated) {
      saveToStorage(items)
    }
  }, [items, hydrated])

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      if (prev.length >= MAX_COMPARE_ITEMS) return prev
      if (prev.find((p) => p.id === product.id)) return prev
      return [...prev, product]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((p) => p.id !== productId))
  }, [])

  const toggleItem = useCallback((product: Product) => {
    setItems((prev) => {
      const exists = prev.find((p) => p.id === product.id)
      if (exists) {
        return prev.filter((p) => p.id !== product.id)
      }
      if (prev.length >= MAX_COMPARE_ITEMS) return prev
      return [...prev, product]
    })
  }, [])

  const clearAll = useCallback(() => {
    setItems([])
  }, [])

  const isInCompare = useCallback(
    (productId: string) => items.some((p) => p.id === productId),
    [items]
  )

  const isFull = items.length >= MAX_COMPARE_ITEMS

  return (
    <CompareContext.Provider
      value={{ items, addItem, removeItem, toggleItem, clearAll, isInCompare, isFull }}
    >
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider")
  }
  return context
}
