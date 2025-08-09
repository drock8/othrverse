import { create } from 'zustand';

interface UiStore {
  forcedWildcardId: string | null;
  setForcedWildcardId: (id: string | null) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  forcedWildcardId: null,
  setForcedWildcardId: (id) => set({ forcedWildcardId: id }),
})); 