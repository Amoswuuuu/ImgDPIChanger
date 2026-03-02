import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";

export function StatusBar() {
  const { t } = useTranslation();
  const { progress, statusMessage, images } = useAppStore();

  const progressPercent =
    progress.total > 0 ? (progress.current / progress.total) * 100 : 0;

  const displayMessage = statusMessage
    ? t(statusMessage)
    : t("ready");

  return (
    <footer className="flex items-center justify-between px-5 py-2 bg-card border-t border-border text-xs text-muted-foreground">
      <div className="flex items-center gap-3">
        {progress.total > 0 && (
          <>
            <div className="w-32 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="tabular-nums">
              {progress.current}{t("of")}{progress.total}
            </span>
          </>
        )}
        <span>{displayMessage}</span>
        {progress.total === 0 && images.length > 0 && (
          <span className="tabular-nums">{images.length} {t("noFiles").includes("暂") ? "个文件" : "files"}</span>
        )}
      </div>
      <span className="opacity-50">{t("version")}</span>
    </footer>
  );
}
