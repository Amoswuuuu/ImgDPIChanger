import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { open } from "@tauri-apps/plugin-dialog";
import { useAppStore } from "@/stores/useAppStore";
import { TopBar } from "@/components/TopBar";
import { FileList } from "@/components/FileList";
import { SettingsPanel } from "@/components/SettingsPanel";
import { StatusBar } from "@/components/StatusBar";
import { FilePlus, FolderPlus, Trash2, X } from "lucide-react";
import "@/i18n";

const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "bmp", "gif", "tiff", "tif"];

function isImageFile(path: string): boolean {
  const ext = path.split(".").pop()?.toLowerCase() || "";
  return IMAGE_EXTENSIONS.includes(ext);
}

export default function App() {
  const { t } = useTranslation();
  const { addFiles, removeSelected, clearList, selectedIndex, images } = useAppStore();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleAddFiles = async () => {
    const selected = await open({
      multiple: true,
      filters: [
        {
          name: "Image Files",
          extensions: IMAGE_EXTENSIONS,
        },
      ],
    });
    if (selected) {
      const paths = Array.isArray(selected) ? selected : [selected];
      await addFiles(paths);
    }
  };

  const handleAddFolder = async () => {
    const selected = await open({
      directory: true,
      multiple: false,
    });
    if (selected) {
      try {
        const { readDir } = await import("@tauri-apps/plugin-fs");
        const { join } = await import("@tauri-apps/api/path");
        const entries = await readDir(selected as string);
        const imageEntries = entries.filter((e) => {
          const name = e.name || "";
          return isImageFile(name);
        });
        
        // 使用 join 函数正确拼接路径
        const imagePaths = await Promise.all(
          imageEntries.map(async (e) => await join(selected as string, e.name || ""))
        );
        
        await addFiles(imagePaths);
      } catch (e) {
        console.error("Failed to read directory:", e);
      }
    }
  };

  useEffect(() => {
    let unlisten: (() => void) | undefined;
    let isProcessing = false;

    // 在Tauri环境中监听拖拽事件
    if (typeof window !== "undefined" && "__TAURI_INTERNALS__" in window) {
      import("@tauri-apps/api/webviewWindow")
        .then(({ getCurrentWebviewWindow }) => {
          const webview = getCurrentWebviewWindow();

          // 监听Tauri的拖拽事件
          webview.onDragDropEvent((event) => {
            if (event.payload.type === "enter") {
              setIsDragOver(true);
            } else if (event.payload.type === "over") {
              setIsDragOver(true);
            } else if (event.payload.type === "leave") {
              setIsDragOver(false);
            } else if (event.payload.type === "drop") {
              setIsDragOver(false);
              
              if (isProcessing) return;
              
              const paths = event.payload.paths;
              if (paths && Array.isArray(paths) && paths.length > 0) {
                const validPaths = paths.filter(isImageFile);
                if (validPaths.length > 0) {
                  isProcessing = true;
                  addFiles(validPaths).finally(() => {
                    setTimeout(() => {
                      isProcessing = false;
                    }, 500);
                  });
                }
              }
            }
          }).then((unlistenFn) => {
            unlisten = unlistenFn;
          }).catch((e) => {
            console.error("Failed to bind Tauri drag drop listener:", e);
          });
        })
        .catch((e) => {
          console.error("Failed to import webviewWindow:", e);
        });
    }

    return () => {
      if (unlisten) {
        unlisten();
      }
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      <TopBar />

      {/* Toolbar */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border bg-card">
        <button
          onClick={handleAddFiles}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-foreground bg-muted hover:bg-muted/80 transition-colors"
        >
          <FilePlus size={14} />
          {t("addFiles")}
        </button>
        <button
          onClick={handleAddFolder}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-foreground bg-muted hover:bg-muted/80 transition-colors"
        >
          <FolderPlus size={14} />
          {t("addFolder")}
        </button>
        <div className="w-px h-5 bg-border mx-1" />
        <button
          onClick={removeSelected}
          disabled={selectedIndex === null}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <Trash2 size={14} />
          {t("removeSelected")}
        </button>
        <button
          onClick={clearList}
          disabled={images.length === 0}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <X size={14} />
          {t("clearList")}
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex min-h-0">
        {/* Left: File list (Removed all HTML drag handlers) */}
        <div
          className={`flex-1 flex flex-col relative ${
            isDragOver ? "ring-2 ring-inset ring-primary/40 bg-primary/5" : ""
          }`}
        >
          {isDragOver && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-primary/5 backdrop-blur-[2px] pointer-events-none">
              <div className="text-primary font-medium text-sm">
                {t("dragDropHint")}
              </div>
            </div>
          )}
          <FileList />
        </div>

        {/* Right: Settings panel */}
        <SettingsPanel />
      </div>

      <StatusBar />
    </div>
  );
}
