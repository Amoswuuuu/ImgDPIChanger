import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { ImageOff } from "lucide-react";
import { useState, useEffect } from "react";
import { readFile } from "@tauri-apps/plugin-fs";

export function ImagePreview() {
  const { t } = useTranslation();
  const { images, selectedIndex } = useAppStore();
  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;
  const [imgUrl, setImgUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl = "";

    async function loadLocalImage() {
      if (!selectedImage) {
        setImgUrl(null);
        return;
      }
      try {
        // Read file directly into buffer using Tauri's fs plugin
        const fileData = await readFile(selectedImage.file_path);

        const ext = selectedImage.file_path.split('.').pop()?.toLowerCase();
        let mime = "image/png";
        if (ext === "jpg" || ext === "jpeg") mime = "image/jpeg";
        else if (ext === "bmp") mime = "image/bmp";
        else if (ext === "gif") mime = "image/gif";
        else if (ext === "tiff" || ext === "tif") mime = "image/tiff";

        const blob = new Blob([fileData], { type: mime });
        objectUrl = URL.createObjectURL(blob);
        setImgUrl(objectUrl);
      } catch (err) {
        console.error("Failed to read image buffer for preview:", err);
        setImgUrl(null);
      }
    }

    loadLocalImage();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [selectedImage]);

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
        {t("preview")}
      </h3>
      <div className="relative aspect-video rounded-lg bg-muted/50 overflow-hidden flex items-center justify-center">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={selectedImage?.file_name}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
            <ImageOff size={32} strokeWidth={1} />
            <span className="text-xs">{t("noImageSelected")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
