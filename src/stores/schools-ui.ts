import { create } from "zustand";

interface SchoolsUIState {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  reset: () => void;
}

export const useSchoolsUIStore = create<SchoolsUIState>((set) => ({
  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),
  reset: () => set({ searchTerm: "" }),
}));
