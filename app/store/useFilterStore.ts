'use client'
import { create } from 'zustand'

type FilterStore = {
  selectedCategory: string | null
  setCategory: (category: string | null) => void
}

export const useFilterStore = create<FilterStore>((set) => ({
  selectedCategory: null,
  setCategory: (category) => set({ selectedCategory: category }),
}))