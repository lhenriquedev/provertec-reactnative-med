import { create } from "zustand";

interface ClassesUIState {
  searchTerm: string;
  activeShift: string;
  setSearchTerm: (term: string) => void;
  setActiveShift: (shift: string) => void;
  reset: () => void;
  resetFilters: () => void;
}

const ALL_SHIFT_LABEL = "Todos";

export const useClassesUIStore = create<ClassesUIState>((set) => ({
  searchTerm: "",
  activeShift: ALL_SHIFT_LABEL,
  setSearchTerm: (term) => set({ searchTerm: term }),
  setActiveShift: (shift) => set({ activeShift: shift }),
  reset: () => set({ searchTerm: "", activeShift: ALL_SHIFT_LABEL }),
  resetFilters: () => set({ searchTerm: "", activeShift: ALL_SHIFT_LABEL }),
}));
