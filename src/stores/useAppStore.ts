import { create } from "zustand";
import type { ImageInfo, ProcessOptions } from "@/lib/tauri";
import { loadImageInfo, processImages } from "@/lib/tauri";

interface AppState {
  images: ImageInfo[];
  selectedIndex: number | null;
  options: ProcessOptions;
  isBusy: boolean;
  progress: { current: number; total: number };
  statusMessage: string;
  theme: "light" | "dark";

  addFiles: (paths: string[]) => Promise<void>;
  removeSelected: () => void;
  clearList: () => void;
  setSelectedIndex: (index: number | null) => void;
  setOption: <K extends keyof ProcessOptions>(key: K, value: ProcessOptions[K]) => void;
  startProcess: () => Promise<void>;
  toggleTheme: () => void;
}

const defaultOptions: ProcessOptions = {
  enable_dpi_change: true,
  target_dpi: 300,
  enable_time_change: false,
  creation_time: null,
  modification_time: null,
  access_time: null,
  output_to_folder: false,
  output_folder_path: "",
  overwrite_original: false,
  create_backup: false,
  enable_renaming: true,
  suffix: "_changed",
  prefix: "",
  rename_pattern: "{filename}{suffix}",
  enable_logging: false,
};

export const useAppStore = create<AppState>((set, get) => ({
  images: [],
  selectedIndex: null,
  options: { ...defaultOptions },
  isBusy: false,
  progress: { current: 0, total: 0 },
  statusMessage: "",
  theme: "light",

  addFiles: async (paths: string[]) => {
    const { images } = get();
    const existingPaths = new Set(images.map((img) => img.file_path));
    const newPaths = paths.filter((p) => !existingPaths.has(p));

    if (newPaths.length === 0) return;
    
    const newImages: ImageInfo[] = [];
    for (const path of newPaths) {
      try {
        const info = await loadImageInfo(path);
        newImages.push(info);
      } catch (e) {
        console.error("Failed to load image info:", path, e);
      }
    }

    if (newImages.length > 0) {
      set((state) => ({ 
        images: [...state.images, ...newImages] 
      }));
    }
  },

  removeSelected: () => {
    const { selectedIndex, images } = get();
    if (selectedIndex !== null && selectedIndex < images.length) {
      const newImages = images.filter((_, i) => i !== selectedIndex);
      set({ images: newImages, selectedIndex: null });
    }
  },

  clearList: () => {
    set({
      images: [],
      selectedIndex: null,
      progress: { current: 0, total: 0 },
      statusMessage: "",
    });
  },

  setSelectedIndex: (index) => set({ selectedIndex: index }),

  setOption: (key, value) => {
    set((state) => ({
      options: { ...state.options, [key]: value },
    }));
  },

  startProcess: async () => {
    const { images, options } = get();
    if (images.length === 0 || get().isBusy) return;

    set({
      isBusy: true,
      progress: { current: 0, total: images.length },
      statusMessage: "processing",
    });

    // Mark all as Processing
    set({
      images: images.map((img) => ({
        ...img,
        status: "Processing" as const,
        message: "",
      })),
    });

    try {
      const paths = images.map((img) => img.file_path);
      const results = await processImages(paths, options);

      // Update images with results
      set((state) => ({
        images: state.images.map((img) => {
          const result = results.find((r) => r.file_path === img.file_path);
          if (result) {
            return {
              ...img,
              status: result.status,
              message: result.message,
              new_dpi: result.new_dpi,
            };
          }
          return img;
        }),
        progress: { current: results.length, total: images.length },
        statusMessage: "complete",
      }));
    } catch (e) {
      set({ statusMessage: "error" });
      console.error("Processing error:", e);
    } finally {
      set({ isBusy: false });
    }
  },

  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return { theme: newTheme };
    });
  },
}));
