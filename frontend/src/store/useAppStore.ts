import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Folder, ViewMode, Theme } from '../types';

interface AppState {
  // UI State
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;

  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  theme: Theme;
  setTheme: (theme: Theme) => void;

  // Selected State
  selectedFolderId: number | null;
  setSelectedFolderId: (id: number | null) => void;

  selectedNoteId: number | null;
  setSelectedNoteId: (id: number | null) => void;

  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;

  isSearching: boolean;
  setIsSearching: (searching: boolean) => void;

  // Current Folder
  currentFolder: Folder | null;
  setCurrentFolder: (folder: Folder | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      collapsed: false,
      setCollapsed: (collapsed) => set({ collapsed }),

      viewMode: 'list',
      setViewMode: (viewMode) => set({ viewMode }),

      theme: 'light',
      setTheme: (theme) => set({ theme }),

      selectedFolderId: null,
      setSelectedFolderId: (selectedFolderId) => set({ selectedFolderId }),

      selectedNoteId: null,
      setSelectedNoteId: (selectedNoteId) => set({ selectedNoteId }),

      searchKeyword: '',
      setSearchKeyword: (searchKeyword) => set({ searchKeyword }),

      isSearching: false,
      setIsSearching: (isSearching) => set({ isSearching }),

      currentFolder: null,
      setCurrentFolder: (currentFolder) => set({ currentFolder }),
    }),
    {
      name: 'notebook-app-storage',
      partialize: (state) => ({
        collapsed: state.collapsed,
        viewMode: state.viewMode,
        theme: state.theme,
      }),
    }
  )
);
