import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { ImagePreview } from "./ImagePreview";
import { DpiSettings } from "./DpiSettings";
import { OutputSettings } from "./OutputSettings";
import { TimestampSettings } from "./TimestampSettings";
import { Loader2 } from "lucide-react";

export function SettingsPanel() {
  const { t } = useTranslation();
  const { isBusy, startProcess, images } = useAppStore();

  return (
    <div className="w-[320px] min-w-[280px] flex flex-col border-l border-border bg-background">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <ImagePreview />
        <DpiSettings />
        <OutputSettings />
        <TimestampSettings />
      </div>

      {/* Start Processing Button */}
      <div className="p-4 border-t border-border">
        <button
          onClick={startProcess}
          disabled={isBusy || images.length === 0}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isBusy ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {t("processing")}
            </>
          ) : (
            t("startProcessing")
          )}
        </button>
      </div>
    </div>
  );
}
